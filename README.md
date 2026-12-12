# V!BECARDZ website

A responsive React + Vite storefront with a private Supabase-authenticated admin dashboard. Customers can browse collections, genres and design images without logging in, choose a design-specific print option, and enquire through Instagram DM. No checkout or payment collection is included.

## 1. Requirements
- Node.js 20.19+ (or a current supported LTS release)
- Your existing Supabase project

## 2. Connect Supabase
1. Extract this ZIP.
2. In the project folder, copy `.env.example` to `.env`.
3. Open Supabase Dashboard → Project Settings → API Keys.
4. Set `VITE_SUPABASE_URL` to your Project URL (only the base URL, not `/rest/v1/`).
5. Set `VITE_SUPABASE_ANON_KEY` to the **Publishable key** (`sb_publishable_...`). Do not use a Secret key or `service_role` key.
6. Save `.env`.

The project expects the database tables and admin function/policies already created in the Supabase project:
- `collections`, `genres`, `designs`, `print_options`, `admin_users`
- `is_vibecardz_admin()`
- Public read policies for active catalogue records; admin-only write policies
- Storage bucket `vibecardz-images`, public read and admin-only upload/update/delete

The existing schema from the setup steps is compatible. Do not re-run the original SQL setup script if it has already succeeded; it may create duplicate policies.

## 3. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

To create the production build:
```bash
npm run build
```
The generated site is in `dist/`.

## 4. Admin access
- Open the site and select **Admin**.
- Sign in using the owner email/password already created in Supabase Authentication → Users.
- Only the user ID listed in `public.admin_users` should pass the admin write policies.
- Use the dashboard tabs to add collections, genres, designs and each design's print size/rate options.
- Design uploads are stored in the `vibecardz-images` bucket.

Forgot Password sends a Supabase reset email. In Supabase Authentication → URL Configuration, add your deployed site URL to the allowed redirect URLs after deployment.

## 5. Deploy free with Cloudflare Pages
1. Create a GitHub repository and upload the extracted project files (including `package.json`, `src/`, `index.html`, and `vite.config.js`). Keep `.env` private; do not upload it.
2. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Choose the repository.
4. Framework preset: **Vite**. Build command: `npm run build`. Build output directory: `dist`.
5. Add environment variables in the Cloudflare Pages project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Deploy. Cloudflare provides a free `*.pages.dev` address. A custom domain is optional and can be connected later.
7. Add the final `https://YOUR-SITE.pages.dev` URL to Supabase Authentication → URL Configuration → Site URL and Redirect URLs.

## 6. Important notes
- The Supabase Publishable key is intended for browser use; Row Level Security is what protects data. Never put a Supabase Secret key or `service_role` key in frontend code or environment variables prefixed with `VITE_`.
- The admin panel relies on the existing `is_vibecardz_admin()` function and RLS policies. If login succeeds but admin changes are rejected, verify the signed-in user's UUID exists in `public.admin_users` and that the table/storage policies from your original setup are present.
- Rewards is intentionally a “Coming Soon” placeholder.
- Customer accounts, online payments, shipping, product-name catalogues and checkout are intentionally not included.
- The brand logo image is not embedded in this source package yet; the header uses a typographic V! mark as a temporary brand mark. Replace it with the official logo asset when available.
