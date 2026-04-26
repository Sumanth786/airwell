# Design Brief — AirWell Landing Page

## Direction
Premium minimalist landing page for AirWell blade-free smart cooling. Apple-inspired aesthetic with clean typography, generous whitespace, and restrained use of color.

## Tone
Refined, premium, focused on safety, health, and quiet comfort. Clear product benefits over decorative flourish.

## Differentiation
Serif italic body typography paired with modern sans-serif display — unexpected sophistication inspired by Stripe/Notion.

## Color Palette

| Semantic | Light OKLCH | Dark OKLCH | Mood |
|----------|-----------|----------|------|
| background | 0.98 0 0 | 0.12 0 0 | Neutral, spacious |
| foreground | 0.2 0 0 | 0.95 0 0 | Dark text, soft contrast |
| card | 1.0 0 0 | 0.16 0 0 | Elevated surface |
| primary | 0.55 0.06 253 | 0.7 0.06 253 | Cool sky blue, sparingly used |
| secondary | 0.92 0.02 250 | 0.2 0 0 | Very light blue-grey |
| muted | 0.93 0 0 | 0.2 0 0 | Soft grey for reduced emphasis |
| accent | 0.55 0.06 253 | 0.7 0.06 253 | Same as primary for CTAs |
| border | 0.92 0.01 250 | 0.24 0.01 250 | Minimal, subtle dividers |

## Typography

| Use | Font | Weight | Scale | Notes |
|-----|------|--------|-------|-------|
| Display | General Sans | 600–700 | 2.5–4rem | Headlines, hero, large callouts |
| Body | Instrument Serif | Regular | 1–1.125rem | Copy, descriptions, distinctive italic touch |
| Mono | System | Regular | 0.875rem | Code, data |

## Elevation & Depth
Minimal shadows (`shadow-xs`), no depth stacking. Ultra-subtle card borders using `border-secondary`. Focus on whitespace and typography hierarchy.

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| Header | white (bg-background) | bottom border subtle | Navigation, logo |
| Hero | white (bg-background) | none | Large headline, CTA, product image |
| Sections | Alternating: white, very light grey (bg-muted/20) | top/bottom borders subtle | Problems, solutions, features, benefits |
| Footer | white (bg-background) | top border subtle | Contact, copyright, legal |

## Spacing & Rhythm
Generous vertical margins: 4–6rem between major sections. Horizontal padding: 2rem mobile, 3–4rem desktop. Card padding: 2–3rem. Text line-height: 1.6–1.8.

## Component Patterns
Buttons: primary blue fill on CTA, subtle secondary for secondary actions. Form inputs: light grey background, soft border, no shadow. Cards: white background, minimal border, no shadow. Hero image: full width on mobile, constrained on desktop.

## Motion & Animation
Fade-in-up on page load (300–600ms stagger). Hover states: subtle background shift (`bg-primary/5`), smooth transition. No bounce, no spring. Scroll behavior: smooth native scroll.

## Constraints
No bright colors. No full-page gradients. No heavy shadows. No animations >0.6s. Radii: 0.5rem (subtle, minimal).

## Signature Detail
Serif italic body text creates premium, editorial quality while maintaining Scandinavian minimalism. Deliberate pairing of warm serif + cool geometric sans elevates the landing beyond flat minimalism.

## Responsive
Mobile-first: 1 column, full bleed. Tablet (md): 2-column grid where relevant. Desktop (lg): 3-column grid, centered container max-width 1280px. Hero full height on desktop, auto height on mobile.
