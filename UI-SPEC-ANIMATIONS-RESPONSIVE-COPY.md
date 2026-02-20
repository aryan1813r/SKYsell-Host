# EasyAstro — UI Specification: Animations, Responsive, Copy & Visual Flow

**Document Type:** UI Specification Supplement  
**Sections:** 7–10 (Animations, Responsive, UX Copy, Visual Flow)  
**Audience:** Design & Development Teams

---

## 7. Animations & Micro-Interactions

### 7.1 Scroll Fade-in on Each Section

**Purpose:** Reveal content as user scrolls; creates sense of progression and reduces initial load overwhelm.

**Implementation:** Use Intersection Observer to add a `.visible` class when section enters viewport.

#### CSS

```css
/* Base state — hidden below fold */
.section-reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Visible state — when in viewport */
.section-reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

/* Optional: stagger children (e.g., cards in a grid) */
.section-reveal.visible .reveal-item:nth-child(1) { transition-delay: 0.1s; }
.section-reveal.visible .reveal-item:nth-child(2) { transition-delay: 0.2s; }
.section-reveal.visible .reveal-item:nth-child(3) { transition-delay: 0.3s; }
```

#### JavaScript (Intersection Observer)

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    sections.forEach(section => observer.observe(section));
});
```

#### HTML Usage

```html
<section class="stats section-reveal">
    <div class="container">
        <!-- content -->
    </div>
</section>
```

---

### 7.2 Button Shake Animation on Hover

**Purpose:** Draw attention to primary CTA; create playful, urgent micro-interaction.

#### CSS

```css
@keyframes btnShake {
    0%, 100% { transform: translateY(-2px) translateX(0); }
    20% { transform: translateY(-2px) translateX(-3px); }
    40% { transform: translateY(-2px) translateX(3px); }
    60% { transform: translateY(-2px) translateX(-2px); }
    80% { transform: translateY(-2px) translateX(2px); }
}

.btn-primary:hover {
    animation: btnShake 0.5s ease-in-out infinite;
    transform: translateY(-2px);
}
```

**Alternative — Subtle continuous vibrate:**

```css
@keyframes btnVibrate {
    0%, 100% { transform: translateY(-2px) translateX(0); }
    25% { transform: translateY(-2px) translateX(-2px); }
    75% { transform: translateY(-2px) translateX(2px); }
}

.btn-primary:hover {
    animation: btnVibrate 0.4s ease-in-out infinite;
}
```

---

### 7.3 Card Hover Lift

**Purpose:** Indicate interactivity; add depth and premium feel.

#### CSS

```css
.card {
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(30, 41, 59, 0.12);
}
```

**For stat cards:**

```css
.stat-item:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(228, 61, 18, 0.1);
}
```

---

### 7.4 Subtle Parallax on Hero Background

**Purpose:** Add depth; hero feels more dynamic without distracting from content.

#### CSS (Pure CSS Parallax)

```css
.hero {
    position: relative;
    overflow: hidden;
}

.hero-bg-parallax {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 20% 30%, rgba(255, 162, 182, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(228, 61, 18, 0.08) 0%, transparent 50%);
    transform: translateZ(-1px) scale(2);
    will-change: transform;
}
```

#### JavaScript (Scroll-based Parallax)

```javascript
const hero = document.querySelector('.hero');
const heroBg = document.querySelector('.hero-bg-parallax');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const rate = scrolled * 0.3; // Adjust speed
    if (heroBg) heroBg.style.transform = `translateY(${rate}px)`;
});
```

#### Simpler CSS-only (transform on scroll via JS)

```javascript
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const rect = hero.getBoundingClientRect();
    const y = rect.top;
    const parallax = y * 0.1;
    hero.querySelector('.holi-bg-pattern').style.transform = `translateY(${parallax}px)`;
});
```

---

### 7.5 Animation Summary Table

| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| Scroll fade-in | Section in viewport | 0.6s | cubic-bezier(0.22, 1, 0.36, 1) |
| Button shake | Hover | 0.4s (infinite) | ease-in-out |
| Card lift | Hover | 0.3s | cubic-bezier(0.22, 1, 0.36, 1) |
| Parallax | Scroll | Continuous | — |
| Ripple (footer) | Interval (2s) | 2s | ease-out |

---

## 8. Responsive Rules

### 8.1 Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| **Mobile** | 0 – 639px | Phones |
| **Tablet** | 640px – 1023px | Tablets |
| **Desktop** | 1024px+ | Laptops, desktops |

---

### 8.2 Font Scaling

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Hero headline | 26px | 34px | 44px |
| Section title | 22px | 28px | 34px |
| Card title | 16px | 18px | 20px |
| Body | 14px | 15px | 16px |
| CTA button | 14px | 15px | 16px |
| Small / note | 12px | 13px | 14px |

---

### 8.3 Grid Adjustments

| Section | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Hero | 1 col, stack | 2 col (50/50) | 2 col (55/45) |
| Stats | 2×2 grid | 2×2 grid | 2×2 grid |
| CTA | 1 col | 2 col | 2 col |
| How It Works | 1 col | 2 col | 3 col |
| Past Work | 1 col | 2 col | 2 col |
| What You Receive | 1 col | 1 col | 1 col (full width cards) |
| Testimonials | 1 col, narrow cards | 1 col | 1 col (marquee) |
| Why Trust Us | 1 col | 2 col | 2 col |
| FAQ | 1 col | 1 col | 1 col (max 700px) |
| Footer | Stack | Inline | Inline |

---

### 8.4 Navigation

| Breakpoint | Behavior |
|------------|----------|
| **Mobile** | Logo centered; no nav links (or hamburger if added later) |
| **Tablet** | Same as mobile |
| **Desktop** | Logo centered; optional nav links (e.g., FAQ, Policy) |

---

### 8.5 CTA Stack Rules

| Breakpoint | Hero CTA | Section CTAs | Footer CTA |
|------------|----------|--------------|------------|
| **Mobile** | Full width, 48px height | Full width | Full width, stack with timer/price |
| **Tablet** | Inline, max 320px | Inline | Inline (flex wrap) |
| **Desktop** | Inline | Inline | Inline (flex, space-between) |

**Rule:** On mobile, all primary CTAs are full-width and min 48px touch height.

---

### 8.6 Card Wrap Rules

| Component | Mobile | Tablet | Desktop |
|------------|--------|--------|---------|
| Stats | 2×2 (no wrap) | 2×2 | 2×2 |
| How It Works | Stack vertically | 2 col, 3rd wraps | 3 col |
| What You Receive | Stack | Stack | Horizontal row |
| Testimonial cards | 280px min width | 300px | 340px |

---

### 8.7 Example Media Queries

```css
/* ========== MOBILE FIRST (base = mobile) ========== */

