# Atilak Modetad, portfolio site

Live: <https://atilak-resume.vercel.app>

A home page and four project pages, built as a static Next.js site. The pictures of the temples are renders of real laser scans.

## Structure

```
app/          home page, /work/[slug] project pages, global styles, share image
components/   Figures (charts and pictures per project)
content/      profile.ts holds all text, links and numbers
public/       résumé PDF, project pictures
```

Next.js 16 (App Router), React 19, TypeScript, CSS Modules, no other runtime dependencies. Every page is static.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
npm run lint
```

## Edit the content

Change `content/profile.ts` and the résumé PDF together, so both say the same thing. A new project needs an entry there and its pictures in `components/Figures.tsx`.

## Pictures

The temple renders belong to the KMUTT heritage project and are not covered by any licence here.
