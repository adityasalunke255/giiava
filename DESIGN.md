---
name: Agri-Tech Precision
colors:
  surface: '#fafaf5'
  surface-dim: '#dadad6'
  surface-bright: '#fafaf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4ef'
  surface-container: '#eeeee9'
  surface-container-high: '#e8e8e4'
  surface-container-highest: '#e2e3de'
  on-surface: '#1a1c19'
  on-surface-variant: '#414844'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f1f1ec'
  outline: '#717973'
  outline-variant: '#c1c8c2'
  surface-tint: '#3f6653'
  primary: '#012d1d'
  on-primary: '#ffffff'
  primary-container: '#1b4332'
  on-primary-container: '#86af99'
  inverse-primary: '#a5d0b9'
  secondary: '#57615c'
  on-secondary: '#ffffff'
  secondary-container: '#d8e2dc'
  on-secondary-container: '#5b6560'
  tertiary: '#372200'
  on-tertiary: '#ffffff'
  tertiary-container: '#533600'
  on-tertiary-container: '#db9a2b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c1ecd4'
  primary-fixed-dim: '#a5d0b9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#274e3d'
  secondary-fixed: '#dbe5df'
  secondary-fixed-dim: '#bfc9c3'
  on-secondary-fixed: '#151d1a'
  on-secondary-fixed-variant: '#3f4945'
  tertiary-fixed: '#ffddb2'
  tertiary-fixed-dim: '#ffb94c'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#624000'
  background: '#fafaf5'
  on-background: '#1a1c19'
  surface-variant: '#e2e3de'
  deep-forest: '#1B4332'
  soft-sage: '#D8E2DC'
  data-amber: '#F5B041'
  surface-white: '#FFFFFF'
  ink-black: '#141414'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 24px
  card-gap: 32px
  section-margin: 80px
---

## Brand & Style

The brand identity is rooted in the intersection of agricultural heritage and modern biotechnology. The design system shifts from a utilitarian data-entry aesthetic to a sophisticated, high-performance platform that feels both technical and organic. 

The style is **Modern Corporate with Minimalist influences**, emphasizing clarity, environmental responsibility, and precision. We utilize generous whitespace to allow complex nutritional data to breathe, while employing a structured grid to maintain the "precision" aspect of the brand. Visual interest is generated through high-quality iconography and a "layered" surface approach that separates the three core species tracks (Aqua, Poultry, Dairy) into distinct, identifiable zones.

## Colors

The palette is anchored by **Deep Forest (#1B4332)**, representing the core brand authority and stability. This is balanced by **Soft Sage**, which acts as a bridge between the dark primary and the neutral background, used for secondary buttons and container fills.

**Surface White** and **Neutral (#F9F9F4)** are the primary canvas colors to ensure a "crisp" feel. **Data Amber** is reserved strictly for functional accents: warnings, active states in charts, or specific calls to action that require immediate attention. Use **Ink Black** for primary text to ensure maximum readability against the light backgrounds.

## Typography

This system uses a high-contrast pairing to distinguish between "Information" and "Action." 

**Montserrat** is used for headlines to provide a bold, geometric, and modern feel that commands attention. Its wide stance conveys stability. 
**Inter** is the workhorse for all body copy and data-heavy interfaces. It is chosen for its exceptional legibility at small sizes and its neutral, technical character. 

For the "Species Tracks," headlines should always use the `headline-lg` tier with a corresponding large icon to ensure immediate visual hierarchy. Use `label-md` for metadata and category tags to create a clear "scan line" for the user.

## Layout & Spacing

The layout moves away from dense, row-based lists toward a **Fixed-Width Grid System (12 columns)** that transitions to a **Fluid Single Column** on mobile devices.

- **Desktop:** 12 columns, 24px gutters, max-width 1280px.
- **Tablet:** 8 columns, 16px gutters.
- **Mobile:** 4 columns, 16px gutters, 16px side margins.

We employ a "Spacious Card" philosophy. Components should have significant internal padding (minimum 32px) to prevent data from feeling cramped. Negative space is used intentionally to separate the three main species tracks, effectively treating each as its own "land" within the application.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layering** combined with **Ambient Shadows**. 

The base background is the neutral off-white. Cards sit on this surface with a "Level 1" shadow—an extremely soft, diffused blur (0px 4px 20px rgba(27, 67, 50, 0.08))—which gives them a subtle lift without appearing heavy. 

For interactive elements like hovered cards or open modals, we use "Level 2" elevation, increasing the shadow spread and adding a 1px border in **Soft Sage** to define the edges. This creates a tactile, physical feeling that helps the user understand where they are interacting.

## Shapes

The design system adopts a **Rounded** aesthetic to soften the technical nature of the content. 

Containers and primary cards use a `2xl` corner radius (1.5rem / 24px) to create a friendly, modern container for data. Buttons and input fields follow a `lg` radius (0.75rem / 12px) to maintain consistency while signaling interactivity. This high degree of roundedness differentiates the product from typical "stiff" enterprise software.

## Components

### Buttons
- **Primary:** Deep Forest background, Surface White text. Generous padding (16px top/bottom, 32px left/right). Bold Montserrat labels.
- **Secondary:** Soft Sage background, Deep Forest text. Same padding as primary.
- **Ghost:** No background, Deep Forest border (1px) and text.

### Cards
Cards are the primary organizational unit. Each card must have a 24px corner radius. For the species tracks, cards should feature a large (48px+) icon in the top right corner, color-coded or themed to the specific track (Aqua, Poultry, Dairy).

### Input Fields
Fields should use the Neutral background with a Soft Sage border. On focus, the border transitions to Deep Forest with a subtle 2px outer glow.

### Chips/Tags
Use for species categorization or status. These should be "Pill-shaped" with Inter Semibold text at 12px, using a lower opacity version of the brand colors (e.g., 10% Deep Forest fill for a "Active" tag).

### Navigation
A clean, top-anchored bar using Surface White with a very subtle bottom shadow. The logo is left-aligned, and primary navigation items use Inter Medium with 16px tracking.