# Reference Analysis — `https://fulltimestore.in/`

> **Investigation Method:** Live browser inspection via REA `capture_browser_scenario` (Chromium 159.0.4402.55) at Desktop (`1280×720`) and Mobile (`390×844`), DOM/CSS extraction, and viewport screenshots.
> **Reference Platform:** Shopify storefront running the **Concept** theme (`schema_version: 6.0.3`, `theme_store_id: 2412`), enhanced with `Swiper` v11 and Judge.me reviews.

---

## 1. Page Dimensions, Containers & Breakpoints

| Token / Metric | Observed Value | Notes |
|---|---|---|
| **Max Page Width (`--page-width`)** | `2000px` | Full-bleed hero/banners; content constrained to `--page-container` |
| **Container Formula (`--page-container`)** | `min(calc(100vw - var(--page-padding) * 2), max(var(--page-width), 1280px))` | Responsive fluid container |
| **Page Padding (`--page-padding`)** | Mobile: `1.25rem` (`20px`, `--sp-5`) → Tablet: `2.25rem` (`36px`, `--sp-9`) → Desktop: `3rem` (`48px`, `--sp-12`) | Scales across breakpoints |
| **Grid Gap (`--grid-gap`)** | `clamp(40px, 20vw, 60px)` / `--gap-padding: clamp(1.25rem, 2.526vw, 3rem)` | Generous editorial spacing |
| **Announcement Bar (`--topbar-height`)** | `3rem` (`48px`, `--sp-12`), `3.5rem` (`56px`, `--sp-14`) at `>= 1536px` | Full-width pitch-black bar |
| **Header Height (`--header-height`)** | `116.0px` (measured on `<html>` style) | Transparent overlay on homepage hero; solid dark `#141414` on inner pages |
| **Mobile Breakpoints** | `700px`, `767px` / `768px`, `850px`, `1024px`, `1050px`, `1280px`, `1536px` | Tailwind-aligned `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px) |

---

## 2. Color System (Extracted CSS Custom Properties)

| Role | CSS Variable | RGB / Hex Value | Usage |
|---|---|---|---|
| **Page Background** | `--color-base-background` | `rgb(251, 250, 248)` / `#FBFAF8` | Warm off-white / alabaster canvas |
| **Primary Text** | `--color-base-text` | `rgb(23, 23, 23)` / `#171717` | Near-black editorial ink |
| **Primary CTA / Accent** | `--color-base-button` | `rgb(228, 46, 45)` / `#E42E2D` | Crimson red (`Add to cart`, announcement text, hero CTA) |
| **Button Text (Primary)** | `--color-base-button-text` | `rgb(23, 23, 23)` / `#171717` | High-contrast dark ink on red CTA |
| **Sale Price & Badge** | `--color-sale-price` / `--color-sale-tag` | `rgb(225, 29, 72)` / `#E11D48` | Rose-crimson `Save XX%` tag & sale price |
| **Sale Tag Text** | `--color-sale-tag-text` | `rgb(255, 255, 255)` / `#FFFFFF` | White text on sale badge |
| **Highlight / Acid Lime Accent** | `--color-rating` / `--jdgm-star-color` | `rgb(205, 255, 101)` / `#CDFF65` | Collection hero heading, `Hide filters` & `Sort by` buttons, star ratings |
| **Soft Highlight** | `--color-base-highlight` | `rgb(247, 254, 231)` / `#F7FEE7` | Subtle lime tint |
| **Drawer Background** | `--color-drawer-background` | `rgb(246, 247, 244)` / `#F6F7F4` | Warm stone drawer surface (Cart, Search, Quick View) |
| **Drawer Primary Button** | `--color-drawer-button-background` | `rgb(23, 23, 23)` / `#171717` | Solid black `Check out`, `ADD` upsell buttons |
| **Success Status** | `--color-success-text` / `--color-success-background` | `#4D7C0F` on `#F1F4EC` | `In stock, ready to ship` pill |
| **Error / Sold Out** | `--color-error-text` / `--color-error-background` | `#BE123C` on `#FFF1F2` | Sold-out variant / validation error |
| **Dark Header / Bar Surface** | `--gradient-background` | `#000000` / `#141414` | Announcement bar, inner-page header, collection banner |

---

## 3. Typography & Type Scale

| Role | CSS Variable | Value |
|---|---|---|
| **Heading Font** | `--font-heading-family` | `Barlow, sans-serif` (`weight: 500`, `line-height: 1`, `letter-spacing: -0.03em`, `text-transform: uppercase`) |
| **Body Font** | `--font-body-family` | `Lato, sans-serif` (`weight: 400`, `line-height: 1.2`, `letter-spacing: 0.0em`) |
| **Display Accent** | — | `Bayon, sans-serif` (used in hero/promotional display blocks) |
| **Navigation** | `--font-navigation-size` / `weight` | `clamp(0.875rem, 0.748rem + 0.3174vw, 1.125rem)`, weight `500` |
| **Buttons** | `--font-button-size` / `weight` | `clamp(0.875rem, 0.8115rem + 0.1587vw, 1.0rem)`, weight `500` |
| **Product Titles** | `--font-product-size` / `weight` | `clamp(1.0rem, 0.873rem + 0.3175vw, 1.25rem)`, weight `500` |
| **Scale Tokens** | `--text-3xs` .. `--text-8xl` | `0.5625rem` (9px) → `0.75rem` (12px) → `0.875rem` (14px) → `1rem` (16px) → `1.125rem` (18px) → `1.375rem` (22px) → `1.75rem` (28px) → `2.125rem` (34px) → `2.875rem` (46px) → `3.625rem` (58px) → `4.375rem` (70px) → `5.875rem` (94px) |

