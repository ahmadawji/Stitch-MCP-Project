---
name: Cosmic Precision
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#c7c6cc'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#909096'
  outline-variant: '#46464c'
  surface-tint: '#c3c6d7'
  primary: '#c3c6d7'
  on-primary: '#2c303d'
  primary-container: '#0a0e1a'
  on-primary-container: '#777b8a'
  inverse-primary: '#5a5e6d'
  secondary: '#ebb2ff'
  on-secondary: '#520072'
  secondary-container: '#b600f8'
  on-secondary-container: '#fff6fc'
  tertiary: '#00dce6'
  on-tertiary: '#00373a'
  tertiary-container: '#001112'
  on-tertiary-container: '#008990'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe2f3'
  primary-fixed-dim: '#c3c6d7'
  on-primary-fixed: '#171b28'
  on-primary-fixed-variant: '#434654'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ebb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#6ff6ff'
  tertiary-fixed-dim: '#00dce6'
  on-tertiary-fixed: '#002022'
  on-tertiary-fixed-variant: '#004f53'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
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
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter-sm: 16px
  gutter-md: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1440px
---

## Brand & Style

This design system embodies the frontier of aerospace technology—marrying the vastness of deep space with the surgical precision of modern orbital engineering. The brand personality is visionary yet dependable, designed to instill confidence in high-stakes technical environments.

The visual style is **Glassmorphic Futurism**. It utilizes a "Dark Mode First" philosophy where deep, ink-like voids are layered with translucent crystalline surfaces. Key characteristics include high-energy accents against low-light backgrounds, utilizing atmospheric blurs and kinetic light to simulate the glow of cockpit instrumentation and star-lit horizons.

## Colors

The palette is anchored in **Midnight Blue (#0A0E1A)**, serving as the foundational void for all surfaces. 

- **Neon Purple (#BC13FE)**: Used for primary actions, branding moments, and signifying high-priority states. It represents the energy of propulsion.
- **Electric Cyan (#00F3FF)**: Used for data visualization, technical status indicators, and secondary CTAs. It represents connectivity and oxygen.
- **Surface Accents**: Semi-transparent variants of these colors (10-20% opacity) are used to create the glass effect, often paired with a subtle white or cyan 1px border to define edges in the darkness.

## Typography

The typographic hierarchy prioritizes technical legibility and futuristic flair. 

**Space Grotesk** is used for display and headlines, providing a geometric, slightly mechanical rhythm that feels engineered. **Inter** handles the bulk of body content for its exceptional clarity in data-dense SaaS interfaces. For metadata, code snippets, and status labels, **Geist** provides a monospaced-adjacent feel that emphasizes the technical nature of the platform.

All labels use increased letter spacing and uppercase styling to mimic aerospace labeling conventions.

## Layout & Spacing

This design system employs a **Fluid Grid** model based on a 4px baseline unit. 

- **Desktop (1280px+)**: 12-column grid with 24px gutters. Content is contained within a 1440px max-width container to maintain focus on ultra-wide monitors.
- **Tablet (768px - 1279px)**: 8-column grid with 20px gutters. 
- **Mobile (Up to 767px)**: 4-column grid with 16px gutters and 16px side margins.

Horizontal spacing between related technical elements (like data points) should be tight (8px-12px), while vertical spacing between sections should be expansive (80px+) to create a sense of cinematic "space."

## Elevation & Depth

Depth is achieved through **Luminance and Translucency** rather than traditional drop shadows.

1.  **Base Layer**: Midnight Blue (#0A0E1A) solid.
2.  **Glass Layer**: Background blur (20px to 40px) with a semi-transparent fill (rgba(255, 255, 255, 0.03)).
3.  **High-Tech Borders**: 1px inner stroke using a linear gradient (top-left to bottom-right) from Cyan to Purple at 20% opacity.
4.  **Glows**: Instead of shadows, elevated elements use a "Backlight" effect—a soft, wide-radius outer glow using the primary accent color at 5-10% opacity to suggest the element is emitting light.

## Shapes

The shape language uses **Soft-Geometric** forms. While the brand is technical, overly sharp corners are avoided to maintain a high-end, futuristic feel.

- **Standard Elements**: 8px (0.5rem) corner radius for cards and input fields.
- **Interactive Elements**: Buttons and small chips utilize a larger 16px (1rem) radius or a full pill-shape to distinguish them as touchable targets.
- **Detailing**: 1px strokes are mandatory on all glass containers to provide structural definition against the dark background.

## Components

- **Vibrant CTA Buttons**: Primary buttons use a horizontal gradient from Neon Purple to Electric Cyan. Text is white with a subtle drop shadow for legibility. On hover, the button should increase its outer glow.
- **Glass Cards**: Content containers feature a 40px backdrop-filter: blur, a subtle 1px border, and a dark, semi-transparent background.
- **Technical Input Fields**: Minimalist design with only a bottom border that illuminates in Electric Cyan when focused. Labels use the `label-sm` style.
- **Status Chips**: Small, pill-shaped elements with a glow effect. A "Live" status might use a pulsing Electric Cyan dot.
- **Data Visualizations**: Lines and charts should use high-contrast Electric Cyan and Neon Purple, avoiding filled areas in favor of glowy, stroked paths.
- **Telemetry Lists**: Monospaced-style lists using the `label-md` font, separated by low-opacity cyan dividers (0.1 alpha).