-- Deploy the application supporting contact_received before applying this migration.
-- Only future contact submissions receive confirmations; there is no backfill.
alter table public.notification_outbox drop constraint notification_outbox_template_check;
alter table public.notification_outbox add constraint notification_outbox_template_check
  check (template in ('lead_created', 'proposal_sent', 'contact_received'));

create index notification_outbox_confirmation_recipient_idx
  on public.notification_outbox (recipient_email, created_at desc)
  where template = 'contact_received';

create or replace function public.enqueue_lead_notification()
returns trigger language plpgsql security definer set search_path = '' as $$
declare confirmation_recipient text := lower(trim(new.work_email));
begin
  insert into public.notification_outbox (audience, template, payload)
  values ('internal', 'lead_created', jsonb_build_object('lead_id', new.id, 'name', new.full_name, 'company', new.company, 'email', new.work_email, 'source', new.source));

  if new.source = 'contact' then
    -- Bound repeated confirmations to one per address per ten minutes, including
    -- concurrent submissions. Every lead and its internal notification are retained.
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(confirmation_recipient, 0));
    if not exists (
      select 1 from public.notification_outbox
      where template = 'contact_received' and recipient_email = confirmation_recipient
        and created_at > now() - interval '10 minutes'
    ) then
      insert into public.notification_outbox (recipient_email, audience, template, payload)
      values (confirmation_recipient, 'client', 'contact_received', jsonb_build_object('lead_id', new.id, 'source', new.source));
    end if;
  end if;
  return new;
end;
$$;
