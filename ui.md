# 🎨 Stack Plus Studio — UI Design System

> **UI Core / Main Design System**
>
> Dokumen ini merupakan **single source of truth** untuk seluruh desain UI/UX Stack Plus Studio dan seluruh product, website, portfolio, dashboard, SaaS, landing page, internal tools, maupun aplikasi client yang dikembangkan menggunakan identitas visual Stack Plus Studio.

---

# 1. 🎯 Purpose

`ui.md` adalah **main UI core** untuk menjaga seluruh produk Stack Plus Studio memiliki identitas visual yang konsisten.

Dokumen ini harus menjadi referensi utama sebelum:

* Membuat halaman baru.
* Membuat component baru.
* Membuat landing page.
* Membuat dashboard.
* Membuat portfolio.
* Membuat website company.
* Membuat SaaS.
* Membuat internal tools.
* Membuat mobile-responsive interface.
* Menggunakan AI untuk menghasilkan UI.
* Memilih warna.
* Memilih font.
* Menentukan radius.
* Menentukan spacing.
* Menentukan shadow.
* Menentukan button.
* Menentukan card.
* Menentukan navbar.
* Menentukan modal.
* Menentukan form.
* Menentukan layout.

Tujuan utamanya:

```text
ONE COMPANY
     ↓
ONE VISUAL LANGUAGE
     ↓
ONE DESIGN SYSTEM
     ↓
ALL PRODUCTS LOOK CONSISTENT
```

---

# 2. 🏢 Stack Plus Visual Identity

Stack Plus Studio memiliki karakter visual:

```text
Modern
+
Professional
+
Technology-driven
+
Minimal
+
Clean
+
Premium
+
Friendly
+
Confident
```

Visual Stack Plus tidak boleh terlihat:

```text
❌ Terlalu ramai
❌ Terlalu colorful
❌ Terlalu playful
❌ Terlalu corporate-kaku
❌ Terlalu flat
❌ Terlalu banyak gradient
❌ Terlalu banyak shadow
❌ Terlalu banyak border
❌ Terlalu banyak radius berbeda
```

Visual Stack Plus harus terasa:

```text
Clean
     ↓
Modern
     ↓
Premium
     ↓
Technology
     ↓
Trustworthy
```

---

# 3. 🧬 Core Design Philosophy

Stack Plus menggunakan kombinasi:

```text
Minimalism
+
Glassmorphism
+
Modern SaaS UI
+
Clean Typography
+
Strong Blue Accent
+
Soft Neutral Background
+
Rounded Components
```

Namun **glassmorphism bukan berarti semua elemen harus transparan**.

Glassmorphism digunakan sebagai visual enhancement.

Prioritas tetap:

```text
1. Usability
2. Readability
3. Hierarchy
4. Consistency
5. Aesthetic
```

Jika glass effect membuat text sulit dibaca, **kurangi glass effect**.

---

# 4. 🎨 Brand Color System

## 4.1 Primary Brand Color

Warna utama Stack Plus:

```text
Primary Blue
#0053FF
```

RGB:

```text
rgb(0, 83, 255)
```

Primary Blue digunakan untuk:

* Primary button.
* Active navigation.
* Link.
* Accent.
* Selected state.
* Important CTA.
* Highlight.
* Icon accent.
* Focus state.
* Brand elements.

Contoh:

```css
--sp-primary: #0053FF;
```

---

# 5. 🔵 Primary Blue Scale

Gunakan scale berikut untuk kebutuhan UI.

```text
Blue 50
#EFF6FF

Blue 100
#DBEAFE

Blue 200
#BFDBFE

Blue 300
#93C5FD

Blue 400
#60A5FA

Blue 500
#3B82F6

Blue 600
#0053FF

Blue 700
#0047D9

Blue 800
#003BB3

Blue 900
#002F8F

Blue 950
#001F66
```

### Usage

```text
Blue 50
→ background subtle

Blue 100
→ selected background

Blue 200
→ soft border

Blue 300
→ decorative accent

Blue 400
→ secondary accent

Blue 500
→ hover / intermediate accent

Blue 600
→ MAIN BRAND COLOR

Blue 700
→ hover primary

Blue 800+
→ dark accent / special usage
```

---

# 6. 🌑 Dark Brand Colors

Stack Plus menggunakan dark navy sebagai fondasi typography dan dark surfaces.

```text
Navy 950
#00232C

Navy 900
#072932

Navy 800
#0B3540

Navy 700
#123F4A
```

Primary dark text:

```text
#00232C
```

Digunakan untuk:

* Heading.
* Navigation.
* Important text.
* Footer.
* Dark sections.
* Dark glass surfaces.

---

# 7. 🤍 Neutral Color System

Background utama Stack Plus tidak menggunakan pure white sebagai default.

Gunakan warm/off-white:

```text
Background
#FBFBF3
```

Secondary background:

```text
#F8F6ED
```

