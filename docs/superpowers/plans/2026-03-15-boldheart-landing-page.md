# Boldheart Landing Page Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a long-form, editorial-style landing page for Boldheart that drives visitors to book a free strategy call.

**Architecture:** Single static page (HTML + CSS + JS) with no frameworks or build tools. CSS is organized by section with CSS custom properties for the design system. JS handles sticky nav, scroll animations, stat counters, FAQ accordion, and mobile menu.

**Tech Stack:** HTML5, CSS3 (custom properties, flexbox, grid), vanilla JavaScript (Intersection Observer, scroll events)

**Spec:** `docs/superpowers/specs/2026-03-15-boldheart-landing-page-design.md`

---

## File Map

| File | Responsibility |
|------|---------------|
| `index.html` | Full page markup — all 13 sections |
| `css/styles.css` | All styles — design tokens, base reset, section styles, responsive breakpoints |
| `js/main.js` | Sticky nav, mobile menu, scroll animations, stat counters, FAQ accordion |
| `images/` | Hero, Fabienne portrait, testimonial photos, logo — sourced from boldheart.com |
| `fonts/golden-hopes.woff2` | Self-hosted script font |

---

## Chunk 1: Foundation & First Sections

### Task 1: Project Setup & Asset Sourcing

**Files:**
- Create: `css/styles.css`
- Create: `index.html`
- Create: `images/` (directory with placeholder files)
- Create: `fonts/` (directory)

- [ ] **Step 1: Create directory structure**

```bash
mkdir -p css js images fonts
```

- [ ] **Step 2: Create `css/styles.css` with design tokens and base reset**

```css
/* ========================================
   BOLDHEART LANDING PAGE
   Design Tokens & Base Reset
   ======================================== */

:root {
  /* Colors */
  --color-primary-red: #DE3831;
  --color-deep-red: #8B1A15;
  --color-rich-black: #1A1A1A;
  --color-warm-cream: #FDF8F4;
  --color-muted-gold: #C4996C;
  --color-white: #FFFFFF;

  /* Typography */
  --font-headline: 'EB Garamond', Georgia, serif;
  --font-script: 'Golden Hopes', cursive;
  --font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  /* Spacing */
  --section-padding-desktop: 80px 0;
  --section-padding-mobile: 48px 0;
  --content-max-width: 1200px;
  --space-sm: 12px;
  --space-md: 24px;
  --space-lg: 48px;
  --space-xl: 80px;
}

/* Reset */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  color: var(--color-rich-black);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  text-decoration: none;
  color: inherit;
}

ul {
  list-style: none;
}

/* Container */
.container {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 0 24px;
}

/* Section base */
.section {
  padding: var(--section-padding-desktop);
}

/* Typography */
.section-eyebrow {
  font-family: var(--font-script);
  color: var(--color-muted-gold);
  font-size: 1.25rem;
  margin-bottom: var(--space-sm);
}

.section-headline {
  font-family: var(--font-headline);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: var(--space-md);
}

.section-subtitle {
  font-size: 1.125rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto var(--space-lg);
}

/* Light-on-dark section variants */
.section-headline--light {
  color: var(--color-white);
}

.section-subtitle--light {
  color: rgba(255, 255, 255, 0.8);
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border: none;
  text-align: center;
}

.btn:hover {
  transform: scale(1.02);
}

.btn-primary {
  background: var(--color-primary-red);
  color: var(--color-white);
}

.btn-primary:hover {
  background: var(--color-deep-red);
}

.btn-outline-gold {
  background: transparent;
  border: 2px solid var(--color-muted-gold);
  color: var(--color-muted-gold);
}

.btn-outline-gold:hover {
  background: rgba(196, 153, 108, 0.1);
}

.btn-white {
  background: var(--color-white);
  color: var(--color-primary-red);
  font-weight: 700;
}

.btn-white:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

/* Scroll animation base */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Google Fonts import is in index.html <head> */
```

