# Product Requirements Document (PRD)
# "La Colibrí Café — Digital Flight" 
### A Cinematic, 3D-Animated Web Experience for La Colibrí Café, Lince, Lima, Peru

**Prepared for:** La Colibrí Café ownership & management
**Prepared by:** [Your Name / Studio Name]
**Document version:** 1.0
**Date:** July 2, 2026
**Purpose:** Client-facing proposal & internal engineering/design blueprint for a premium, fully custom website built with React, Three.js, and Framer Motion.

---

## 1. Executive Summary

La Colibrí Café is not an average coffee shop. With a **4.8-star rating across 182 reviews**, a loyal local following, an LGBTQ+-friendly and welcoming atmosphere, house-roasted specialty coffee, house-made empanadas, artisanal chocolate cake, and a genuinely warm owner who personally responds to guests in heartfelt, poetic language ("Fair winds, Andreas 💫🌀🦋") — this is a brand with soul. Right now, that soul lives only inside Google Maps listings and Instagram stories. It has no home of its own.

This PRD proposes **"Digital Flight"** — a fully custom, one-of-a-kind website that translates the sensory experience of walking into La Colibrí (the aroma of fresh espresso, the warmth of the staff, the taste of a fresh empanada, the calm buzzing energy of the space) into a **cinematic, three-dimensional, scroll-driven digital experience**. This is not a template. This is not a "restaurant WordPress theme." This is a bespoke digital flagship — built using **React 18, Three.js (via React Three Fiber), Framer Motion, and WebGL shader work** — designed to feel like nothing else in Lima's café scene, let alone Lince.

The goal is simple: when a visitor lands on this website, their reaction should be **"whoa"** — followed immediately by **"I need to go there."**

This document lays out, in full detail, the brand foundation, strategic goals, target users, complete information architecture, a section-by-section creative and technical breakdown of every part of the site, the full 3D/animation direction, technology stack, content and photography requirements, performance/SEO/accessibility standards, a project timeline, deliverables, and success metrics — everything needed to scope, sell, and build this project with zero ambiguity.

---

## 2. Brand Foundation (Extracted From Existing Public Presence)

Before designing anything, we ground the project in the real brand signals La Colibrí already has, gathered from its Google Business listing and reviews:

| Signal | Detail | Design Implication |
|---|---|---|
| **Name** | "La Colibrí" = "The Hummingbird" (Spanish) | Hummingbird becomes the site's living 3D mascot/motif — fast, delicate, iridescent, always in motion. Perfect subject for a Three.js particle/shader centerpiece. |
| **Rating** | 4.8★ from 182 reviews | Displayed as a living, animated trust badge — not a static image. |
| **Price range** | PEN 20–40 per person | Positions the brand as accessible specialty coffee — premium, not pretentious. Copy tone should be warm, not luxury-elitist. |
| **Location** | Av. Julio César Tello 799, Lince 15073, Lima, Peru | Interactive 3D/stylized map section anchoring the café in its neighborhood. |
| **Hours** | Open daily, closes 9 pm; "Less busy than usual" Thursdays | Live "Open Now" status widget with real-time animated states. |
| **Service style** | Dine-in & Takeaway | Two clear customer journeys to design for (sit-down explorers vs. grab-and-go regulars). |
| **Signature items** | Orange Cold Brew, Iced Latte, empanadas, chocolate cake, avocado dishes, cappuccino | These become the "hero products" — each deserving its own animated 3D/photo showcase. |
| **Review keywords (tag cloud)** | "specialty coffee" (16), "empanadas" (11), "chocolate cake" (3), "avocado" (3) | These become literal content pillars/sections and SEO keyword targets. |
| **Guest sentiment** | "Best coffee in Lima," "real deal," "house made sweets," "smooth coffee," "super relaxed atmosphere," "staff friendly," "felt very comfortable" | Copy tone: warm, personal, unpretentious, proud-of-craft, community-first. |
| **Owner's voice** | Poetic, warm, personally written responses, uses emoji, references "our house coffee," "fair winds," bilingual (Spanish/English) | The site must speak in this same first-person, heartfelt, slightly poetic voice — especially in the About/Story section and micro-copy. |
| **Inclusivity** | Marked LGBTQ+ friendly | Explicitly and proudly reflected in brand values/About section — a place for everyone. |
| **Social proof channel** | Active Instagram, photo/video-rich Google listing | Instagram feed integration + a rich, cinematic gallery are non-negotiable sections. |
| **Local identity** | Lince, Lima, Peru — near "WX75+7G" plus code, olive oil & Peruvian ingredients mentioned in reviews | Subtle Peruvian textile patterns, warm earthy palette, and local pride woven into visual design (without becoming a cliché tourist-brochure look). |