White:

```text
#FFFFFF
```

Soft white:

```text
#FEFEF9
```

Neutral scale:

```text
Neutral 50
#FEFEF9

Neutral 100
#FBFBF3

Neutral 200
#F8F6ED

Neutral 300
#F3F3F0

Neutral 400
#E8E8E3

Neutral 500
#D6D6CF

Neutral 600
#A8A8A0

Neutral 700
#707068

Neutral 800
#44443F

Neutral 900
#20201D

Neutral 950
#101010
```

---

# 8. 🎯 Semantic Colors

Gunakan semantic colors secara konsisten.

## Success

```text
#16A34A
```

## Warning

```text
#F59E0B
```

## Error

```text
#DC2626
```

## Info

```text
#2563EB
```

Semantic colors hanya digunakan ketika memiliki arti semantik.

Jangan menggunakan warna merah hanya sebagai dekorasi.

---

# 9. 🖋️ Typography

## Primary Font

Stack Plus menggunakan:

```text
Inter
```

Inter digunakan untuk:

* Heading.
* Body.
* Navigation.
* Button.
* Form.
* Card.
* Dashboard.
* Landing page.
* Portfolio.
* Product interface.

---

# 10. Typography Hierarchy

## Display

Untuk hero utama.

```text
Font:
Inter

Weight:
700

Size:
64px

Line Height:
1.05

Letter Spacing:
-0.04em
```

Desktop:

```text
64px
```

Tablet:

```text
52px
```

Mobile:

```text
40px
```

---

# 11. H1

```text
Font Size:
48px

Line Height:
1.1

Weight:
700

Letter Spacing:
-0.035em
```

Mobile:

```text
36px
```

---

# 12. H2

```text
Font Size:
40px

Line Height:
1.15

Weight:
700

Letter Spacing:
-0.03em
```

Mobile:

```text
32px
```

---

# 13. H3

```text
Font Size:
28px

Line Height:
1.2

Weight:
700
```

Mobile:

```text
24px
```

---

# 14. H4

```text
Font Size:
22px

Line Height:
1.3

Weight:
650
```

---

# 15. Body Large

```text
Font Size:
18px

Line Height:
1.6

Weight:
400
```

Digunakan untuk:

* Hero description.
* Section introduction.
* Important paragraph.

---

# 16. Body

```text
Font Size:
16px

Line Height:
1.6

Weight:
400
```

Ini adalah ukuran body text utama.

---

# 17. Body Small

```text
Font Size:
14px

Line Height:
1.5

Weight:
400
```

Digunakan untuk:

* Supporting text.
* Metadata.
* Secondary information.

---

# 18. Caption

```text
Font Size:
12px

Line Height:
1.4

Weight:
500
```

Digunakan untuk:

* Labels.
* Metadata.
* Small descriptions.

---

# 19. Typography Rules

## Heading

Heading harus:

```text
Dark
Strong
Short
Clear
```

Contoh:

```text
Build Better
Digital Products
```

Boleh menggunakan:

```text
Build Better
<span>Digital Products</span>
```

dengan:

```text
Digital Products = Primary Blue
```

---

## Jangan

Jangan menggunakan:

```text
5+ font families
```

Jangan menggunakan font decorative untuk UI utama.

Jangan menggunakan:

```text
Comic
Display
Handwriting
Decorative
```

sebagai typography utama.

---

# 20. 🔵 Brand Accent Typography

Untuk membuat visual Stack Plus lebih kuat, bagian tertentu dari heading dapat menggunakan Primary Blue.

Contoh:

```text
Our Expertise That
Drives Impact
```

Dengan:

```text
Our Expertise That
= Dark Navy

Drives Impact
= Primary Blue
```

Penggunaan accent harus selektif.

Jangan membuat seluruh heading berwarna biru.

---

# 21. 📐 Spacing System

Gunakan sistem spacing berbasis kelipatan 4.

```text
4px
8px
12px
16px
20px
24px
32px
40px
48px
56px
64px
80px
96px
120px
```

---

# 22. Standard Spacing

## Card Internal

```text
Padding:
24px
```

Large card:

```text
32px
```

---

## Section

Desktop:

```text
96px vertical
```

Tablet:

```text
72px vertical
```

Mobile:

```text
56px vertical
```

---

## Heading → Description

```text
16px - 24px
```

---

## Description → CTA

```text
24px - 32px
```

---

# 23. 📦 Container System

Maximum content width:

```text
1280px
```

Standard:

```css
max-width: 1280px;
margin-inline: auto;
padding-inline: 24px;
```

Large desktop:

```text
1440px+
```

tetap menggunakan content width maksimum sekitar:

```text
1280px
```

Tujuannya menjaga website tidak terlalu melebar.

---

# 24. Responsive Container

Desktop:

```text
max-width: 1280px
padding: 24px
```

Tablet:

```text
padding: 32px
```

Mobile:

