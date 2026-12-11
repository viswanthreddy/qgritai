import { getNotificationEnv } from "./env";
import { renderNotification, type Notification } from "./notifications";
import { createAdminClient } from "./supabase/admin";

// Server-side only: shared by the contact action and the authenticated retry job.
export async function deliverNotifications(
  supabase: ReturnType<typeof createAdminClient>,
  env: ReturnType<typeof getNotificationEnv>,
  notifications: Notification[],
) {
  let sent = 0;
  for (const notification of notifications) {
    try {
      const email = renderNotification(notification, env.CONTACT_NOTIFICATION_TO);
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `qgritai/${notification.id}`,
        },
        body: JSON.stringify({ from: env.EMAIL_FROM, to: [email.to], subject: email.subject, text: email.text, reply_to: "replyTo" in email ? email.replyTo : undefined }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`Email provider returned ${response.status}.`);
      const result = await response.json() as { id?: string };
      if (!result.id) throw new Error("Email provider did not return a message ID.");
      const { error } = await supabase.from("notification_outbox").update({
        status: "sent", provider_message_id: result.id, sent_at: new Date().toISOString(), last_error: null,
      }).eq("id", notification.id);
      if (error) throw new Error("Unable to record notification delivery.");
      sent += 1;
    } catch {
      // Do not store provider responses, credentials, or contact data in errors.
      const retryMinutes = Math.min(60, 2 ** notification.attempts);
      const { error } = await supabase.from("notification_outbox").update({
        status: "failed", last_error: "Notification delivery incomplete; retry scheduled.",
        next_attempt_at: new Date(Date.now() + retryMinutes * 60_000).toISOString(),
      }).eq("id", notification.id);
      if (error) console.error("Unable to schedule notification retry.");
    }
  }
  return sent;
}

export async function deliverContactNotification(leadId: string) {
  try {
    const env = getNotificationEnv();
    const supabase = createAdminClient(env.SUPABASE_SERVICE_ROLE_KEY);
    // Conditional UPDATE is atomic: the cron worker and this callback cannot
    // both claim the same pending row. Only the just-persisted contact is eligible.
    const { data, error } = await supabase.from("notification_outbox")
      .update({ status: "processing", attempts: 1 })
      .eq("status", "pending").eq("attempts", 0)
      .in("template", ["lead_created", "contact_received"])
      .contains("payload", { lead_id: leadId, source: "contact" })
      .select();
    if (error) throw new Error("Unable to claim contact notification.");
    await deliverNotifications(supabase, env, (data ?? []) as Notification[]);
  } catch {
    // Saving the lead succeeded. Keep the success response and let cron retry.
    console.error("Immediate contact notification unavailable; check notification queue.");
  }
}
