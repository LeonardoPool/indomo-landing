# Sistema Visual — INDOMO

Definición centralizada en [app/globals.css](file:///c:/Users/thegr/indomo-landing/app/globals.css) mediante Tailwind CSS 4 (`@theme inline`) y variables CSS.

## 1. Paleta de Color

| Función | Token Tailwind / CSS | Valor | Origen |
|---|---|---|---|
| Fondo principal | `bg-surface-white` / `--indomo-white` | `#FFFFFF` | Original Framer |
| Fondo footer / contraste | `bg-surface-black` / `--indomo-black` | `#000000` | Original Framer |
| Fondo oscuro botones / flotante | `bg-surface-charcoal` / `--indomo-charcoal` | `#222222` | Original Framer |
| Superficie azul suave (Valores) | `bg-surface-tint` / `--indomo-tint` | `#F0F6FF` | Original Framer |
| Superficie azul suave (Proyectos) | `bg-surface-tint-soft` / `--indomo-tint-soft` | `#F0F9FF` | Original Framer |
| Texto principal | `text-ink-primary` / `--indomo-ink-primary` | `#222222` | Original Framer |
| Texto secundario / descripciones | `text-ink-muted` / `--indomo-muted` | `#7C7C7C` | Original Framer |
| Texto inverso | `text-ink-inverse` / `--indomo-white` | `#FFFFFF` | Original Framer |
| Acento principal / eyebrows / iconos | `text-brand-primary` / `--indomo-blue` | `#0A8DFF` | Original Framer |
| Azules logotipo | `brand-sky`, `brand-deep`, `brand-mid` | `#54C0E8`, `#007CBA`, `#3A8DDE` | Original Framer |

## 2. Escala Tipográfica (`Geist` e `Inter`)

| Clase | Desktop (≥1024px, Framer) | Tablet (≥768px, responsive) | Móvil (<768px, responsive) |
|---|---|---|---|
| `.type-hero-h1` | `60px / 60px`, w500, `-3px` | `48px / 1.04`, `-0.045em` | `36px / 1.08`, `-0.04em` |
| `.type-section-h3` | `40px / 48px`, w500, `-2px` | `34px / 1.2` | `28px / 1.2`, `-0.035em` |
| `.type-faq-h4` | `30px / 36px`, w500, `-1px` | `24px / 1.25` | `20px / 1.3`, `-0.025em` |
| `.type-hero-h5` | `24px / 33.6px`, w500 | `24px / 33.6px` | `18px / 1.45` |
| `.type-body-lg` | `22px / 30.8px`, w400 | `22px / 30.8px` | `18px / 1.45` |
| `.type-body` | `18px / 27px`, w400 | `18px / 27px` | `16px / 1.5` |
| `.type-eyebrow` | `16px / 22.4px`, w600 (`#0A8DFF`) | `16px / 22.4px` | `16px / 22.4px` |
| `.type-counter` | `52px / 52px`, w700, `-1.56px` | `52px / 52px` | `40px / 1` |
| `.type-display-404` | `clamp(6.5rem, 20vw, 13.75rem)` (hasta `220px`), w600, `-1px` | fluido | fluido |

## 3. Contenedores, Espaciados, Radios y Gradientes

- **Contenedores:** `--indomo-site-max: 1440px`, `--indomo-content-max: 1340px`, `--indomo-cta-max: 1376px`.
- **Padding horizontal (`.indomo-container`):** `20px` móvil (decisión responsive) → `32px` tablet (decisión responsive) → `50px` desktop (Framer).
- **Padding vertical de sección (`.indomo-section`):** `56px` móvil (decisión responsive) → `72px` tablet (decisión responsive) → `100px` desktop (Framer).
- **Radios:** `8px` controles/botones/cards pequeñas (`--radius-control`), `16px` cards grandes y CTA banner (`--radius-card`), `500px` badges (`--radius-pill`).
- **Gradientes:**
  - `.indomo-overlay-nav`: `linear-gradient(180deg, rgba(0, 0, 0, 0.63) 0%, rgba(0, 0, 0, 0) 100%)`
  - `.indomo-overlay-hero`: `linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 100%)`
  - `.indomo-overlay-card`: `linear-gradient(180deg, rgba(33, 33, 33, 0) 0%, rgb(34, 34, 34) 100%)`
- **Sombras:** Ninguna en el diseño original de Framer; no se agregan sombras decorativas.