- [ ] **Step 3: Create skeleton `index.html` with head, font imports, and empty body**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Boldheart — Business Coaching for Ambitious Women</title>
  <meta name="description" content="Build a leveraged, fulfilling business with Boldheart's proven coaching for ambitious women entrepreneurs. Book your free strategy call today.">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">

  <!-- Golden Hopes (self-hosted) -->
  <style>
    @font-face {
      font-family: 'Golden Hopes';
      src: url('fonts/golden-hopes.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }
  </style>

  <!-- Styles -->
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>

  <!-- Content sections will be added in subsequent tasks -->

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 4: Create empty `js/main.js`**

```js
// Boldheart Landing Page — Main JavaScript
// Sticky nav, mobile menu, scroll animations, stat counters, FAQ accordion
```

- [ ] **Step 5: Source images from boldheart.com**

Use `curl` to attempt downloading key images from boldheart.com. If specific image URLs can't be found, create colored SVG placeholders that match the brand palette. These placeholders will be manually replaced with real images later.

```bash
# Create placeholder SVG images for development
# These MUST be replaced with real images from boldheart.com before launch

cat > images/hero.jpg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <rect fill="#1A1A1A" width="1920" height="1080"/>
  <text x="960" y="540" text-anchor="middle" fill="#C4996C" font-size="48" font-family="Georgia">Hero Image Placeholder</text>
</svg>
SVGEOF

cat > images/fabienne.jpg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <rect fill="#FDF8F4" width="600" height="800"/>
  <text x="300" y="400" text-anchor="middle" fill="#C4996C" font-size="24" font-family="Georgia">Fabienne Portrait</text>
</svg>
SVGEOF

cat > images/testimonial-monique.jpg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect fill="#DE3831" width="200" height="200" rx="100"/>
  <text x="100" y="105" text-anchor="middle" fill="white" font-size="16" font-family="Georgia">M</text>
</svg>
SVGEOF

cat > images/testimonial-sara.jpg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect fill="#C4996C" width="200" height="200" rx="100"/>
  <text x="100" y="105" text-anchor="middle" fill="white" font-size="16" font-family="Georgia">S</text>
</svg>
SVGEOF

cat > images/testimonial-stephanie.jpg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect fill="#8B1A15" width="200" height="200" rx="100"/>
  <text x="100" y="105" text-anchor="middle" fill="white" font-size="16" font-family="Georgia">S</text>
</svg>
SVGEOF
```

Note: These are SVG files saved with `.jpg` extensions for compatibility with the HTML. Replace them with actual JPG images from boldheart.com before deployment.

- [ ] **Step 5b: Create Golden Hopes font fallback**

If the Golden Hopes `.woff2` file is not available, create an empty placeholder and update the `@font-face` to gracefully degrade to a cursive system font:

```bash
# Create an empty placeholder font file
touch fonts/golden-hopes.woff2
```

The CSS already has `font-family: 'Golden Hopes', cursive` as the fallback stack. If the font file is empty/missing, the browser will use the system cursive font. To source the real font:
1. Check if Golden Hopes is available on the current boldheart.com site (inspect network tab in browser dev tools)
2. If it's a commercial font, it must be licensed — the user will need to provide the `.woff2` file
3. Place the real file at `fonts/golden-hopes.woff2` to replace the placeholder

- [ ] **Step 6: Open `index.html` in a browser to verify base styles load**

Verify: page loads, no console errors, EB Garamond font renders.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: project setup with design tokens, base styles, and skeleton HTML"
```

---

### Task 2: Sticky Navigation (Section 1)

**Files:**
- Modify: `index.html` — add nav markup inside `<body>`
- Modify: `css/styles.css` — add nav styles
- Modify: `js/main.js` — add sticky scroll behavior

- [ ] **Step 1: Add navigation HTML to `index.html`**

Insert at the top of `<body>`:

```html
<!-- Navigation -->
<header class="nav" id="nav">
  <div class="nav__inner container">
    <a href="#" class="nav__logo">BOLDHEART</a>
    <nav class="nav__links" id="navLinks">
      <a href="#about" class="nav__link">About</a>
      <a href="#programs" class="nav__link">Programs</a>
      <a href="#testimonials" class="nav__link">Success Stories</a>
      <a href="#podcast" class="nav__link">Podcast</a>
    </nav>
    <a href="https://boldheart.com/talk-to-coach" class="btn btn-primary nav__cta">Book Your Call</a>
    <button class="nav__hamburger" id="hamburger" aria-label="Toggle menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</header>
```

- [ ] **Step 2: Add nav styles to `css/styles.css`**

```css
/* ========================================
   NAVIGATION
   ======================================== */

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 16px 0;
  transition: background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease;
}

.nav.scrolled {
  background: var(--color-white);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
  padding: 10px 0;
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__logo {
  font-family: var(--font-headline);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-white);
  letter-spacing: 2px;
  transition: color 0.3s ease;
}

.nav.scrolled .nav__logo {
  color: var(--color-primary-red);
}

.nav__links {
  display: flex;
  gap: 32px;
}

.nav__link {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
  transition: color 0.3s ease;
  font-weight: 500;
}

.nav.scrolled .nav__link {
  color: var(--color-rich-black);
}

.nav__link:hover {
  color: var(--color-primary-red);
}

.nav__cta {
  padding: 10px 24px;
  font-size: 0.9rem;
}

.nav__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.nav__hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-white);
  transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease;
}

.nav.scrolled .nav__hamburger span {
  background: var(--color-rich-black);
}

.nav__hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.nav__hamburger.active span:nth-child(2) {
  opacity: 0;
}

.nav__hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}
```

- [ ] **Step 3: Add sticky nav JS to `js/main.js`**

```js
// ========================================
// STICKY NAVIGATION
// ========================================

const nav = document.getElementById('nav');

