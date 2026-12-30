# Hirut Habtewold Portfolio

A React portfolio for selected architectural work. It uses React Router for page navigation, Tailwind CSS for styling, and Framer Motion for transitions.

## Run locally

```bash
npm install
npm start
```

The development server opens at `http://localhost:3000`.

## Production build

```bash
npm run build
```

Create React App writes the deployable static site to `build/`.

## Deploy to Vercel

Import this repository in Vercel and use these project settings:

- Framework preset: Create React App
- Build command: `npm run build`
- Output directory: `build`
- Install command: `npm install` (Vercel can also detect this automatically)

`vercel.json` sends client-side routes back to `index.html`, so direct visits and refreshes on portfolio detail URLs work.

## Update portfolio content

- Project names, descriptions, routes, and image collections are in `src/data/projects.js`.
- Video entries are in `src/data/videos.js`.
- Shared image imports are in `src/assets/images/index.js`.
- Page copy lives in `src/pages/`.

Optimize images before adding them. Gallery images are lazy-loaded, and the largest source assets currently use WebP.

## Contact and administration

The Contact page opens the visitor's email app with a prepared message. Set `REACT_APP_CONTACT_EMAIL` before publishing so the form has a real recipient. Optional phone and location details use `REACT_APP_CONTACT_PHONE` and `REACT_APP_CONTACT_LOCATION`.

The `/admin/login` page uses Supabase Auth and protected database/storage policies. Copy `.env.example` to `.env.local` for local development, then follow [the Supabase admin setup guide](docs/supabase-admin-setup.md) to create the project, tables, storage bucket, and allowlisted admin account. The admin route cannot edit data until Supabase is configured.

## Notes

Create React App is the current build tool. React has deprecated Create React App for new projects; this portfolio can be deployed as-is, with a future move to Vite or a React framework as a maintenance option.
