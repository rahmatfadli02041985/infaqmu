-- Jalankan sekali di Supabase SQL Editor agar perubahan tabel aplikasi
-- dan data modul lokal dapat disimpan bersama serta disiarkan ke browser.
alter table public.infaq_settings
    add column if not exists member_pin text,
    add column if not exists show_feed_for_viewer boolean,
    add column if not exists show_quick_login boolean,
    add column if not exists login_layout text,
    add column if not exists wa_reports_data jsonb,
    add column if not exists takziah_data jsonb,
    add column if not exists jurnal_kas_data jsonb,
    add column if not exists jurnal_kas_categories jsonb,
    add column if not exists activity_logs_data jsonb,
    add column if not exists suggestions_data jsonb;

-- Tambah masukan secara atomik agar kiriman bersamaan tidak saling menimpa.
create or replace function public.submit_app_suggestion(
    p_name text,
    p_category text,
    p_message text,
    p_device jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    v_existing jsonb;
    v_recent jsonb;
    v_entry jsonb;
    v_headers jsonb := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
    v_message text := btrim(coalesce(p_message, ''));
    v_category text := btrim(coalesce(p_category, ''));
    v_ip text := nullif(btrim(split_part(coalesce(v_headers->>'x-forwarded-for', v_headers->>'cf-connecting-ip', ''), ',', 1)), '');
    v_device jsonb := case when jsonb_typeof(p_device) = 'object' then p_device else '{}'::jsonb end;
begin
    if char_length(v_message) < 5 or char_length(v_message) > 1500 then
        raise exception 'Pesan harus berisi 5 sampai 1500 karakter.';
    end if;
    if v_category not in ('Saran', 'Laporan Kendala', 'Ide Fitur', 'Lainnya') then
        raise exception 'Jenis masukan tidak valid.';
    end if;

    select coalesce(suggestions_data, '[]'::jsonb)
      into v_existing
      from public.infaq_settings
     where id = 1
     for update;
    if not found then
        raise exception 'Pengaturan aplikasi belum tersedia.';
    end if;
    if jsonb_typeof(v_existing) <> 'array' then
        v_existing := '[]'::jsonb;
    end if;

    select coalesce(jsonb_agg(item order by ordinality), '[]'::jsonb)
      into v_recent
      from (
          select value as item, ordinality
            from jsonb_array_elements(v_existing) with ordinality
           order by ordinality desc
           limit 499
      ) recent;

    v_entry := jsonb_build_object(
        'id', gen_random_uuid()::text,
        'name', left(btrim(coalesce(p_name, '')), 80),
        'category', v_category,
        'message', v_message,
        'createdAt', now(),
        'status', 'baru',
        'ip', left(coalesce(v_ip, ''), 120),
        'device', jsonb_build_object(
            'brand', left(btrim(coalesce(v_device->>'brand', '')), 60),
            'model', left(btrim(coalesce(v_device->>'model', '')), 100),
            'os', left(btrim(coalesce(v_device->>'os', '')), 80),
            'browser', left(btrim(coalesce(v_device->>'browser', '')), 80),
            'label', left(btrim(coalesce(v_device->>'label', '')), 120)
        )
    );

    update public.infaq_settings
       set suggestions_data = v_recent || jsonb_build_array(v_entry)
     where id = 1;

    return v_entry;
end;
$$;

revoke all on function public.submit_app_suggestion(text, text, text, jsonb) from public;
grant execute on function public.submit_app_suggestion(text, text, text, jsonb) to anon, authenticated;

-- Kompatibilitas untuk klien lama yang belum mengirim metadata perangkat.
create or replace function public.submit_app_suggestion(p_name text, p_category text, p_message text)
returns jsonb
language sql
security definer
set search_path = public, pg_temp
as $$
    select public.submit_app_suggestion(p_name, p_category, p_message, '{}'::jsonb);
$$;

revoke all on function public.submit_app_suggestion(text, text, text) from public;
grant execute on function public.submit_app_suggestion(text, text, text) to anon, authenticated;

-- Segarkan cache PostgREST setelah kolom dan endpoint RPC tersedia.
notify pgrst, 'reload schema';

do $$
begin
    if not exists (
        select 1
        from pg_publication
        where pubname = 'supabase_realtime'
    ) then
        execute 'create publication supabase_realtime';
    end if;

    if not exists (
        select 1
        from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'infaq_transactions'
    ) then
        execute 'alter publication supabase_realtime add table public.infaq_transactions';
    end if;

    if not exists (
        select 1
        from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'infaq_settings'
    ) then
        execute 'alter publication supabase_realtime add table public.infaq_settings';
    end if;
end
$$;
