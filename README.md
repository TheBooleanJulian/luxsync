<div align="center">

# LuxSync (v1)

**Client photo galleries on Backblaze B2 + Supabase, with PIN-protected galleries, per-client pages, favourites and an admin panel.**

![Next.js](https://img.shields.io/badge/-Next.js-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/-Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/-Supabase-3FCF8E?logo=supabase&logoColor=white)

</div>

> **Archived (December 2026).** Superseded by [luxsync-v3](https://github.com/TheBooleanJulian/luxsync-v3)
> ([luxsync-v3.thebooleanjulian.dev](https://luxsync-v3.thebooleanjulian.dev)). This repository is read-only, and the original
> Supabase project and B2 bucket are gone.
> **Demo:** [luxsync-v1.thebooleanjulian.dev](https://luxsync-v1.thebooleanjulian.dev). It is a static build of this app with
> sample photos. The PIN for the protected gallery is `2468`, and `/admin` accepts any password.

---

## What it does

A photographer uploads shoots to a B2 bucket in `[YYYY-MM-DD] [Project Title]/[client handle]/` folders. LuxSync syncs that
structure into Supabase (galleries, photos, users) and serves:

- **Gallery pages** (`/gallery/<folder>`): masonry grid, full-screen viewer, single-photo and whole-gallery ZIP download,
  optional 4-digit PIN.
- **Client pages** (`/<handle>`): every photo tagged to one client, grouped by gallery.
- **Favourites**: clients heart photos and copy the filenames to send back for editing (stored in `localStorage`).
- **Admin panel** (`/admin`, password): upload, move, rename and delete files in B2; edit gallery titles; re-sync metadata;
  debug and log views.
- Open Graph metadata per gallery for link previews.

## Screenshots

| Galleries | Gallery |
|---|---|
| ![Gallery list](docs/screenshots/01-galleries.png) | ![Gallery grid](docs/screenshots/02-gallery.png) |
| **Photo viewer** | **PIN-protected gallery** |
| ![Photo modal](docs/screenshots/03-photo-modal.png) | ![PIN gate](docs/screenshots/04-pin-gate.png) |
| **Client page** | **Admin: file browser** |
| ![Client page](docs/screenshots/05-user-page.png) | ![Admin dashboard](docs/screenshots/06-admin.png) |

## Tech stack

| Layer | Choice |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| UI | react-responsive-masonry, framer-motion, JSZip |
| Data | Supabase (PostgreSQL): `users`, `galleries`, `photos` |
| Storage | Backblaze B2 via the S3 API (`@aws-sdk/client-s3`) |
| Hosting (while live) | Vercel (`luxsync.vercel.app`) |

## Run it

Demo mode, with no credentials:

```bash
npm install
npm run build:demo     # static export with sample data -> out/
npx serve out          # or any static file server
```

`npm run build:demo` sets `NEXT_PUBLIC_DEMO_MODE=1`. In that mode:

- `next.config.ts` switches to `output: 'export'`.
- Only `.tsx` files count as routes, so the API handlers and middleware are left out.
- The Supabase helpers return the records in [`src/demo/data.ts`](src/demo/data.ts).
- [`src/demo/DemoFetchShim.tsx`](src/demo/DemoFetchShim.tsx) answers the browser's `/api/*` calls. Writes are refused.

Full app (needs a Supabase project and a B2 bucket):

```bash
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project (reads) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side writes during sync and admin actions |
| `B2_APPLICATION_KEY_ID`, `B2_APPLICATION_KEY`, `B2_BUCKET_NAME`, `B2_ENDPOINT` | B2 S3 credentials |
| `B2_BASE_PATH`, `B2_PUBLIC_URL` | Root folder in the bucket and its public URL prefix |
| `ADMIN_PASSWORD` | Password for `/admin` |

## Database schema

| Table | Columns |
|---|---|
| `users` | `id`, `handle`, `display_name`, `instagram?` |
| `galleries` | `id`, `title`, `event_date`, `folder_name`, `cover_image_url`, `access_pin?`, `created_at` |
| `photos` | `id`, `gallery_id`, `user_tag_id?`, `b2_file_key`, `public_url`, `optimized_url?`, `width`, `height` |

## Project structure

```
src/
|-- app/
|   |-- page.tsx, galleries/          # gallery listings
|   |-- gallery/[galleryId]/          # gallery page + PIN gate
|   |-- [userId]/                     # client page
|   |-- admin/                        # admin panel, db-debug, logs
|   |-- status/                       # health page
|   `-- api/                          # route handlers (Supabase + B2)
|-- components/                       # masonry grid, photo modal, favourites, admin widgets
|-- demo/                             # sample data + fetch shim for the archived demo
`-- utils/                            # supabase, b2, sync, image helpers
```

## Repair notes (December 2026)

- Next.js 16 passes route `params` as a Promise. The gallery and client pages read `params.galleryId` directly, which is
  `undefined` on Next 16, so every gallery and client page failed. They now `await params`.
- `/galleries` attached an `onClick` handler in a server component, which throws at render. It now uses a link.
- Two type errors broke `next build`: a `Buffer` response body and an `EventTarget` without `parentElement`.
- In dark mode the white gallery cards inherited light text, so their titles were invisible.
- Added the demo build and the archive site.

## Changelog

- **2026-12-22**: Fixed the Next 16 `params` handling, the server-component `onClick`, build type errors and dark-mode
  contrast. Added the static demo, screenshots and the archive site. Archived.
- **2026-01**: PIN-protected galleries, client pages, favourites, admin panel and metadata sync on B2 + Supabase.

---

<div align="center">
<sub>Built by <a href="https://github.com/TheBooleanJulian">@TheBooleanJulian</a></sub>
</div>
