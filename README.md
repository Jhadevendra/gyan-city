# ICGCET®-2027 website
React 18, TypeScript, Vite, Tailwind CSS, React Router v6, Framer Motion, Lucide.

## Run
    npm install
    npm run dev           # local development
    npm run build         # production site (green theme) in dist/
    npm run build:blue    # blue theme, also in dist/
    npm start             # serves dist/ with the committee admin (see SETUP.md)
    npm run build:single  # one-file preview; build:single-blue for blue

For the TPC admin panel, host with Node (`npm start`); see SETUP.md. `dist/` alone also works on a static host. SPA rewrites for Netlify and Vercel are included;
on Apache or Nginx, send unknown paths to index.html.

## Photos
The illustrations are placeholders. Put your files in `public/photos/` and set their paths in
`photos` (end of `src/data/icgcetData.ts`). Add speaker portraits in the admin panel (`/admin`).
Rebuild with `npm run build`. Colours for both themes are in `src/styles/globals.css`.

## Editing
Most content is in `src/data/icgcetData.ts`. Also hardcoded: dates in `HeroSection.tsx`,
`HomePage.tsx`, `Sections.tsx`, `AttendPage.tsx` and `RegistrationPricing.tsx`; sponsor tiers in
`SponsorsPage.tsx`; policies in `LegalPages.tsx`.

## Confirm before going live
- Bank account name (GYANCITY KNOWLEDGE AND INNOVATION PVT LTD) differs from the organiser name.
- Early bird ends 10 February, but "Regular registration" is listed as 15 February.
- Journals: "will be submitted to" (call for papers) vs "publication in" (registration inclusions).
- Prof Chowdhry: Mehran University (keynotes) vs Lakehead University (committee).
- Agenda is a draft outline; add real times, rooms and chairs.
- Sponsor tiers, privacy policy and code of conduct are drafts written for this site.
- Visa text follows immigration.gov.np; the supplied text mentioned a pre-approved letter.
- No fee was supplied for Presenter; no hotel recommendations were supplied.
- EasyChair, template and copyright-form buttons open the official icgcet.org pages. If this site
  replaces icgcet.org, those pages, the keynote bios and the schedule PDF need direct links instead.
