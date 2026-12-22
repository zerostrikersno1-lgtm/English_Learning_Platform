# Aquinas English Learning Hub

A mobile-friendly, static English learning and examination-preparation application for Diploma in English students.

## Run locally
1. Extract the ZIP.
2. Open a terminal in the extracted folder.
3. Run `python -m http.server 8000` (Python is only used as a local file server; it is not needed on GitHub Pages).
4. Visit `http://localhost:8000`.

Opening `index.html` directly with `file://` may prevent JSON files from loading because browsers restrict local fetch requests.

## Features in this build
- Dashboard with real activity-derived lesson, quiz, XP and streak statistics.
- Grammar learning centre with 20 structured topics.
- Sentence transformation module with 23 patterns, including notebook-derived command/request, affirmative/interrogative and negative conversion patterns.
- Reading centre with visible-source excerpts and practice questions.
- Literature and poetry study guides for titles found in visible scans.
- Vocabulary and classical allusion reference.
- Writing frameworks, templates and checklists.
- Past-paper source index.
- Randomized MCQ practice, difficulty/topic filters, countdown timer, scoring and explanations.
- Local progress, bookmarks, XP, streaks, import/export and reset.
- Responsive light/dark interface.

## Data provenance
The scanned PDFs are the primary source references. Entries labelled `past-paper-derived` are transcribed or summarized from visible scan pages. `model-practice` and `supplementary` content is newly authored for learning and is not an official Aquinas answer key. Literature interpretations are study-guide notes, not official marking schemes.

**Source processing limitation:** the supplied files are image-based scans (50 pages each for 11111–66666, 26 pages for 77777, and 15 pages in the handwritten-notes PDF). The initial visible-page inventory and selective OCR were used to seed this release. A complete, page-by-page transcription and verification of every page has not yet been completed. Do not treat this release as a complete digitization of all uploaded documents. The source index identifies known paper sets and visible page ranges; unclear material must be checked against the original scan before publication.

## Add a grammar lesson
Edit `data/grammar.json` and add an object with a unique `id`, `title`, `objective`, `explanation`, `examples`, `commonMistakes`, `difficulty`, and `sourceType`. Keep valid JSON.

## Add a quiz question
Add an object to `data/quizzes.json` with a unique ID, topic, type `mcq`, question, options, zero-based `answer` index, explanation, difficulty and sourceType. Do not label generated questions as original past-paper questions.

## Add a reading passage or poem
Update `data/comprehension.json` or `data/literature.json`. Include source filename, page reference, provenance and answer status. Mark uncertain OCR as requiring review.

## Progress and privacy
Progress is stored in the browser's LocalStorage. No account, analytics service or backend is used. Export a JSON backup before clearing browser data. Import validates the basic schema. A reset cannot be undone.

## GitHub Pages deployment
1. Create a GitHub repository (for example `aquinas-english-learning-hub`).
2. Upload the contents of this folder to the repository root. Keep `index.html` at the root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment and open the published URL.

The site uses relative asset/data paths and includes `.nojekyll`. GitHub Pages publishes static files; no backend is required. GitHub's documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Known limitations in this release
- The supplied scan set has not been fully transcribed page-by-page; some source question sections remain indexed but not yet interactive.
- The passage text in this release is a readable excerpt or study summary where only partial scan text was available.
- Some literature author attributions are explicitly marked unidentified where the visible scan does not establish them.
- Written-response scoring is deliberately self-assessment/model-answer comparison, not automatic definitive grading.
- Sinhala reveal is a preference toggle placeholder in this release; full professionally reviewed Sinhala translations are not yet populated.
- The current question bank is a starter bank, not a 2,000-question claim.
- The timed mode currently runs MCQ sessions; full past-paper simulation will require verified complete paper transcriptions.
