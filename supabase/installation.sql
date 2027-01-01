-- Permis B : profils, amis et conduite à plusieurs
-- Même projet Supabase que le Cahier du CAP Électricien et les Jeux de société : un seul compte pour tout.
-- N'ajoute que des objets « permis_… » et ne touche à aucune table des autres applis. Peut être rejoué sans risque.

-- ===== Tables : aucun accès direct, tout passe par les fonctions plus bas =====
create table if not exists public.permis_profils (
  id uuid primary key references auth.users (id) on delete cascade,
  pseudo text not null check (pseudo ~ '^[[:alnum:]][[:alnum:] _-]{1,14}[[:alnum:]]$'),
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),       -- à donner à ses amis
  voiture jsonb not null default '{}'::jsonb check (length(voiture::text) < 200),
  visible boolean not null default true,                                -- faux : personne ne me voit en ligne
  data jsonb check (length(data::text) < 300000),                       -- sauvegarde de la progression
  maj timestamptz not null default now()
);
create unique index if not exists permis_profils_pseudo on public.permis_profils (lower(pseudo));
create table if not exists public.permis_presence (
  id uuid primary key references public.permis_profils (id) on delete cascade,
  vu timestamptz not null default now(),
  ville text check (ville ~ '^[a-z]{2,10}$'),
  salle uuid                                                            -- le compte de celui chez qui on roule
);
create table if not exists public.permis_amis (
  de uuid not null references public.permis_profils (id) on delete cascade,
  vers uuid not null references public.permis_profils (id) on delete cascade,
  etat text not null default 'attente' check (etat in ('attente', 'ami', 'refus', 'cache')),
  cree timestamptz not null default now(),
  primary key (de, vers), check (de <> vers)
);
create unique index if not exists permis_amis_paire on public.permis_amis (least(de, vers), greatest(de, vers));
create index if not exists permis_amis_vers on public.permis_amis (vers);
alter table public.permis_profils add column if not exists avatar jsonb not null default '{}'::jsonb check (length(avatar::text) < 200);
create table if not exists public.permis_invitations (                  -- « viens rouler avec moi », valable deux heures
  de uuid not null references public.permis_profils (id) on delete cascade,
  vers uuid not null references public.permis_profils (id) on delete cascade,
  ville text not null check (ville ~ '^[a-z]{2,10}$'),
  cree timestamptz not null default now(),
  primary key (de, vers), check (de <> vers)
);
create index if not exists permis_invitations_vers on public.permis_invitations (vers);
alter table public.permis_invitations enable row level security;
revoke all on public.permis_invitations from anon, authenticated;
alter table public.permis_profils enable row level security;
alter table public.permis_presence enable row level security;
alter table public.permis_amis enable row level security;
revoke all on public.permis_profils, public.permis_presence, public.permis_amis from anon, authenticated;

-- ===== Outil interne =====
create or replace function public.permis_sont_amis(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.permis_amis f where f.etat = 'ami' and ((f.de = a and f.vers = b) or (f.de = b and f.vers = a)));
$$;

-- ===== Ce que l'appli peut appeler =====
-- Mon profil et ma sauvegarde (null si je n'ai pas encore choisi de pseudo)
create or replace function public.permis_moi() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', p.id, 'pseudo', p.pseudo, 'code', p.code, 'voiture', p.voiture, 'avatar', p.avatar, 'visible', p.visible, 'data', p.data)
  from public.permis_profils p where p.id = auth.uid();
$$;

-- Crée ou change mon profil. Répond 'pris' si le pseudo est déjà à quelqu'un, 'invalide' s'il ne convient pas
create or replace function public.permis_profil(p_pseudo text, p_voiture jsonb, p_visible boolean) returns text
language plpgsql security definer set search_path = '' as $$
declare moi uuid := auth.uid(); n text := btrim(regexp_replace(coalesce(p_pseudo, ''), '\s+', ' ', 'g')); c text;
begin
  if moi is null then raise exception 'connexion'; end if;
  if n !~ '^[[:alnum:]][[:alnum:] _-]{1,14}[[:alnum:]]$' then return 'invalide'; end if;
  if exists (select 1 from public.permis_profils p where lower(p.pseudo) = lower(n) and p.id <> moi) then return 'pris'; end if;
  loop
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '') into c from generate_series(1, 6);
    exit when not exists (select 1 from public.permis_profils p where p.code = c);
  end loop;
  insert into public.permis_profils (id, pseudo, code, voiture, visible) values (moi, n, c, coalesce(p_voiture, '{}'), coalesce(p_visible, true))
    on conflict (id) do update set pseudo = excluded.pseudo, voiture = excluded.voiture, visible = excluded.visible;
  return 'ok';
exception when unique_violation then return 'pris';
end $$;

