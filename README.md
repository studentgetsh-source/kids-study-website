# BrightSteps — Kids Study Website

A responsive, gamified student dashboard for a future Grade 1–8 learning platform.

## Current milestone

This first interface milestone includes:

- Grade selector for Grades 1–8
- Placeholder subject cards for each selected grade
- Student XP and level display
- A daily interactive multiple-choice challenge
- Weekly learning goal preview
- Achievement collection preview
- Responsive desktop, tablet, and mobile layouts
- Local browser persistence for the demo XP, selected grade, and challenge completion

The student name, grade content, subject names, lesson library, progress totals, and achievements are demonstration placeholders. Replace them as the curriculum and student-account requirements are defined.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Netlify

The repository includes `netlify.toml` with:

- Build command: `npm run build`
- Publish directory: `dist`

Connect this repository to Netlify and deploy the `feature/student-dashboard` branch to preview this milestone, or merge it into `main` when ready.

## Next development steps

1. Review the dashboard layout and visual direction.
2. Confirm the grade and subject navigation.
3. Add the real subject list and textbook-based content.
4. Build the reusable chapter → section learning experience.
5. Add student profiles and synchronized progress when the account model is defined.