```text
padding: 20px
```

Mobile tidak boleh menggunakan padding horizontal terlalu kecil.

Minimum:

```text
16px
```

Recommended:

```text
20px
```

---

# 25. 🧊 Glassmorphism Core

Glassmorphism adalah salah satu karakter utama Stack Plus.

Namun effect harus:

```text
Soft
Clean
Professional
Subtle
```

Bukan:

```text
Heavy blur
Extreme transparency
Rainbow gradient
Excessive glow
```

---

# 26. Glass Surface

Standard glass card:

```css
background: rgba(255, 255, 255, 0.60);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.55);
```

---

# 27. Strong Glass Surface

Untuk floating panel:

```css
background: rgba(255, 255, 255, 0.72);
backdrop-filter: blur(24px);
-webkit-backdrop-filter: blur(24px);
border: 1px solid rgba(255, 255, 255, 0.65);
```

---

# 28. Dark Glass

Untuk dark section:

```css
background: rgba(7, 41, 50, 0.72);
backdrop-filter: blur(24px);
-webkit-backdrop-filter: blur(24px);
border: 1px solid rgba(255, 255, 255, 0.10);
```

---

# 29. Blue Glass

Untuk highlight Stack Plus:

```css
background: rgba(0, 83, 255, 0.10);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(0, 83, 255, 0.20);
```

Blue glass hanya digunakan untuk:

* Selected card.
* Highlight.
* CTA area.
* Feature highlight.
* Special status.

Jangan menjadikan seluruh halaman blue glass.

---

# 30. 🌫️ Background Decoration

Glassmorphism membutuhkan background yang memiliki sedikit visual depth.

Gunakan decorative blur blobs secara subtle.

Contoh:

```css
background:
  radial-gradient(
    circle at 10% 10%,
    rgba(0, 83, 255, 0.10),
    transparent 30%
  );
```

Dekorasi harus:

```text
Subtle
Low opacity
Large
Blurred
```

Jangan menggunakan banyak blob kecil.

---

# 31. 🚫 Gradient Rules

Gradient boleh digunakan tetapi sangat terbatas.

Preferred:

```text
Blue → Transparent
```

atau:

```text
White → Transparent
```

Hindari:

```text
Blue → Purple → Pink
```

Hindari rainbow gradient.

Stack Plus harus tetap terlihat sebagai:

```text
Blue Technology Brand
```

bukan generic AI startup template.

---

# 32. 🔲 Border Radius System

Stack Plus menggunakan rounded interface.

Standard:

```text
12px
```

Card:

```text
20px
```

Large card:

```text
24px
```

Hero container:

```text
28px
```

Pill:

```text
9999px
```

---

# 33. Radius Tokens

```css
--radius-sm: 10px;
--radius-md: 14px;
--radius-lg: 20px;
--radius-xl: 24px;
--radius-2xl: 28px;
--radius-full: 9999px;
```

---

# 34. Card Standard

Default Stack Plus card:

```css
border-radius: 20px;
padding: 24px;
```

Visual:

```text
┌───────────────────────────────┐
│                               │
│   Icon                        │
│                               │
│   Card Title                  │
│                               │
│   Description                 │
│                               │
│   Action →                    │
│                               │
└───────────────────────────────┘
```

---

# 35. Glass Card

Default glass card:

```css
background: rgba(255,255,255,0.60);
backdrop-filter: blur(20px);
border: 1px solid rgba(255,255,255,0.55);
border-radius: 20px;
```

---

# 36. Featured Card

Featured card menggunakan Primary Blue.

```css
background: #0053FF;
color: white;
border-radius: 20px;
```

Featured card dapat digunakan untuk:

* Highlight service.
* Main product.
* Featured portfolio.
* Important feature.

---

# 37. Card Hover

Hover harus subtle.

Contoh:

```css
transform: translateY(-4px);
```

dan:

```css
box-shadow: 0 20px 40px rgba(0, 35, 44, 0.08);
```

Transition:

```text
200ms - 300ms
```

Jangan menggunakan hover yang terlalu agresif.

---

# 38. Shadow System

Stack Plus menggunakan soft shadow.

## Small

```css
box-shadow:
0 4px 12px rgba(0, 35, 44, 0.05);
```

## Medium

```css
box-shadow:
0 10px 30px rgba(0, 35, 44, 0.08);
```

## Large

```css
box-shadow:
0 20px 50px rgba(0, 35, 44, 0.10);
```

Shadow harus terasa:

```text
Soft
Airy
Premium
```

Bukan:

```text
Dark
Heavy
Harsh
```

---

# 39. 🧭 Navigation

Navigation Stack Plus harus terlihat seperti floating glass navigation.

Karakter:

```text
Rounded
Floating
Glass
Minimal
```

Contoh:

```text
      ┌──────────────────────────────────────────┐
      │ LOGO   HOME   ABOUT   SERVICE   CONTACT │
      └──────────────────────────────────────────┘
```