create or replace function public.permis_sauver(p_data jsonb) returns void
language sql security definer set search_path = '' as $$
  update public.permis_profils set data = p_data, maj = now() where id = auth.uid();
$$;

-- Je suis là : note ma présence et renvoie mes amis, avec qui est en ligne et où. p_la faux : je m'en vais
create or replace function public.permis_ping(p_la boolean, p_ville text default null, p_salle uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare moi uuid := auth.uid();
begin
  if moi is null then raise exception 'connexion'; end if;
  if not exists (select 1 from public.permis_profils p where p.id = moi) then return null; end if;
  insert into public.permis_presence (id, vu, ville, salle)
    values (moi, case when p_la then now() else now() - interval '80 seconds' end, case when p_la then p_ville end, case when p_la and p_ville is not null then p_salle end)
    on conflict (id) do update set vu = excluded.vu, ville = excluded.ville, salle = excluded.salle;
  return jsonb_build_object(
    'amis', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'pseudo', p.pseudo, 'voiture', p.voiture, 'avatar', p.avatar, 'ligne', x.l,
        'vu', case when p.visible and q.vu > '2001-01-01' then extract(epoch from now() - q.vu)::int end, 'invite', exists (select 1 from public.permis_invitations i where i.de = moi and i.vers = p.id and i.cree > now() - interval '2 hours'),
        'ville', case when x.l then q.ville end, 'salle', case when x.l then q.salle end) order by x.l desc, lower(p.pseudo))
      from public.permis_amis f join public.permis_profils p on p.id = case when f.de = moi then f.vers else f.de end
      left join public.permis_presence q on q.id = p.id
      cross join lateral (select p.visible and coalesce(q.vu > now() - interval '75 seconds', false) as l) x
      where f.etat = 'ami' and moi in (f.de, f.vers)), '[]'),
    'demandes', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'pseudo', p.pseudo, 'avatar', p.avatar) order by f.cree)
      from public.permis_amis f join public.permis_profils p on p.id = f.de where f.vers = moi and f.etat = 'attente'), '[]'),
    'envoyees', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'pseudo', p.pseudo, 'avatar', p.avatar) order by f.cree)
      from public.permis_amis f join public.permis_profils p on p.id = f.vers where f.de = moi and f.etat in ('attente', 'refus')), '[]'),
    'invitations', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'pseudo', p.pseudo, 'avatar', p.avatar, 'ville', i.ville, 'cree', extract(epoch from i.cree)::bigint) order by i.cree desc)
      from public.permis_invitations i join public.permis_profils p on p.id = i.de where i.vers = moi and i.cree > now() - interval '2 hours' and public.permis_sont_amis(moi, i.de)), '[]'));
end $$;

-- Mon avatar et ma voiture préférée
create or replace function public.permis_fiche(p_avatar jsonb, p_voiture jsonb) returns void
language sql security definer set search_path = '' as $$
  update public.permis_profils set avatar = coalesce(p_avatar, '{}'), voiture = coalesce(p_voiture, '{}') where id = auth.uid();
$$;

