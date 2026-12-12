-- JÁ APLICADO no projeto "Project game". Mantido aqui só como referência.
create table if not exists public.saves (user_id uuid primary key references auth.users(id) on delete cascade, name text, net_worth numeric not null default 0, level int not null default 1, state jsonb not null, updated_at timestamptz not null default now());
alter table public.saves enable row level security;
create policy "own save read" on public.saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "own save insert" on public.saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own save update" on public.saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create or replace function public.get_ranking() returns table(name text, net_worth numeric, level int) language sql stable security definer set search_path = public as $$ select coalesce(nullif(name,''),'Jogador'), net_worth, level from public.saves order by net_worth desc limit 50; $$;
revoke all on function public.get_ranking() from public; grant execute on function public.get_ranking() to anon, authenticated;
