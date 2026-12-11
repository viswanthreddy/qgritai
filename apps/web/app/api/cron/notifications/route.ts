import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getNotificationEnv } from "@/lib/env";
import { type Notification } from "@/lib/notifications";
import { deliverNotifications } from "@/lib/notification-delivery";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  let env: ReturnType<typeof getNotificationEnv>;
  try { env = getNotificationEnv(); } catch { return NextResponse.json({ error: "Notification delivery is not configured." }, { status: 503 }); }
  if (request.headers.get("authorization") !== `Bearer ${env.CRON_SECRET}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = createAdminClient();
  const { data, error } = await supabase.rpc("claim_notifications", { batch_size: 20 });
  if (error) return NextResponse.json({ error: "Unable to claim notifications." }, { status: 500 });
  const sent = await deliverNotifications(supabase, env, (data ?? []) as Notification[]);
  return NextResponse.json({ claimed: data?.length ?? 0, sent });
}
