begin;
select plan(7);

set local role anon;
select public.submit_lead('Confirmation Test', 'Visitor@Example.test', 'Test Company', 'QA', 'A sufficiently detailed test message for confirmation.', 'contact');
reset role;

select is((select count(*) from public.notification_outbox where template = 'contact_received' and recipient_email = 'visitor@example.test' and audience = 'client'), 1::bigint, 'saved contact atomically enqueues confirmation to normalized submitter address');
select is((select payload - 'lead_id' - 'source' from public.notification_outbox where template = 'contact_received' and recipient_email = 'visitor@example.test'), '{}'::jsonb, 'confirmation payload contains no submitted message or personal details');

set local role anon;
select public.submit_lead('Repeat Contact', 'visitor@example.test', 'Test Company', 'QA', 'A repeated but legitimate detailed test message.', 'contact');
reset role;
select is((select count(*) from public.notification_outbox where template = 'contact_received' and recipient_email = 'visitor@example.test'), 1::bigint, 'rapid repeat submissions do not send duplicate confirmations');
select is((select count(*) from public.notification_outbox where template = 'lead_created' and payload->>'email' = 'visitor@example.test'), 2::bigint, 'repeat submission still saves the internal notification');

select public.submit_lead('Readiness Test', 'readiness-confirm@example.test', 'Test Company', 'QA', 'A sufficiently detailed readiness test message.', 'readiness');
select is((select count(*) from public.notification_outbox where template = 'contact_received' and recipient_email = 'readiness-confirm@example.test'), 0::bigint, 'other form sources do not receive contact acknowledgements');

update public.notification_outbox set created_at = now() - interval '11 minutes' where template = 'contact_received' and recipient_email = 'visitor@example.test';
select public.submit_lead('Later Contact', 'visitor@example.test', 'Test Company', 'QA', 'A later sufficiently detailed test message for confirmation.', 'contact');
select is((select count(*) from public.notification_outbox where template = 'contact_received' and recipient_email = 'visitor@example.test'), 2::bigint, 'a later contact can receive a new confirmation');
select is(has_table_privilege('anon', 'public.notification_outbox', 'INSERT'), false, 'anonymous callers cannot enqueue arbitrary recipient messages');

select * from finish();
rollback;
