# GitHub Pages Deployment

1. Create a repository named `aquinas-english-learning-hub`.
2. Upload the project contents to the repository root.
3. Confirm `index.html` and `.nojekyll` are at the root.
4. In **Settings → Pages**, select **Deploy from a branch**.
5. Select `main` and `/(root)`, then save.
6. Wait for the deployment and use the published Pages URL.

This project is static and uses relative paths. Service-worker offline caching is enabled only on HTTPS or localhost. The first visit needs a connection to load the site; subsequent visits can use cached app files and content.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
