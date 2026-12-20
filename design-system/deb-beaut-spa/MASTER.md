# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** DEB BEAUTÉ SPA
**Generated:** 2026-12-20 19:49:08
**Category:** Beauty/Spa/Wellness Service

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#11100E` | `--black` |
| Secondary | `#1C1915` | `--soft-black` |
| Gold Accent | `#D4AF37` | `--gold` |
| Gold on dark surfaces | `#E8CB78` | `--light-gold` |
| Gold on light surfaces | `#76530E` | `--gold-on-light` |
| Background | `#F8F4EA` | `--cream` |
| Foreground | `#27231F` | `--ink` |
| Card | `#FFFFFF` | `--white` |
| Muted Foreground | `#625D55` | `--muted-ink` |
| Border | `#E4DECF` | `--border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Focus Ring on light | `#76530E` | `--gold-on-light` |

**Color Notes:** Preserve the existing black, champagne-gold, and warm-ivory brand. Gold is decorative on dark surfaces; use the darker gold token for text on light surfaces to maintain readable contrast. Do not introduce the generic pink/lavender spa palette.

### Typography

- **Heading Font:** Playfair Display
- **Body Font:** Inter
- **Mood:** elegant, luxury, sophisticated, timeless, premium, editorial
**Loading:** Use `next/font/google` so fonts are self-hosted and do not require browser requests to Google.

**CSS Variables:** `--font-inter` for body/UI text; `--font-playfair` for editorial headings and signature accents.

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Large section headings and content groups |
| `--space-3xl` | `64px` / `4rem` | Large hero and content spacing |
| `--section-space` | `clamp(76px, 8vw, 110px)` | Responsive section padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 10px 24px rgba(38,33,25,0.1)` | Contact cards |
| `--shadow-lg` | `0 16px 38px rgba(38,33,25,0.12)` | Hovered service and product cards |
| `--shadow-xl` | `0 30px 80px rgba(0,0,0,0.35)` | Booking modal |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  min-height: 54px;
  background: #D4AF37;
  color: #11100E;
  padding: 0 24px;
  font-weight: 700;
  transition: background 200ms ease, box-shadow 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #E8CB78;
  box-shadow: 0 8px 22px rgba(212, 175, 55, 0.22);
}

/* Secondary Button on a dark surface */
.btn-secondary {
  background: transparent;
  color: #FFFFFF;
  border: 1px solid rgba(255,255,255,.55);
  padding: 12px 24px;
  font-weight: 600;
  transition: border-color 200ms ease, color 200ms ease;
  cursor: pointer;
}

.btn-secondary:hover {
  border-color: #E8CB78;
  color: #E8CB78;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid #E4DECF;
  padding: 24px;
  transition: transform 200ms ease, box-shadow 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}
```

### Inputs

```css
.input {
  min-height: 48px;
  padding: 0 12px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #76530E;
  outline: 3px solid #76530E;
  outline-offset: 2px;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: #F8F4EA;
  padding: 38px;
  box-shadow: var(--shadow-xl);
  max-width: 620px;
  width: min(620px, 100%);
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
}
```

---

## Style Guidelines

**Style:** Refined editorial luxury

**Keywords:** Warm ivory surfaces, confident black sections, restrained gold accents, clear typography, subtle depth, accessibility-focused

**Best For:** Beauty, wellness, boutique services, and premium local brands

**Key Effects:** Editorial imagery, restrained card shadows, 150–250ms interaction transitions, visible focus, measured text contrast. Keep existing brand assets and service content.

### Page Pattern

**Pattern Name:** Hero + Services + Portfolio + Booking

- **Conversion Strategy:** Make the salon's offer, real service work, and booking/contact paths easy to find. Publish testimonials only when supplied and approved by the client; never invent reviews.
- **CTA Placement:** Hero and contact/booking section
- **Section Order:** Hero > About > Services > Haircare feature > Portfolio > Products > Contact/booking

---

## Anti-Patterns (Do NOT Use)

- ❌ Bright neon colors or generic pink/purple palettes that conflict with the brand
- ❌ Harsh animations

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Body text contrast 4.5:1 minimum; do not use light gold as text on ivory/white surfaces
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 320px, 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
