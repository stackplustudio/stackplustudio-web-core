# StackPlus Brand Assets & Logo Usage Standards

The repository root [`image/`](../image/) directory is the **single authoritative source** of approved StackPlus Studio visual assets.

Original files must **never** be overwritten, cropped, stretched, recolored, or replaced with placeholder/AI-generated alternatives.

---

## 1. Verified Asset Inventory

Alpha transparency and pixel dimensions were verified directly from the PNG pixel data (32-bit ARGB).

### Transparent Logos — `image/logo/transparent/`

| Source File | Dimensions | Aspect Ratio | Size | Alpha Transparency | Recommended Background | Primary Usage |
|---|---|---|---|---|---|---|
| `Biru-Logo-no-bg.png` | 4500 × 4500 | 1:1 | 112 KB | Verified transparent | Light surfaces (`#FFFFFF`, `#FCFBF6`, `#FDFBF7`) | Compact brand mark, favicon source, badges |
| `Biru-text-no-bg.png` | 4500 × 2250 | 2:1 | 89.5 KB | Verified transparent | Light surfaces (`#FFFFFF`, `#FCFBF6`, `#FDFBF7`) | Headers, light footers, login/auth pages |
| `Putih-Logo-no-bg.png` | 4500 × 4500 | 1:1 | 109.7 KB | Verified transparent | Dark or brand-blue surfaces (`#0053F1`, `#2A2724`) | Dark sidebars, compact dark headers |
| `Putih-text-no-bg.png` | 4500 × 2251 | ~2:1 | 85.2 KB | Verified transparent | Dark or brand-blue surfaces (`#0053F1`, `#2A2724`) | Dark footers, dark navbars, hero banners |

### Contained Logos (Solid Background) — `image/logo/background/`

| Source File | Dimensions | Aspect Ratio | Size | Background Status | Primary Usage |
|---|---|---|---|---|---|
| `Biru-Logo-with-bg.png` | 4500 × 4500 | 1:1 | 118.3 KB | Solid white background (opaque) | Social avatar, contained icon tiles |
| `Putih-Logo-with-bg.png` | 4500 × 4500 | 1:1 | 118.2 KB | Solid blue background (opaque) | App icon, social profile avatar |
| `Biru-text-with-bg.png` | 4500 × 2250 | 2:1 | 98.4 KB | White background (thin alpha edge) | Contained documents / slide covers |
| `Putih-text-with-bg.png` | 4500 × 2251 | ~2:1 | 98.5 KB | Blue background (thin alpha edge) | Contained banners / brand cards |

### Banners — `image/banners/`

| Source File | Dimensions | Aspect Ratio | Size | Background Status | Primary Usage |
|---|---|---|---|---|---|
| `Image-Background.png` | 4500 × 2250 | 2:1 | 2.84 MB | Full opaque blue artwork with white wordmark | Marketing hero backdrop, OpenGraph banner |

### Guidelines — `image/guidelines/`

| Source File | Dimensions | Aspect Ratio | Size | Background Status | Primary Usage |
|---|---|---|---|---|---|
| `Logo Text Guide.png` | 4500 × 2250 | 2:1 | 100.6 KB | Opaque blue construction grid | Reference for proportions and clear space |

---

## 2. Web Application Integration (`apps/web`)

Do **not** reference local filesystem paths from frontend code.

Web-served copies of the transparent logos live in `apps/web/public/brand/` and are referenced exclusively through the central module [`apps/web/src/lib/brand-assets.ts`](../apps/web/src/lib/brand-assets.ts):

| Key in `BRAND_ASSETS` | Public Path | Source Original |
|---|---|---|
| `logoMarkBlue` | `/brand/stackplus-logo-blue.png` | `image/logo/transparent/Biru-Logo-no-bg.png` |
| `logoMarkWhite` | `/brand/stackplus-logo-white.png` | `image/logo/transparent/Putih-Logo-no-bg.png` |
| `wordmarkBlue` | `/brand/stackplus-wordmark-blue.png` | `image/logo/transparent/Biru-text-no-bg.png` |
| `wordmarkWhite` | `/brand/stackplus-wordmark-white.png` | `image/logo/transparent/Putih-text-no-bg.png` |

---

## 3. Usage Rules

1. **Headers, footers, navbars, auth pages, and dashboards**: Always use a **transparent** variant (`wordmarkBlue` on light backgrounds, `wordmarkWhite` on dark/blue backgrounds). Do not wrap transparent logos in unnecessary solid boxes.
2. **Aspect ratio & rendering**: Preserve original proportions using `h-* w-auto object-contain` (or `object-cover` only for full-bleed decorative banners like `Image-Background.png`).
3. **Clear space & contrast**: Follow `image/guidelines/Logo Text Guide.png`. Never place `wordmarkBlue` on dark blue or `wordmarkWhite` on light surfaces.
4. **Product & e-commerce templates**: Keep brand assets separate from merchant product inventory. Never reuse StackPlus logos or `Image-Background.png` as placeholder product photos.
5. **Performance**: Because original PNGs in `image/` are 4500px masters for print/high-DPI safety, use `next/image` (with proper `width`/`height`) in web applications so browsers do not download unnecessarily oversized assets.