---

# 40. Navbar Style

```css
background: rgba(255,255,255,0.70);
backdrop-filter: blur(20px);
border: 1px solid rgba(255,255,255,0.60);
border-radius: 9999px;
```

Navbar dapat menggunakan:

```text
box-shadow:
0 8px 30px rgba(0,35,44,0.06);
```

---

# 41. Active Navigation

Active menu menggunakan:

```text
Primary Blue
```

Style:

```text
Blue background
White text
Pill shape
```

Contoh:

```text
HOME
```

dengan:

```css
background: #0053FF;
color: #FFFFFF;
border-radius: 9999px;
```

---

# 42. Navigation CTA

CTA utama seperti:

```text
Book a Session
Book a Call
Start a Project
Contact Us
```

menggunakan dark surface atau Primary Blue.

Untuk CTA utama perusahaan:

```text
Dark Navy
+
White text
```

dengan small accent indicator:

```text
●
```

warna:

```text
Primary Blue
```

atau warna accent yang sesuai konteks.

---

# 43. 🔘 Button System

Stack Plus menggunakan tiga jenis button utama.

```text
Primary
Secondary
Ghost
```

---

# 44. Primary Button

```text
Background:
#0053FF

Text:
#FFFFFF

Radius:
9999px

Height:
44px - 48px

Horizontal Padding:
20px - 24px
```

Contoh:

```text
[ Get Started → ]
```

---

# 45. Secondary Button

```text
Background:
rgba(255,255,255,0.60)

Border:
rgba(255,255,255,0.70)

Text:
#00232C

Radius:
9999px
```

---

# 46. Dark Button

```text
Background:
#101010

Text:
#FFFFFF

Radius:
9999px
```

Digunakan untuk:

* Book a Session.
* Contact.
* Important CTA.

---

# 47. Ghost Button

Tidak memiliki background solid.

```text
Background:
transparent

Text:
#0053FF
```

Hover:

```text
rgba(0,83,255,0.08)
```

---

# 48. Button Icon

Icon harus berada dengan jarak:

```text
8px
```

dari text.

Contoh:

```text
Learn More →
```

Gunakan icon sederhana.

---

# 49. Button Interaction

Standard:

```text
Duration:
200ms
```

Hover:

```text
translateY(-1px)
```

Active:

```text
translateY(0)
```

Focus:

```text
Primary Blue ring
```

---

# 50. 🧩 Iconography

Gunakan icon style:

```text
Minimal
Outline
Geometric
Consistent stroke
```

Recommended:

```text
Lucide Icons
```

Icon tidak boleh:

```text
Filled random icons
Mixed icon styles
3D icons
Emoji sebagai icon UI utama
```

---

# 51. Icon Container

Untuk card:

```text
48px × 48px
```

Background:

```text
rgba(0,83,255,0.10)
```

Radius:

```text
14px
```

Icon:

```text
20px - 24px
```

---

# 52. 📝 Form System

Form harus minimal dan clean.

Input:

```text
Height:
48px - 52px

Radius:
12px - 14px

Padding:
16px

Border:
1px
```

---

# 53. Glass Input

```css
background: rgba(255,255,255,0.55);
backdrop-filter: blur(12px);
border: 1px solid rgba(255,255,255,0.70);
```

Focus:

```css
border-color: #0053FF;
box-shadow:
0 0 0 3px rgba(0,83,255,0.12);
```

---

# 54. Form Label

Label:

```text
14px
Weight:
600

Color:
#00232C
```

Jarak label ke input:

```text
8px
```

---

# 55. 🖥️ Page Layout

Default Stack Plus page:

```text
┌─────────────────────────────────────────┐
│                 NAVBAR                  │
├─────────────────────────────────────────┤
│                                         │
│                  HERO                   │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│                 SECTION                 │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│               CARD GRID                 │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│               CTA SECTION               │
│                                         │
├─────────────────────────────────────────┤
│                 FOOTER                  │
└─────────────────────────────────────────┘
```

---

# 56. Hero Section

Hero harus memiliki:

```text
Small Label
+
Large Heading
+
Supporting Text
+
CTA
+
Visual
```

Contoh:

```text
> DIGITAL PRODUCT STUDIO

Build Digital Products
That Actually Matter

We design and build modern digital
experiences for ambitious businesses.

[ Start a Project ]
[ View Portfolio ]
```

---

# 57. Hero Background

Hero dapat menggunakan:

```text
Off-white
+
Large blurred blue orb
+
Glass elements
```

Contoh:

```text
             🔵
       blurred blue glow

   ┌──────────────────────┐
   │      HERO CONTENT    │
   └──────────────────────┘
```

Background decoration harus berada di belakang content.

---

# 58. Section Header

Section header mengikuti pola:

```text
Eyebrow
Heading
Description
```

Contoh:

