# VisionEngineering — website

Static business website (Macedonian + English) for VisionEngineering: websites, custom software, network cabling/LAN and IT service.

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html` — page content; Macedonian text is the default and lives here
- `script.js` — English translations, language switch, mobile menu, contact form
- `styles.css` — all styles
- `favicon.svg` — logo/icon

## Contact form

The site has no backend, so the form validates the input and opens the visitor's email app with a ready message to `visionengineeringsk@outlook.com`.

## Deploy (GitHub Pages)

1. Create a public repo (for example `visionengineering`) and push these files.
2. Repo → Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. The site will be at `https://<github-user>.github.io/<repo>/`.
