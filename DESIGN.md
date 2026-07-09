---
name: Silk Medical
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#42474f'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#727780'
  outline-variant: '#c2c7d1'
  surface-tint: '#2d6197'
  primary: '#00355f'
  on-primary: '#ffffff'
  primary-container: '#0f4c81'
  on-primary-container: '#8ebdf9'
  inverse-primary: '#a0c9ff'
  secondary: '#00687b'
  on-secondary: '#ffffff'
  secondary-container: '#50dcff'
  on-secondary-container: '#005f71'
  tertiary: '#003c27'
  on-tertiary: '#ffffff'
  tertiary-container: '#005539'
  on-tertiary-container: '#3dd197'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a0c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#07497d'
  secondary-fixed: '#afecff'
  secondary-fixed-dim: '#48d7f9'
  on-secondary-fixed: '#001f27'
  on-secondary-fixed-variant: '#004e5d'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style
The design system is engineered to evoke a sense of "Clinical Excellence wrapped in Concierge Luxury." It targets a high-end demographic that values both cutting-edge medical precision and a calm, stress-free user experience. 

The aesthetic is a hybrid of **Minimalism** and **Glassmorphism**. It utilizes expansive white space to denote cleanliness and "breathability," while employing soft translucent layers to create a sense of depth and modern sophistication. The emotional goal is to move away from the "sterile and cold" feeling of traditional healthcare toward a "safe, high-tech, and welcoming" sanctuary.

## Colors
The palette is rooted in a **Deep Medical Blue**, providing an immediate foundation of trust and authority. This is balanced by a **Bright Dental Cyan** and **Emerald Green** accent to represent vitality, hygiene, and growth.

- **Primary (Deep Blue):** Used for navigation, primary actions, and branding to establish grounded authority.
- **Secondary (Cyan):** Reserved for interactive highlights, data visualization, and secondary buttons to inject energy.
- **Accent (Emerald):** Used sparingly for success states and health indicators.
- **Surfaces:** Pure White is the primary surface color to maintain a clinical "high-light" feel, while the Light Gray is used for subtle grouping of content and sectioning.

## Typography
This design system utilizes **Plus Jakarta Sans** for its balanced, friendly, and contemporary geometry. The type scale is intentionally dramatic to create a clear information hierarchy that feels editorial and premium.

- **Headlines:** Large and bold with slight negative letter-spacing to feel "locked-in" and authoritative.
- **Body Copy:** Set with generous line heights to ensure maximum readability for medical information.
- **Labels:** Uppercase styles with increased tracking are used for metadata and small categorizations to maintain a disciplined, organized appearance.

## Layout & Spacing
The layout philosophy is a **Fixed Grid** on desktop and a **Fluid Grid** on mobile, emphasizing "Generous Breathing Room." 

- **The 8px Rhythm:** All spacing between elements (paddings, margins) must be a multiple of 8px.
- **Desktop:** A 12-column grid with a maximum container width of 1280px. Section gaps are intentionally large (80px+) to prevent the interface from feeling cluttered or "cheap."
- **Mobile:** A 4-column fluid grid. To maintain the luxury feel, horizontal margins are kept wide (20px) to give the content a framed, intentional look.

## Elevation & Depth
Depth is created through a combination of **Glassmorphism** and **Ambient Shadows**.

- **Surfaces:** Use high-diffusion backdrop blurs (20px+) on overlays and navigation bars to suggest transparency and "lightness."
- **Shadows:** Avoid pure black shadows. Use the Primary Deep Blue color at very low opacity (e.g., #0F4C81 at 4-8%) for shadows. This creates a "glow" effect rather than a "drop" effect, making the UI feel ethereal and high-end.
- **Tonal Layering:** Objects closer to the user are whiter and have more pronounced shadows; background elements are flatter and use the secondary light gray background.

## Shapes
The design system uses a distinctive **Large-Radius** shape language. 

- **Primary Cards:** Use a base corner radius of 24px (`rounded-xl` equivalent). This softness reduces the "clinical anxiety" often associated with sharp-edged medical software.
- **Buttons and Inputs:** Use a 12px to 16px radius.
- **Visual Continuity:** Circular motifs (100% radius) are used for progress indicators and user avatars to complement the organic, human-centric focus of the brand.

## Components
Consistent styling across components reinforces the "Silk" narrative:

- **Buttons:** Primary buttons use a subtle vertical gradient from the Primary Blue to a slightly lighter tint. Shadows are applied only on hover to simulate physical "pressing."
- **Inputs:** Input fields feature a 1px border in a soft gray, which transitions to the Secondary Cyan on focus. The background is a very faint version of the secondary gray to make the field feel "recessed."
- **Cards:** Cards are the hero of the layout. They must have 24px padding and a 24px border radius. They use a "soft-lift" shadow to appear as if they are floating above the light gray background.
- **Chips/Badges:** Small, highly rounded (pill-shaped) elements with low-opacity background tints of the accent colors (e.g., light green background with dark green text for "Confirmed").
- **Lists:** Use high-contrast dividers (1px) but only between items, not on the outer edges, to maintain the open-space feel.
- **Specialty Component - The "Health Card":** A glassmorphic card with a subtle gradient mesh background used for highlighting critical patient data or upcoming appointments.