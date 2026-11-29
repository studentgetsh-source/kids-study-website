# BrightSteps — Kids Study Website

A responsive Grade 1–8 student learning platform prototype. The dashboard is the entry point; curriculum is organized as **grade → subject → chapter → section → one guided study session**.

## Current milestone

### Student dashboard
- Grade selector for Grades 1–8
- Student XP and level display
- Responsive dashboard layout
- Demo progress stored in the browser

### Integrated course prototype: Grade 3 Environmental Science
The first course combines two supplied Amharic HTML learning materials into a single section-based learning flow:

1. **Read** — guided section reading and key terms
2. **Recall** — flashcards with tap-to-reveal answers and examples
3. **Play** — a short interactive matching mission, with the source chapter game's title and description shown as context
4. **Quiz** — section questions, hints, immediate feedback, and explanations
5. **Finish** — score summary, review of missed ideas, progress completion, and XP

The course contains five chapters and fifteen textbook-section sessions. Section reading is taken from the detailed lesson source. Flashcards and quiz questions from the companion source are mapped to relevant sections; where a section had no directly corresponding activity, a small clearly marked supplemental card/question was written from that section's supplied reading. Chapter-level material that does not fit a particular section is retained in the curriculum data as bonus review material.

The bespoke chapter games in the source HTML are not yet ported as five separate game implementations. The current prototype uses a reusable matching mission within each session and displays the original chapter game information as context. This is deliberate for the first integrated review; the original game mechanics can be migrated in a later pass.

### Progress and storage
- Grade 3 Environmental Science session completion is saved in browser localStorage.
- Completing a session awards 25 XP to the dashboard.
- Dashboard XP and course completion are demo-local and are not synchronized across devices or student accounts.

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

Deploy the `feature/student-dashboard` branch to preview this milestone.

## Next development steps

1. Review the dashboard and the Grade 3 Environmental Science study flow.
2. Check the section-to-card and section-to-quiz mapping for curriculum accuracy.
3. Port the five bespoke chapter games from the source HTML into reusable activity components.
4. Surface the retained chapter-level bonus review items in the learner interface.
5. Add the remaining grades, subjects, and textbook-based content.
6. Define student profiles and synchronized progress when the account model is ready.