-- Invite un ami à venir rouler dans une ville (ville vide : je retire mon invitation)
create or replace function public.permis_appeler(p_vers uuid, p_ville text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare moi uuid := auth.uid();
begin
  if moi is null or not public.permis_sont_amis(moi, p_vers) then return false; end if;
  if p_ville is null then delete from public.permis_invitations where de = moi and vers = p_vers; return true; end if;
  insert into public.permis_invitations (de, vers, ville) values (moi, p_vers, p_ville) on conflict (de, vers) do update set ville = excluded.ville, cree = now();
  return true;
end $$;
-- J'ai vu l'invitation : elle disparaît
create or replace function public.permis_invitation_vue(p_de uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.permis_invitations where de = p_de and vers = auth.uid();
$$;

-- Demande d'ami par code ou par pseudo exact : 'inconnu', 'moi', 'trop', 'deja', 'envoye' ou 'ami'
create or replace function public.permis_inviter(p_qui text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare moi uuid := auth.uid(); q text := btrim(coalesce(p_qui, '')); lui public.permis_profils; f public.permis_amis;
begin
  if moi is null or not exists (select 1 from public.permis_profils p where p.id = moi) then raise exception 'connexion'; end if;
  select * into lui from public.permis_profils p where p.code = upper(q);
  if lui.id is null then select * into lui from public.permis_profils p where lower(p.pseudo) = lower(q); end if;
  if lui.id is null then return jsonb_build_object('etat', 'inconnu'); end if;
  if lui.id = moi then return jsonb_build_object('etat', 'moi'); end if;
  select * into f from public.permis_amis a where (a.de = moi and a.vers = lui.id) or (a.de = lui.id and a.vers = moi);
  if f.etat = 'ami' then return jsonb_build_object('etat', 'deja', 'pseudo', lui.pseudo); end if;
  if f.de = lui.id then -- il m'avait déjà invité : c'est donc d'accord des deux côtés
    update public.permis_amis a set etat = 'ami' where a.de = f.de and a.vers = f.vers;
    return jsonb_build_object('etat', 'ami', 'pseudo', lui.pseudo);
  end if;
  if f.de is null then
    if (select count(*) from public.permis_amis a where a.de = moi and a.etat <> 'ami') >= 30 or (select count(*) from public.permis_amis a where moi in (a.de, a.vers)) >= 200 then return jsonb_build_object('etat', 'trop'); end if;
    insert into public.permis_amis (de, vers) values (moi, lui.id) on conflict do nothing;
  end if;
  return jsonb_build_object('etat', 'envoye', 'pseudo', lui.pseudo); -- un refus ne se voit pas
end $$;

create or replace function public.permis_repondre(p_de uuid, p_ok boolean) returns void
language sql security definer set search_path = '' as $$
  update public.permis_amis set etat = case when p_ok then 'ami' else 'refus' end where de = p_de and vers = auth.uid() and etat = 'attente';
$$;

-- Retire un ami, ou annule une demande que j'ai envoyée (après un refus, elle disparaît de ma liste sans pouvoir repartir)
create or replace function public.permis_retirer(p_id uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.permis_amis where (etat = 'ami' and ((de = auth.uid() and vers = p_id) or (de = p_id and vers = auth.uid())))
    or (etat = 'attente' and de = auth.uid() and vers = p_id);
  update public.permis_amis set etat = 'cache' where etat = 'refus' and de = auth.uid() and vers = p_id;
$$;

-- Efface mon profil de conduite, puis le compte lui-même s'il ne sert à aucune autre appli du projet
create or replace function public.permis_supprimer() returns void
language plpgsql security definer set search_path = '' as $$
declare moi uuid := auth.uid(); sert boolean := false; t record;
begin
  if moi is null then return; end if;
  delete from public.permis_profils where id = moi;
  for t in
    select c.conrelid::regclass::text as rel, a.attname as col
    from pg_catalog.pg_constraint c join pg_catalog.pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    where c.contype = 'f' and c.confrelid = 'auth.users'::regclass and c.connamespace = 'public'::regnamespace
  loop
    execute format('select exists (select 1 from %s where %I = $1)', t.rel, t.col) into sert using moi;
    if sert then return; end if;
  end loop;
  delete from auth.users where id = moi;
end $$;

-- ===== Rouler ensemble : canal temps réel « permis-<compte de l'hôte> » =====
-- On entre chez soi ou chez un ami visible, et nulle part ailleurs : l'ami d'un ami reste dehors
create or replace function public.permis_canal(p_canal text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare moi uuid := auth.uid(); h uuid;
begin
  if moi is null or p_canal !~ '^permis-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then return false; end if;
  h := substr(p_canal, 8)::uuid;
  if h = moi then return exists (select 1 from public.permis_profils p where p.id = moi); end if;
  return exists (select 1 from public.permis_profils p where p.id = h and p.visible and public.permis_sont_amis(moi, h));
end $$;
drop policy if exists "permis recevoir" on realtime.messages;
drop policy if exists "permis envoyer" on realtime.messages;
create policy "permis recevoir" on realtime.messages for select to authenticated
  using (extension = 'broadcast' and (select public.permis_canal(realtime.topic())));
create policy "permis envoyer" on realtime.messages for insert to authenticated
  with check (extension = 'broadcast' and (select public.permis_canal(realtime.topic())));

revoke all on function public.permis_sont_amis(uuid, uuid), public.permis_moi(), public.permis_profil(text, jsonb, boolean), public.permis_sauver(jsonb),
  public.permis_ping(boolean, text, uuid), public.permis_inviter(text), public.permis_repondre(uuid, boolean), public.permis_retirer(uuid),
  public.permis_supprimer(), public.permis_canal(text), public.permis_fiche(jsonb, jsonb), public.permis_appeler(uuid, text), public.permis_invitation_vue(uuid) from public, anon, authenticated;
grant execute on function public.permis_moi(), public.permis_profil(text, jsonb, boolean), public.permis_sauver(jsonb),
  public.permis_ping(boolean, text, uuid), public.permis_inviter(text), public.permis_repondre(uuid, boolean), public.permis_retirer(uuid),
  public.permis_supprimer(), public.permis_canal(text), public.permis_fiche(jsonb, jsonb), public.permis_appeler(uuid, text), public.permis_invitation_vue(uuid) to authenticated;
notify pgrst, 'reload schema';
