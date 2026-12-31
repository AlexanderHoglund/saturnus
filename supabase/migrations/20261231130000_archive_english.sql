-- Engelska versioner av arkivets texter. Tom kolumn = svenskan visas även på engelska sidan.
-- Titeln (title) översätts inte.

alter table public.archive_items
  add column date_text_en text,
  add column summary_en text,
  add column body_en text,
  add column program_en jsonb,
  add column links_en jsonb,
  add column credits_en text;