---

## 4. Component & Surface Styling

### Borders, Radii & Shadows
- **Sharp Brutalist/Editorial Geometry:**
  - `--rounded-button: 0rem` (`0px`)
  - `--rounded-input: 0rem` (`0px`)
  - `--rounded-card: 0rem` (`0px`)
  - `--rounded-block: 0rem` (`0px`)
  - `--buttons-border-width: 1px` (`border-opacity: 1.0`)
  - `--card-border-width: 0.0rem`, `--card-shadow-opacity: 0.1`
  - `--icon-weight: 1.5px` (clean 1.5px stroke SVG icons)

### Buttons
1. **Hero Outlined CTA (`SHOP NOW →`)**: `1px solid #E42E2D`, transparent fill, `#E42E2D` uppercase text + arrow icon, `0px` radius.
2. **Primary Action (`ADD TO CART`)**: Solid `#E42E2D` fill, `#171717` uppercase text, `0px` radius, full-width in PDP CTA row.
3. **Secondary / Drawer CTA (`Check out`, `ADD Rs. ...`)**: Solid `#171717` fill, `#FFFFFF` text, `0px` radius.
4. **Filter / Sort Controls (Collection Page)**: `#CDFF65` (acid-lime) fill, `1px solid` dark border, `#171717` text, `0px` radius.

### Product Card (`.product-card.product-card--standard`)
- **Aspect Ratio**: Portrait (`media--portrait` / `3:4` or `4:5` container).
- **Badges & Quick Actions**:
  - Top-left: `Save XX%` rectangular badge (`#E11D48` fill, `#FFFFFF` text).
  - Top-right / overlay: `View` quick-view trigger button.
  - Bottom image overlay / hover action: `Choose options` button (or disabled `Sold Out`).
  - Secondary image hover / carousel: `.product-card__carousel` cycles product images on hover on desktop (`hidden md:block`).
- **Content Block (`.product-card__content`)**: Centered or left-aligned title (`product-card__title`, `font-medium leading-tight`) + `Sale price` (bold/crimson) alongside strikethrough `Regular price`.

### Product Detail Page (PDP)
- **Layout**: 2-column desktop grid — left `Gallery Viewer` (2-up image grid with modal zoom triggers `Open media X in modal`), right sticky details column.
- **Variant Pills**: Sharp-cornered rectangular radio buttons; selected state has `2px solid #171717` border; sold-out state has muted pink/red border + diagonal/horizontal strikethrough.
- **Complementary Upsells (`PAIR IT WITH:`)**: Bordered list rows with square thumbnail, product title, and inline `#171717` `ADD Rs. ...` button.
- **Accordions**: Hairline-separated collapsible groups (`Description`, `Shipping Policy`, `Return Policy`).

### Drawers & Overlays
- **Search Drawer (`#SearchDrawer`)**: Slide-over drawer on `#F6F7F4` surface with live predictive search (`Suggestions` with `<mark>` match highlights + `Products` list with thumbnails & prices).
- **Cart Drawer (`#CartDrawer`)**: Slide-over drawer on `#F6F7F4` with `Cart` / `Recently viewed` tabs, live free-shipping progress bar (`Rs. 999` threshold), line-item quantity steppers (`-` / `+`) and `Remove`, `You may also like` upsell carousel, expandable `Order note` / `Shipping` / `Discount` sub-dialogs, subtotal, `Check out`, and `View cart`.
- **Quick View Drawer (`x-modal drawer`)**: Opens from card `Choose options` / `View` with gallery, Judge.me rating, variant pills, low-stock urgency notice, quantity stepper, `Add to cart`, `Buy it now`, and `View full details`.
- **Mobile Bottom Dock (`390×844`)**: Fixed bottom bar with 4 actions (`Home`, `Menu`, `Search`, `Account`).

---

## 5. Animation & Interaction Timing

- **CSS Transitions**: `transition: opacity var(--animation-short)`, `transition: all 0.25s ease 0s`.
- **Magnetic Hover (`magnet-element` / `magnet-link`)**: Nav links duplicate text (`.btn-text` + `.btn-duplicate`) for vertical slide-swap hover animation.
- **Scroll & Marquee**: Continuous horizontal scrolling text (`scrolling-text-section`) with `Pause scrolling` accessibility control; `Swiper` v11 carousels with `Previous` / `Next` / pagination dots and `Pause slideshow` toggle.
- **Heading Highlights (`highlighted-text`)**: Inline SVG `icon-squiggle-underline-2` (`data-style="scribble"`) beneath key section headings (`featured collection`, `types of shirts`, `CLEARANCE SALE`, `BEST DEALS`, `Passion`).

---

## 6. Visual Reference Captures

Captured via REA `capture_browser_scenario` and stored in conversation scratch artifacts:
- **Homepage (Desktop `1280×720`)**: [home_desktop.png](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6229a89d-3d4a-4bd3-9be7-713f61e13980/scratch/home_desktop.png)
- **Collection Page (Desktop `1280×720`)**: [collection_desktop.png](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6229a89d-3d4a-4bd3-9be7-713f61e13980/scratch/collection_desktop.png)
- **Product Detail Page (Desktop `1280×720`)**: [pdp_desktop.png](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6229a89d-3d4a-4bd3-9be7-713f61e13980/scratch/pdp_desktop.png)
