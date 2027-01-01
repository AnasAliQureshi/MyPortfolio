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
| `src/components/work` | Project rows, the screenshot viewer and case-study diagrams. |
| `src/components/sections` | The other home page sections. |
| `src/app/work/[slug]` | Case-study pages, generated from `src/data/projects.ts`. |
| `src/app/actions/contact.ts` | Contact form: validation, spam checks and delivery. |

To add a case study, add an entry to `caseStudies`. Its page, social card and sitemap entry follow automatically.
Use 16:10 images at 1920 × 1200 in `public/work`, so nothing is cropped.

## The 3D model

The page starts with still images (`public/hero-model.webp` and `hero-model-layers.webp`) and switches to WebGL when the browser is idle.
It stays with the images when visitors prefer reduced motion or save data, on low-powered devices, when WebGL
would run in software, or if the frame rate drops. If you change the model, export new stills as well.

## Accuracy

Project facts come from the resume, the repositories and the live products. Screenshots are real. Those of the
poultry ERP and the recovery tool were taken from local copies filled with invented data.
