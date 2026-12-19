# Beatrix Can Cook

An interactive cookbook for a teenager learning to cook her favourite dishes: a ladder of 5 recipes, a collection of what she's made, and shareable dish cards.

- **Product requirements:** [docs/PRD.md](docs/PRD.md)
- **App:** the `app/` folder. A static web app: no build step, no accounts, no server-side data.

## Run it locally

```sh
cd app
python3 -m http.server 8000
```

Then open http://localhost:8000 on a phone, tablet or computer on the same network.

## Put it on her tablet

Host the `app/` folder on any static host (for example GitHub Pages), open it in the tablet's browser, and choose **Add to Home Screen**.

Everything she logs (photos, ratings, notes) is stored only in that browser on that device.

## Editing recipes

All recipes are in `app/recipes.js`. Each step has `text`, `look` ("should look like") and `fix` ("if this happens").

## Publishing (GitHub Pages)

`.github/workflows/pages.yml` publishes the `app/` folder every time `main` changes. To turn it on once: **Settings → Pages → Source: GitHub Actions**.
