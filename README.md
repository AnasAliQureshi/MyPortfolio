# Anas Ali Qureshi: portfolio

Personal site of Anas Ali Qureshi, full-stack software engineer, technical lead and project manager.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, React Three Fiber and Motion.

## Run it

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run typecheck`, `npm run lint`.

## Configuration

Copy `.env.example` to `.env.local`. Everything is optional for local work.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, for canonical URLs, sitemap and social cards. Falls back to Vercel’s production domain. |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Contact form delivery. Without them the form asks visitors to email instead. |
| `CONTACT_TO_EMAIL` | Where messages go. Defaults to the email in `src/data/profile.ts`. |
| `GITHUB_TOKEN` | Raises the GitHub rate limit and shows contributions for the last year. No scopes needed. |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data` | All content: profile, projects, career, expertise, process. Edit text here, not in components. |
| `src/components/hero` | The hero and its 3D model (`scene/`). |
| `src/components/work` | Project visuals and the shared project layout. |
| `src/components/sections` | The other home page sections. |
| `src/app/work/[slug]` | Case-study pages, generated from `src/data/projects.ts`. |
| `src/app/actions/contact.ts` | Contact form: validation, spam checks and delivery. |

To add a case study, add an entry to `caseStudies`. Its page, social card and sitemap entry follow automatically.
Give it a place on the home page in `src/components/sections/Work.tsx`.

## The 3D model

The page starts with a still image (`public/hero-model.webp`) and switches to WebGL when the browser is idle.
It stays with the image when visitors prefer reduced motion or save data, on low-powered devices, when WebGL
would run in software, or if the frame rate drops. If you change the model, export a new still image as well.

## Accuracy

Project facts come from the resume, the repositories and the live products. Screenshots are real. Those of the
poultry ERP and the recovery tool were taken from local copies filled with invented data.
