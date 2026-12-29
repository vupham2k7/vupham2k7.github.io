# Architecture — `vupham2k7.github.io`

This document describes the technical architecture, theming lifecycle, interactive state model, and static asset conventions for the personal portfolio site at [vupham2k7.github.io](https://vupham2k7.github.io/).

## Design Philosophy

The site is intentionally built with **zero runtime dependencies**, **zero bundler**, and **zero server-side logic**:

1. **Instant delivery:** Single HTML document, single stylesheet, single IIFE script.
2. **No flash of wrong theme (FOUC):** Theme resolution runs synchronously in `<head>` before `<body>` parses.
3. **Resilient fallback:** If `localStorage` is disabled or unavailable, the site gracefully falls back to `prefers-color-scheme` and then `dark`.
4. **Native accessibility:** Uses semantic landmarks (`header`, `main`, `section`, `footer`), a skip-to-content link, `role="tablist"` / `role="tab"` / `role="tabpanel"` semantics, and full roving-tabindex keyboard controls.

## System Overview

```mermaid
flowchart TD
    Head["&lt;head&gt; Inline Bootstrap"] -->|"Reads localStorage or prefers-color-scheme"| Attr["Sets data-theme &amp; colorScheme on &lt;html&gt;"]
    Head --> Meta["Updates meta#meta-theme-color"]
    Attr --> CSS["styles.css resolves theme tokens"]
    DOM["index.html #software section"] --> Tabs[".project-tab buttons (data-* metadata)"]
    Tabs --> AppJS["app.js Controller"]
    AppJS --> Preview["#panel-preview (img, summary, metrics, links)"]
    AppJS --> Toggle["#theme-toggle button"]
    Toggle --> Attr
    Toggle -->|"Persists ray_portfolio_theme"| LS["localStorage"]
    Toggle -->|"Swaps data-dark / data-light"| Preview
```

## Module Breakdown

### 1. `index.html` — Document Shell & Data Registry

Instead of fetching an external JSON catalog, project metadata is co-located directly on each `.project-tab` button via `data-*` attributes:

| Attribute | Purpose |
| --- | --- |
| `data-id` | Stable identifier for the project |
| `data-name` | Display name |
| `data-summary` | Short description rendered in `#preview-summary` |
| `data-metrics` | Compact metric strip rendered in `#preview-metrics` |
| `data-dark` / `data-light` | Theme-matched relative screenshot paths inside `assets/` |
| `data-width` / `data-height` | Intrinsic dimensions to prevent layout shift (CLS) |
| `data-alt` | Accessible alternative text for the screenshot |
| `data-page` | Live project/showcase URL for `#preview-page` |
| `data-repo` | Source repository URL for `#preview-repo` |

This ensures the first project (`RightSidebar`) is fully rendered on initial HTML paint even before JavaScript executes.

### 2. `styles.css` — Token-Driven Design System

- Declares semantic CSS custom properties on `:root` / `[data-theme="dark"]` and `[data-theme="light"]`.
- Enforces a single typeface (`Inter`) with weights `400` and `500` and three size tokens (`13px`, `15px`, `28px` / `24px` mobile).
- Applies transition classes (`.is-swapping`) for smooth image transitions when switching tabs.

### 3. `app.js` — Client Controller

Encapsulated in an immediately invoked function expression (IIFE) to keep the global scope clean. Responsibilities:

- **`currentTheme()` / `applyTheme(theme)`:** Synchronizes `data-theme`, `style.colorScheme`, `meta#meta-theme-color`, toggle label/ARIA state (`aria-pressed`), `localStorage` (`ray_portfolio_theme`), and the active preview screenshot.
- **`selectTab(tab, moveFocus)`:** Updates `aria-selected`, roving `tabindex` (`0` for active, `-1` for inactive), `aria-labelledby` on `#panel-preview`, summary/metrics/links text, and fades in the new screenshot after a `90ms` swap timer (`window.clearTimeout` prevents races on rapid switching).
- **Keyboard navigation:** Handles `ArrowDown` / `ArrowRight` (next, wrapping), `ArrowUp` / `ArrowLeft` (previous, wrapping), `Home` (first), and `End` (last).

### 4. Asset Strategy

Every showcased application ships a paired dark/light screenshot in `assets/`:

| Project | Dark Asset | Light Asset | Aspect / Dimensions |
| --- | --- | --- | --- |
| RightSidebar | `assets/rightsidebar-dark.png` | `assets/rightsidebar-light.png` | `488 × 900` |
| PulseDock | `assets/pulsedock-dark.png` | `assets/pulsedock-light.png` | `1920 × 1280` |
| Ray Study Studio | `assets/studystudio-dark.png` | `assets/studystudio-light.png` | `2880 × 1800` |
| Quick Lookup | `assets/quicklookup-dark.png` | `assets/quicklookup-light.png` | `2880 × 1800` |

## Security & Privacy

- Zero analytics scripts, trackers, cookies, or third-party JavaScript SDKs.
- Only external network requests are Google Fonts (`Inter`) with `preconnect`.
- No hardcoded API keys, emails, or credentials anywhere in the repository.
- `.nojekyll` disables Jekyll template processing on GitHub Pages, guaranteeing raw static serving.
