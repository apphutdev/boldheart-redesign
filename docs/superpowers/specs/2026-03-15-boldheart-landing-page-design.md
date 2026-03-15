# Boldheart Landing Page Redesign — Design Spec

## Overview

A long-form, editorial-style landing page for Boldheart (boldheart.com) — a business coaching company for ambitious women entrepreneurs, founded by Fabienne Fredrickson. The page's primary conversion goal is booking a free strategy call.

## Tech Stack

- **HTML / CSS / JavaScript** — static single-page site
- No frameworks, no build tools
- Deployed as a standalone `index.html` with linked CSS/JS files

## Design Direction

**The Editorial Journey** — structured like a premium magazine editorial. Cinematic hero imagery, elegant serif typography, generous whitespace, and full-bleed sections that flow like chapters of a story. The vibe is "Vogue meets business coaching" — sophisticated, aspirational, and distinctly feminine.

## Brand System

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Primary Red | `#DE3831` | CTAs, accents, section backgrounds |
| Deep Red | `#8B1A15` | Gradients, hover states |
| Rich Black | `#1A1A1A` | Headlines, dark sections |
| Warm Cream | `#FDF8F4` | Alternating section backgrounds |
| Muted Gold | `#C4996C` | Script accents, secondary text |
| White | `#FFFFFF` | Primary backgrounds |

### Typography

| Role | Font | Notes |
|------|------|-------|
| Headlines | EB Garamond | Google Font, serif, editorial authority |
| Script accents | Golden Hopes | Decorative, used sparingly for flourishes and pull-quotes |
| Body | System sans-serif stack | `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |

### Spacing

- Section padding: `80px 0` desktop, `48px 0` mobile
- Content max-width: `1200px`, centered
- Component spacing: `24px` between elements, `48px` between groups

## Images

All images sourced from the current boldheart.com site. Image downloading is a prerequisite task before building the page. Key images needed:

- **Hero:** Fabienne's main hero/banner photo
- **About section:** Fabienne portrait/headshot
- **Testimonials:** Client photos (Monique, Sara, Stephanie, etc.)
- **General:** Any lifestyle/event imagery from the site

Images will be downloaded and stored locally in an `images/` directory.

## Page Structure — 13 Sections

### 1. Sticky Navigation

- Transparent background over the hero, transitions to white with subtle box-shadow on scroll
- Left: Boldheart logo (text or image from site)
- Center/Right: Nav links — About, Programs, Success Stories, Podcast
- Far Right: "Book Your Call" CTA button (Primary Red background, white text)
- Mobile: hamburger menu with slide-out drawer
- The CTA button is always visible — it's the persistent conversion anchor

### 2. Cinematic Hero

- Full viewport height (`100vh`)
- Background: Fabienne's hero image from boldheart.com with dark gradient overlay (`linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7))`)
- Content centered vertically and horizontally:
  - Eyebrow text: "FOR THE AMBITIOUS WOMAN WHO WANTS IT ALL" — muted gold, letterspaced
  - Headline: "Build a Business That Fuels Your Life, Not One That Runs It" — EB Garamond, large (48-64px desktop)
  - Subhead: "Join thousands of women who've scaled to multiple six figures with Boldheart's proven coaching — without sacrificing what matters most."
  - Two buttons: "Book a Free Strategy Call" (Primary Red) + "Watch Our Story" (gold outline, links to Boldheart documentary)
- Subtle scroll indicator (chevron/arrow) at bottom

### 3. Pain Points

- Background: Warm Cream (`#FDF8F4`)
- Script accent: "Sound familiar?" in Golden Hopes, muted gold
- Headline: "Your Business Is Successful… But It's Running Entirely on Your Shoulders" — EB Garamond
- Three pain-point cards in a row (stack on mobile):
  - Each card: white background, left border in Primary Red (3px), bold title + description
  - **Overwhelmed** — "You cater to everyone's needs and never meet your own"
  - **Stuck at a Ceiling** — "Revenue has plateaued and you can't see how to break through"
  - **Doing It Alone** — "No mentor, no roadmap, no community who truly gets it"

### 4. The Transformation

- Background: White
- Headline: "Imagine Instead…" — EB Garamond
- Subtitle: "A business that works for you — leveraged, systemized, and deeply fulfilling"
- Three transformation outcomes in a row (stack on mobile):
  - **Multiple Six Figures** — "Scaled revenue without scaled hours"
  - **Time Freedom** — "Systems and team doing the heavy lifting"
  - **Reignited Purpose** — "Aligned with what you originally started for"
- Each with an elegant icon or illustration (simple, not emoji — use SVG or CSS icons)

### 5. About Fabienne

- Background: White
- Split layout: 40% image (left) / 60% text (right) — stacks on mobile
- Image: Fabienne portrait from boldheart.com, rounded corners (8px)
- Text content:
  - Script accent: "Meet your mentor" — Golden Hopes, muted gold
  - Name: "Fabienne Fredrickson" — EB Garamond
  - Bio: Her story of leaving corporate in 1999, building Boldheart, helping thousands of women scale. Focus on her mission of feminine energy + bold business strategy.
  - Pull-quote: "I believe you can have it all — the thriving business, the delicious life, the deep fulfillment. You just need the right roadmap." — italic, red left border

### 6. The Boldheart Method

- Background: Primary Red (`#DE3831`), full-width
- Headline: "The Leveraged Business Framework" — white, EB Garamond
- Subtitle: "The proven path from overwhelmed to leveraged" — white, lighter weight
- Visual step progression (horizontal on desktop, vertical on mobile):
  1. **Differentiation** — Stand out in your market
  2. **Marketing** — Attract clients consistently
  3. **Systems** — Automate and streamline
  4. **Team** — Delegate and grow
  5. **Lifestyle** — Design the life you want