function handleNavScroll() {
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
```

- [ ] **Step 4: Verify in browser**

Open `index.html`. Nav should be transparent. Scroll — it should turn white with shadow. (Hero section not yet built, so add a temporary `<div style="height:200vh"></div>` to test scrolling, then remove.)

- [ ] **Step 5: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add sticky navigation with scroll transition"
```

---

### Task 3: Cinematic Hero (Section 2)

**Files:**
- Modify: `index.html` — add hero markup
- Modify: `css/styles.css` — add hero styles

- [ ] **Step 1: Add hero HTML to `index.html`**

Insert after the `</header>` nav:

```html
<!-- Hero -->
<section class="hero" id="hero">
  <div class="hero__overlay"></div>
  <div class="hero__content container">
    <p class="hero__eyebrow">FOR THE AMBITIOUS WOMAN WHO WANTS IT ALL</p>
    <h1 class="hero__headline">Build a Business That<br>Fuels Your Life,<br>Not One That Runs It</h1>
    <p class="hero__subhead">Join thousands of women who've scaled to multiple six figures with Boldheart's proven coaching — without sacrificing what matters most.</p>
    <div class="hero__buttons">
      <a href="https://boldheart.com/talk-to-coach" class="btn btn-primary">Book a Free Strategy Call</a>
      <a href="https://boldheart.com/" class="btn btn-outline-gold">Watch Our Story</a>
    </div>
  </div>
  <div class="hero__scroll-indicator">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  </div>
</section>
```

- [ ] **Step 2: Add hero styles to `css/styles.css`**

```css
/* ========================================
   HERO
   ======================================== */

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('../images/hero.jpg');
  background-size: cover;
  background-position: center;
  background-color: var(--color-rich-black); /* fallback */
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7));
}

.hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: var(--color-white);
  max-width: 800px;
}

.hero__eyebrow {
  font-size: 0.85rem;
  letter-spacing: 4px;
  color: var(--color-muted-gold);
  margin-bottom: var(--space-md);
  font-weight: 500;
}

.hero__headline {
  font-family: var(--font-headline);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1.15;
  margin-bottom: var(--space-md);
}

.hero__subhead {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 580px;
  margin: 0 auto var(--space-lg);
  line-height: 1.7;
}

.hero__buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero__scroll-indicator {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
  40% { transform: translateX(-50%) translateY(-8px); }
  60% { transform: translateX(-50%) translateY(-4px); }
}
```

- [ ] **Step 3: Verify in browser**

Hero should fill the viewport with dark background (or hero image if available). Text centered, buttons visible, scroll arrow bouncing at bottom. Nav is transparent over the hero.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add cinematic hero section with CTA buttons"
```

---

### Task 4: Pain Points (Section 3)

**Files:**
- Modify: `index.html` — add pain points markup
- Modify: `css/styles.css` — add pain points styles

- [ ] **Step 1: Add pain points HTML to `index.html`**

Insert after the hero `</section>`:

```html
<!-- Pain Points -->
<section class="section pain-points" id="pain-points">
  <div class="container">
    <div class="pain-points__header fade-in">
      <p class="section-eyebrow">Sound familiar?</p>
      <h2 class="section-headline">Your Business Is Successful…<br>But It's Running Entirely on Your Shoulders</h2>
    </div>
    <div class="pain-points__grid fade-in">
      <div class="pain-card">
        <h3 class="pain-card__title">Overwhelmed</h3>
        <p class="pain-card__text">You cater to everyone's needs and never meet your own</p>
      </div>
      <div class="pain-card">
        <h3 class="pain-card__title">Stuck at a Ceiling</h3>
        <p class="pain-card__text">Revenue has plateaued and you can't see how to break through</p>
      </div>
      <div class="pain-card">
        <h3 class="pain-card__title">Doing It Alone</h3>
        <p class="pain-card__text">No mentor, no roadmap, no community who truly gets it</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add pain points styles to `css/styles.css`**

```css
/* ========================================
   PAIN POINTS
   ======================================== */

.pain-points {
  background: var(--color-warm-cream);
  text-align: center;
}

.pain-points__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.pain-card {
  background: var(--color-white);
  padding: var(--space-md) var(--space-md);
  border-radius: 8px;
  border-left: 3px solid var(--color-primary-red);
  text-align: left;
}

.pain-card__title {
  font-family: var(--font-headline);
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.pain-card__text {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.6;
}
```

- [ ] **Step 3: Verify in browser**

Cream section below hero with 3 cards in a row, red left borders. Script text "Sound familiar?" in gold.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add pain points section with 3 problem cards"
```

---

### Task 5: Transformation (Section 4)

**Files:**
- Modify: `index.html` — add transformation markup
- Modify: `css/styles.css` — add transformation styles

- [ ] **Step 1: Add transformation HTML to `index.html`**

Insert after pain points `</section>`:

```html
<!-- Transformation -->
<section class="section transformation" id="transformation">
  <div class="container">
    <div class="transformation__header fade-in">
      <h2 class="section-headline">Imagine Instead…</h2>
      <p class="section-subtitle">A business that works for you — leveraged, systemized, and deeply fulfilling</p>
    </div>
    <div class="transformation__grid fade-in">
      <div class="transform-item">
        <div class="transform-item__icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke="#C4996C" stroke-width="2"/>
            <path d="M14 20l4 4 8-8" stroke="#DE3831" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 class="transform-item__title">Multiple Six Figures</h3>
        <p class="transform-item__text">Scaled revenue without scaled hours</p>
      </div>
      <div class="transform-item">
        <div class="transform-item__icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke="#C4996C" stroke-width="2"/>
            <circle cx="20" cy="20" r="8" stroke="#DE3831" stroke-width="2"/>
            <line x1="20" y1="12" x2="20" y2="20" stroke="#DE3831" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="20" y1="20" x2="26" y2="20" stroke="#DE3831" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </div>
        <h3 class="transform-item__title">Time Freedom</h3>
        <p class="transform-item__text">Systems and team doing the heavy lifting</p>
      </div>
      <div class="transform-item">
        <div class="transform-item__icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke="#C4996C" stroke-width="2"/>
            <path d="M20 14v6l4 4" stroke="#DE3831" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 26c1-3 3-5 6-5s5 2 6 5" stroke="#DE3831" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3 class="transform-item__title">Reignited Purpose</h3>
        <p class="transform-item__text">Aligned with what you originally started for</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add transformation styles to `css/styles.css`**

```css
/* ========================================
   TRANSFORMATION
   ======================================== */

.transformation {
  background: var(--color-white);
  text-align: center;
}

.transformation__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
  margin-top: var(--space-md);
}

.transform-item {
  text-align: center;
}

.transform-item__icon {
  margin-bottom: var(--space-md);
}

.transform-item__title {
  font-family: var(--font-headline);
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.transform-item__text {
  color: #666;
  font-size: 0.95rem;
}
```

- [ ] **Step 3: Verify in browser**

White section with 3 transformation outcomes, SVG icons, and centered text.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add transformation section with outcome icons"
```

---

## Chunk 2: Story & Framework Sections

### Task 6: About Fabienne (Section 5)

**Files:**
- Modify: `index.html` — add about section markup
- Modify: `css/styles.css` — add about section styles

- [ ] **Step 1: Add about HTML to `index.html`**

Insert after transformation `</section>`:

```html
<!-- About Fabienne -->
<section class="section about" id="about">
  <div class="container">
    <div class="about__grid fade-in">
      <div class="about__image">
        <img src="images/fabienne.jpg" alt="Fabienne Fredrickson, founder of Boldheart" loading="lazy">
      </div>
      <div class="about__content">
        <p class="section-eyebrow">Meet your mentor</p>
        <h2 class="section-headline">Fabienne Fredrickson</h2>
        <p class="about__bio">In 1999, Fabienne left a soul-depleting corporate job to build her own business. Today, she's helped thousands of ambitious women scale to multiple six figures and beyond — while creating lives they actually love.</p>
        <p class="about__bio">Through Boldheart, she's built a community where feminine energy meets bold business strategy. A place for women who refuse to choose between success and fulfillment.</p>
        <blockquote class="about__quote">
          "I believe you can have it all — the thriving business, the delicious life, the deep fulfillment. You just need the right roadmap."
        </blockquote>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add about styles to `css/styles.css`**

```css
/* ========================================
   ABOUT FABIENNE
   ======================================== */

.about__grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: var(--space-lg);
  align-items: center;
}

.about__image img {
  border-radius: 8px;
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
}

.about__bio {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #444;
  margin-bottom: var(--space-md);
}

.about__quote {
  font-family: var(--font-headline);
  font-style: italic;
  font-size: 1.1rem;
  line-height: 1.7;
  color: #555;
  border-left: 3px solid var(--color-primary-red);
  padding-left: var(--space-md);
  margin-top: var(--space-md);
}
```

- [ ] **Step 3: Verify in browser**

Split layout: image left (40%), text right (60%). Script accent "Meet your mentor" in gold. Pull-quote with red left border.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add About Fabienne section with split layout"
```

---

### Task 7: The Boldheart Method (Section 6)

**Files:**
- Modify: `index.html` — add method section markup
- Modify: `css/styles.css` — add method styles

- [ ] **Step 1: Add method HTML to `index.html`**

Insert after about `</section>`:

```html
<!-- Boldheart Method -->
<section class="section method" id="method">
  <div class="container">
    <div class="method__header fade-in">
      <h2 class="section-headline section-headline--light">The Leveraged Business Framework</h2>
      <p class="section-subtitle section-subtitle--light">The proven path from overwhelmed to leveraged</p>
    </div>
    <div class="method__steps fade-in">
      <div class="method-step">
        <div class="method-step__number">1</div>
        <h3 class="method-step__title">Differentiation</h3>
        <p class="method-step__text">Stand out in your market</p>
      </div>
      <div class="method-step__connector"></div>
      <div class="method-step">
        <div class="method-step__number">2</div>
        <h3 class="method-step__title">Marketing</h3>
        <p class="method-step__text">Attract clients consistently</p>
      </div>
      <div class="method-step__connector"></div>
      <div class="method-step">
        <div class="method-step__number">3</div>
        <h3 class="method-step__title">Systems</h3>
        <p class="method-step__text">Automate and streamline</p>
      </div>
      <div class="method-step__connector"></div>
      <div class="method-step">
        <div class="method-step__number">4</div>
        <h3 class="method-step__title">Team</h3>
        <p class="method-step__text">Delegate and grow</p>
      </div>
      <div class="method-step__connector"></div>
      <div class="method-step">
        <div class="method-step__number">5</div>
        <h3 class="method-step__title">Lifestyle</h3>
        <p class="method-step__text">Design the life you want</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add method styles to `css/styles.css`**

```css
/* ========================================
   BOLDHEART METHOD
   ======================================== */

.method {
  background: var(--color-primary-red);
  text-align: center;
}

.method__steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  margin-top: var(--space-lg);
  flex-wrap: wrap;
}

.method-step {
  text-align: center;
  color: var(--color-white);
  flex: 0 0 auto;
  padding: 0 12px;
}

.method-step__number {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-headline);
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 auto var(--space-sm);
}

.method-step__title {
  font-family: var(--font-headline);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.method-step__text {
  font-size: 0.85rem;
  opacity: 0.85;
}

.method-step__connector {
  width: 40px;
  height: 2px;
  background: rgba(255, 255, 255, 0.4);
  flex-shrink: 0;
  margin-bottom: 40px;
}
```

- [ ] **Step 3: Verify in browser**

Full-width red section. Five steps in a horizontal line with numbered circles and connectors between them.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add Boldheart Method framework section"
```

---

### Task 8: Programs Overview (Section 7)

**Files:**
- Modify: `index.html` — add programs markup
- Modify: `css/styles.css` — add programs styles

- [ ] **Step 1: Add programs HTML to `index.html`**

Insert after method `</section>`:

```html
<!-- Programs -->
<section class="section programs" id="programs">
  <div class="container">
    <div class="programs__header fade-in">
      <h2 class="section-headline">Find Your Path to Growth</h2>
    </div>
    <div class="programs__grid fade-in">
      <div class="program-card">
        <div class="program-card__tag">Foundation</div>
        <h3 class="program-card__title">Scale</h3>
        <p class="program-card__subtitle">Get to $10K/month</p>
        <p class="program-card__text">For entrepreneurs building their foundation and ready to create consistent revenue.</p>
        <a href="https://boldheart.com/talk-to-coach" class="program-card__link">Learn more →</a>
      </div>
      <div class="program-card program-card--featured">
        <div class="program-card__tag">Growth</div>
        <h3 class="program-card__title">Leverage</h3>
        <p class="program-card__subtitle">Reach multiple six figures</p>
        <p class="program-card__text">For established businesses ready to scale with systems, team, and leveraged strategies.</p>
        <a href="https://boldheart.com/talk-to-coach" class="program-card__link">Learn more →</a>
      </div>
      <div class="program-card">
        <div class="program-card__tag">Elite</div>
        <h3 class="program-card__title">Inner Circle</h3>
        <p class="program-card__subtitle">Elite mastermind</p>
        <p class="program-card__text">For high-level entrepreneurs seeking the next level of impact, income, and lifestyle.</p>
        <a href="https://boldheart.com/talk-to-coach" class="program-card__link">Learn more →</a>
      </div>
    </div>
    <div class="programs__footer fade-in">
      <p>Not sure which is right for you?</p>
      <a href="https://boldheart.com/talk-to-coach" class="btn btn-primary">Book a Call — We'll Help You Find Your Fit</a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add programs styles to `css/styles.css`**

```css
/* ========================================
   PROGRAMS
   ======================================== */

.programs {
  background: var(--color-warm-cream);
  text-align: center;
}

.programs__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  margin: var(--space-lg) 0;
}

.program-card {
  background: var(--color-white);
  border-radius: 12px;
  padding: var(--space-lg) var(--space-md);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: left;
}

.program-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.program-card--featured {
  border: 2px solid var(--color-primary-red);
}

.program-card__tag {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--color-muted-gold);
  margin-bottom: var(--space-sm);
}

.program-card__title {
  font-family: var(--font-headline);
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.program-card__subtitle {
  color: var(--color-primary-red);
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.program-card__text {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: var(--space-md);
}

.program-card__link {
  color: var(--color-primary-red);
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.program-card__link:hover {
  color: var(--color-deep-red);
}

.programs__footer {
  margin-top: var(--space-md);
}

.programs__footer p {
  font-family: var(--font-headline);
  font-size: 1.25rem;
  margin-bottom: var(--space-md);
}
```

- [ ] **Step 3: Verify in browser**

Three program cards on cream background. Middle card (Leverage) has red border. CTA button below.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add programs overview section with tiered cards"
```

---

## Chunk 3: Social Proof & Conversion Sections

### Task 9: Social Proof / Stats (Section 8)

**Files:**
- Modify: `index.html` — add stats markup
- Modify: `css/styles.css` — add stats styles
- Modify: `js/main.js` — add counter animation

- [ ] **Step 1: Add stats HTML to `index.html`**

Insert after programs `</section>`:

```html
<!-- Social Proof -->
<section class="section stats" id="stats">
  <div class="container">
    <div class="stats__grid fade-in">
      <div class="stat">
        <span class="stat__number" data-target="25">0</span><span class="stat__suffix">+</span>
        <p class="stat__label">Years in Business</p>
      </div>
      <div class="stat__divider"></div>
      <div class="stat">
        <span class="stat__number" data-target="10000">0</span><span class="stat__suffix">+</span>
        <p class="stat__label">Women Coached</p>
        <!-- Placeholder: verify exact number from boldheart.com -->
      </div>
      <div class="stat__divider"></div>
      <div class="stat">
        <span class="stat__prefix">$</span><span class="stat__number" data-target="100">0</span><span class="stat__suffix">M+</span>
        <p class="stat__label">Collective Client Revenue Generated</p>
        <!-- Placeholder: verify exact number from boldheart.com -->
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add stats styles to `css/styles.css`**

```css
/* ========================================
   SOCIAL PROOF / STATS
   ======================================== */

.stats {
  background: var(--color-white);
  text-align: center;
}

.stats__grid {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-lg);
}

.stat {
  text-align: center;
}

.stat__number,
.stat__prefix,
.stat__suffix {
  font-family: var(--font-headline);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: var(--color-rich-black);
}

.stat__label {
  font-size: 0.95rem;
  color: #666;
  margin-top: 8px;
}

.stat__divider {
  width: 1px;
  height: 60px;
  background: var(--color-muted-gold);
}
```

- [ ] **Step 3: Add counter animation JS to `js/main.js`**

```js
// ========================================
// STAT COUNTER ANIMATION
// ========================================

function animateCounters() {
  const counters = document.querySelectorAll('.stat__number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      counter.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

const statsSection = document.getElementById('stats');
let statsAnimated = false;
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      animateCounters();
    }
  });
}, { threshold: 0.5 });

if (statsSection) {
  statsObserver.observe(statsSection);
}
```

- [ ] **Step 4: Verify in browser**

Scroll to stats section — numbers should animate from 0 to their targets. Gold dividers between stats.

- [ ] **Step 5: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add social proof stats with animated counters"
```

---

### Task 10: Testimonials (Section 9)

**Files:**
- Modify: `index.html` — add testimonials markup
- Modify: `css/styles.css` — add testimonial styles

- [ ] **Step 1: Add testimonials HTML to `index.html`**

Insert after stats `</section>`:

```html
<!-- Testimonials -->
<section class="section testimonials" id="testimonials">
  <div class="container">
    <h2 class="section-headline testimonials__headline fade-in">What Our Clients Say</h2>
    <div class="testimonials__grid fade-in">
      <div class="testimonial testimonial--tall">
        <blockquote class="testimonial__quote">"Boldheart gave me the roadmap and the community I didn't know I needed. I went from overwhelmed to scaling past six figures in 18 months."</blockquote>
        <div class="testimonial__author">
          <img src="images/testimonial-monique.jpg" alt="Monique" class="testimonial__photo" loading="lazy">
          <div>
            <p class="testimonial__name">Monique</p>
            <p class="testimonial__role">Boldheart Client</p>
          </div>
        </div>
      </div>
      <div class="testimonial">
        <blockquote class="testimonial__quote">"Fabienne's approach is unlike anything I've experienced. It's strategic but deeply feminine. I finally feel like I can be myself and succeed."</blockquote>
        <div class="testimonial__author">
          <img src="images/testimonial-sara.jpg" alt="Sara" class="testimonial__photo" loading="lazy">
          <div>
            <p class="testimonial__name">Sara</p>
            <p class="testimonial__role">Boldheart Client</p>
          </div>
        </div>
      </div>
      <div class="testimonial testimonial--tall">
        <blockquote class="testimonial__quote">"The Leveraged Business framework changed everything for me. I now have systems running my business instead of running myself into the ground."</blockquote>
        <div class="testimonial__author">
          <img src="images/testimonial-stephanie.jpg" alt="Stephanie" class="testimonial__photo" loading="lazy">
          <div>
            <p class="testimonial__name">Stephanie</p>
            <p class="testimonial__role">Boldheart Client</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

Note: These are placeholder testimonial quotes. Replace with real quotes sourced from boldheart.com testimonial pages when available.

- [ ] **Step 2: Add testimonial styles to `css/styles.css`**

```css
/* ========================================
   TESTIMONIALS
   ======================================== */

.testimonials {
  background: var(--color-white);
}

.testimonials__headline {
  text-align: center;
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  margin-top: var(--space-lg);
  align-items: start; /* staggered heights */
}

.testimonial--tall {
  padding-top: var(--space-xl);
}

.testimonial {
  background: var(--color-warm-cream);
  border-radius: 12px;
  padding: var(--space-lg) var(--space-md);
}

.testimonial__quote {
  font-family: var(--font-headline);
  font-style: italic;
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--color-rich-black);
  margin-bottom: var(--space-md);
}

.testimonial__author {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.testimonial__photo {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.testimonial__name {
  font-weight: 600;
  font-size: 0.95rem;
}

.testimonial__role {
  font-size: 0.8rem;
  color: #888;
}
```

- [ ] **Step 3: Verify in browser**

Three testimonial cards in a row on white background. Quotes in serif italic, circular author photos.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add testimonials section with client quotes"
```

---

### Task 11: Podcast Section (Section 10)

**Files:**
- Modify: `index.html` — add podcast markup
- Modify: `css/styles.css` — add podcast styles

- [ ] **Step 1: Add podcast HTML to `index.html`**

Insert after testimonials `</section>`:

```html
<!-- Podcast -->
<section class="section podcast" id="podcast">
  <div class="container">
    <div class="podcast__grid fade-in">
      <div class="podcast__image">
        <div class="podcast__artwork">
          <span class="podcast__artwork-text">The Fabienne Show</span>
        </div>
      </div>
      <div class="podcast__content">
        <p class="section-eyebrow">Tune In</p>
        <h2 class="section-headline section-headline--light">The Fabienne Show</h2>
        <p class="podcast__text">Weekly conversations on business growth, mindset, and creating a life you love — featuring Fabienne and inspiring women entrepreneurs who've built businesses on their own terms.</p>
        <a href="https://boldheart.com/the-fabienne-show" class="btn btn-outline-gold">Listen Now →</a>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add podcast styles to `css/styles.css`**

```css
/* ========================================
   PODCAST
   ======================================== */

.podcast {
  background: var(--color-rich-black);
}

.podcast__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-lg);
  align-items: center;
}

.podcast__artwork {
  background: linear-gradient(135deg, var(--color-deep-red), var(--color-primary-red));
  border-radius: 12px;
  aspect-ratio: 1;
  max-width: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
}

.podcast__artwork-text {
  font-family: var(--font-headline);
  font-size: 2rem;
  color: var(--color-white);
  text-align: center;
  font-weight: 600;
}

.podcast__text {
  color: rgba(255, 255, 255, 0.75);
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: var(--space-md);
}
```

- [ ] **Step 3: Verify in browser**

Dark section with podcast artwork left, description right. Gold accents, "Listen Now" button.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add podcast section with The Fabienne Show"
```

---

### Task 12: FAQ Accordion (Section 11)

**Files:**
- Modify: `index.html` — add FAQ markup
- Modify: `css/styles.css` — add FAQ styles
- Modify: `js/main.js` — add accordion behavior

- [ ] **Step 1: Add FAQ HTML to `index.html`**

Insert after podcast `</section>`:

```html
<!-- FAQ -->
<section class="section faq" id="faq">
  <div class="container">
    <h2 class="section-headline faq__headline fade-in">Common Questions</h2>
    <div class="faq__list fade-in">
      <div class="faq-item">
        <button class="faq-item__question" aria-expanded="false">
          Is this right for my stage of business?
          <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polyline points="5 8 10 13 15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="faq-item__answer">
          <p>Boldheart works with women at different stages — from building to $10K/month with Scale, to leveraging past six figures, to elite-level mastermind work in our Inner Circle. During your free strategy call, we'll help you identify exactly where you are and which path is right for you.</p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-item__question" aria-expanded="false">
          How much time does the coaching require?
          <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polyline points="5 8 10 13 15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="faq-item__answer">
          <p>Our programs are designed for busy entrepreneurs. Most members invest a few focused hours per week in coaching calls, implementation, and community. The goal is to work smarter, not add more to your plate.</p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-item__question" aria-expanded="false">
          What kind of results can I expect?
          <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polyline points="5 8 10 13 15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="faq-item__answer">
          <p>Results vary, but our clients consistently report significant revenue growth, better work-life balance, and renewed clarity about their business direction. Many scale from struggling to consistent $10K months, then to multiple six figures within 12-24 months.</p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-item__question" aria-expanded="false">
          What if I'm not sure which program is right for me?
          <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polyline points="5 8 10 13 15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="faq-item__answer">
          <p>That's exactly what the free strategy call is for. We'll learn about your business, your goals, and your challenges — then recommend the best path forward. There's no pressure and no obligation.</p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-item__question" aria-expanded="false">
          How is Boldheart different from other coaching programs?
          <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polyline points="5 8 10 13 15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="faq-item__answer">
          <p>Boldheart combines proven business strategy with a deeply feminine approach. We don't believe you need to hustle, grind, or sacrifice your wellbeing to succeed. With 25+ years of experience and a thriving community of ambitious women, we offer a roadmap that honors both your ambition and your life.</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add FAQ styles to `css/styles.css`**

```css
/* ========================================
   FAQ
   ======================================== */

.faq {
  background: var(--color-warm-cream);
}

.faq__headline {
  text-align: center;
}

.faq__list {
  max-width: 800px;
  margin: var(--space-lg) auto 0;
}

.faq-item {
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.faq-item__question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-headline);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--color-rich-black);
  text-align: left;
}

.faq-item__icon {
  flex-shrink: 0;
  transition: transform 0.3s ease;
  margin-left: var(--space-md);
}

.faq-item.active .faq-item__icon {
  transform: rotate(180deg);
}

.faq-item__answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.4s ease;
}

.faq-item.active .faq-item__answer {
  max-height: 300px;
}

.faq-item__answer p {
  padding-bottom: var(--space-md);
  color: #555;
  line-height: 1.7;
  font-size: 0.95rem;
}
```

- [ ] **Step 3: Add FAQ accordion JS to `js/main.js`**

```js
// ========================================
// FAQ ACCORDION
// ========================================

document.querySelectorAll('.faq-item__question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    // Close all other items
    document.querySelectorAll('.faq-item.active').forEach(activeItem => {
      activeItem.classList.remove('active');
      activeItem.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
    });

    // Toggle current item
    if (!isActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
```

- [ ] **Step 4: Verify in browser**

Cream section, 5 FAQ items. Click a question — answer smoothly expands, chevron rotates. Click another — previous closes.

- [ ] **Step 5: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add FAQ accordion section"
```

---

### Task 13: Final CTA (Section 12)

**Files:**
- Modify: `index.html` — add final CTA markup
- Modify: `css/styles.css` — add final CTA styles

- [ ] **Step 1: Add final CTA HTML to `index.html`**

Insert after FAQ `</section>`:

```html
<!-- Final CTA -->
<section class="section final-cta">
  <div class="container">
    <div class="final-cta__content fade-in">
      <h2 class="section-headline section-headline--light">Your Next Chapter Starts With One Conversation</h2>
      <p class="final-cta__text">Book a free strategy call and discover how Boldheart can help you build the leveraged, fulfilling business you deserve.</p>
      <a href="https://boldheart.com/talk-to-coach" class="btn btn-white">Book Your Free Strategy Call →</a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add final CTA styles to `css/styles.css`**

```css
/* ========================================
   FINAL CTA
   ======================================== */

.final-cta {
  background: linear-gradient(135deg, var(--color-deep-red), var(--color-primary-red));
  text-align: center;
  padding: 100px 0;
}

.final-cta__content {
  max-width: 700px;
  margin: 0 auto;
}

.final-cta__text {
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
  margin-bottom: var(--space-lg);
}
```

- [ ] **Step 3: Verify in browser**

Bold red gradient section. White headline, subtitle, and prominent white CTA button.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add final CTA section with red gradient"
```

---

### Task 14: Footer (Section 13)

**Files:**
- Modify: `index.html` — add footer markup
- Modify: `css/styles.css` — add footer styles

- [ ] **Step 1: Add footer HTML to `index.html`**

Insert after final CTA `</section>`, before `<script>`:

```html
<!-- Footer -->
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a href="#" class="footer__logo">BOLDHEART</a>
        <p class="footer__tagline">Business coaching for ambitious women who want it all.</p>
      </div>
      <div class="footer__links">
        <h4 class="footer__heading">Quick Links</h4>
        <a href="#about" class="footer__link">About</a>
        <a href="#programs" class="footer__link">Programs</a>
        <a href="#testimonials" class="footer__link">Success Stories</a>
        <a href="https://boldheart.com/the-fabienne-show" class="footer__link">Podcast</a>
        <a href="https://boldheart.com/talk-to-coach" class="footer__link">Book a Call</a>
      </div>
      <div class="footer__contact">
        <h4 class="footer__heading">Connect</h4>
        <p class="footer__info">+1 (203) 717-4404</p>
        <p class="footer__info">info@boldheart.com</p>
        <div class="footer__social">
          <a href="https://facebook.com/iamboldheart" aria-label="Facebook" class="footer__social-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="https://twitter.com/iamboldheart" aria-label="Twitter" class="footer__social-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© 2026 Boldheart. All rights reserved.</p>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Add footer styles to `css/styles.css`**

```css
/* ========================================
   FOOTER
   ======================================== */

.footer {
  background: var(--color-rich-black);
  color: rgba(255, 255, 255, 0.7);
  padding: var(--space-xl) 0 var(--space-md);
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.footer__logo {
  font-family: var(--font-headline);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-white);
  letter-spacing: 2px;
  display: block;
  margin-bottom: var(--space-sm);
}

.footer__tagline {
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer__heading {
  color: var(--color-white);
  font-family: var(--font-headline);
  font-size: 1rem;
  margin-bottom: var(--space-sm);
}

.footer__link {
  display: block;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--color-white);
}

.footer__info {
  font-size: 0.9rem;
  margin-bottom: 8px;
}

.footer__social {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

.footer__social-link {
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.2s ease;
}

.footer__social-link:hover {
  color: var(--color-white);
}

.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: var(--space-md);
  text-align: center;
  font-size: 0.85rem;
}
```

- [ ] **Step 3: Verify in browser**

Dark footer with 3-column layout. Logo, quick links, contact/social. Copyright at bottom.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add footer with links, contact info, and social"
```

---

## Chunk 4: Interactivity, Responsiveness & Polish

### Task 15: Scroll Animations & Mobile Menu

**Files:**
- Modify: `js/main.js` — add scroll observer and mobile menu

- [ ] **Step 1: Add scroll-triggered fade-in animations to `js/main.js`**

```js
// ========================================
// SCROLL ANIMATIONS
// ========================================

const fadeElements = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));
```

- [ ] **Step 2: Add mobile menu toggle to `js/main.js`**

```js
// ========================================
// MOBILE MENU
// ========================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});
```

- [ ] **Step 3: Verify scroll animations in browser**

Scroll down — sections should fade in as they enter the viewport. Each section only animates once.

- [ ] **Step 4: Commit**

```bash
git add js/main.js
git commit -m "feat: add scroll fade-in animations and mobile menu toggle"
```

---

### Task 16: Responsive Styles

**Files:**
- Modify: `css/styles.css` — add all responsive breakpoints at the end

- [ ] **Step 1: Add responsive styles to `css/styles.css`**

Append at the end of the file:

```css
/* ========================================
   RESPONSIVE — TABLET (max-width: 1024px)
   ======================================== */

