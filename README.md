# collet-dev.github.io

Static website and interactive Tier 1 contract mocks for **[Collet](https://collet-dev.github.io/)**.

## Local preview

```bash
python3 tools/check.py
python3 -m http.server --directory . 8000
```

## Deployment

Pushing to `main` runs `tools/check.py` and deploys directly to GitHub Pages via `.github/workflows/pages.yml`.