**Brand Personality Statement (for the site's tone-of-voice):**
> Warm. Skilled. Unhurried. Proud of its craft. A little bit magical — like a hummingbird pausing mid-flight just long enough for you to notice how beautiful it is.

---

## 3. Problem Statement

Currently, someone searching for La Colibrí Café online finds:
- A Google Maps/Business listing (functional, but generic, and owned by Google — not the café)
- An Instagram profile (great for existing fans, but shallow for first-time discovery, and easily missed by algorithm changes)
- **No dedicated website** that lets the café control its own story, aesthetic, SEO presence, and conversion funnel (directions, reservations, orders, catering inquiries, gift cards, hiring, press)

This is a massive missed opportunity. A café this loved, with this much 5-star organic praise, deserves a digital front door that matches the quality of what's happening in the cups and in the kitchen — and that **converts casual scrollers into walking-through-the-door customers.**

---

## 4. Goals & Success Metrics

### 4.1 Primary Goals
1. **Wow-factor first impression** — visually distinct from every other café/restaurant site in Lima; the kind of site people screenshot and share.
2. **Drive foot traffic** — clear, frictionless path to "Get Directions," "Order Takeaway," and "See Hours" from any device.
3. **Tell the brand story properly** — communicate the craftsmanship, warmth, and inclusivity that reviews already prove exists.
4. **Own the SEO real estate** — rank for "specialty coffee Lince Lima," "best empanadas Lima," "coffee shop Lince," etc., independent of Google Maps.
5. **Be a living, growing asset** — an easy-to-update gallery/menu/reviews system so the café can keep it fresh without hiring a developer every time.

### 4.2 Success Metrics (KPIs, first 6 months post-launch)
- ⏱ Average session duration > 2 minutes (target: cinematic scroll experience keeps people engaged, not bouncing)
- 📈 30%+ increase in "Get Directions" / Google Maps click-throughs attributed to website traffic
- 📸 Increase in geo-tagged Instagram check-ins / UGC mentioning "found them online"
- 🔍 First-page Google ranking for 3–5 target local keywords within 4 months
- 💬 Positive qualitative feedback from customers ("I saw your website, it's beautiful")
- 📱 <2.5s Largest Contentful Paint (LCP) on mobile despite heavy 3D content (performance budget enforced — see Section 9)

---

## 5. Target Audience & User Personas

### Persona 1 — "The Discoverer" (Tourist / New-to-Lima Visitor)
Traveling through Lima, searching "best coffee near me" or browsing Instagram/TikTok for aesthetic cafés to visit. Wants: quick sense of vibe, menu highlights, distance from them, hours, photos that prove it's "Instagrammable." Device: mobile, on-the-go.

### Persona 2 — "The Local Regular"
Lives or works in Lince/nearby districts. Already loves the café. Wants: quick hours check, maybe order ahead for takeaway, sees new seasonal menu items, checks Thursday "less busy" times to plan a quiet work session.

### Persona 3 — "The Occasion Planner"
Looking for a spot for a first date, a small meeting, or a friend catch-up. Wants: reassurance about atmosphere (cozy? loud? good for conversation?), seating/dine-in feel, price expectations (PEN 20–40), inclusivity confirmation.

### Persona 4 — "The Press / Partnership Contact"
Food bloggers, event planners, potential B2B partners (offices ordering catering, hotels recommending cafés). Wants: professional presentation, contact/press info, credibility signals (reviews, awards, sourcing story).

### Persona 5 — "The Owner" (internal stakeholder)
Needs to easily update photos, menu items, and hours without touching code, and needs the site to make them proud to send to friends, family, and press back home.

---

## 6. Sitemap & Information Architecture

A **single-page, scroll-driven cinematic experience** (the modern premium-brand pattern — think Apple product pages, high-end restaurant sites) with anchor-linked navigation, rather than a traditional multi-page structure. This maximizes the "wow" storytelling flow while keeping technical complexity centralized.

```
LA COLIBRÍ CAFÉ — "Digital Flight" (Single Page Experience + micro-pages)

00. Preloader / Entry Animation
01. Hero Section — "The Flight Begins"
02. Live Status Bar (Open/Closed, Hours, Busy-ness) — sticky micro-component
03. Our Story / About Section — "Where the Hummingbird Nests"
04. Signature Menu Showcase — "Tastes Worth Chasing"
     04a. Specialty Coffee
     04b. Empanadas
     04c. Chocolate Cake & Sweets
     04d. Avocado & Light Bites
05. The Experience / Atmosphere — "A Place for Everyone" (LGBTQ+-friendly, dine-in/takeaway, ambience)
06. Gallery & Reels Wall — "Moments, Captured"
07. Reviews / Social Proof — "182 Reasons to Visit" (animated 3D review carousel)
08. Find Us — Interactive Location & Hours ("Your Journey Here")
09. Order / Visit CTA Block — "Come Fly With Us" (Directions, Call, Instagram, Takeaway link)
10. Footer — Contact, Socials, Legal, Credits

+ Secondary/legal micro-pages (lightweight, non-3D): Privacy Policy, Careers/Join the Nest, Press Kit
+ Optional Phase 2 module: Online Ordering / Reservation integration
```

---

## 7. Full Section-by-Section Creative & Technical Breakdown

This is the heart of the PRD — every section, described completely: what it says, what it shows, how it moves, and how it's built.

---

### 00. Preloader / Entry Animation
**Purpose:** Set the tone in the first 1.5 seconds — this is not a normal café website.

- Full black/deep-espresso-brown screen. A single **3D hummingbird model (Three.js/GLTF)** materializes from a swirl of glowing steam/coffee-bean particles (custom GPU particle shader).
- The hummingbird flaps its wings in real-time (skeletal animation or morph targets), hovers, then darts off-screen — "unlocking" the site, which fades/wipes in beneath it.
- Loading progress is disguised as a **steaming coffee cup filling up** (a shader-based liquid-fill effect on a 3D cup mesh) rather than a boring percentage bar.
- Skippable after 1s for returning visitors (localStorage flag so the preloader only plays in full on first visit per session).
- **Tech:** React Three Fiber (`@react-three/fiber`) + `@react-three/drei` for the GLTF hummingbird, custom GLSL fragment shader for particles/liquid fill, Framer Motion for the DOM wipe-transition into the Hero.

---

### 01. Hero Section — "The Flight Begins"
**Purpose:** The first full scroll-stop. Establish brand, mood, and primary CTA instantly.

- **Background:** A looped, color-graded cinemagraph/video of steam rising off a fresh espresso pour (shot during the photo/video session — see Section 10), overlaid with a subtle animated **3D depth-of-field particle field** (floating coffee aromas rendered as soft glowing orbs using Three.js `InstancedMesh` for performance).
- **Foreground:** The 3D hummingbird from the preloader reappears, now perched on a stylized 3D coffee cup rim, gently breathing/flapping (idle animation loop), reacting subtly to mouse/scroll position (parallax head-turn using cursor tracking — `useFrame` + `damp3` easing from drei).
- **Typography:** Massive, elegant serif/script wordmark: **"La Colibrí Café"** with a kinetic-type reveal — each letter flies in like a small feather/wingbeat (Framer Motion `stagger` + custom spring physics), followed by a warm subheadline in the owner's own voice-inspired tone: *"Specialty coffee, house-made sweets, and a seat that feels like home — in the heart of Lince."*
- **Trust strip:** Animated counter that ticks up to **"4.8★ · 182 happy flights (reviews)"** with a subtle star-shimmer shader.
- **Primary CTAs:** Two magnetic buttons (cursor-attraction hover effect via Framer Motion) — **"See the Menu"** and **"Get Directions"** — each with a soft glowing hover state and a micro coffee-bean particle burst on click.
- **Scroll cue:** An animated downward hummingbird-wing icon that pulses, inviting the scroll.
- **Tech:** React Three Fiber Canvas layered under/around DOM content (`position: fixed` canvas + scroll-synced camera via `ScrollControls` from drei, or GSAP ScrollTrigger bridging into R3F camera position), Framer Motion for all DOM text/button choreography, WebGL background video texture optionally piped through a `<video>` element mapped onto a plane mesh for cinematic color grading control.

---

### 02. Live Status Bar (persistent micro-component)
**Purpose:** Instantly answer "are they open right now?" — the #1 practical question any café visitor has.

- A slim, sticky pill-shaped bar (appears after Hero, pinned subtly in nav or as a floating chip) showing:
  - 🟢 **"Open Now · Closes 9 PM"** (green pulse animation) or 🔴 **"Closed · Opens tomorrow at [time]"**
  - A small animated **"Popular Times" mini-graph** (Framer Motion animated bar chart, redrawn per day) sourced from the café's real traffic-pattern data (e.g., "Thursdays: quieter than usual — a great day to work from here").
- Real-time driven by a lightweight scheduled data source (see Section 9 — CMS/config-driven hours, easily editable by the owner).
- **Tech:** Framer Motion `layout` animations for the bar chart, simple JS Date logic against a config file/CMS field for open/closed state, React Context to share "isOpen" status across CTA components sitewide (e.g., disable "Order Now" styling outside hours).

---

### 03. Our Story / About Section — "Where the Hummingbird Nests"
**Purpose:** Humanize the brand using the same warm, poetic voice found in the owner's real review responses.

- Split-screen scroll-triggered section: as the user scrolls, a **3D scene of a stylized café interior (low-poly/stylized realism, NOT hyper-real, to keep performance high)** slowly rotates/reveals — a camera fly-through from doorway → counter → seating nook, all built as one continuous Three.js scroll-scrubbed camera path (`ScrollTrigger` + R3F camera rig).
- Text panels fade/slide in beat-by-beat alongside the fly-through (Framer Motion `whileInView`):
  1. *"Every cup starts with a choice — to slow down."*
  2. *"We roast, we bake, we welcome — because coffee tastes better shared."*
  3. *"This is a house for everyone. Fair winds, whoever you are, whenever you land here."* (a nod to inclusivity/LGBTQ+-friendly identity, echoing the owner's real "fair winds" sign-off)
- A pull-quote block featuring a **real owner response excerpt**, styled as a handwritten-font overlay with a subtle glowing hummingbird watermark.
- Founder/team photo carousel (real photography) with soft tilt-on-hover 3D card effect (`react-tilt` style using Framer Motion's `rotateX/rotateY` transforms bound to mouse position).
- **Tech:** GSAP ScrollTrigger (or Framer Motion's `useScroll` + `useTransform`) to scrub a Three.js camera along a spline path (`CatmullRomCurve3`) through a stylized 3D café model; text panels as absolutely-positioned DOM overlays synced to scroll progress percentage.

---

### 04. Signature Menu Showcase — "Tastes Worth Chasing"
**Purpose:** Turn the menu from a flat list into a multi-sensory showcase, directly reflecting the top review keywords (specialty coffee, empanadas, chocolate cake, avocado).

This section is built as **four immersive sub-scenes**, each with its own mini scroll-snap "stage":

**04a. Specialty Coffee**
- A photorealistic **3D coffee cup model** (Orange Cold Brew / Iced Latte) rendered with real-time liquid shader (refractive glass, subtle steam particle system, dynamic light reflections that respond to scroll/mouse), rotating slowly on a pedestal.
- Ingredient/origin story ticker: *"Single-origin beans · House-roasted · Served with care"*
- Tap/click to "pour" interaction: clicking triggers a satisfying pour animation + sound effect (optional, muted by default with a toggle) using Framer Motion + Web Audio API.

**04b. Empanadas**
- High-resolution real food photography (from the shoot) presented in a **3D shelf/display case carousel** — cards appear to sit on a glass shelf with realistic contact shadows and subtle parallax as user drags/swipes horizontally (`react-three-fiber` + `@use-gesture/react` for drag physics with inertia).
- Steam wisps (particle shader) rise from the empanada photo cards on hover.

**04c. Chocolate Cake & Sweets**
- A rich, slow-motion "cinemagraph" video loop of a knife cutting through the chocolate cake, cross-faded with a 3D rendered cake slice that "assembles itself" layer by layer as the user scrolls (scroll-scrubbed mesh reveal / morph animation).

**04d. Avocado & Light Bites**
- Fresh, bright color palette shift (green undertones) for this sub-section to visually differentiate "light & healthy" from "indulgent sweets," photography-forward with a simple elegant fade/slide gallery (Framer Motion `AnimatePresence`).

- **Universal menu component:** Below the 4 showcases, a clean, filterable, searchable **full menu grid** (for practicality — not everyone wants to scroll through 3D scenes to check a price), with animated category filter pills (specialty coffee / food / sweets / cold drinks), each item card flipping in with a staggered 3D card-flip reveal (Framer Motion `rotateY` on `whileInView`).
- Prices shown in PEN, clearly, with the "PEN 20–40 per person" average framed positively: *"Most flights land between S/20–40."*
- **Tech:** R3F for the 3D cup/cake models (either custom-modeled/sculpted assets or photogrammetry from real menu items — see Section 10), `@use-gesture/react` for drag carousels, Framer Motion `AnimatePresence`/`layout` for the filterable grid, lazy-loaded/code-split per sub-scene so users on low-end devices aren't forced to load all 3D assets at once (see Performance, Section 9).

---

### 05. The Experience / Atmosphere — "A Place for Everyone"
**Purpose:** Convert the "super relaxed atmosphere," "friendly staff," "felt very comfortable," and LGBTQ+-friendly signals from real reviews into an emotionally resonant section.

- Full-bleed ambient video background (soft focus, warm light, real customers/staff — shot respectfully with permission) with a gentle **animated Pride/inclusivity ribbon motif** subtly woven into a decorative 3D thread/textile animation (referencing the Peruvian textile aesthetic + rainbow accent, tasteful and not tokenistic — done in collaboration with the owner's actual values).
- Three animated icon-cards fade in: 🪑 Dine-in · 🥡 Takeaway · 🏳️‍🌈 LGBTQ+ Friendly — each with a subtle hover 3D flip revealing a one-line description.
- A rotating set of real guest quotes (pulled directly from Google reviews, with permission/attribution) animate in as floating "speech bubble" cards with soft physics-based drifting motion (Framer Motion + simple `useAnimationFrame` drift/bobbing).
- **Tech:** Framer Motion for icon-card flips and quote drift, CSS/SVG-based decorative motif animated via Framer Motion `path` draw animations (lightweight — no 3D needed here, intentionally, to give the user's eyes a "rest" beat after heavy WebGL sections above — critical for pacing and performance).

---

### 06. Gallery & Reels Wall — "Moments, Captured"
**Purpose:** Showcase the rich existing photo/video content (and new professional shoot) exactly the way the Google listing's "Photos & videos" tab does, but 10x more beautifully.

- A **masonry / infinite-scroll 3D wall** of photos and short vertical video reels (mapped as textures onto slightly-tilted 3D planes in a Three.js scene — think an "Apple TV+ browsing wall" or a gentle "Pinterest meets WebGL" feel), drifting slowly on its own, pausing/enlarging on hover/tap.
- Filter tabs: All · Coffee · Food · Vibe · Staff Picks · Customer Photos (auto-tagged during CMS upload).
- Tapping a photo/video opens a **cinematic lightbox** with smooth shared-element transition (Framer Motion `layoutId` magic-move animation from grid thumbnail to full-screen).
- Direct embed/pull option from the café's **Instagram** feed via Instagram Basic Display API (or manual curation if API access is limited), so the gallery can be partially auto-refreshing.
- **Tech:** R3F `InstancedMesh`/textured planes with `IntersectionObserver`-gated lazy texture loading (only load high-res textures for images currently in viewport — critical for performance given 182 reviews' worth of potential photo volume), Framer Motion `layoutId` for lightbox transitions, optional Instagram Graph API integration (Phase 2, requires the café's Instagram Business account connection).

---

### 07. Reviews / Social Proof — "182 Reasons to Visit"
**Purpose:** Reviews are this café's single biggest asset (4.8★, 182 reviews, glowing language). This section must feel alive, not like a boring embedded widget.

- A **3D rotating "review constellation"**: each review appears as a small glowing card floating in 3D space around a central animated star-rating sculpture (a stylized 3D "4.8" numeral with orbiting star particles). Cards drift gently; hovering one brings it forward and pauses rotation, revealing the full review text, reviewer name, and photo count.
- Auto-rotating carousel mode for mobile (simplified 2D card carousel with swipe gestures — full 3D constellation reserved for desktop/tablet where GPU headroom allows; see Section 9 device-tiering strategy).
- Highlighted "keyword tags" (specialty coffee ×16, empanadas ×11, chocolate cake ×3, avocado ×3) shown as animated tappable filter chips — tapping "empanadas" filters the constellation to just those reviews, with a satisfying re-arrange animation (Framer Motion `layout` + spring physics).
- A live/synced **"Leave a Review" CTA** linking directly to the Google Business review flow.
- **Tech:** R3F for the constellation (particles + card meshes using `Html` component from drei to render real DOM text crisply inside the 3D scene — critical trick for keeping review text sharp and accessible rather than rendered as blurry canvas textures), Framer Motion for chip filtering and mobile carousel fallback, review data sourced from a lightweight CMS/JSON feed (owner can paste in new reviews periodically, or Phase 2: automated Google My Business API sync).

---

### 08. Find Us — Interactive Location & Hours ("Your Journey Here")
**Purpose:** Frictionless, beautiful way to get someone from "browsing" to "walking in."

- A stylized, custom-illustrated (not default Google grey) **3D/2.5D map scene** of the Lince neighborhood block, with a glowing hummingbird icon marking the café's exact location (Av. Julio César Tello 799), gentle parallax layers for nearby streets (subtle depth via CSS 3D transforms or a lightweight R3F orthographic scene — kept intentionally simple/performant since this isn't the emotional climax of the site).
- Full address, phone number (**+51 908 844 385**, tap-to-call on mobile), and a **"Get Directions"** button that deep-links straight into Google/Apple Maps.
- Animated weekly hours table that highlights "today" with a soft glowing underline and shows the live open/closed pulse again for reinforcement.
- Embedded live Street View or 360° photo (if available) triggered by a "Peek Inside" button — opens a lightweight 360° pannable viewer (using `three.js` `CubeTexture`/panorama sphere, or a simpler pannable image viewer if a full 360 asset isn't available).
- **Tech:** Lightweight R3F orthographic scene or pure CSS parallax (kept deliberately low-GPU-cost here to protect the performance budget), `tel:` and Maps deep-link handling, optional 360° sphere-mapped panorama viewer.

---

### 09. Order / Visit CTA Block — "Come Fly With Us"
**Purpose:** The final, unmissable conversion moment before the footer.

- Full-viewport, high-drama closing scene: the 3D hummingbird from the Hero returns one last time, now flying in a full loop around a warmly lit 3D café storefront model, then perches on the "Visit Us" button as it appears (a callback/bookend animation technique — ties the whole scroll journey together, very high "wow, they thought of everything" factor).
- Three clear CTA buttons with distinct icons and magnetic hover states: **📍 Get Directions · 📞 Call Us · 🥡 Order Takeaway** (the last linking to a delivery partner — Rappi/Uber Eats/PedidosYa if the café uses one, or a simple "Call to Order" flow if not).
- Newsletter/"Join the Nest" email capture (optional, for future promos/loyalty program), styled as a small feather-shaped input with a satisfying success-state animation (feather "flies" into an envelope icon on submit).
- **Tech:** Reuses/re-triggers the Hero's hummingbird GLTF (asset already cached — smart reuse rather than loading a new model, keeping this "epic" moment cheap on performance), Framer Motion for button choreography and the email-capture micro-interaction, optional email capture wired to a simple form backend (e.g., a serverless function + Google Sheet, Mailchimp, or similar — lightweight, no heavy CRM needed for a single café).

---

### 10. Footer
**Purpose:** Practical, calm landing point after the emotional peak — no more big animations here, by design (pacing).

- Simple, elegant dark-brown/espresso footer with: logo mark, address, phone, email, Instagram/Facebook/TikTok icons (subtle hover color-shift, no heavy motion), hours recap, a small "Site crafted with ☕ + 🐦 by [Studio Name]" credit line, and legal links (Privacy Policy, Terms — required if email capture/cookies are used).
- Subtle looping micro-animation: a single small hummingbird silhouette occasionally flits across the footer background (very low-frequency, very low-GPU-cost, just a charming "still alive" detail — using a simple sprite-sheet CSS animation, not 3D, to keep this section essentially free performance-wise).

---

## 8. Global Interaction & Animation Language (Design System for Motion)

To keep 10+ sections feeling like **one coherent, intentional experience** rather than a grab-bag of effects, we define a strict motion design system:

1. **Signature easing curve:** A custom "hummingbird" cubic-bezier (quick initial dart, soft graceful settle) used consistently across all Framer Motion transitions — `cubic-bezier(0.16, 1, 0.3, 1)` as the base "soft landing" curve, with a snappier `cubic-bezier(0.34, 1.56, 0.64, 1)` "wingbeat" curve reserved for buttons/micro-interactions only.
2. **Color-coded scroll acts:** The site is divided into 3 visual "acts" — Act I (Hero/Story: warm espresso browns + gold), Act II (Menu/Experience: richer saturated food-photography colors + inclusive rainbow accent), Act III (Reviews/Find Us/CTA: calming dusk-blue/amber sunset gradient, evoking "closing time golden hour" and closure). This prevents 10 sections from feeling monotonous or chaotic.
3. **3D vs. 2D rhythm/pacing:** Heavy WebGL scenes (Hero, Story fly-through, Menu showcases, Reviews constellation, closing CTA) are deliberately **alternated** with lighter, animation-only DOM sections (Live Status Bar, Experience/Atmosphere, Footer) — this is both a performance strategy (GPU "rest beats") and a storytelling pacing strategy (tension and release, like music).
4. **Cursor identity:** Custom cursor (desktop only) — a small glowing coffee-bean dot that grows into a soft ring on interactive elements, with a trailing particle wisp (cheap, GPU-instanced) reinforcing the "in-motion" brand feeling everywhere, not just in hero moments.
5. **Sound design (optional, opt-in, muted by default):** Subtle ambient café soundscape (distant chatter, espresso machine hiss) plus micro-interaction sound effects (button clicks = soft porcelain clink, pour animation = liquid pour SFX), toggleable via a small speaker icon — never autoplaying loud audio, respecting accessibility and mobile browser policies.
6. **Reduced-motion respect:** Every animated element checks `prefers-reduced-motion`; when set, all 3D scroll-scrubbing collapses to simple crossfades, and particle systems are disabled entirely, replaced by static hero imagery. This is a hard requirement, not optional (see Accessibility, Section 9).

---

## 9. Technical Architecture

### 9.1 Core Stack
- **Framework:** React 18 (Vite build tooling for fast dev/build performance; alternatively Next.js 14+ App Router if server-rendering/SEO needs demand it — **recommended: Next.js**, given the SEO goals in Section 4, for automatic static generation of meta tags, sitemap, and image optimization).
- **3D Engine:** Three.js via **React Three Fiber (`@react-three/fiber`)**, with **`@react-three/drei`** for helpers (GLTF loading, `ScrollControls`, `Html`, environment lighting, cameras) and **`@react-three/postprocessing`** for cinematic bloom/depth-of-field/vignette effects on the Hero and closing CTA scenes.
- **Animation:** **Framer Motion** for all DOM-level animation (page transitions, `whileInView` reveals, gestures, layout animations, magnetic buttons), supplemented by **GSAP + ScrollTrigger** specifically for the complex scroll-scrubbed 3D camera fly-through in the Story section (best-in-class tool for that exact job, used surgically rather than site-wide to avoid redundant animation libraries fighting each other).
- **Gestures:** `@use-gesture/react` for drag/swipe carousels (Menu, Gallery).
- **State/CMS layer:** A lightweight headless CMS (e.g., **Sanity.io** or **Contentful**, free/low tiers suit a single café) or a simple structured JSON/Markdown content layer in the repo, giving the owner (or their designated staff member) a friendly dashboard to update: menu items & prices, hours, gallery photos, featured reviews, Instagram links — **without ever touching code.**
- **Hosting:** Vercel (ideal pairing with Next.js — automatic CDN, image optimization, preview deployments for showing the owner in-progress updates before going live).
- **3D asset pipeline:** Models authored/optimized in Blender, exported as compressed `.glb` with Draco/Meshopt compression, textures baked and compressed (KTX2/Basis Universal) to keep total 3D payload small.

### 9.2 Performance Strategy (critical given heavy 3D content)
- **Device tiering:** On load, detect GPU/device capability (via a lightweight WebGL renderer-info check or `navigator.hardwareConcurrency`/connection speed heuristics) and serve one of three experience tiers:
  - **Tier 1 (high-end desktop/tablet):** Full 3D experience, all particle systems, post-processing bloom/DOF.
  - **Tier 2 (mid-range mobile):** Simplified 3D (lower poly counts, fewer particles, no post-processing), most Framer Motion intact.
  - **Tier 3 (low-end/slow connection):** Graceful "elegant static" fallback — high-quality photography and Framer Motion 2D animation only, no WebGL canvas loaded at all. Nobody gets a broken or laggy experience; everybody gets something beautiful.
- **Code-splitting:** Each major 3D scene (Hero, Story fly-through, 4 Menu showcases, Reviews constellation, Gallery wall, closing CTA) is lazy-loaded via `React.lazy`/dynamic import, only fetched as the user scrolls near that section (`IntersectionObserver` pre-fetch trigger just before entering viewport).
- **Asset budgets (enforced, not aspirational):**
  - Total initial JS bundle (excluding 3D scene chunks): < 250KB gzipped
  - Each individual 3D scene chunk: < 1.5MB (models + textures combined, Draco/Basis compressed)
  - Largest Contentful Paint (LCP): < 2.5s on 4G mobile
  - Cumulative Layout Shift (CLS): < 0.1
  - Time to Interactive (TTI) for Hero section: < 3.5s on mid-range mobile
- **Image/video optimization:** All photography served via `next/image` (or equivalent) with responsive `srcset`, AVIF/WebP formats, and video backgrounds compressed/served as short muted looping `.mp4`/`.webm` with poster-frame fallback for very slow connections.

### 9.3 SEO Strategy
- Server-rendered (Next.js) meta tags, Open Graph images (auto-generated per section preview for social shares), and structured data (`schema.org/CafeOrCoffeeShop`, `LocalBusiness`, `Review`, `AggregateRating` markup pulling the real 4.8★/182-review data) so Google can display rich snippets.
- Target keyword integration (naturally, in the copy already drafted above): "specialty coffee Lince Lima," "best empanadas Lima," "coffee shop Lince Peru," "LGBTQ+ friendly café Lima."
- `sitemap.xml` and `robots.txt` auto-generated; Google Business Profile linked back to the new site as the official "Website" field (single biggest, easiest SEO win available immediately at launch).
- Because the experience is a single scrolling page, we implement **semantic section anchors** (`/#our-story`, `/#menu`, `/#find-us`) so each section is independently linkable/shareable and crawlable, avoiding the common single-page-site SEO trap of "everything looks like one flat page to Google."

### 9.4 Accessibility (WCAG 2.1 AA target)
- Full keyboard navigation for all interactive elements, including 3D scene controls (skip-to-content links to bypass canvases entirely).
- `prefers-reduced-motion` fallback as described in Section 8.6 — non-negotiable.
- All decorative 3D/canvas content marked `aria-hidden`; all meaningful content (menu items, hours, reviews, contact info) always also exists in real, screen-reader-readable DOM/HTML — never trapped inside canvas-only rendering (this is why the Reviews section specifically uses drei's `Html` component rather than baking text into textures).
- Color contrast checked against the warm espresso-brown palette to ensure text remains AA-compliant even over photographic/video backgrounds (dark gradient overlays applied wherever text sits on imagery).
- Captions/transcripts for any embedded video content.

### 9.5 Analytics & Tracking
- Privacy-respecting analytics (e.g., Plausible or GA4 with consent banner) tracking: scroll-depth per section (to validate the "engagement" KPI from Section 4), CTA click-through rates (Directions/Call/Order), and gallery/menu interaction rates — giving the owner real data on what's working.

---

## 10. Content & Asset Requirements (What We Need From the Café)

To build the version of this site described above — not a "stock photo" placeholder version — we will need:

1. **Professional photo/video shoot** (recommended, can be arranged by us or done in coordination with the café):
   - Hero steam/pour footage (slow-motion, macro)
   - Each signature menu item (Orange Cold Brew, Iced Latte, empanadas, chocolate cake, avocado dishes) shot from multiple angles for potential 3D photogrammetry reference or high-res stills
   - Interior ambience shots/video (empty + with real customers, permission-cleared)
   - Staff portraits (with permission) for the About/Story section
   - Exterior storefront shot for the closing CTA scene
2. **Existing assets to gather/hand over:** current Instagram photo/video library, any existing logo files (vector/source if available), the café's actual brand colors if any exist beyond what we infer, and permission to pull/display real Google review text with attribution.
3. **Written content sign-off:** the owner's review of all drafted copy (About/Story section especially) to ensure the poetic, warm voice matches how they'd genuinely want to speak to guests — we will draft it in the tone demonstrated in their real review responses, but final approval is theirs.
4. **Operational data:** confirmed current hours (including holiday/seasonal exceptions), confirmed phone/WhatsApp for orders, confirmed delivery partner(s) if any, confirmed full menu with current prices.
5. **Business/legal basics:** any required legal text for a Privacy Policy if we implement email capture or analytics cookies.

---

## 11. Project Phases & Timeline (Proposed)

| Phase | Description | Duration |
|---|---|---|
| **Phase 0 — Discovery & Content Collection** | Finalize brand voice, gather/shoot photography & video, confirm menu/hours/copy, sign off on this PRD | 1–2 weeks |
| **Phase 1 — Design** | Full high-fidelity design mockups (Figma) for every section above, 3D asset concept art/modeling kickoff, motion storyboards for key scroll sequences | 2–3 weeks |
| **Phase 2 — 3D Asset Production** | Model, texture, rig, and optimize the hummingbird, café interior scene, cup/food showcase models, review constellation, and CTA storefront scene | 2–3 weeks (parallel with Phase 3) |
| **Phase 3 — Development** | React/Next.js build-out, R3F scene integration, Framer Motion/GSAP animation implementation, CMS wiring, responsive/device-tiering work | 4–5 weeks |
| **Phase 4 — QA, Performance & Accessibility Pass** | Cross-device/browser testing, performance budget enforcement (Section 9.2), accessibility audit, reduced-motion fallback testing, SEO markup validation | 1–2 weeks |
| **Phase 5 — Owner Review & Content Finalization** | Walkthrough with café owner, feedback round, final copy/photo swaps, CMS training session so staff can self-serve future updates | 1 week |
| **Phase 6 — Launch** | DNS/domain cutover, Google Business Profile website link update, analytics verification, launch announcement support (social post assets) | 2–3 days |
| **Phase 7 — Post-Launch Support** | 30-day bug-fix/polish window, KPI check-in against Section 4 metrics, optional roadmap discussion for Phase 2 features below | Ongoing |

**Estimated total timeline: ~11–15 weeks** from kickoff to launch, depending on photo shoot scheduling and 3D asset complexity/feedback rounds.

---

## 12. Phase 2 / Future Roadmap Opportunities (Not in initial scope, but worth flagging as upsell)

- **Online ordering & payment integration** (direct takeaway pre-orders, skip-the-line pickup)
- **Loyalty/rewards program** ("Frequent Flyer" punch-card, digitized, tied to the hummingbird motif)
- **Automated Google Reviews sync** via Google My Business API (auto-refreshing the Reviews constellation with zero manual copy-paste)
- **Multi-language toggle** (Spanish/English, matching the owner's bilingual review responses) — high-value given the tourist persona
- **Event/private booking module** (if the café hosts private tastings, workshops, or events)
- **AR "menu preview"** — point your phone camera at a table, see the 3D coffee cup/empanada model appear on your table via WebXR (an ambitious but genuinely unique differentiator no competitor in Lima's café scene would have)
- **Merch/gift card e-commerce** (branded mugs, bags of house-roasted beans, gift cards) — natural extension of the existing menu showcase 3D infrastructure

---

## 13. Why This Approach Wins (The Pitch, in Plain Terms)

Every café in Lima can pay for a templated Squarespace or Wix site in a weekend. **Almost none of them can offer this.** By building La Colibrí's digital presence in React, Three.js, and Framer Motion:

- The café gets a **genuinely unique, ownable digital identity** — not a theme anyone else could buy off a marketplace.
- The **hummingbird motif** ties the name, the brand, and the interaction design into one memorable, tell-your-friends-about-it idea.
- Every section is engineered to **convert emotion into footfall** — beauty in service of "come visit us," not beauty for its own sake.
- The technical foundation (device tiering, code-splitting, accessibility, SEO) means this isn't just a flashy demo — it's a **production-grade, fast, inclusive, and discoverable business asset** that will hold up under real-world traffic, real customers on real 3G connections, and real Google search competition.
- It gives the owner a site worthy of the same pride and warmth already visible in how they personally write back to every guest review — a digital front door that finally matches what's happening at the actual front door.

**La Colibrí flies. Now their website will too.**

---

## Appendix A — Reference Source Data
Sourced from La Colibrí Café's public Google Business listing (accessed July 2, 2026):
- Rating: 4.8★ (182 reviews)
- Category: Coffee shop · Dine-in · Takeaway
- Price range: PEN 20–40 per person
- Address: Av. Julio César Tello 799, Lince 15073, Peru
- Phone: +51 908 844 385
- Hours: Open daily, closes 9 PM; Thursdays reported "less busy than usual"
- Attributes: LGBTQ+ friendly
- Featured menu items: Orange Cold Brew, Iced Latte
- Top review keywords: specialty coffee (16), empanadas (11), chocolate cake (3), avocado (3)
- Representative reviews: Marcel Trevino, Andreas Antoniou (Local Guide), Erik Ibom — all 5-star, praising service, coffee quality, empanadas, atmosphere, and staff warmth
