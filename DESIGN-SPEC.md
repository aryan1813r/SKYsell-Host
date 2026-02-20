# EasyAstro Landing Page — Design Specification

**Version:** 1.0  
**Date:** February 2025  
**Product:** Soulmate Sketch + Astrolove Report  
**Audience:** Design team & developers

---

## Color Roles (Mandatory)

| Role | Hex | Usage |
|------|-----|-------|
| **PRIMARY ACTION** | `#E43D12` | Primary buttons, key CTAs, links, urgent elements |
| **SECONDARY ACCENT** | `#D6536D` | Secondary buttons, gradients, icons, accents |
| **HIGHLIGHT / CTA** | `#EFB11D` | CTA highlights, badges, offers, urgency |
| **BACKGROUND SOFT** | `#EBE9E1` | Page background, soft sections |
| **SUPPORTIVE ACCENTS** | `#FFA2B6` | Illustrations, decorative elements, soft gradients |

---

## 1. Design Specification Summary

A high-conversion, modern landing page that:
- **Grabs attention** in the first 3 seconds via bold hero + primary color
- **Builds trust** through social proof, testimonials, and clear benefits
- **Reduces friction** with simple flow, glass UI, and clear CTAs
- **Drives action** with sticky footer, urgency, and vibrating CTA buttons

**Visual principles:** Contrast, hierarchy, whitespace, rhythm, visual flow.  
**Feel:** Premium, warm, trustworthy, energetic — not corporate or boring.

---

## 2. Page Structure & Wireframe Layout

```
┌─────────────────────────────────────────────────────────────┐
│ STICKY HEADER (white/glass, logo centered)                   │
├─────────────────────────────────────────────────────────────┤
│ HERO                                                         │
│ [Headline] [Subheadline] [Primary CTA]  │  [Hero Image]     │
├─────────────────────────────────────────────────────────────┤
│ STATS / SOCIAL PROOF (4 cards in 2x2 grid)                   │
├─────────────────────────────────────────────────────────────┤
│ CTA SECTION #1                                                │
│ [Headline] [Copy] [CTA]  │  [Image]                          │
├─────────────────────────────────────────────────────────────┤
│ HOW IT WORKS (3 cards)                                        │
├─────────────────────────────────────────────────────────────┤
│ PAST WORK / PROOF (text + phone mockup slider)                │
├─────────────────────────────────────────────────────────────┤
│ WHAT YOU RECEIVE (3 benefit cards)                            │
├─────────────────────────────────────────────────────────────┤
│ TESTIMONIALS (marquee slider)                                 │
├─────────────────────────────────────────────────────────────┤
│ WHY TRUST US (list + image)                                   │
├─────────────────────────────────────────────────────────────┤
│ FAQ (accordion)                                               │
├─────────────────────────────────────────────────────────────┤
│ STICKY FOOTER (timer, price, CTA)                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Section-by-Section Specification

### 3.1 Sticky Header

| Property | Value |
|----------|-------|
| **Purpose** | Brand presence, minimal distraction |
| **Height** | 64px desktop, 56px mobile |
| **Background** | `#FFFFFF` with `box-shadow: 0 2px 12px rgba(0,0,0,0.04)` |
| **Logo** | Gradient text: `#E43D12` → `#D6536D` |
| **Padding** | 16px 24px |
| **Z-index** | 100 |

---

### 3.2 Hero Section

| Property | Value |
|----------|-------|
| **Purpose** | Stop scroll, communicate value, drive first CTA click |
| **Layout** | 2-column grid (60/40), stack on mobile |
| **Gap** | 60px desktop, 40px tablet, 24px mobile |
| **Padding** | 80px 0 desktop, 60px 0 tablet, 48px 0 mobile |
| **Background** | `#EBE9E1` with soft radial gradients: `#FFA2B6` (8% opacity), `#D6536D` (6% opacity) |

**Color usage:**
- Headline: Gradient `#E43D12` → `#D6536D`
- Subheadline: `#5A5A5A` (muted)
- CTA button: Primary `#E43D12` gradient to `#D6536D`
- Note text: `#6B6B6B`

**Type hierarchy:**
- Headline: 44px / 800 / -0.03em letter-spacing
- Subheadline: 17px / 400 / 1.6 line-height
- CTA: 16px / 600

---

### 3.3 Stats / Social Proof

