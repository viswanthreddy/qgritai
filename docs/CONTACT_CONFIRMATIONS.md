# Contact confirmation email

New successful contact submissions enqueue a separate `contact_received` notification in the same database transaction as the lead and internal alert. The immediate worker claims both notification templates for that saved lead. Delivery failures are tracked independently and retried by the existing daily job. Readiness submissions and existing leads are unchanged; no historical confirmations are backfilled.

Subject: **Thank you for contacting QGritAI**

> Thank you for contacting QGritAI.
>
> We've received your message. Our team will review it and get back to you.
>
> If you'd like to add anything, simply reply to this email.
>
> Warm regards,
> The QGritAI Team
> QGrit Technologies Private Limited

The recipient is the normalized email stored with the submitted lead. Replies go to the configured internal contact address (`info@qgritai.com` in production). Copy is fixed: submitted names, messages and links are not reflected into the outbound confirmation. A recipient-scoped transaction lock and ten-minute cooldown suppress duplicate confirmations across concurrent/repeated submissions while preserving every lead and internal notification.

## Approved release sequence

Production merge/deployment and database migration require explicit owner approval. No new environment variables are needed.

1. Deploy the application supporting `contact_received` and wait for the exact approved production commit to be Ready. The new worker works against the old schema, sending only internal alerts until the migration is applied.
2. Ensure earlier notification worker invocations have completed. Then apply only the reviewed `20261211060000_contact_confirmation.sql` migration through the normal migration workflow; never reset or seed production.
3. Submit one owner-approved controlled contact and verify two outbox records, independent provider IDs, internal inbox receipt and submitter inbox receipt, without running cron. Use a mailbox the owner controls. Confirm reply-to is the monitored internal address.
4. Record the deployed commit, migration status and delivery evidence. Keep daily cron enabled for retries.

Do not apply the migration before deploying the renderer: old application versions treat unknown client templates as proposal notices. For rollback after activation, keep a confirmation-aware renderer deployed while forward-fixing/disabling confirmation creation; drain pending confirmations before returning to an older application. Do not delete queued notifications or rewrite migration history.

Inherited limitations: a hard termination after claiming may leave processing rows requiring operator recovery; provider idempotency has finite retention. Confirmation is an acknowledgement, not a guaranteed response-time promise. A repeated submission within ten minutes intentionally does not receive a second confirmation.
