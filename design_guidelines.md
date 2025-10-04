# Block Arena - Design Guidelines

## Design Approach
**Reference-Based Gaming UI** - Drawing inspiration from successful blockchain card games (Gods Unchained, Hearthstone) with a cyberpunk/neon aesthetic reminiscent of Valorant, Apex Legends, and cyberpunk gaming interfaces.

**Core Principles:**
- Immersive cyberpunk atmosphere with tactical UI clarity
- High-energy visual feedback for every interaction
- Premium gaming experience that showcases blockchain technology

---

## Color Palette

### Dark Mode (Primary)
- **Background Base:** 220 25% 8% (deep blue-black)
- **Surface:** 220 20% 12% (elevated cards/panels)
- **Surface Elevated:** 220 18% 16% (modals, dropdowns)

### Accent Colors
- **Primary (Neon Cyan):** 180 100% 50% (main CTAs, active states)
- **Secondary (Electric Purple):** 270 100% 65% (secondary actions, highlights)
- **Danger (Neon Red):** 0 100% 60% (attack actions, warnings)
- **Success (Neon Green):** 145 100% 50% (defense, success states)

### Card Rarity Colors
- **Common:** 200 15% 50% (muted blue-gray)
- **Rare:** 270 100% 65% (vibrant purple)
- **Legendary:** 35 100% 55% (gold-orange gradient)

### Functional Colors
- **Text Primary:** 0 0% 98% (near white)
- **Text Secondary:** 220 10% 70% (muted gray)
- **Border/Glow:** Use accent colors with 50-80% opacity for glows

---

## Typography

### Fonts
- **Primary (Display/Headers):** 'Orbitron' or 'Rajdhani' - Bold, geometric, futuristic
- **Secondary (Body/UI):** 'Inter' or 'Space Grotesk' - Clean, readable
- **Monospace (Data/Stats):** 'JetBrains Mono' - For numbers, addresses, stats

### Scale
- **Hero/Title:** text-6xl to text-7xl font-bold (48-72px)
- **Section Headers:** text-4xl font-bold (36px)
- **Card Titles:** text-2xl font-semibold (24px)
- **Body Text:** text-base to text-lg (16-18px)
- **Stats/Numbers:** text-xl font-mono font-bold (20px)
- **Captions:** text-sm text-secondary (14px)

---

## Layout System

### Spacing Units
Primary spacing scale: **2, 4, 6, 8, 12, 16, 24** (Tailwind units)
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4 to p-6, gap-4 (between elements)
- Section spacing: py-12 to py-24 (vertical rhythm)

### Grid System
- **Container:** max-w-7xl mx-auto px-4 to px-8
- **Card Grids:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- **Battle Layout:** Two-column split on desktop, single-column mobile

---

## Component Library

### 1. NFT Cards
**Design:** Holographic effect with glowing borders
- Aspect ratio: 2:3 (portrait cards)
- Border: 2-3px solid with rarity color, outer glow
- Background: Gradient from card color to transparent
- Front: NFT image with subtle scan-line overlay
- Back: Stats display with bar charts for attack/defense
- Flip animation: 3D transform on hover/click

### 2. Battle Interface
**Arena Layout:**
- Split-screen design: Player card left, Opponent card right
- Center zone: VS indicator with animated lightning/energy
- Health bars: Horizontal bars above cards with gradient fills
- Action buttons: Large, glowing buttons (Attack/Defend) below player card
- Turn indicator: Animated progress ring or counter
- Battle log: Scrolling text feed on bottom with damage numbers

### 3. Navigation
**Top Header:**
- Semi-transparent background with backdrop-blur
- Logo: Neon text with glow effect
- Wallet button: Rounded with address truncation, connection status dot
- Network indicator: Chain logo with colored badge
- Navigation links: Hover state with underline glow

### 4. Buttons & CTAs
**Primary Actions:** 
- Solid background with neon accent color
- px-6 to px-8, py-3 to py-4, rounded-lg
- Hover: Brightness increase + outer glow
- Active: Slight scale down (0.98)

**Outline Buttons (on images):**
- Border with accent color, backdrop-blur-md background
- No custom hover states (rely on button default)

### 5. Forms & Inputs
**Wallet Connection:**
- Large card with MetaMask logo
- Network selector dropdown with chain icons
- Connection status: Animated pulse dot

**Search/Filter:**
- Dark input with cyan border on focus
- Icon prefix (search glass, filter funnel)
- Dropdown menus with hover highlights