```text
> EXPERTISE

Our Expertise That
Drives Impact

We offer a comprehensive range of
services to cover every aspect...
```

---

# 59. Eyebrow / Section Label

Style:

```text
12px - 14px
Uppercase
Weight 600
Letter spacing:
0.08em
```

Warna:

```text
Primary Blue
```

atau:

```text
Dark Navy
```

Contoh:

```text
> EXPERTISE <
```

---

# 60. Grid System

Desktop:

```text
3 columns
```

Tablet:

```text
2 columns
```

Mobile:

```text
1 column
```

Default gap:

```text
20px - 24px
```

---

# 61. Service Cards

Service card harus mengikuti struktur:

```text
Icon
↓
Title
↓
Description
↓
Action
```

Contoh:

```text
┌──────────────────────────┐
│   ◯                      │
│                          │
│   UI/UX Design            │
│                          │
│   Crafting intuitive     │
│   digital experiences... │
│                          │
│   Learn More →           │
└──────────────────────────┘
```

---

# 62. Featured Service Card

Featured service dapat menggunakan:

```text
Primary Blue
```

Content:

```text
White
```

Icon:

```text
White / Blue subtle
```

Featured card harus digunakan maksimal untuk item yang memang ingin ditonjolkan.

Jangan membuat seluruh card menjadi blue.

---

# 63. Portfolio Card

Portfolio card harus fokus pada visual.

Struktur:

```text
┌─────────────────────────────┐
│                             │
│        PROJECT IMAGE        │
│                             │
├─────────────────────────────┤
│ PROJECT CATEGORY            │
│ Project Name                │
│ Short Description           │
│                             │
│ View Project →              │
└─────────────────────────────┘
```

Image harus memiliki:

```text
border-radius:
20px
```

---

# 64. Portfolio Image

Portfolio image harus:

```text
Aspect Ratio:
16:10
```

atau:

```text
16:9
```

Image tidak boleh terlalu kecil.

Hover:

```text
scale(1.03)
```

dengan:

```text
overflow: hidden
```

---

# 65. 🪟 Modal

Modal menggunakan glassmorphism.

```css
background:
rgba(255,255,255,0.78);

backdrop-filter:
blur(24px);

border:
1px solid rgba(255,255,255,0.70);

border-radius:
24px;
```

Overlay:

```text
rgba(0,35,44,0.35)
```

---

# 66. Dropdown

Dropdown:

```text
Glass surface
Rounded 16px
Soft shadow
Blur 20px
```

Tidak boleh menggunakan hard black shadow.

---

# 67. Tooltip

Tooltip:

```text
Dark Navy
White text
Radius 8px
12px - 14px
```

Tooltip hanya digunakan sebagai supplementary information.

---

# 68. 🔔 Toast / Notification

Success:

```text
Green accent
```

Error:

```text
Red accent
```

Info:

```text
Blue accent
```

Warning:

```text
Orange accent
```

Toast harus:

```text
Rounded
Compact
Glass
Readable
```

---

# 69. 🧭 Breadcrumb

Breadcrumb menggunakan typography kecil.

Contoh:

```text
Home / Services / Web Development
```

Current page:

```text
Dark Navy
```

Previous:

```text
Neutral 600
```

Separator:

```text
Neutral 400
```

---

# 70. 📱 Responsive Design

Stack Plus harus:

```text
Mobile First
```

Breakpoints:

```text
sm:
640px

md:
768px

lg:
1024px

xl:
1280px

2xl:
1536px
```

---

# 71. Mobile Rules

Pada mobile:

```text
Desktop navigation
↓
Mobile navigation
```

Grid:

```text
3 columns
↓
1 column
```

Hero:

```text
2 columns
↓
1 column
```

Heading harus mengecil.

Padding harus mengecil.

Namun radius dan visual identity tetap konsisten.

---

# 72. Mobile Navigation

Mobile navbar:

```text
Logo
+
Menu Button
```

Menu dapat menggunakan glass panel:

```text
┌──────────────────────────┐
│ HOME                     │
│ ABOUT                    │
│ SERVICES                 │
│ PORTFOLIO                │
│ CONTACT                  │
│                          │
│ [ Book a Session ]       │
└──────────────────────────┘
```

---

# 73. 🌓 Dark Mode

Dark mode diperbolehkan untuk product interface.

Namun dark mode tidak boleh menghilangkan identitas Stack Plus.

Dark background:

```text
#071F26
```

Secondary:

```text
#0B2A33
```

Glass:

```text
rgba(255,255,255,0.06)
```

Border:

```text
rgba(255,255,255,0.10)
```

Primary blue tetap:

```text
#0053FF
```

---

# 74. Dark Mode Typography

Heading:

```text
#FFFFFF
```

Body:

```text
#D5E0E3
```

Secondary:

```text
#91A5AA
```

---

# 75. 🎞️ Animation

Animation Stack Plus harus subtle.

Default duration:

```text
200ms
```

Medium:

