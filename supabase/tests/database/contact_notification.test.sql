begin;
select plan(6);

insert into public.leads (id, full_name, work_email, company, message, source) values
  ('cccccccc-1111-4111-8111-cccccccccccc', 'Contact Test', 'contact@example.test', 'Test', 'A detailed contact notification test message.', 'contact'),
  ('cccccccc-2222-4222-8222-cccccccccccc', 'Other Test', 'other@example.test', 'Test', 'A detailed unrelated notification test message.', 'contact');

select is(has_table_privilege('anon', 'public.notification_outbox', 'UPDATE'), false, 'anonymous visitors cannot claim notifications');
select is(has_table_privilege('authenticated', 'public.notification_outbox', 'UPDATE'), false, 'authenticated visitors cannot claim notifications');

set local role service_role;
with claimed as (
  update public.notification_outbox set status = 'processing', attempts = 1
  where status = 'pending' and attempts = 0 and template in ('lead_created', 'contact_received')
    and payload @> '{"lead_id":"cccccccc-1111-4111-8111-cccccccccccc","source":"contact"}'::jsonb
  returning id
)
select is((select count(*) from claimed), 2::bigint, 'immediate worker claims both notifications for exactly the new contact');

with claimed as (
  update public.notification_outbox set status = 'processing', attempts = 1
  where status = 'pending' and attempts = 0 and template in ('lead_created', 'contact_received')
    and payload @> '{"lead_id":"cccccccc-1111-4111-8111-cccccccccccc","source":"contact"}'::jsonb
  returning id
)
select is((select count(*) from claimed), 0::bigint, 'a repeated callback cannot reclaim the contact');

select is((select count(*) from public.notification_outbox where status = 'pending' and payload->>'lead_id' = 'cccccccc-2222-4222-8222-cccccccccccc'), 2::bigint, 'unrelated contact notifications remain pending');
select is((select count(*) from public.claim_notifications(20) where payload->>'lead_id' = 'cccccccc-1111-4111-8111-cccccccccccc'), 0::bigint, 'cron skips the immediately claimed contact');

reset role;
select * from finish();
rollback;
