<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Neon Velocity

A Vite/React game ready for GitHub Pages. It needs no server or API key.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Deploy to GitHub Pages

1. Upload the project files to a GitHub repository.
2. Open **Settings → Pages** and choose **GitHub Actions** as the source.
3. Push to `main`; the included workflow builds and deploys the game.

Do not add a second static Pages workflow such as `static.yml`: it would publish
the unbuilt source files instead of the game.
