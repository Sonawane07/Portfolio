# Darshan Portfolio (3-page)

A simple, recruiter-friendly portfolio with one unified narrative (software engineering plus AI/ML) and clean, fast pages.

## Pages
- **Home** (`/`): hero, about + education, skills, work experience, featured projects, contact
- **Projects** (`/projects`): full project list, filterable by tag
- **Resume** (`/resume`): both resume PDFs, summary, quick metrics, experience, and education

## Tech
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Customize
Edit `lib/content.ts` to update the site's copy and data:
- `SITE`: name, email, links, location
- `HERO`: headline, summary, skill chips
- `RESUMES`: resume PDF labels and paths
- `EXPERIENCE`: work history
- `PROJECTS`: project cards and the tags used to filter `/projects`
- `EDUCATION`: schools and coursework
- `ABOUT`: about-me paragraphs
- `CONTACT`: contact blurb
- `SKILL_CATEGORIES`: skills grouped by category

## Resume PDFs
Place your PDFs in `public/`:
- `public/resume-sde.pdf`
- `public/resume-aiml.pdf`

## Deploy
Deploy to Vercel. Make sure the PDFs are included in `public/`.