@media (max-width: 1024px) {
  .about__grid {
    grid-template-columns: 1fr 1fr;
  }

  .method__steps {
    gap: 8px;
  }

  .method-step {
    padding: 0 8px;
  }

  .method-step__connector {
    width: 24px;
  }
}

/* ========================================
   RESPONSIVE — MOBILE (max-width: 768px)
   ======================================== */

@media (max-width: 768px) {
  .section {
    padding: var(--section-padding-mobile);
  }

  /* Nav */
  .nav__links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    background: var(--color-white);
    flex-direction: column;
    padding: 80px 32px 32px;
    gap: 24px;
    transition: right 0.3s ease;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  }

  .nav__links.open {
    right: 0;
  }

  .nav__links .nav__link {
    color: var(--color-rich-black);
    font-size: 1.1rem;
  }

  .nav__cta {
    padding: 8px 16px;
    font-size: 0.8rem;
  }

  .nav__hamburger {
    display: flex;
  }

  /* Hero */
  .hero__headline {
    font-size: clamp(2rem, 6vw, 2.5rem);
  }

  .hero__buttons {
    flex-direction: column;
    align-items: center;
  }

  /* Grids to single column */
  .pain-points__grid,
  .transformation__grid,
  .programs__grid,
  .testimonials__grid {
    grid-template-columns: 1fr;
  }

  /* About */
  .about__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .about__image {
    max-width: 350px;
    margin: 0 auto;
  }

  .about__quote {
    text-align: left;
  }

  /* Method steps vertical */
  .method__steps {
    flex-direction: column;
    gap: var(--space-md);
  }

  .method-step__connector {
    width: 2px;
    height: 24px;
    margin-bottom: 0;
  }

  /* Podcast */
  .podcast__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .podcast__artwork {
    margin: 0 auto;
    max-width: 250px;
  }

  /* Stats */
  .stats__grid {
    flex-direction: column;
    gap: var(--space-md);
  }

  .stat__divider {
    width: 60px;
    height: 1px;
  }

  /* Footer */
  .footer__grid {
    grid-template-columns: 1fr;
    gap: var(--space-md);
    text-align: center;
  }

  .footer__social {
    justify-content: center;
  }

  /* Final CTA */
  .final-cta {
    padding: var(--space-xl) 0;
  }
}
```

- [ ] **Step 2: Verify responsive layout in browser**

Use browser dev tools to test at 768px and 375px widths. Check:
- Nav collapses to hamburger
- Hero text resizes
- All grids stack to single column
- Method steps go vertical
- About section stacks (image above text)
- Footer stacks

- [ ] **Step 3: Commit**

```bash
git add css/styles.css
git commit -m "feat: add responsive styles for tablet and mobile"
```

---

### Task 17: Final Polish & Verification

**Files:**
- Modify: `index.html` — any final adjustments
- Modify: `css/styles.css` — any polish tweaks

- [ ] **Step 1: Add smooth scroll offset for fixed nav**

Add to the existing `html` rule in `css/styles.css` (merge with `scroll-behavior: smooth`):

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}
```