```text
300ms
```

Large:

```text
500ms
```

---

# 76. Standard Motion

Card hover:

```text
translateY(-4px)
```

Image:

```text
scale(1.03)
```

Button:

```text
translateY(-1px)
```

Modal:

```text
opacity
+
scale
```

Navigation:

```text
opacity
+
translateY
```

---

# 77. Animation Rule

Jangan menggunakan animation hanya karena bisa.

Animation harus memiliki tujuan:

```text
Feedback
Navigation
Hierarchy
Focus
Delight
```

Hindari:

```text
Infinite floating everywhere
Spinning UI
Excessive bouncing
Large parallax
Overly dramatic entrance
```

---

# 78. ♿ Accessibility

Accessibility adalah bagian dari design system.

Pastikan:

* Text memiliki contrast yang cukup.
* Button memiliki visible focus state.
* Interactive element dapat digunakan dengan keyboard.
* Icon-only button memiliki accessible label.
* Form memiliki label.
* Image memiliki alternative text.
* Jangan menggunakan warna sebagai satu-satunya indikator status.
* Touch target mobile cukup besar.

Minimum interactive target:

```text
44px × 44px
```

---

# 79. Color Contrast

Jangan menggunakan:

```text
Light blue text
```

di atas:

```text
White background
```

jika contrast tidak cukup.

Primary Blue:

```text
#0053FF
```

digunakan sebagai accent.

Untuk paragraph panjang gunakan:

```text
#00232C
```

atau neutral dark.

---

# 80. 🧱 Component Hierarchy

Komponen harus memiliki hierarchy:

```text
Primitive
   ↓
Component
   ↓
Section
   ↓
Page
```

Contoh:

```text
Button
   ↓
CTA Button
   ↓
Hero CTA
   ↓
Hero Section
   ↓
Landing Page
```

---

# 81. Primitive Components

Primitive:

```text
Button
Input
Label
Badge
Icon
Avatar
Divider
Typography
```

---

# 82. Core Components

Core:

```text
Navbar
Card
GlassCard
Modal
Dropdown
Toast
Tabs
Accordion
Form
Footer
```

---

# 83. Section Components

Section:

```text
Hero
Services
Portfolio
Testimonials
About
Pricing
FAQ
CTA
Contact
Footer
```

---

# 84. Component Consistency Rule

Jangan membuat:

```text
Button A
Button B
Button C
Button D
```

jika sebenarnya semua memiliki fungsi yang sama.

Gunakan component system.

Contoh:

```tsx
<Button variant="primary">
  Get Started
</Button>
```

atau:

```tsx
<Button variant="dark">
  Book a Session
</Button>
```

---

# 85. 🎨 Tailwind Design Tokens

Untuk implementasi Tailwind, gunakan token terpusat.

Contoh:

```css
:root {
  --sp-primary: #0053FF;
  --sp-primary-hover: #0047D9;

  --sp-navy: #00232C;
  --sp-background: #FBFBF3;
  --sp-surface: #FFFFFF;

  --sp-border: rgba(255,255,255,0.55);

  --sp-radius-sm: 10px;
  --sp-radius-md: 14px;
  --sp-radius-lg: 20px;
  --sp-radius-xl: 24px;
  --sp-radius-2xl: 28px;
  --sp-radius-full: 9999px;
}
```

---

# 86. Glass Utility

Standard utility:

```css
.glass {
  background: rgba(255, 255, 255, 0.60);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.55);
}
```

Strong:

```css
.glass-strong {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.65);
}
```

---

# 87. Standard Card Utility

```css
.sp-card {
  border-radius: 20px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.60);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 10px 30px rgba(0, 35, 44, 0.06);
}
```

---

# 88. Standard Primary Button

```css
.sp-button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 44px;

  padding-inline: 20px;

  border-radius: 9999px;

  background: #0053FF;
  color: #FFFFFF;

  font-weight: 600;

  transition:
    transform 200ms ease,
    background 200ms ease,
    box-shadow 200ms ease;
}
```

---

# 89. Standard Dark Button

```css
.sp-button-dark {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 44px;

  padding-inline: 20px;

  border-radius: 9999px;

  background: #101010;
  color: #FFFFFF;

  font-weight: 600;

  transition:
    transform 200ms ease,
    box-shadow 200ms ease;
}
```

---

# 90. 🧠 AI UI Generation Rules

Jika menggunakan AI untuk membuat UI Stack Plus, AI **WAJIB mengikuti `ui.md` ini terlebih dahulu**.

AI tidak boleh membuat design system baru.

AI harus:

```text
Read ui.md
    ↓
Understand tokens
    ↓
Use existing components
    ↓
Use existing colors
    ↓
Use existing radius
    ↓
Use existing typography
    ↓
Build page
```

---

# 91. AI Must NOT Invent

AI tidak boleh secara otomatis membuat:

