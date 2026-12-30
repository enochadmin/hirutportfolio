# Supabase admin setup

The admin page uses Supabase Auth for sign-in, Postgres Row Level Security (RLS) for project edits, and Supabase Storage for gallery uploads. The browser uses only the project's publishable/anon key. Never put a Supabase secret or `service_role` key in this React app.

## 1. Create the Supabase project

1. Create a Supabase project and save its database password somewhere private.
2. In **Project Settings → API**, copy the Project URL and the publishable key (older projects may label this the `anon` key).
3. Create one admin user in **Authentication → Users** using your own email. Do not enable public sign-ups for this portfolio.

## 2. Create the storage bucket

1. Open **Storage** and create a bucket named `portfolio-images`.
2. Set the bucket to **Public** so visitors can display the gallery images.
3. Set the file size limit to 10 MB and allow `image/jpeg`, `image/png`, `image/webp`, and `image/avif`.
4. Do not add a permissive upload policy. The SQL file creates upload/update/delete policies for the allowlisted admin only.

## 3. Create the tables and access policies

1. Open **SQL Editor** in Supabase.
2. Run the contents of `supabase/schema.sql`.
3. Add your admin user to the private allowlist. Replace the email with the exact address used in Supabase Auth:

```sql
insert into public.portfolio_admins (user_id)
select id from auth.users where email = 'you@example.com'
on conflict (user_id) do nothing;
```

The app checks the allowlist before showing project editing controls. RLS also enforces the same rule on every write.

## 4. Configure local development

1. Copy `.env.example` to `.env.local`.
2. Set `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY` from Project Settings → API.
3. Set `REACT_APP_CONTACT_EMAIL` to the real inbox that should receive portfolio inquiries. Add phone and location only if you want them shown.
4. Restart `npm start` after changing environment variables.
5. Open `/admin/login`, sign in with the Supabase user, then choose **Import current galleries** once. This copies the existing project titles, descriptions, and image paths into Supabase.

## 5. Configure Vercel

In **Project Settings → Environment Variables**, add the same `REACT_APP_*` values for Production and Preview as needed. Redeploy after changing environment variables. Only the Supabase URL and publishable/anon key belong in the browser build; never add a secret or service-role key.

## 6. Verify access

1. Sign in at `/admin/login` with the allowlisted account.
2. Edit one project and save it; confirm the public Portfolio and project detail pages show the change.
3. Upload one image; confirm it appears in the gallery and in the public project page.
4. Sign out and confirm project writes are unavailable.
5. Check that a second, non-allowlisted account cannot write project rows or upload files.

Uploaded files are stored with unique names and are not automatically removed when a gallery image is replaced. Review Storage periodically if you later add image deletion.
