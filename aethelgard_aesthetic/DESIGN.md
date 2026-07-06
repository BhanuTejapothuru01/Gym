---
name: Aethelgard Aesthetic
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0d0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#d0cecd'
  on-tertiary: '#313030'
  tertiary-container: '#b5b2b2'
  on-tertiary-container: '#464545'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c9c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is engineered to evoke exclusivity, discipline, and high-performance luxury. Targeted at a premium demographic, the UI must feel like a private concierge service—intimate, quiet, yet powerful. 

The aesthetic direction is **Dark Luxury** with **Minimalist** and **Cinematic** influences. It utilizes heavy "true black" backgrounds to allow golden accents and high-fidelity photography to emerge from the darkness. Surfaces are treated with subtle gradients to simulate low-light environments, creating an atmosphere of focus and prestige.

## Colors

The palette is strictly controlled to maintain a high-end editorial feel. 

- **Primary (Gold):** Used sparingly for calls to action, active states, and premium tier highlighting. It should feel metallic and "etched."
- **Secondary (Deep Charcoal):** The primary surface color for cards, sections, and containers to provide depth against the black background.
- **Tertiary (Rich Black):** The foundation of the app, used for the main canvas to create an infinite depth effect.
- **Neutral:** A range of cool grays used for secondary text and borders to maintain legibility without breaking the dark immersion.

## Typography

Typography prioritizes authority and clarity. 

- **Headlines:** Montserrat is used in bold weights with tight tracking for large displays, and increased tracking for uppercase labels to create a "fashion-house" editorial look.
- **Body:** Inter provides a systematic, neutral contrast to the expressive headings, ensuring workout schedules and technical data remain highly readable.
- **Hierarchy:** Use the `label-caps` style for section overlines to establish a clear architectural rhythm throughout the page.

## Layout & Spacing

This design system employs a **fixed grid** approach for desktop to control line lengths and maintain an editorial composition. 

- **Desktop:** A 12-column grid with generous 80px outer margins.
- **Sectioning:** Large vertical gaps (120px+) are used to separate brand stories from functional content, creating "breathing room" that signals luxury.
- **Mobile:** Transitions to a fluid 4-column grid with 20px margins. Padding within cards should be increased to maintain the sense of "roominess."

## Elevation & Depth

In a dark luxury environment, shadows are replaced by **Tonal Layering** and **Subtle Outlines**.

- **Depth:** Surfaces closer to the user are lighter (Deep Charcoal) than the background (Rich Black). 
- **Borders:** Use 1px solid borders in a low-opacity white (e.g., `rgba(255,255,255,0.1)`) instead of heavy shadows to define card boundaries.
- **Gradients:** Apply a faint radial gradient (Primary Gold to Transparent) behind high-priority elements like "Elite Tier" membership cards to create a "halo" effect.

## Shapes

The design system uses **Soft** geometry. 

Corners are kept relatively sharp (0.25rem) to maintain a masculine, architectural, and disciplined feel. Larger containers like membership cards or coach profile images may use `rounded-lg` (0.5rem) to slightly soften the high-contrast transitions, but the overall language should avoid "bubbly" or overly rounded characteristics.

## Components

- **Premium Membership Cards:** These are the centerpiece. Use a vertical orientation with a subtle linear gradient background. The "Gold Tier" should feature a 1px Gold border and the price in the `display-lg` type style.
- **Interactive Class Schedules:** Use a minimalist grid. Active classes are highlighted with a Primary Gold left-accent bar. Hover states should slightly lighten the Charcoal background.
- **Coach Profiles:** Use high-contrast, black-and-white photography. Text overlays should appear on hover using a bottom-up scrim transition.
- **Buttons:**
    - *Primary:* Solid Gold background with Black text. No border.
    - *Secondary:* Transparent background with a 1px White-opacity border.
- **Input Fields:** Underline style only (1px solid neutral) to minimize visual clutter, with the label floating above in `label-caps`.
- **Chips:** Small, uppercase text with a dark charcoal background, used for workout tags (e.g., #STRENGTH, #HIIT).