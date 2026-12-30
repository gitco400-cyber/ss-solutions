begin;

alter table public.projects
  add column if not exists project_url text
  check (project_url is null or (
    char_length(project_url) <= 2048
    and project_url ~* '^https?://'
  ));

insert into public.projects (
  title, category, description, type, tags, project_url,
  is_published, is_demo, sort_order
)
select
  'PDF Studio Pro — Web',
  'Web-based PDF software',
  'A browser-based PDF workspace developed by SS Solutions for viewing, annotating, organizing, and converting PDF documents.',
  'pdf-web',
  array['Web Application', 'PDF Tools', 'Document Conversion'],
  null,
  true,
  false,
  2
where not exists (
  select 1
  from public.projects
  where lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g')) = 'pdf-studio-pro-web'
);

commit;
