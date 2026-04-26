# Design Brief: RB Production

## Direction
Cinematic dark luxury — premium production house aesthetic inspired by A24 films, Netflix originals, editorial photography studios. Bold, emotionally resonant, grounded in craft and storytelling.

## Palette (OKLCH)
| Token | OKLCH | Purpose |
|-------|-------|---------|
| Background | 0.065 0 0 | Primary dark surface (#0A0A0A) |
| Secondary | 0.09 0 0 | Secondary dark surface (#111111) |
| Card | 0.11 0 0 | Card/elevated surfaces (#181818) |
| Foreground | 0.95 0.02 91 | High-contrast text — warm cream (#F5F0E8) |
| Accent | 0.57 0.16 83 | Gold highlights, borders, CTAs (#C9A84C) |
| Muted | 0.54 0 0 | Secondary text, 60% opacity (#8A8A8A) |
| Destructive | 0.50 0.18 23 | Error/alert badges (#C0392B) |

## Typography
- **Display**: Playfair Display (serif) — headlines, hero text, large impact
- **Body**: DM Sans (sans-serif) — readable body text, 16px base, 1.6 line-height
- **Mono**: Space Mono (monospace) — labels, tags, metadata, timestamps
- **Uppercase sections**: `letter-spacing: 0.2em` on all caps labels

## Elevation & Depth
- **Level 0 (Background)**: #0A0A0A — full-bleed sections
- **Level 1 (Secondary)**: #111111 — section dividers, subtle separation
- **Level 2 (Card)**: #181818 — interactive cards, popovers; thin 1px gold borders on hover
- **Level 3 (Elevated)**: Gold 1px border + `box-shadow: 0 0 12px oklch(0.57 0.16 83 / 0.3)` glow on active/hover

## Structural Zones
| Zone | Background | Treatment |
|------|-----------|-----------|
| Navigation | 0.11 0 0 + backdrop blur 12px | Sticky top, frosted glass on scroll |
| Hero | 0.065 0 0 | Full-bleed image + dark gradient overlay, text overlaid |
| Section | 0.065 0 0 | Edge-to-edge, dark space dominant |
| Card Container | 0.11 0 0 | Thin gold border on hover, 0.25rem radius |
| Footer | 0.065 0 0 | Border-top in gold 1px, same as header |

## Component Patterns
- **Buttons**: Gold (#C9A84C) border + transparent, cream text. On hover: filled gold, dark text.
- **Cards**: Dark charcoal (#181818), 1px border at 20% gold opacity. On hover: gold glow, border brightens.
- **Links**: Cream text, underline in gold on hover.
- **Stats**: Large Playfair Display numbers (gold), DM Sans labels (muted).
- **Tags**: Space Mono uppercase, 1px gold border, 8px padding, rounded 4px.
- **Input**: Dark background (0.11 0 0), gold border on focus, cream text.

## Motion & Animation
- **Entrance**: Staggered fade-up reveals on scroll (0.1s per element, easing: cubic-bezier(0.4, 0, 0.2, 1))
- **Scroll parallax**: Hero background image scaled 1.0 → 1.08 over 8s, subtle Ken Burns effect
- **Hover**: 0.3s smooth transition — colors, borders, shadows
- **Loading**: Letterbox bars (top/bottom black) slide out on page load, 0.6s duration
- **Carousel**: Horizontal scroll smooth momentum, swipe-friendly on mobile

## Spacing & Rhythm
- **Base unit**: 8px grid
- **Section padding**: 64px vertical (desktop), 32px (tablet), 24px (mobile)
- **Generous dark space**: Asymmetric layouts, breathing room between sections
- **Typography hierarchy**: 96px hero (desktop), 48px (mobile) — use `clamp()` for fluid scaling

## Signature Details
- **Custom cursor** (desktop): Small gold dot + larger circle outline, scales on hover
- **Scroll progress bar**: 2px gold line fills left-to-right at viewport top
- **Gold grain overlay**: Subtle noise texture on images for cinematic feel
- **Editorial overlap**: Text overlaid on images, slight gradient fade for readability
- **WhatsApp button**: Fixed bottom-right, green pulse animation, always visible

## Constraints
- No rounded corners on major elements (cards use 4px max)
- No generic gradients — gold only on accents and text highlights
- No drop shadows (use gold border glow on hover instead)
- Text always high-contrast: cream on dark, never low-contrast greys
- Images: `filter: brightness(0.85) contrast(1.05) saturate(0.9)` for cohesion

## Anti-Patterns Rejected
- ✗ Blue accents (tech default) → Gold #C9A84C (cinematic)
- ✗ Soft pastels → Deep blacks + warm gold
- ✗ Uniform spacing → Asymmetric, editorial rhythm
- ✗ Bouncy animations → Smooth, intentional motion
- ✗ Full-width text blocks → Overlaid text on images, narrow columns
