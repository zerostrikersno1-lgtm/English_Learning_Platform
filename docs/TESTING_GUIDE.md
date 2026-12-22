# Testing Guide

Run the static checks with `python tests/smoke_test.py` from the project root. For browser testing, serve the folder with `python -m http.server 8000` and test the user journeys below.

## Manual journeys
1. Open Dashboard; all statistics should begin at zero.
2. Open Grammar Centre, open a lesson and mark it complete; XP and completion should update.
3. Bookmark a lesson and check the star state.
4. Start a quiz, answer questions, finish and review explanations.
5. Refresh the page; LocalStorage progress should remain.
6. Export progress JSON, reset, then import the backup.
7. Toggle dark mode and resize to mobile width.
8. Open every centre and check that its content loads.

A smoke test does not replace browser-based accessibility, device, offline and end-to-end testing.
