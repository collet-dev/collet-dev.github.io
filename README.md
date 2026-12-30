# collet-dev.github.io

Product site and live Sanzo Wada `CellGrid` look-plates for **[Collet](https://collet-dev.github.io/)** (`gauge`, `seam`, `stride`).

Deep formalization, Lean 4 calculi, and Tauten verification docs live in the **[Collet Wiki](https://github.com/collet-dev/collet/wiki)**.

## Local validation & preview

```bash
python3 tools/check.py
node --check assets/site.js assets/plates/*.js
python3 -m http.server --directory . 8000
```

## Deployment

Pushing to `main` runs `tools/check.py` and deploys directly to GitHub Pages via `.github/workflows/pages.yml`.