| Property | Value |
|----------|-------|
| **Purpose** | Build credibility quickly |
| **Layout** | 2x2 grid (repeat(2, 1fr)) |
| **Gap** | 24px desktop, 16px mobile |
| **Padding** | 50px 0 |
| **Card background** | `#FFFFFF` |
| **Card shadow** | `0 4px 24px rgba(228, 61, 18, 0.06)` |
| **Card border-radius** | 16px |
| **Icon circles** | Gradient per card: `#E43D12`→`#D6536D`, `#EFB11D`→`#E43D12`, `#D6536D`→`#FFA2B6`, `#059669`→`#0EA5E9` |

---

### 3.4 CTA Section #1

| Property | Value |
|----------|-------|
| **Purpose** | Re-engage, reinforce value |
| **Layout** | 2-column 50/50 |
| **Background** | `#EBE9E1` + light `#FFA2B6` radial (6%) |
| **Button** | Primary gradient `#E43D12` → `#D6536D` |

---

### 3.5 How It Works

| Property | Value |
|----------|-------|
| **Purpose** | Reduce anxiety, show simplicity |
| **Layout** | 3-column grid, 1 column mobile |
| **Card** | White, glass effect (`backdrop-filter: blur(12px)`, `border: 1px solid rgba(255,255,255,0.6)`) |
| **Icon** | 64px circle, gradients: `#0EA5E9`→`#7C3AED`, `#E43D12`→`#D6536D`, `#059669`→`#0EA5E9` |
| **Section title** | Gradient `#E43D12` → `#D6536D` |

---

### 3.6 Past Work / Proof

| Property | Value |
|----------|-------|
| **Purpose** | Show real results |
| **Layout** | Text left, phone mockup right |
| **Phone frame** | `#2d2d2d`, rounded 36px |
| **Chat bubble** | White, shadow, left-aligned |
| **Arrows** | Gradient `#E43D12` → `#D6536D` |

---

### 3.7 What You Receive

| Property | Value |
|----------|-------|
| **Purpose** | Clarify deliverables |
| **Layout** | 3 vertical cards, full width |
| **Card** | White, `box-shadow: 0 10px 40px rgba(30,41,59,0.08)` |
| **Icon boxes** | 48x48px, rounded 12px, gradients: `#D6536D`→`#FFA2B6`, `#E43D12`→`#D6536D`, `#EFB11D`→`#E43D12` |

---

### 3.8 Testimonials

| Property | Value |
|----------|-------|
| **Purpose** | Social proof, emotional connection |
| **Background** | Gradient `#FFF9F5` → `#FFF0F5` → `#F0FDF4` → `#F0F9FF` |
| **Card** | White, 4px top border gradient `#E43D12`→`#D6536D`→`#FFA2B6` |
| **Stars** | `#EFB11D` |
| **Quote border** | `#E43D12` (3px left) |
| **Marquee** | Auto-scroll, pause on hover |

---

### 3.9 Why Trust Us

| Property | Value |
|----------|-------|
| **Purpose** | Address objections |
| **Check icons** | Gradient `#059669` → `#0EA5E9` |
| **List text** | `#5A5A5A` |

---

### 3.10 FAQ

| Property | Value |
|----------|-------|
| **Purpose** | Reduce friction, answer objections |
| **Background** | `#F5F3EF` (cream) |
| **Border** | `1px solid rgba(228, 61, 18, 0.12)` |
| **Question** | `#1E293B`, 16px, 600 weight |
| **Icon** | `#E43D12` |
| **Policy link** | `#E43D12`, underline |

---

### 3.11 Sticky Footer

| Property | Value |
|----------|-------|
| **Purpose** | Persistent CTA, urgency |
| **Background** | Gradient `#E43D12` → `#D6536D` → `#FFA2B6` |
| **Text** | White, `rgba(255,255,255,0.9)` for labels |
| **Button** | Glass: `rgba(255,255,255,0.28)`, `backdrop-filter: blur(8px)`, white border |
| **Ripple effect** | Colored circles (`#E43D12`, `#D6536D`, `#FFA2B6`, `#EFB11D`) expanding in footer only |

---

## 4. Typography System

### Font Families

| Use | Font | Fallback |
|-----|------|----------|
| **Headings** | Outfit | Plus Jakarta Sans, sans-serif |
| **Body** | Plus Jakarta Sans | -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif |

