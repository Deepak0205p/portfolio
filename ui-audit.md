# UI Audit Report — Portfolio (`http://localhost:3000`)

**Audited:** 2026-11-28 | **Tool:** Playwright (Chromium) | **Viewports:** Desktop (`1440x900`) & Mobile (`390x844`)

---

## 1. Route Crawl Summary

| Route | Desktop Screenshot | Mobile Screenshot | Console / Page Errors | Overflow X | `h1` Count |
|---|---|---|---|---|---|
| `/` | `audit/screenshots/home-desktop.png` | `audit/screenshots/home-mobile.png` | 0 / 0 | No (1440/390) | 1 |
| `/about` | `audit/screenshots/about-desktop.png` | `audit/screenshots/about-mobile.png` | 0 / 0 | No (1440/390) | **0** |
| `/skills` | `audit/screenshots/skills-desktop.png` | `audit/screenshots/skills-mobile.png` | 0 / 0 | No (1440/390) | **0** |
| `/projects` | `audit/screenshots/projects-desktop.png` | `audit/screenshots/projects-mobile.png` | 0 / 0 | No (1440/390) | **0** |
| `/beyond` | `audit/screenshots/beyond-desktop.png` | `audit/screenshots/beyond-mobile.png` | 0 / 0 | No (1440/390) | **0** |
| `/contact` | `audit/screenshots/contact-desktop.png` | `audit/screenshots/contact-mobile.png` | 0 / 0 | No (1440/390) | **0** |

### Interactive State Captures
- **Hero Primary CTA Hover:** `audit/screenshots/interactive-hero-cta-hover.png`
- **Mobile Navigation Menu Open:** `audit/screenshots/interactive-mobile-menu-open.png`

---

## 2. Component Inventory

- **Navbar (`header#navbar`):** Fixed top bar with `dsp@ai:~$` brand link, 5 route links, GitHub CTA, and mobile hamburger toggle (`.nav-burger`).
- **Hero (`#hero`):** Display `<h1>` (`92px` Space Grotesk), `TypingRole`, lead copy, `.btn-primary` + `.btn-ghost` CTAs, and 4 `.stat` `SpotlightCard`s.
- **Skill Cards (`.skill-card`):** 5 cards on `/skills` with 33 `.chip` tags.
- **Project Cards (`.proj-card`):** 4 flagship project showcases with 17 `.chip` tags.
- **Beyond Cards (`.beyond-card`):** Achievements and education section on `/beyond`.
- **Contact Cards (`.contact-card`):** 3 contact/social action cards on `/contact`.
- **Footer (`footer`):** Minimal bottom bar with `1px` top border.

---

## 3. Flagged Issues & Inconsistencies

1. **Missing `<h1>` on Standalone Section Routes (Accessibility — High):**
   - `/about`, `/skills`, `/projects`, `/beyond`, and `/contact` render `<h2>` (`SectionHeading`) as their top heading (`h1Count: 0`). Each standalone page should have a single `<h1>` for proper document outline and screen-reader navigation.
2. **Primary CTA Shadow vs. Card Flatness:**
   - `.btn-primary` uses a heavy violet shadow (`0px 14px 40px -12px rgba(139, 92, 246, 0.65)`), whereas cards use `box-shadow: none` with `1px` subtle borders.
3. **No `shadcn/ui` Registry Setup (`components.json`):**
   - Components currently rely on custom CSS classes in `src/app/globals.css` rather than tokenized `components/ui/*` primitives.
4. **3 Font Families Mixed:**
   - `Space Grotesk` (headings), `Inter` (body/buttons/chips), and `JetBrains Mono` (`.mono` badges/stats).
