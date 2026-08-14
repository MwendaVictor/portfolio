# Victor Mwenda — Portfolio

A dark, blue/green full-stack developer portfolio built with Next.js (App Router) + TypeScript + Tailwind CSS. Includes a working contact form, a project-request form, an auto-reply email flow, and local SQLite storage for submissions.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

Almost everything on the site — name, bio, experience, education, skills + percentages, projects, achievements, testimonials, blog posts, and FAQs — comes from one file:

```
src/data/content.ts
```

Edit it and the site (and the generated resume PDF) update together.

**Two things are placeholders and worth replacing:**
- `testimonials` and `blogPosts` in `content.ts` are marked `isPlaceholder: true` — swap them for real quotes/posts (or remove entries) before publishing.
- `public/images/profile.svg` is a generated "VM" avatar placeholder. Drop a real photo in as `public/images/profile.png` (or `.jpg`) and update `personal.avatar` in `content.ts` to match.

## Resume PDF

`public/resume.pdf` is generated from `src/data/content.ts`, so it always matches the on-site content. Regenerate it after editing content with:

```bash
npm run generate-resume
```

## Contact form + project requests (email & database)

Form submissions are handled by two API routes:

- `POST /api/contact` — quick message form
- `POST /api/project-request` — the "request a project" form

Both:
1. Save the submission to a local SQLite database at `data/app.db` (auto-created, git-ignored).
2. Send you (the owner) a notification email with the submission details.
3. Send the sender an automated confirmation email addressed by their first name.

### Enabling email

Emails are sent via Gmail through Nodemailer. Without credentials, the site still works — submissions are saved to SQLite, email sending is just skipped (a warning is logged).

To enable it:

1. Copy `.env.example` to `.env.local`.
2. Turn on 2-Step Verification on the sending Gmail account, then create an App Password: https://myaccount.google.com/apppasswords
3. Fill in `.env.local`:
   ```
   GMAIL_USER=mwendavictor505@gmail.com
   GMAIL_APP_PASSWORD=your-16-character-app-password
   OWNER_EMAIL=mwendavictor505@gmail.com
   ```
4. Restart `npm run dev`.

`.env.local` is git-ignored — never commit real credentials.

### Viewing saved submissions

`data/app.db` is a plain SQLite file. Open it with any SQLite browser (e.g. [DB Browser for SQLite](https://sqlitebrowser.org/)), or query it from Node:

```bash
node -e "const db=require('better-sqlite3')('data/app.db'); console.log(db.prepare('SELECT * FROM contacts').all()); console.log(db.prepare('SELECT * FROM project_requests').all());"
```

## QR code

The QR code in the Contact section is generated live (via `qrcode.react`) rather than a static image, so it's always scannable. It currently points at your GitHub profile — change the target by editing `personal.qrValue` in `src/data/content.ts` (e.g. to your deployed site URL once you have one).

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4
- **Icons:** lucide-react (+ hand-rolled brand glyphs in `src/components/icons/BrandIcons.tsx`, since lucide dropped logo icons)
- **Email:** Nodemailer (Gmail)
- **Database:** SQLite via better-sqlite3
- **PDF:** pdfkit (resume generation script)

## Deploying

The frontend + API routes deploy as one unit (e.g. Vercel). Two things to set up on your host:

1. Environment variables (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `OWNER_EMAIL`).
2. Persistent storage for `data/app.db` — most serverless hosts (Vercel included) don't persist the filesystem between deploys/requests. For production use, either mount a persistent volume/disk, or swap `src/lib/db.ts` for a hosted database (e.g. Turso/libSQL, which is SQLite-compatible).
