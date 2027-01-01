# collet-dev.github.io

Product site for **[Collet](https://collet-dev.github.io/)**: the ownership rule, the tool set, and live `CellGrid` look-plates for `gauge`, `seam`, `stride` and `reel`.

| File | Holds |
| :--- | :--- |
| `index.html` | Home: the rule, the plates, the set by surface class, status, install |
| `ownership.html` | The ownership levels, what left the set, and what would change the rule |
| `assets/plates/gauge-plates.js` | `gauge` reference plates, copied from `tests/plates/gauge/` in the Collet repository |
| `basis.html` | Redirect to the wiki, for old links |

Versions, counts and shipped status come from the [Collet README](https://github.com/collet-dev/collet/blob/main/README.md). Anything accepted but not built is labelled as such.

Deep formalization, Lean 4 calculi, and Tauten verification docs live in the **[Collet Wiki](https://github.com/collet-dev/collet/wiki)**.

## Local validation & preview

```bash
python3 tools/check.py
node --check assets/site.js assets/plates/*.js
python3 -m http.server --directory . 8000
```

## Deployment

Pushing to `main` runs `tools/check.py` and deploys directly to GitHub Pages via `.github/workflows/pages.yml`.
