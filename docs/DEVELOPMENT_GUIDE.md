# Development Guide

- `index.html`: single-page application shell.
- `css/style.css`: responsive layout, light/dark themes and components.
- `js/storage.js`: LocalStorage persistence, export/import, XP and streaks.
- `js/quiz-engine.js`: randomized quiz sessions and scoring.
- `js/app.js`: navigation, rendering, lesson views, search, quizzes and progress.
- `data/*.json`: editable educational content.
- `sw.js`: static asset cache for repeat offline visits.

Keep content data separate from rendering logic. Use stable unique IDs. Validate JSON after edits. Never store credentials or sensitive student information in LocalStorage.
