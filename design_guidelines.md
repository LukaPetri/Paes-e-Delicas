# Bakery Ordering Application - Design Guidelines

## Design Approach: Reference-Based (E-commerce + Food Service)

**Primary Inspiration**: Shopify e-commerce patterns + food delivery apps (DoorDash, Goldbelly)
**Rationale**: Bakery e-commerce requires appetizing visual presentation combined with trustworthy, streamlined checkout flows. The design must inspire hunger while maintaining professional credibility.

---

## Core Design Elements

### A. Color Palette

**Primary Brand Colors**:
- Warm Cream: `40 25% 95%` (backgrounds, cards)
- Bakery Brown: `30 35% 25%` (primary text, headings)
- Golden Accent: `38 90% 60%` (CTAs, highlights - used sparingly on hover states only)

**Supporting Colors**:
- Soft Sage: `140 20% 85%` (secondary backgrounds, badges)
- Deep Espresso: `25 40% 15%` (navigation, footers)
- Success Green: `140 60% 45%` (confirmations)
- Error Red: `0 70% 50%` (validation errors)

**Dark Mode** (if applicable):
- Background: `30 15% 10%`
- Card surfaces: `30 10% 15%`
- Text: `40 10% 90%`

### B. Typography

**Font Families**:
- Headings: 'Playfair Display' (serif, elegant bakery feel)
- Body: 'Inter' (sans-serif, clean readability)
- Accent/Labels: 'Inter' medium weight

**Type Scale**:
- Hero/Page Titles: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl, font-semibold
- Product Names: text-xl, font-medium
- Body Text: text-base, leading-relaxed
- Labels/Meta: text-sm, text-gray-600

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6
- Button padding: px-6 py-3

**Grid System**:
- Product grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Max container width: max-w-7xl
- Form layouts: max-w-2xl for single-column forms

### D. Component Library

**Product Cards**:
- Rounded corners: rounded-xl
- Subtle shadow: shadow-md hover:shadow-lg
- Image aspect ratio: aspect-square or aspect-[4/3]
- Price badge in bottom-right corner
- Quantity controls with rounded-full buttons
- Background: warm cream with subtle border

**Forms (OrderForm, PaymentPage)**:
- Input fields: rounded-lg with border-2, focus:ring-2 focus:ring-golden
- Labels: text-sm font-medium mb-2
- Error messages: text-red-600 text-sm mt-1
- Input groups with consistent spacing (space-y-4)
- Delivery/Pickup toggle with distinct visual states

**Buttons**:
- Primary CTA: bg-espresso text-cream rounded-lg px-6 py-3 font-medium
- Secondary: border-2 border-espresso text-espresso bg-transparent
- Disabled: opacity-50 cursor-not-allowed
- Icon buttons (+ / -): rounded-full w-10 h-10

**Progress Indicator**:
- Step-by-step visual (ProductList → OrderForm → ReviewOrder → Payment → Confirmation)
- Horizontal stepper with connected lines
- Active step highlighted in golden accent
- Completed steps with checkmark icons

**Cart Summary**:
- Sticky sidebar on desktop (fixed position during scroll)
- Floating card on mobile
- Line items with product thumbnails
- Running total with tax/delivery breakdown
- Prominent "Proceed to Checkout" button

**Review Order Section**:
- Two-column layout: Order Items (left) | Contact Info (right)
- Editable fields with "Edit" links back to previous steps
- Total calculation prominently displayed
- Bordered sections with rounded-xl cards

**Confirmation Page**:
- Centered success icon (large checkmark in golden circle)
- Order number prominently displayed
- Timeline for pickup/delivery
- "Start New Order" button centered at bottom

### E. Animations

**Use Sparingly**:
- Add to cart: subtle scale animation (scale-105)
- Button hover: gentle lift (translateY -2px)
- Page transitions: fade-in (opacity transition 200ms)
- Form validation: shake animation on error
- Success states: gentle bounce on confirmation icon

---

## Images

**Product Photography** (Essential):
- **Hero Section**: Full-width hero image showcasing bakery interior or hero product (e.g., artisan bread on wooden board). Image should be warm, inviting, with natural lighting. Height: h-[500px] to h-[600px]
- **Product Cards**: Square images (1:1 ratio) of each bakery item. Professional food photography with clean backgrounds, natural lighting emphasizing texture
- **Confirmation Page**: Small decorative icon or illustration of completed order (delivery truck or bakery logo)

**Image Treatment**:
- Subtle overlay on hero (bg-gradient-to-b from-transparent to-black/30)
- Rounded corners on product images (rounded-lg)
- Lazy loading for performance

---

## Page-Specific Layouts

**ProductList Page**:
- Hero section with bakery image and tagline
- 3-column product grid (responsive: 1 col mobile, 2 tablet, 3 desktop)
- Sticky cart summary in right sidebar
- Filter/category tabs above products

**OrderForm Page**:
- Centered form with max-w-2xl
- Left column: form fields | Right column: order summary (desktop)
- Delivery/Pickup radio buttons with visual icons
- Progressive disclosure (address field only shows for delivery)

**ReviewOrder Page**:
- Split layout: Items summary (60%) | Contact details (40%)
- Edit buttons for each section
- Prominent total at bottom

**PaymentPage**:
- Secure badge/SSL indicator
- Card input with visual card type detection
- Order summary above payment form

**Confirmation Page**:
- Centered content with max-w-3xl
- Large success checkmark icon
- Order details in elegant card
- Next steps/timeline prominently displayed

---

## Accessibility Enhancements

- All form inputs maintain dark mode consistency (no white flash)
- Focus states: 2px golden ring (ring-2 ring-golden)
- ARIA labels already present - maintain throughout
- Keyboard navigation support for product quantity controls
- Screen reader announcements for cart updates

---

## Key Principles

1. **Appetizing Visual Hierarchy**: Product images dominate, supported by warm typography
2. **Trust & Clarity**: Clean checkout flow with clear progress indication
3. **Warmth & Craft**: Color palette and typography evoke artisan bakery quality
4. **Mobile-First**: Bakery orders often happen on-the-go
5. **Minimal Friction**: Streamlined 5-step process with auto-save states