- Each step: numbered circle + title + one-line description, connected by a line/arrow
- Creates a strong visual rhythm break from the surrounding cream/white sections

### 7. Programs Overview

- Background: Warm Cream (`#FDF8F4`)
- Headline: "Find Your Path to Growth" — EB Garamond
- Three program cards side by side (stack on mobile):
  - **Scale** — "Get to $10K/month" — for entrepreneurs building their foundation
  - **Leverage** — "Reach multiple six figures" — for established businesses ready to grow
  - **Inner Circle** — "Elite mastermind" — for high-level entrepreneurs seeking the next level
- Each card: white background, subtle shadow, program name, one-line description, small arrow/link
- Below cards: centered text — "Not sure which is right for you?" + "Book a call and we'll help you find your fit" CTA button

### 8. Social Proof / Results

- Background: White
- Large animated stat counters (count-up animation triggered on scroll into view):
  - **25+** Years in Business
  - **Thousands** of Women Coached
  - **Millions** in Collective Client Revenue Generated
- Stats displayed in a horizontal row with EB Garamond numbers, muted gold accent lines between them
- Note: exact numbers should be verified from the site; use conservative placeholders if not found

### 9. Testimonials

- Background: White or very light cream
- Headline: "What Our Clients Say" — EB Garamond
- 3-4 testimonial blocks in a staggered/masonry-style layout:
  - Large pull-quote text in EB Garamond (italic)
  - Client photo (circular, from boldheart.com testimonial pages)
  - Client name and business description
  - Clients: Monique, Sara, Stephanie, and others from boldheart.com/testimonials
- Note: actual testimonial quotes need to be sourced from the site's testimonial pages; use placeholder structure if content is not extractable

### 10. The Fabienne Show / Podcast

- Background: Rich Black (`#1A1A1A`)
- Split layout: podcast artwork/image left, description right
- Headline: "The Fabienne Show" — EB Garamond, white
- Description: Brief text about the podcast and what listeners can expect
- CTA: "Listen Now" button (gold outline) linking to the podcast page
- Optional section — can be removed if page feels too long

### 11. FAQ

- Background: Warm Cream (`#FDF8F4`)
- Headline: "Common Questions" — EB Garamond
- Accordion-style expandable questions (JavaScript toggle):
  - "Is this right for my stage of business?"
  - "How much time does the coaching require?"
  - "What kind of results can I expect?"
  - "What if I'm not sure which program is right for me?"
  - "How is Boldheart different from other coaching programs?"
- Each item: question as clickable header, answer expands below with smooth animation
- Answers should address objections and reinforce the value proposition

### 12. Final CTA

- Background: Red gradient (`linear-gradient(135deg, #8B1A15, #DE3831)`), full-width
- Headline: "Your Next Chapter Starts With One Conversation" — EB Garamond, white, large
- Subtitle: "Book a free strategy call and discover how Boldheart can help you build the leveraged, fulfilling business you deserve."
- Single prominent CTA button: white background, red text — "Book Your Free Strategy Call →"
- Clean, decisive, emotionally resonant

### 13. Footer

- Background: Rich Black (`#1A1A1A`)
- Boldheart logo (white version)
- Quick links: About, Programs, Success Stories, Podcast, Contact
- Social media: Facebook, Twitter (@iamboldheart)
- Contact: +1 (203) 717-4404, info@boldheart.com
- Copyright: © 2026 Boldheart. All rights reserved.
- Minimal and clean

## Interactions & Animations

- **Scroll-triggered fade-ins:** Sections fade in + slide up slightly as they enter viewport (subtle, not dramatic). Use Intersection Observer API.
- **Stat counter animation:** Numbers count up from 0 when the stats section enters viewport.
- **FAQ accordion:** Smooth expand/collapse with CSS transitions on max-height.
- **Sticky nav transition:** Background opacity and box-shadow transition on scroll past hero.
- **Hover states:** Buttons scale slightly (1.02) with color shift. Cards get subtle shadow increase.
- **No heavy animation libraries** — all done with vanilla CSS transitions + minimal JS.

## Responsive Design

- **Desktop:** Full layouts as described above (1200px max-width content)
- **Tablet (768px-1024px):** Two-column layouts become single column where needed, font sizes scale down
- **Mobile (<768px):**
  - Hamburger nav with slide-out menu
  - Hero text smaller (32-40px headline)
  - All card grids stack to single column
  - Split layouts (About Fabienne, Podcast) stack vertically
  - Section padding reduces to 48px
  - Touch-friendly tap targets (min 44px)

## File Structure

```
boldheart-redesign/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── hero.jpg
│   ├── fabienne.jpg
│   ├── testimonial-monique.jpg
│   ├── testimonial-sara.jpg
│   ├── testimonial-stephanie.jpg
│   └── logo.png
└── fonts/
    └── golden-hopes.woff2  (self-hosted; EB Garamond loaded via Google Fonts CDN)
```

## External Links

- "Book Your Call" buttons → `https://boldheart.com/talk-to-coach`
- "Watch Our Story" → `https://boldheart.com/` (links to main site; documentary is embedded there)
- Podcast → `https://boldheart.com/the-fabienne-show`
- Social links → Facebook and Twitter @iamboldheart

## Success Criteria

- Page loads fast (<3s) with no build tools
- Fully responsive across desktop, tablet, and mobile
- Clear visual hierarchy guiding the eye toward CTAs
- At least 4 "Book Your Call" touchpoints throughout the page
- Feels premium, feminine, and empowering — not generic or salesy
- All real imagery from boldheart.com, not stock photos
