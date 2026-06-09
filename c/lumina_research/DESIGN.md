---
name: Lumina Research
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#ebb2ff'
  on-secondary: '#520072'
  secondary-container: '#b600f8'
  on-secondary-container: '#fff6fc'
  tertiary: '#fff5f6'
  on-tertiary: '#66002c'
  tertiary-container: '#ffcfd8'
  on-tertiary-container: '#be0059'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ebb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#ffd9e0'
  tertiary-fixed-dim: '#ffb1c3'
  on-tertiary-fixed: '#3f0019'
  on-tertiary-fixed-variant: '#8f0041'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  container-max: 1440px
---

## Brand & Style

The design system is engineered to evoke the sensation of interacting with a high-fidelity, sentient intelligence. It targets elite researchers, technologists, and luxury-tier AI consumers who demand an interface that feels like a tool from the near future—precise, powerful, and cinematic.

The aesthetic direction is **Advanced Sci-Fi Minimalism**. It fuses the sterile, high-end construction of luxury hardware (matte finishes, metallic accents) with the ethereal qualities of a holographic HUD (glassmorphism, glowing optics, and neon energy). The interface should feel like deep space illuminated by digital signals: vast, dark, and extraordinarily sharp.

**Visual Principles:**
- **Cinematic Atmosphere:** Every screen should feel like a frame from a high-budget sci-fi production, using deep blacks to create infinite depth.
- **Precision Engineering:** Lines are thin and sharp; typography is spacious; data is presented with surgical clarity.
- **Synthetic Vitality:** Neon accents are used sparingly as "energy sources" to highlight interactive states and critical data paths.

## Colors

The palette is anchored in **Deep Space Matte (#0A0A0B)** to provide a canvas where light and transparency can truly shine. The color strategy relies on "light emission"—colors should appear as if they are projected or glowing rather than printed.

- **Primary (Electric Cyan):** Used for primary actions, active data streams, and core UI "wiring."
- **Secondary (Proton Purple):** Used for AI-driven insights, premium features, and decorative gradients.
- **Tertiary (Neon Rose):** A high-energy accent for destructive actions, alerts, or ultra-rare interface highlights.
- **Neutrals:** A range of grays from **Steel (#2D2D30)** to **Argent Silver (#E1E1E1)** provide the metallic structure.

**Gradients:**
- Use "Hyper-Gradients" blending Cyan to Purple at 45-degree angles for high-level buttons and holographic headers.
- Backgrounds should utilize a subtle radial "Deep Space" gradient: `#121214` at the center to `#050505` at the edges.

## Typography

This design system utilizes a three-tier typographic hierarchy to balance futuristic personality with technical utility.

1.  **Headlines (Sora):** A geometric, wide-aperture sans-serif that feels engineered. Large headers should use text-clipping gradients (Cyan to Purple) and a subtle `0px 0px 12px rgba(0, 242, 255, 0.4)` text-shadow to simulate a holographic glow.
2.  **Body (Geist):** A technical, highly legible typeface for long-form research and documentation. It maintains the "developer-centric" precision without sacrificing readability.
3.  **Data & Labels (Space Mono):** Used for metadata, timestamps, and interface coordinates. It reinforces the "system output" aesthetic and provides a rhythmic contrast to the fluid headlines.

**Formatting:**
- All labels should be uppercase to emphasize the institutional/technical nature of the platform.
- Headings should use tight tracking (`-0.02em`) for a modern, aggressive look.

## Layout & Spacing

The layout philosophy follows a **Rigid Geometric Grid** with fluid content internal to the "glass" modules. 

- **Grid:** Use a 12-column grid for desktop with wide 80px margins to emphasize exclusivity and luxury whitespace. 
- **The "Safe Zone":** Content is housed within defined containers that mimic the physical chassis of a machine. 
- **Rhythm:** Use a strict 8px linear scale. Vertical spacing between sections should be aggressive (120px+) to allow the dark background to breathe and create a "cinematic" pacing as the user scrolls.
- **Mobile:** Transition to a 4-column grid. High-level headers should scale down significantly but maintain their weight and glow.

## Elevation & Depth

In this design system, depth is not created with shadows, but through **Optical Translucency and Luminance**.

- **Glassmorphism:** Primary surfaces use a backdrop-blur (20px to 40px) with a semi-transparent fill (`rgba(20, 20, 22, 0.7)`). 
- **Holographic Borders:** Surfaces are defined by 1px solid borders. Use a linear gradient for borders: `rgba(255,255,255,0.2)` transitioning to `rgba(0, 242, 255, 0.5)` to create a "shimmer" effect.
- **Z-Axis Layers:** 
    - *Level 0 (Floor):* Matte black background.
    - *Level 1 (Panels):* Glassmorphic containers with 1px borders.
    - *Level 2 (Popovers):* Higher blur (60px) and a subtle "bloom" outer glow (`0px 0px 30px rgba(0,0,0,0.5)`).
- **Metallic Accents:** Use high-contrast silver (#C0C0C0) for small UI ornaments like scroll indicators and separators.

## Shapes

The shape language is **Soft-Industrial**. We avoid extreme "pill" shapes for primary containers to prevent a "toy-like" appearance, opting instead for professional, subtle radii that feel like precision-milled aluminum.

- **Primary Containers:** 8px radius (`rounded-md`).
- **Interactive Elements (Buttons/Inputs):** 4px radius (`rounded-sm`) for a sharper, more technical feel.
- **Ornaments:** Use 45-degree clipped corners (chamfered edges) for decorative elements or specialized data readouts to reinforce the sci-fi HUD aesthetic.

## Components

- **Buttons:** 
    - *Primary:* Gradient fill (Cyan to Purple) with white text and a `0px 0px 15px rgba(0, 242, 255, 0.5)` glow. On hover, the glow intensity doubles and the button scales by 1.02x.
    - *Ghost:* 1px silver border with glass background. Hover state triggers a "scanline" animation or neon border pulse.
- **Cards (AI Tools):** 
    - Glassmorphic base. On hover, apply a "Holographic Tilt" (3D transform) and change the border color from silver to a pulsating Neon Blue.
- **Input Fields:** 
    - Minimalist floating labels in Space Mono. The bottom border is a 1px silver line that expands into a Cyan-to-Purple gradient line when focused.
- **Navbars:** 
    - Fixed at the top with a heavy 40px backdrop-blur. Links have no underline; instead, an active state is shown by a small glowing "dot" or "pixel" beneath the text.
- **Dashboard Charts:** 
    - Use glowing lines (Neon Blue) with area fills having a 0.1 opacity gradient. Data points should have a "bloom" effect.
- **Contact Forms:** 
    - Housed in a large "Console" style container. Labels use `label-sm` (Space Mono) with 50% opacity, shifting to 100% opacity and glowing when the field is active.