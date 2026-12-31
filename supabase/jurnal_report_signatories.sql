-- Pengaturan nama pengurus untuk laporan kas bulanan.
ALTER TABLE public.infaq_settings
ADD COLUMN IF NOT EXISTS jurnal_report_signatories jsonb NOT NULL DEFAULT '{"chair":"","treasurer":"","deputyTreasurer":"","secretary":"","deputySecretary":""}'::jsonb,
ADD COLUMN IF NOT EXISTS brand_logo_data_url text NOT NULL DEFAULT '';
