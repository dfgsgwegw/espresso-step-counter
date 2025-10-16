# Espresso Step Counter - Design Guidelines

## Design Approach
**System Foundation**: Material Design + Custom Coffee Theming
A utility-focused step counter enhanced with warm, energizing coffee aesthetics that make daily tracking feel rewarding and delightful.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 20 15% 10% (Deep coffee brown)
- Surface: 25 20% 15% (Rich espresso)
- Primary: 30 40% 50% (Warm caramel brown)
- Secondary: 25 30% 35% (Medium roast)
- Accent: 35 50% 60% (Crema gold - use sparingly for milestones)
- Text: 30 10% 90% (Cream white)
- Muted: 25 10% 60% (Coffee gray)

**Light Mode**
- Background: 35 25% 96% (Latte cream)
- Surface: 30 20% 100% (Pure white)
- Primary: 25 50% 40% (Dark coffee)
- Secondary: 30 35% 55% (Coffee bean brown)
- Text: 25 20% 20% (Dark roast)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - Clean, modern readability
- **Display Font**: Poppins (Google Fonts) - Bold step counter numbers
- **Step Display**: text-7xl to text-9xl, font-bold (Poppins)
- **Buttons**: text-base, font-semibold
- **Labels**: text-sm, font-medium
- **Stats**: text-2xl, font-bold

### C. Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 24
- Container padding: px-6 md:px-8
- Section spacing: py-12 md:py-16
- Card padding: p-6 md:p-8
- Button spacing: px-8 py-3

**Grid Structure**
- Main container: max-w-4xl mx-auto
- Step display: Centered, full-width with breathing room
- Controls: Flexbox row on desktop, stacked on mobile

### D. Component Library

**Hero Section**
- Full-width coffee bean texture background (subtle, dark overlay)
- Espresso logo centered and prominent (max-w-xs to max-w-md)
- "Espresso Step Counter" title below logo (text-3xl md:text-4xl)
- Tagline: "Fuel Your Steps, One Bean at a Time" (text-lg, muted)

**Step Counter Display (Main Feature)**
- Large circular progress ring around step count
- Step number: Massive display (text-8xl md:text-9xl, Poppins)
- Progress ring: Stroke gradient from primary to accent colors
- Daily goal beneath: "of 10,000 steps" (configurable)

**Control Buttons**
- Large circular buttons (w-16 h-16 md:w-20 md:h-20)
- Positioned flanking the step counter
- Minus button (left): Coffee cup icon
- Plus button (right): Coffee bean icon
- Floating effect: shadow-lg hover:shadow-xl transition
- Active state: scale-95 transform

**Statistics Cards**
- Grid layout: grid-cols-1 md:grid-cols-3 gap-6
- Each card: Rounded-xl, subtle shadow, surface background
- Today's Steps / Weekly Average / Total Lifetime
- Icon + Number + Label structure
- Animated counter effect on load

**Goal Setting Module**
- Slider input with custom coffee-themed thumb
- Presets: 5k, 10k, 15k, 20k steps (quick select chips)
- Visual indicator: "Espresso shot" (5k) to "Venti" (20k)

**Step History Timeline**
- Vertical timeline with coffee steam animation
- Daily entries with date, steps, goal completion badge
- Color coding: Goal met (accent), close (secondary), missed (muted)
- Last 7 days visible, "View All" expansion

**Action Buttons**
- Primary CTA: Large, rounded-full, primary color
- Reset button: Outline style, warning color on confirm
- Icons from Heroicons (coffee-related metaphors)

### E. Interactions & Animations
- Step increment: Gentle bounce + coffee steam particle effect
- Goal reached: Confetti burst in accent colors + success sound option
- Progress ring: Smooth stroke-dashoffset animation
- Card reveals: Stagger fade-in on load (100ms delays)
- Button haptics: Scale transform on press

## Special Features

**Coffee Milestone Rewards**
- 1,000 steps: "First Sip" badge
- 5,000 steps: "Morning Brew" achievement
- 10,000 steps: "Full Cup" celebration
- Display as toast notifications with coffee cup illustrations

**Background Elements**
- Subtle coffee bean pattern (opacity-5) on surface areas
- Steam wisps animation on step increment
- Coffee ring stains as decorative accents (very subtle)

## Images

**Logo Placement**: Provided Espresso logo centered in hero section (max-w-sm md:max-w-md), ensures brand prominence throughout experience

**Background Textures**: 
- Hero: Dark coffee beans texture with 60% opacity overlay
- Cards: Subtle latte art patterns at 3% opacity for depth

**Icon Strategy**: Heroicons for UI controls, coffee-themed metaphors (cup, beans, steam) for step interactions