### 6. Modals & Overlays
**Transaction Modals:**
- Full-screen overlay with blur backdrop
- Central card: max-w-lg with elevated shadow
- Loading states: Animated spinner or card reveal
- Success: Checkmark animation with confetti particles
- Transaction hash: Monospace font with copy button

### 7. Data Display
**Stats Cards:**
- Dark background with subtle border
- Icon + number + label layout
- Gradient overlays for emphasis
- Animated counter on number changes

**Leaderboard:**
- Table with alternating row colors
- Top 3: Special highlighting with medal icons
- Player row: Glowing border when current user

---

## Animations & Effects

### Card Interactions
- **Flip:** rotateY(180deg) over 0.6s with preserve-3d
- **Hover:** Scale 1.05, add glow shadow
- **Select:** Border pulse animation

### Battle Effects
- **Attack:** Card lunges forward, opponent flashes red
- **Defend:** Shield icon appears, glow pulse
- **Damage Numbers:** Float up and fade, color-coded
- **Victory:** Card bursts with particles, winner glows

### Page Transitions
- **Mount:** Fade in + slide up (20px) over 0.4s
- **Route Change:** Cross-fade between pages
- **Loading:** Skeleton screens with shimmer effect

### Glow Effects
- Use box-shadow with accent colors: `0 0 20px rgba(0, 255, 255, 0.5)`
- Apply to cards, buttons, active elements
- Animate glow intensity on interaction

---

## Page-Specific Layouts

### Landing Page
**Hero Section:** 
- Full viewport (h-screen) with animated gradient background
- Central logo with pulsing glow
- Large "Connect Wallet" button with glow effect
- Floating NFT cards in background (parallax)
- Network status chips below CTA

### Mint Page
**Layout:**
- Centered card reveal animation area
- Mint button: Large, prominent, glowing
- Preview: Spinning card before mint
- Success: Animated card flip reveal with confetti
- Transaction details: Expandable panel below

### Inventory Page
**Grid Layout:**
- Masonry or equal-height grid of cards
- Filter bar: Rarity, level, attack range
- Sort options: Dropdown (rarity, level, recent)
- Empty state: Glowing outline cards with "Mint" CTA
- Hover: Card lifts (translateY(-8px)), shadow increases

### Battle Arena
**Combat Interface:**
- Full-screen immersive experience
- 2-column card display (player vs opponent)
- Center: Animated VS divider with energy effects
- Health bars: Gradient fills, deplete animations
- Action zone: 2-3 large buttons (Attack, Defend, Special)
- Turn timer: Circular progress with countdown
- Battle log: Bottom overlay with semi-transparent background

### Profile Page
**Dashboard Layout:**
- Hero banner with wallet address and avatar
- Stats grid: 3-4 columns (Wins, Losses, XP, Cards Owned)
- Card collection: Horizontal scrolling carousel
- Achievement badges: Grid with unlock animations
- Leaderboard position: Highlighted card

---

## Images

### Hero Section
**Large Background Image:** Cyberpunk arena/battlefield scene with neon lights, holographic displays, and futuristic architecture. Should convey high-tech combat environment. Position: Cover, with dark gradient overlay for text readability.

### Card Images
**NFT Artwork:** Each card needs unique character/creature art with cyberpunk aesthetic. Use placeholder illustrations showing warriors, mechs, or creatures with glowing elements and tech details.

### Battle Background
**Arena Environment:** Dynamic background showing stadium/arena setting with crowd silhouettes, holographic displays, and energy fields. Subtle animation (particles, light rays).

### Empty States
**Illustration:** Futuristic vault or card holder in outline style with neon glow, prompting users to mint first card.

---

## Responsive Breakpoints
- **Mobile (< 768px):** Single column, stacked layout, simplified battle UI
- **Tablet (768-1024px):** 2-column grids, condensed navigation
- **Desktop (> 1024px):** Full multi-column layouts, side-by-side battle interface
- **Ultra-wide (> 1536px):** Max-width containers, enhanced spacing

---

## Accessibility & Polish
- Maintain WCAG AA contrast ratios (text on dark backgrounds)
- Glow effects should not interfere with readability
- Reduce motion option: Disable complex animations
- Focus states: Cyan outline with offset for keyboard navigation
- Loading states: Always show feedback for blockchain transactions
- Error states: Red glow + clear error message with retry option