```text
❌ New primary color
❌ New font
❌ New radius system
❌ New button style
❌ New card style
❌ New navbar style
❌ New shadow system
❌ New spacing system
```

kecuali diminta secara eksplisit.

---

# 92. AI UI Prompt Rule

Setiap prompt untuk AI yang membangun UI Stack Plus harus dianggap memiliki constraint:

```text
Follow Stack Plus Studio UI Design System defined in ui.md.

Do not invent a new visual language.

Use:
- Stack Plus Primary Blue #0053FF
- Stack Plus Navy #00232C
- Stack Plus Background #FBFBF3
- Inter typography
- Glassmorphism surfaces
- 20px card radius
- 9999px pill buttons
- Soft shadows
- Subtle blur
- Minimal modern SaaS aesthetic
- Consistent spacing
```

---

# 93. 🚫 Anti-Pattern

Jangan membuat UI seperti:

```text
┌────────────────────────────┐
│ ❌ RANDOM GRADIENT          │
│                            │
│ Purple → Pink → Orange     │
│                            │
│ ❌ Huge Shadow              │
│ ❌ 40px radius              │
│ ❌ Random fonts             │
└────────────────────────────┘
```

Stack Plus harus tetap:

```text
Blue
+
Navy
+
Warm White
+
Glass
+
Rounded
+
Minimal
```

---

# 94. ❌ Jangan Over-Glass

Glassmorphism bukan berarti:

```text
Everything = transparent
```

Gunakan hierarchy:

```text
Background
   ↓
Glass Layer
   ↓
Content
   ↓
Interactive Elements
```

Background tetap memiliki visual weight.

---

# 95. ❌ Jangan Over-Rounded

Jangan membuat:

```text
Radius 9999px
```

untuk semua komponen.

Gunakan:

```text
Button:
9999px

Card:
20px

Modal:
24px

Input:
12px - 14px

Container:
24px - 28px
```

---

# 96. ❌ Jangan Over-Shadow

Jika menggunakan glassmorphism, jangan memberikan shadow terlalu berat.

Prioritaskan:

```text
Blur
+
Border
+
Transparency
```

kemudian shadow hanya sebagai tambahan.

---

# 97. ❌ Jangan Over-Animation

Stack Plus bukan website gaming.

Animation harus:

```text
Professional
Fast
Subtle
Purposeful
```

---

# 98. 🧩 Design Decision Priority

Jika terdapat konflik antara aesthetic dan usability:

```text
Usability
   >
Accessibility
   >
Consistency
   >
Performance
   >
Aesthetic
```

Design yang cantik tetapi sulit digunakan bukan Stack Plus UI.

---

# 99. 🏆 Premium Feel

Premium Stack Plus tidak berasal dari:

```text
Gold
Black luxury
Huge typography
Heavy gradient
```

Premium berasal dari:

```text
Consistency
+
Whitespace
+
Typography
+
Spacing
+
Subtle Glass
+
Clean Interaction
+
Good Hierarchy
```

---

# 100. 📐 Golden Layout Rule

Setiap halaman Stack Plus minimal harus memiliki:

```text
1. Clear Header
2. Clear Hero / Page Intro
3. Clear Content Hierarchy
4. Consistent Cards
5. Strong CTA
6. Consistent Footer
```

---

# 101. 🧭 Navigation Rule

User harus selalu mengetahui:

```text
Where am I?
What can I do?
What should I do next?
```

Navigation tidak boleh membingungkan.

---

# 102. 🎯 CTA Rule

Setiap halaman harus memiliki satu CTA utama.

Contoh:

```text
Start a Project
```

CTA kedua:

```text
View Portfolio
```

Jangan membuat:

```text
Buy
Contact
Learn
Download
Start
Book
Explore
Get Started
```

semuanya menjadi primary button sekaligus.

Harus ada hierarchy.

---

# 103. 📱 Mobile Priority

Jika desktop dan mobile memiliki konflik:

```text
Mobile usability
>
Desktop decoration
```

Jangan mempertahankan dekorasi desktop jika membuat mobile buruk.

---

# 104. ⚡ Performance Rule

Glassmorphism menggunakan:

```text
backdrop-filter
```

yang dapat memiliki performance cost.

Gunakan blur secara bijaksana.

Jangan menaruh:

```text
20+ backdrop-filter elements
```

dalam satu viewport tanpa alasan.

Prioritaskan glass effect pada:

```text
Navbar
Cards
Floating UI
Modal
CTA
```

---

# 105. 🧪 UI Review Checklist

Sebelum sebuah halaman dianggap selesai:

## Typography

* [ ] Menggunakan Inter.
* [ ] Heading hierarchy jelas.
* [ ] Body text mudah dibaca.
* [ ] Tidak ada font random.

## Color

* [ ] Primary menggunakan `#0053FF`.
* [ ] Background menggunakan warm off-white.
* [ ] Navy digunakan untuk text.
* [ ] Tidak ada warna random.
* [ ] Accent tidak berlebihan.

