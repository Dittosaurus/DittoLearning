-- Owner-only RLS policies for every user-owned table.
create or replace function public.handle_new_profile() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into public.profiles(id) values (new.id) on conflict(id) do nothing; insert into public.notification_preferences(user_id) values (new.id) on conflict(user_id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_profile();

-- helper to add policies repeatedly without duplication
do $$ declare t text; begin
 foreach t in array array['profiles','courses','materials','submaterials','assignments','notes','study_sessions','study_goals','study_schedules','notification_preferences','push_subscriptions','google_drive_connections','attachments','notification_deliveries'] loop
   execute format('drop policy if exists %I on public.%I', 'own_select_'||t, t);
   execute format('drop policy if exists %I on public.%I', 'own_insert_'||t, t);
   execute format('drop policy if exists %I on public.%I', 'own_update_'||t, t);
   execute format('drop policy if exists %I on public.%I', 'own_delete_'||t, t);
 end loop;
end $$;

-- Tables using id for profiles, user_id for all other tables.
create policy profiles_select on public.profiles for select using (id=auth.uid());
create policy profiles_insert on public.profiles for insert with check (id=auth.uid());
create policy profiles_update on public.profiles for update using (id=auth.uid()) with check (id=auth.uid());
create policy profiles_delete on public.profiles for delete using (id=auth.uid());

-- Generate SQL statements explicitly for reliability.
create policy courses_select on public.courses for select using (user_id=auth.uid());
create policy courses_insert on public.courses for insert with check (user_id=auth.uid());
create policy courses_update on public.courses for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy courses_delete on public.courses for delete using (user_id=auth.uid());
create policy materials_select on public.materials for select using (user_id=auth.uid());
create policy materials_insert on public.materials for insert with check (user_id=auth.uid());
create policy materials_update on public.materials for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy materials_delete on public.materials for delete using (user_id=auth.uid());
create policy submaterials_select on public.submaterials for select using (user_id=auth.uid());
create policy submaterials_insert on public.submaterials for insert with check (user_id=auth.uid());
create policy submaterials_update on public.submaterials for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy submaterials_delete on public.submaterials for delete using (user_id=auth.uid());
create policy assignments_select on public.assignments for select using (user_id=auth.uid());
create policy assignments_insert on public.assignments for insert with check (user_id=auth.uid());
create policy assignments_update on public.assignments for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy assignments_delete on public.assignments for delete using (user_id=auth.uid());
create policy notes_select on public.notes for select using (user_id=auth.uid());
create policy notes_insert on public.notes for insert with check (user_id=auth.uid());
create policy notes_update on public.notes for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy notes_delete on public.notes for delete using (user_id=auth.uid());
create policy sessions_select on public.study_sessions for select using (user_id=auth.uid());
create policy sessions_insert on public.study_sessions for insert with check (user_id=auth.uid());
create policy sessions_update on public.study_sessions for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy sessions_delete on public.study_sessions for delete using (user_id=auth.uid());
create policy goals_select on public.study_goals for select using (user_id=auth.uid());
create policy goals_insert on public.study_goals for insert with check (user_id=auth.uid());
create policy goals_update on public.study_goals for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy goals_delete on public.study_goals for delete using (user_id=auth.uid());
create policy schedules_select on public.study_schedules for select using (user_id=auth.uid());
create policy schedules_insert on public.study_schedules for insert with check (user_id=auth.uid());
create policy schedules_update on public.study_schedules for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy schedules_delete on public.study_schedules for delete using (user_id=auth.uid());
create policy preferences_select on public.notification_preferences for select using (user_id=auth.uid());
create policy preferences_insert on public.notification_preferences for insert with check (user_id=auth.uid());
create policy preferences_update on public.notification_preferences for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy preferences_delete on public.notification_preferences for delete using (user_id=auth.uid());
create policy push_select on public.push_subscriptions for select using (user_id=auth.uid());
create policy push_insert on public.push_subscriptions for insert with check (user_id=auth.uid());
create policy push_update on public.push_subscriptions for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy push_delete on public.push_subscriptions for delete using (user_id=auth.uid());
create policy drive_select on public.google_drive_connections for select using (user_id=auth.uid());
create policy drive_insert on public.google_drive_connections for insert with check (user_id=auth.uid());
create policy drive_update on public.google_drive_connections for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy drive_delete on public.google_drive_connections for delete using (user_id=auth.uid());
create policy attachments_select on public.attachments for select using (user_id=auth.uid());
create policy attachments_insert on public.attachments for insert with check (user_id=auth.uid());
create policy attachments_update on public.attachments for update using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy attachments_delete on public.attachments for delete using (user_id=auth.uid());
create policy deliveries_select on public.notification_deliveries for select using (user_id=auth.uid());