### Desktop Sizes

| Element | Size | Weight | Line-height |
|---------|------|--------|-------------|
| Hero headline | 44px | 800 | 1.15 |
| Section title | 34px | 700 | 1.2 |
| Card title | 20px | 700 | 1.3 |
| Body | 16px | 400 | 1.65 |
| Small / note | 14px | 400 | 1.5 |
| CTA button | 15–16px | 600 | 1.2 |

### Mobile Sizes

| Element | Size |
|---------|------|
| Hero headline | 28px |
| Section title | 26px |
| Card title | 18px |
| Body | 15px |

### Letter-spacing

- Headlines: `-0.02em` to `-0.03em`
- Body: `0.01em`
- Buttons: `0.02em`

---

## 5. Color Usage Guidance

### Primary Actions (Buttons, main CTAs)
- **Fill:** Gradient `#E43D12` → `#D6536D`
- **Hover:** Darker gradient, `transform: translateY(-2px)`, stronger shadow
- **Shadow:** `0 4px 20px rgba(228, 61, 18, 0.35)`

### Secondary Actions
- **Fill:** `#D6536D` or `#FFA2B6` (lighter)
- **Border:** `1px solid #D6536D`

### Backgrounds
- **Page:** `#EBE9E1`
- **Cards:** `#FFFFFF`
- **Soft sections:** `#F5F3EF`, `#FFF9F5`
- **Footer:** Gradient `#E43D12` → `#D6536D` → `#FFA2B6`

### Accents
- **Icons:** Gradients using palette
- **Badges:** `#EFB11D` for urgency/offers
- **Decorative:** `#FFA2B6` (particles, blurs)

### Hover / Active
- **Buttons:** `translateY(-2px)`, shadow increase
- **Cards:** `translateY(-4px)`, shadow `0 12px 40px rgba(0,0,0,0.08)`
- **Links:** `#E43D12` → `#D6536D` on hover

---

## 6. Buttons

### Primary Button

- **Background:** `linear-gradient(135deg, #E43D12 0%, #D6536D 100%)`
- **Color:** White
- **Padding:** 12px 24px
- **Border-radius:** 50px
- **Border:** `1px solid rgba(255,255,255,0.3)`
- **Shadow:** `0 4px 20px rgba(228, 61, 18, 0.35)`, `inset 0 1px 0 rgba(255,255,255,0.35)`
- **Hover:** `translateY(-2px)`, stronger shadow, **vibrating left-right animation**
- **Focus:** `outline: 2px solid #E43D12`, `outline-offset: 2px`

### Secondary Button

- **Background:** Transparent or `#F5F3EF`
- **Color:** `#E43D12`
- **Border:** `1px solid #D6536D`
- **Hover:** Background `#E43D12`, color white

### Micro-interactions

- **Vibrate (required):** On hover, subtle left-right shake (2px)
- **Glow:** Soft `box-shadow` pulse on focus
- **Transition:** `all 0.3s ease`

---

## 7. Animations & Micro-interactions

| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| **Button vibrate** | Hover | 0.4s | ease-in-out, infinite |
| **Card lift** | Hover | 0.3s | ease |
| **Scroll fade-in** | In viewport | 0.6s | ease-out |
| **Ripple expand** | Interval (footer) | 2s | ease-out |
| **Particle float** | Page load | 8s | linear, infinite |
| **Notification slide** | Show/hide | 0.5s / 0.4s | ease |

### Button Vibration Keyframes

```css
@keyframes btnVibrate {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-2px); }
    75% { transform: translateX(2px); }
}
```

### Scroll Fade-in

```css
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
}
```

---

## 8. Glass Effect UI Elements

### Glass Card

- `background: rgba(255, 255, 255, 0.7)`
- `backdrop-filter: blur(12px)`
- `-webkit-backdrop-filter: blur(12px)`
- `border: 1px solid rgba(255, 255, 255, 0.6)`
- `box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06)`

### Glass Button (Footer CTA)

- `background: rgba(255, 255, 255, 0.28)`
- `backdrop-filter: blur(8px)`
- `border: 1px solid rgba(255, 255, 255, 0.5)`

### Glass Notification

- `background: linear-gradient(90deg, rgba(228, 61, 18, 0.92), rgba(214, 83, 109, 0.92))`
- `backdrop-filter: blur(10px)`
- `border: 1px solid rgba(255, 255, 255, 0.2)`

