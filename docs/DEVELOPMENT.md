# Development Guide — `vupham2k7.github.io`

This guide covers local previewing, updating showcased projects, managing screenshots, and deploying changes to GitHub Pages.

## Prerequisites

No build toolchain is required. To preview locally over HTTP (recommended over `file://`), use any static file server:

- **Python 3** (`python -m http.server`)
- **Node.js** (`npx serve .`)
- **VS Code Live Server** extension

## Local Preview

```powershell
git clone https://github.com/vupham2k7/vupham2k7.github.io.git
cd vupham2k7.github.io

# Serve locally on port 8080
python -m http.server 8080
```

Visit `http://localhost:8080` and verify:
1. Both **Dark** and **Light** modes render cleanly via the top-right theme toggle.
2. Refreshing the page preserves your chosen theme without a flash of the opposite theme.
3. Clicking each project tab and pressing `ArrowUp`, `ArrowDown`, `Home`, and `End` updates the preview panel and image.
4. Mobile viewport (`~375px` width) stacks cleanly with no horizontal overflow.

## Common Maintenance Tasks

### Adding a New Software Project

1. Add a dark and light screenshot pair into `assets/`:
   - `assets/<slug>-dark.png`
   - `assets/<slug>-light.png`
2. Add a new `<button type="button" role="tab" class="project-tab" ...>` inside `.project-list` in `index.html` with all required `data-*` attributes (`data-id`, `data-name`, `data-summary`, `data-metrics`, `data-dark`, `data-light`, `data-width`, `data-height`, `data-alt`, `data-page`, `data-repo`).
3. Optionally add a footer link in `.footer-links` inside `index.html`.
4. Add a matching `<picture>` cell to the Visual Showcase in `README.md`.

### Updating Screenshots

Replace the corresponding `assets/<slug>-dark.png` and `assets/<slug>-light.png` files. If the image aspect ratio changes, update `data-width` and `data-height` on the corresponding `.project-tab` button in `index.html` to prevent layout shift.

### Adding a Contact Email

No email address is hardcoded in the repository. To expose one, add an `<a href="mailto:<YOUR_EMAIL>">Email</a>` link inside `.hero-actions` or `.footer-links` in `index.html`.

### Environment Variables

This repository is purely static HTML/CSS/JS and uses **no environment variables** or secrets.

## Deployment

GitHub Pages serves directly from the `main` branch root (`/`). Because `.nojekyll` is present, files are published verbatim without Jekyll processing.

```powershell
git add index.html styles.css app.js assets/ README.md docs/
git commit -m "chore: update portfolio"
git push origin main
```

Changes typically go live at `https://vupham2k7.github.io/` within 1–2 minutes after pushing.