- [ ] **Step 2: Full page review in browser**

Open in browser and scroll through entire page verifying:
- [ ] Nav: transparent → white on scroll, all links work
- [ ] Hero: full viewport, text readable, both buttons work
- [ ] Pain points: 3 cards with red borders
- [ ] Transformation: 3 outcomes with icons
- [ ] About: split layout, image + bio + quote
- [ ] Method: red section, 5 steps connected
- [ ] Programs: 3 cards, middle featured, CTA below
- [ ] Stats: numbers animate on scroll
- [ ] Testimonials: 3 quote cards
- [ ] Podcast: dark section, artwork + description
- [ ] FAQ: accordion expands/collapses
- [ ] Final CTA: red gradient, prominent button
- [ ] Footer: logo, links, social, copyright
- [ ] Mobile: hamburger works, all sections stack properly
- [ ] All "Book Your Call" links point to boldheart.com/talk-to-coach

- [ ] **Step 3: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: final polish — scroll offset and verification"
```

---

## Summary

| Chunk | Tasks | What it builds |
|-------|-------|---------------|
| 1 | Tasks 1-5 | Foundation, nav, hero, pain points, transformation |
| 2 | Tasks 6-8 | About Fabienne, Boldheart Method, programs |
| 3 | Tasks 9-14 | Stats, testimonials, podcast, FAQ, final CTA, footer |
| 4 | Tasks 15-17 | Scroll animations, mobile menu, responsive, polish |

**Total:** 17 tasks across 4 chunks. Each task is independently committable.