.hero-title { font-size: 26px; }
.section-title { font-size: 22px; }
.container { padding: 0 16px; }
.btn-primary { width: 100%; min-height: 48px; }
.stats-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
.cards-grid { grid-template-columns: 1fr; }
.sticky-footer-content { flex-direction: column; gap: 16px; align-items: center; }

/* ========== TABLET ========== */
@media (min-width: 640px) {
    .hero-title { font-size: 34px; }
    .section-title { font-size: 28px; }
    .container { padding: 0 20px; }
    .btn-primary { width: auto; min-height: auto; }
    .hero .container { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
    .cta-section .container { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
    .cards-grid { grid-template-columns: repeat(2, 1fr); }
    .sticky-footer-content { flex-direction: row; justify-content: space-between; }
}

/* ========== DESKTOP ========== */
@media (min-width: 1024px) {
    .hero-title { font-size: 44px; }
    .section-title { font-size: 34px; }
    .container { padding: 0 24px; max-width: 1200px; margin: 0 auto; }
    .hero .container { grid-template-columns: 1.2fr 1fr; gap: 60px; }
    .cta-section .container { gap: 60px; }
    .cards-grid { grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .past-work .container { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
    .why-trust .container { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
}
```

---

## 9. UX Copy Improvements

### 9.1 Hero Headline

| Option | Copy |
|--------|------|
| **A** | See Your Soulmate's Face — Before You Meet. |
| **B** | What Does Your Soulmate Look Like? Find Out Today. |
| **C** | Your Soulmate's Face, Drawn Just for You. |
| **Recommended** | **See Your Soulmate's Face — Before You Meet.** |

**Why:** Direct benefit + curiosity + urgency. Short, scannable.

---

### 9.2 CTA Text

| Context | Before | After |
|---------|--------|-------|
| Hero | "Yes! Reveal My Soulmate Now" | **"Yes! Reveal My Soulmate Now"** ✓ (keep) |
| Second CTA | "I Want to See My Soulmate Now" | **"I Want to See My Soulmate"** (shorter) |
| How It Works | "Get My Soulmate Sketch — Start Now" | **"Get My Sketch Now"** |
| What You Receive | "Yes! I Want My Soulmate Sketch" | **"Yes! I Want My Sketch"** |
| Testimonials | "Reveal My Soulmate Now — Limited Spots!" | **"Reveal My Soulmate — Limited Spots"** |
| Footer | "Reveal My Soulmate" | **"Reveal My Soulmate"** ✓ (keep) |

**Emotional triggers:** Yes/I want (commitment), Now (urgency), Limited (scarcity).

---

### 9.3 Section Headings

| Section | Before | After |
|---------|--------|-------|
| CTA | "Tired of Wondering? See Who's Meant for You." | **"Tired of Wondering? See Who's Meant for You."** ✓ |
| How It Works | "How It Works" | **"How It Works in 3 Simple Steps"** |
| Past Work | "Real Sketches. Real Results." | **"Real Sketches. Real Results."** ✓ |
| What You Receive | "What You Receive" | **"What You Get"** or **"Your Soulmate Package"** |
| Testimonials | "What Our Clients Say" | **"What Our Clients Say"** ✓ or **"Love Stories From Real People"** |
| Why Trust Us | "Why 5,000+ Clients Trust Us" | **"Why 5,000+ Clients Trust Us"** ✓ |
| FAQ | "Frequently Asked Questions" | **"Questions? We've Got Answers"** |

---

### 9.4 Benefit Descriptions

| Benefit | Before | After |
|---------|--------|-------|
| Soulmate Sketch | "A hand-drawn sketch of your future soulmate's face..." | **"A unique, hand-drawn portrait of your future partner — created just for you. See the face destined for you."** |
| Love Reading | "An in-depth astrological reading about your love life..." | **"A detailed love reading: when you'll meet, what to expect, and how to recognize them. No guesswork."** |
| Guarantee | "We guarantee your satisfaction. Not happy? We'll make it right." | **"100% satisfaction guarantee. Not happy? Full refund, no questions asked."** |

**Emotional triggers:** Unique, destined, no guesswork, no questions asked.

---

### 9.5 Persuasive Copy Principles

| Principle | Application |
|-----------|-------------|
| **Benefit-first** | Lead with outcome ("See your soulmate's face") not process |
| **Specificity** | "5,000+ clients" not "many clients" |
| **Urgency** | "Limited spots," "Offer ends in" |
| **Reduced risk** | "Free consultation," "Money-back guarantee" |
| **Social proof** | Names, ratings, testimonials |
| **Emotional words** | Soulmate, destiny, peace, revelation |

---

## 10. Visual Flow & F-Pattern

### 10.1 How Users Scan

Users typically scan in an **F-pattern**:
1. **Horizontal** across the top (header, headline)
2. **Vertical** down the left (headlines, bullets)
3. **Horizontal** across mid-sections (subheads, CTAs)

**Implication:** Place highest-priority content along the top and left edge.

---

### 10.2 Left-to-Right Flow

| Zone | Content | Priority |
|------|---------|----------|
| **Top-left** | Logo, hero headline | Highest |
| **Top-right** | Hero image | High (visual anchor) |
| **Mid-left** | Section headlines, benefits, bullets | High |
| **Mid-right** | Supporting images, proof | Medium |
| **Bottom** | CTA, footer | High (conversion) |

**Rule:** Primary message and CTA should be reachable with minimal eye movement from top-left.

---

### 10.3 Primary CTA Always Above the Fold

| Breakpoint | Above-the-fold height | What must be visible |
|------------|----------------------|----------------------|
| **Mobile** | ~600px | Hero headline, subheadline, CTA button |
| **Tablet** | ~768px | Hero headline, subheadline, CTA, start of image |
| **Desktop** | ~900px | Full hero (headline, subhead, CTA, image) |

**Implementation:**
- Hero section min-height: 80vh on desktop, 70vh on mobile
- CTA placed after 2–3 lines of copy (not buried)
- No large empty space between headline and CTA

---

### 10.4 Secondary Info Visual Hierarchy

| Level | Elements | Treatment |
|-------|----------|-----------|
| **Primary** | Hero headline, main CTA | Largest size, primary color, high contrast |
| **Secondary** | Section titles, secondary CTAs | Medium size, gradient or primary color |
| **Tertiary** | Body copy, benefits | Regular size, dark gray |
| **Quaternary** | Notes, captions, labels | Smaller size, muted gray |

**Rule:** No more than 3 font sizes in a single view. Use weight (400, 600, 700) to reinforce hierarchy.

---

### 10.5 Visual Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│ [Logo]                                    ← Top scan   │
├─────────────────────────────────────────────────────────┤
│ HEADLINE (largest)              [Hero Image]           │
│ Subheadline (supporting)                               │
│ [PRIMARY CTA]  ← Must be visible                       │
│ Note (small, muted)                                    │
├─────────────────────────────────────────────────────────┤
│ [Stat] [Stat] [Stat] [Stat]  ← Horizontal scan         │
├─────────────────────────────────────────────────────────┤
│ Section Title                    [Image]               │
│ Body copy...                                            │
│ [CTA]                                                   │
├─────────────────────────────────────────────────────────┤
│ ... vertical scan down left column ...                 │
└─────────────────────────────────────────────────────────┘
```

---

### 10.6 Checklist for Visual Flow

- [ ] Hero headline is the largest text on the page
- [ ] Primary CTA is visible without scrolling on desktop
- [ ] Primary CTA is visible with &lt; 1 scroll on mobile
- [ ] Section titles are left-aligned (or centered only when intentional)
- [ ] Body copy max-width 65ch for readability
- [ ] CTAs use primary color; secondary actions use outline/secondary
- [ ] Footer CTA is always visible (sticky)

---

*End of UI Specification Supplement. Use alongside DESIGN-SPEC.md and REDESIGN-SPEC.md.*