## Card

* [ ] Radius konsisten.
* [ ] Glass effect subtle.
* [ ] Border subtle.
* [ ] Shadow soft.
* [ ] Padding konsisten.

## Button

* [ ] Primary button jelas.
* [ ] CTA hierarchy jelas.
* [ ] Radius pill.
* [ ] Hover state tersedia.
* [ ] Focus state tersedia.

## Layout

* [ ] Container konsisten.
* [ ] Spacing konsisten.
* [ ] Whitespace cukup.
* [ ] Grid responsive.

## Responsive

* [ ] Mobile tested.
* [ ] Tablet tested.
* [ ] Desktop tested.
* [ ] Tidak ada horizontal overflow.
* [ ] Navigation bekerja.

## Accessibility

* [ ] Contrast cukup.
* [ ] Keyboard navigation bekerja.
* [ ] Focus state tersedia.
* [ ] Form memiliki label.
* [ ] Icon memiliki accessible label jika diperlukan.

---

# 106. 🧠 Design System Golden Rule

Jika developer tidak yakin bagaimana sebuah component harus dibuat:

```text
JANGAN MEMBUAT STYLE BARU.
```

Cari component yang paling mirip.

Kemudian gunakan:

```text
Existing Token
+
Existing Component
+
Existing Pattern
```

Tujuannya adalah menjaga konsistensi.

---

# 107. 🏢 Stack Plus Brand Formula

Formula visual Stack Plus:

```text
#0053FF
     +
#00232C
     +
#FBFBF3
     +
Inter
     +
Glassmorphism
     +
20px Rounded Cards
     +
Pill Buttons
     +
Soft Shadows
     +
Generous Whitespace
     +
Minimal Motion
```

Hasil yang diharapkan:

```text
Modern
     +
Professional
     +
Premium
     +
Technical
     +
Consistent
```

---

# 108. 🚀 Final Design Direction

Semua website dan product Stack Plus harus terasa seperti berasal dari **satu perusahaan yang sama**.

Meskipun jenis produknya berbeda:

```text
Landing Page
Portfolio
SaaS
Dashboard
E-Commerce
Internal Tool
Mobile Web
Client Website
Admin Panel
AI Product
```

visual language tetap:

```text
STACK PLUS
```

bukan:

```text
Product A = Design A
Product B = Design B
Product C = Design C
```

Melainkan:

```text
STACK PLUS DESIGN SYSTEM
            ↓
     Product A
     Product B
     Product C
     Product D
            ↓
     Same Visual DNA
```

---

# 109. 🧬 Stack Plus Visual DNA

```text
                         STACK PLUS
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
      TYPOGRAPHY          COLOR             SHAPE
          │                  │                  │
        Inter            #0053FF            Rounded
          │               #00232C              │
          │               #FBFBF3              │
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                        GLASSMORPHISM
                             │
                    ┌────────┴────────┐
                    │                 │
                 SPACING           MOTION
                    │                 │
                 Clean             Subtle
                 Airy               Fast
                    │                 │
                    └────────┬────────┘
                             │
                             ▼
                     STACK PLUS UI
```

---

# 110. 🔐 Single Source of Truth

File:

```text
ui.md
```

harus dianggap sebagai:

```text
MAIN UI CORE
```

Jika terdapat file atau component lain yang memiliki nilai berbeda, maka `ui.md` menjadi referensi utama.

Contoh:

Jika component menggunakan:

```text
border-radius: 32px
```

sedangkan system menggunakan:

```text
20px
```

gunakan:

```text
20px
```

kecuali terdapat alasan design yang jelas.

---

# 111. 📝 Change Management

Jika ingin mengubah design system secara global, jangan langsung mengubah puluhan component satu per satu.

Update terlebih dahulu:

```text
ui.md
```

Kemudian update design tokens.

Setelah itu baru update component.

Urutannya:

```text
ui.md
   ↓
Design Tokens
   ↓
Primitive Components
   ↓
Core Components
   ↓
Sections
   ↓
Pages
```

---

# 112. 🏁 Final Rule

> **Build once. Design consistently. Reuse everywhere.**

Stack Plus tidak membutuhkan design baru untuk setiap project.

Stack Plus membutuhkan:

```text
ONE STRONG DESIGN SYSTEM
```

yang dapat digunakan berkali-kali.

Setiap product baru harus terasa berbeda dari sisi:

```text
Function
Content
Information Architecture
Business Goal
```

tetapi tetap terasa sama dari sisi:

```text
Typography
Color
Spacing
Radius
Glass
Button
Card
Navigation
Interaction
Motion
```

Itulah yang membuat seluruh ecosystem Stack Plus memiliki identitas visual yang kuat.

---

# ❤️ Stack Plus Studio

```text
One Company.
One Design Language.
One UI System.
```

**Stack Plus Studio UI Design System — Main Core**