---

## 9. CSS Snippets

### Color Variables

```css
:root {
    --primary: #E43D12;
    --secondary: #D6536D;
    --highlight: #EFB11D;
    --bg-soft: #EBE9E1;
    --accent: #FFA2B6;
    
    --text-dark: #1E293B;
    --text-muted: #5A5A5A;
    
    --gradient-primary: linear-gradient(135deg, #E43D12 0%, #D6536D 100%);
    --gradient-footer: linear-gradient(90deg, #E43D12 0%, #D6536D 50%, #FFA2B6 100%);
}
```

### Primary Button

```css
.btn-primary {
    background: linear-gradient(135deg, #E43D12 0%, #D6536D 100%);
    color: white;
    padding: 12px 24px;
    border-radius: 50px;
    font-weight: 600;
    font-size: 16px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 20px rgba(228, 61, 18, 0.35),
                inset 0 1px 0 rgba(255, 255, 255, 0.35);
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    animation: btnVibrate 0.4s ease-in-out infinite;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(228, 61, 18, 0.45),
                inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

@keyframes btnVibrate {
    0%, 100% { transform: translateY(-2px) translateX(0); }
    25% { transform: translateY(-2px) translateX(-2px); }
    75% { transform: translateY(-2px) translateX(2px); }
}
```

### Glass Card

```css
.glass-card {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(30, 41, 59, 0.08);
}
```

### Fade-in Animation

```css
.fade-in {
    opacity: 0;
    transform: translateY(24px);
    animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

### Footer Ripple

```css
.footer-ripple {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    animation: rippleAnim 2s ease-out forwards;
}

@keyframes rippleAnim {
    to {
        transform: translate(-50%, -50%) scale(6);
        opacity: 0;
    }
}
```

---

## 10. Responsive Design Guide

### Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| Mobile | &lt; 640px | Phones |
| Tablet | 640px – 1024px | Tablets |
| Desktop | &gt; 1024px | Laptops, desktops |

### Mobile (&lt; 640px)

- Single column layout
- Hero: stacked, image below copy
- Stats: 2x2 grid, gap 16px
- How It Works: 1 column
- Past Work: phone smaller, no arrows (swipe)
- Testimonials: narrower cards (280px)
- Footer: stacked timer + price + CTA
- Padding: 20px horizontal
- Font sizes: reduced per typography table

### Tablet (640px – 1024px)

- 2-column where appropriate
- Stats: 2x2
- Cards: 2 columns for How It Works
- Gaps: 24px

### Desktop (&gt; 1024px)

- Max-width container: 1200px
- Full multi-column layouts
- Gaps: 24–60px
- Padding: 24px horizontal

---

## 11. UX Copy Suggestions

### Hero

- **Headline:** "See Your Soulmate's Face — Before You Meet!"
- **Subheadline:** "Your soulmate is out there. But have you ever wondered what they look like? Stop guessing. Get a hand-drawn sketch of the face destined for you."
- **CTA:** "Yes! Reveal My Soulmate Now"
- **Note:** "Free consultation. You don't pay until you're 100% satisfied."

### CTAs

- "I Want to See My Soulmate Now"
- "Get My Soulmate Sketch — Start Now"
- "Reveal My Soulmate Now — Limited Spots!"
- "Yes! I Want My Soulmate Sketch"

### Benefits

- Hand-drawn soulmate portrait
- In-depth astrolove report
- Money-back guarantee

### Trust Lines

- "98% accuracy — sketches that match real people"
- "5,000+ happy customers"
- "100% confidential — your secrets stay safe"

### Testimonial Hooks

- "The accuracy was incredible. I'm a believer now."
- "The sketch matched my partner perfectly."
- "Worth every penny. Highly recommend."

### FAQ Answers

- Keep under 2–3 sentences
- Emphasize: confidential, 24–48h delivery, money-back guarantee

---

## 12. Implementation Checklist

- [ ] Apply color variables
- [ ] Implement typography (Outfit + Plus Jakarta Sans)
- [ ] Primary button with vibrate animation
- [ ] Glass cards where specified
- [ ] Footer ripple (footer only)
- [ ] Responsive breakpoints
- [ ] Scroll fade-ins (optional)
- [ ] Sticky header & footer
- [ ] All CTAs use primary gradient

---

*Document end. Hand off to design and development teams.*
