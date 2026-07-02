# Typing Game — Style Guide

The single source of truth for design tokens, typography, and rules. Give this file to Claude with every stage prompt so output stays consistent.

---

## 1. Platform Rules

- **Web only.** Targets **desktop and iPad** viewports.
- **Mobile is not supported.** Below `768px`, show a full-screen message ("This game is designed for desktop and iPad") instead of the app.
- No native, no PWA, no offline requirements.

---

## 2. Colors

Use these as CSS variables / Tailwind theme tokens. Never hardcode hex values inline in components — reference the token.

| Token | Hex | Usage |
|---|---|---|
| `--color-typed` | `#000000` | Typed / active words. The "revealed" state. |
| `--color-untyped` | `#9797A0` | Untyped / inactive words. The "pending" state. |
| `--color-card-start` | `#F1F1F1` | Card gradient start (top). |
| `--color-card-end` | `#FFFFFF` | Card gradient end (bottom). |
| `--color-bg` | `#FFFFFF` | Page background. |
| `--color-accent-green` | `#48B02C` | Primary buttons, "Start Typing", "Try again", winning score. |
| `--color-accent-red` | `#D80027` | Turbo mode button, error stat, losing state. |
| `--color-accent-yellow` | `#C9A227` | Warning stat (e.g. errors count). |
| `--color-accent-blue` | `#3C95F0` | Accuracy badge / highlights. |

> Exact green/red/blue may be sampled from the final Figma. Keep them as tokens so a one-line change updates everything.

### The core two-state color rule
Every reveal animation — the "Hi there" hello loop AND live gameplay typing — uses **exactly two states**:
- **Typed / active** → `--color-typed` (`#000000`)
- **Untyped / inactive** → `--color-untyped` (`#9797A0`)

This is one primitive used in two places. Do not build it twice.

---

## 3. The Card Gradient

The Player Setup card uses a **linear gradient, top to bottom**:

```css
background: linear-gradient(180deg, #F1F1F1 0%, #FFFFFF 100%);
```

---

## 4. The Dot Background

- **Do NOT hand-place an SVG.** Use a CSS `radial-gradient` dot pattern (or Aceternity's dot-grid component).
- Dots span from **roughly the vertical middle of the page down to the bottom**, fading in via a `mask-image` gradient.
- Dot color must be driven by a **single CSS variable** (e.g. `--dot-color`) so it can later shift to green (winning) or red (losing). Build the plumbing now; the reactive color change is a later stage.

Reference pattern (tune spacing/size to match Figma):
```css
background-image: radial-gradient(var(--dot-color, #D4D4D8) 1px, transparent 1px);
background-size: 16px 16px;
mask-image: linear-gradient(to bottom, transparent 0%, black 50%, black 100%);
```

---

## 5. Typography

- **Font family:** SF Pro Display.
- **Fallback stack:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif`
  - On Apple devices (the target: desktop Safari/Chrome on Mac, iPad), `-apple-system` resolves to the real SF Pro automatically — no font file needed and no licensing issue.
  - SF Pro Display is **not freely web-licensed**. Do not self-host `.woff2` files unless you have a license. The `-apple-system` fallback covers the primary audience.

| Element | Font | Weight | Size |
|---|---|---|---|
| Words to be typed (game + hello reveal) | SF Pro Display | Medium (500) | **68px** |
| "Hi there!" heading (setup/result) | SF Pro Display | Medium (500) | 68px |
| Card title ("Player Setup") | SF Pro Display | Semibold (600) | ~20px |
| Section labels ("Username", "Pick Your Pace") | SF Pro Display | Semibold (600) | ~15px |
| Body / helper text | SF Pro Display | Regular (400) | ~13–14px |
| Result big number (e.g. "304") | SF Pro Display | Bold (700) | ~96px |
| Stat numbers (94%, 68, 9) | SF Pro Display | Semibold (600) | ~22px |
| Stat labels (Accuracy, Raw WPM, Errors) | SF Pro Display | Regular (400) | ~13px |

Sizes marked `~` are best-guess — replace with exact Figma values when available. **68px is confirmed.**

---

## 6. Tech Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations — required by Aceternity)
- **Aceternity UI** components (https://ui.aceternity.com/components)
- State: lightweight React Context or Zustand. Do **not** reach for Redux.
- Word data: **local JSON file** in the repo.

---

## 7. State to Persist (for future leaderboard)

Even though there is no leaderboard yet, carry this through app state from setup → game → result so it's ready:

- `username: string`
- `country: string` (one of 6 selectable countries)
- `pace: 'chill' | 'turbo'`
- Per-game result: `rawWpm`, `accuracy`, `errors`, `score`

Do not build a leaderboard, backend, or persistence layer now.

---

## 8. Engineering Principles

- **Clean, reusable, minimal.** Best practice only. Do not over-engineer.
- One primitive for the two-state reveal, reused everywhere.
- Colors, sizes, and fonts come from tokens/theme — never magic values scattered in JSX.
- Components are small and single-purpose. Presentational components take props and stay dumb; logic lives in hooks.
- No premature abstraction. Build what the current stage needs.
- Accessibility basics: inputs are labeled, buttons are real `<button>`s, focus states visible.
