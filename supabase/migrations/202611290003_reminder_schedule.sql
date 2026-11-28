create or replace function public.schedule_assignment_reminders(p_assignment_id uuid)
returns void language plpgsql security definer set search_path=public as $$
declare a record; pref record; begin
 select * into a from public.assignments where id=p_assignment_id;
 if not found or a.status='completed' or a.due_at is null then
   delete from public.notification_deliveries where entity_id=p_assignment_id and status='pending'; return;
 end if;
 select * into pref from public.notification_preferences where user_id=a.user_id;
 delete from public.notification_deliveries where entity_id=p_assignment_id and status='pending';
 if pref.assignment_enabled and pref.h3_enabled then
   insert into public.notification_deliveries(user_id,notification_key,kind,entity_id,scheduled_at,status)
   values(a.user_id,a.id::text||':h3','assignment',a.id,a.due_at-interval '3 days','pending') on conflict do nothing;
 end if;
 if pref.assignment_enabled and pref.h1_enabled then
   insert into public.notification_deliveries(user_id,notification_key,kind,entity_id,scheduled_at,status)
   values(a.user_id,a.id::text||':h1','assignment',a.id,a.due_at-interval '1 day','pending') on conflict do nothing;
 end if;
 if pref.assignment_enabled and pref.deadline_enabled then
   insert into public.notification_deliveries(user_id,notification_key,kind,entity_id,scheduled_at,status)
   values(a.user_id,a.id::text||':deadline','assignment',a.id,a.due_at,'pending') on conflict do nothing;
 end if;
end $$;

create or replace function public.schedule_assignment_reminder_trigger()
returns trigger language plpgsql security definer set search_path=public as $$ begin perform public.schedule_assignment_reminders(new.id); return new; end $$;

drop trigger if exists trg_assignment_reminders on public.assignments;
create trigger trg_assignment_reminders after insert or update of due_at,status on public.assignments
for each row execute procedure public.schedule_assignment_reminder_trigger();
