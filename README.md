<div align="center">

# Vu Pham (Ray) — Software Hub & Portfolio

**Zero-dependency, local-first portfolio site showcasing native Rust desktop utilities, browser extensions, and offline study tools for Windows.**

[![Live Site](https://img.shields.io/badge/live-vupham2k7.github.io-141415?style=flat-square&logo=githubpages&logoColor=white)](https://vupham2k7.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=141415)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Build Step](https://img.shields.io/badge/build%20step-none-22c55e?style=flat-square)](docs/ARCHITECTURE.md)

[Overview](#overview) • [Featured Software](#featured-software) • [Visual Showcase](#visual-showcase) • [Architecture](#architecture) • [Getting Started](#getting-started) • [Documentation](#documentation)

</div>

---

## Overview

`vupham2k7.github.io` is the personal software hub and portfolio of **Vu Pham (Ray)** (`@vupham2k7`) — CS (AI) student and President of Delta AI. Built intentionally with zero dependencies, zero frameworks, and zero build steps, it serves directly via GitHub Pages with `.nojekyll`.

Key engineering principles baked into the site:
- **Single typeface:** `Inter` (`400` and `500` weights only) loaded cleanly with preconnect hints.
- **Minimal typography scale:** `13px`, `15px`, and `28px` (`24px` mobile).
- **Zero-FOUC theming:** Inline theme bootstrap reads `localStorage` (`ray_portfolio_theme`) and `prefers-color-scheme` before first paint.
- **Accessible tablist showcase:** Full arrow-key, `Home`, and `End` navigation with synchronized dark/light screenshot swapping.

---

## Featured Software

| Project | Stack | Highlight | Links |
| --- | --- | --- | --- |
| **RightSidebar** | Rust, Win32, WebView2 | 480 KB standalone `.exe`, 23.3 MB launch RAM, 0 unsafe blocks in core, DPAPI vault | [Page](https://vupham2k7.github.io/RightSidebar/) · [Repo](https://github.com/vupham2k7/RightSidebar) |
| **PulseDock** | Rust, Tauri v2, SQLite | Local-only focus guard, activity telemetry, dev port manager, workspace capture | [Page](https://vupham2k7.github.io/pulse-dock/) · [Repo](https://github.com/vupham2k7/pulse-dock) |
| **Ray Study Studio** | Rust, Tauri v2, React 18 | 5.5 MB Windows installer, Markdown + KaTeX, SRS flashcards, Python/SQL runners | [Page](https://vupham2k7.github.io/ray-study-studio-pages/) · [Repo](https://github.com/vupham2k7/ray-study-studio-pages) |
| **Quick Lookup & Tab Workspace** | Rust WASM, Chrome/Edge MV3 | Stealth selection lookup, WASM fuzzy search core, root-domain focus time | [Repo](https://github.com/vupham2k7/quick-lookup-workspace) |

Also catalogued in the portfolio are **eight offline coursework mini-apps** embedded inside Ray Study Studio: ARMlite Debugger, C# Memory Tracer, SQLite & B+ Tree Lab, Logic & K-Map Lab, Normalization Checker, OOP & UML Mapper, HD 80-85 Radar, and Submission Armor.

---

## Visual Showcase

Screenshots automatically adapt to your GitHub dark or light theme via `<picture>` elements:

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/rightsidebar-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/rightsidebar-light.png" />
        <img alt="RightSidebar docked on Windows 11" src="assets/rightsidebar-dark.png" width="260" />
      </picture>
      <br /><sub><strong>RightSidebar</strong> — Win32 Rust AppBar sidebar</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/pulsedock-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/pulsedock-light.png" />
        <img alt="PulseDock Focus view" src="assets/pulsedock-dark.png" width="420" />
      </picture>
      <br /><sub><strong>PulseDock</strong> — Focus guard &amp; telemetry</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/studystudio-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/studystudio-light.png" />
        <img alt="Ray Study Studio workspace" src="assets/studystudio-dark.png" width="420" />
      </picture>
      <br /><sub><strong>Ray Study Studio</strong> — Local-first study workspace</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/quicklookup-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/quicklookup-light.png" />
        <img alt="Quick Lookup and Tab Workspace" src="assets/quicklookup-dark.png" width="420" />
      </picture>
      <br /><sub><strong>Quick Lookup</strong> — Rust WASM MV3 extension</sub>
    </td>
  </tr>
</table>

---

## Architecture

```mermaid
flowchart LR
    Visitor["Browser Visitor"] --> Pages["GitHub Pages (Static Host)"]
    Pages --> NoJekyll[".nojekyll (Bypass Jekyll)"]
    Pages --> HTML["index.html (Semantic Shell + Theme Bootstrap)"]
    HTML --> CSS["styles.css (Design Tokens &amp; Dark/Light Themes)"]
    HTML --> JS["app.js (Theme Toggle + Accessible Tablist)"]
    HTML --> Icon["favicon.svg"]
    JS --> Assets["assets/*-(dark|light).png"]
    JS --> Store["localStorage (ray_portfolio_theme)"]
```

---

## Tech Stack & Project Structure

| Layer | Technology | Purpose |
| --- | --- | --- |
| Markup | HTML5 | Semantic document shell, ARIA tablist, skip link, OpenGraph metadata |
| Styling | CSS3 Custom Properties | Dark/light theme tokens, responsive split grid, tabular layout |
| Interactivity | Vanilla JavaScript (IIFE) | Theme persistence, keyboard-navigable project switcher, image swap |
| Assets | PNG (Dark/Light pairs) + SVG | High-DPI product screenshots and vector favicon |
| Hosting | GitHub Pages | Static delivery with `.nojekyll` and zero CI build pipeline |

```text
vupham2k7.github.io/
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── index.html              # Single-page portfolio shell & project metadata
├── styles.css              # Design tokens, dark/light themes, layout rules
├── app.js                  # Theme toggle & accessible tab switcher
├── favicon.svg             # Site vector icon
├── assets/                 # Dark & light screenshot pairs for 4 flagship apps
│   ├── pulsedock-{dark,light}.png
│   ├── quicklookup-{dark,light}.png
│   ├── rightsidebar-{dark,light}.png
│   └── studystudio-{dark,light}.png
└── docs/
    ├── ARCHITECTURE.md     # Component model, theming & accessibility design
    └── DEVELOPMENT.md      # Local preview, adding projects & deployment guide
```

---

## Getting Started

No installation or build step is required. Serve the repository root with any static HTTP server to preview locally:

```powershell
# Clone the repository
git clone https://github.com/vupham2k7/vupham2k7.github.io.git
cd vupham2k7.github.io

# Option A: Python 3 built-in server
python -m http.server 8080

# Option B: Node.js static server
npx serve .
```

Then open `http://localhost:8080` (or the printed URL).

---

## Documentation

| Document | Contents |
| --- | --- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Zero-dependency design system, theme bootstrap, ARIA tablist state machine, and asset strategy |
| [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) | Local preview, adding a new project tab, updating screenshots, adding a contact email, and GitHub Pages deployment |
