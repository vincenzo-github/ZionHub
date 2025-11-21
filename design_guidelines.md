# ZionHub Design Guidelines

## Design Approach
**Reference-Based Design**: Following the provided Dashboard.png reference image, creating a modern church management system with a clean, professional aesthetic inspired by contemporary SaaS platforms.

## Color System

### Primary Palette
- **Primary (Turquoise)**: `#5CC9C5` - Buttons, highlights, active cards, CTAs
- **Secondary (Beige)**: `#E8DCC4` - Banner sections, secondary backgrounds
- **Background**: `#F5F7FA` - Main page background (light gray)
- **Sidebar**: `#FFFFFF` - White sidebar and card backgrounds

### Supporting Colors
- **Text Primary**: `#1F2937` - Headings, primary content
- **Text Secondary**: `#6B7280` - Secondary text, labels
- **Success**: `#10B981` - Green for positive stats/actions
- **Warning**: `#F59E0B` - Orange for alerts/warnings
- **Error**: `#EF4444` - Red for errors/critical items
- **Purple Accent**: `#A78BFA` - Gamification elements, special cards

## Typography

### Font Family
- **Primary**: Inter (sans-serif) - Google Fonts
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Type Scale
- **H1**: 2rem (32px), weight 700
- **H2**: 1.5rem (24px), weight 600-700
- **H3**: 1.25rem (20px), weight 600
- **Body**: 0.875rem (14px), weight 400-500
- **Small/Caption**: 0.75rem (12px), weight 400

## Layout System

### Spacing Units (Tailwind)
- **Primary spacing**: 2, 4, 6, 8, 12, 16, 20, 24 units
- **Card padding**: p-6 (24px)
- **Section gaps**: gap-6 (24px)
- **Page margins**: px-6 py-8

### Grid Structure
- **Dashboard**: 4-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- **Cards**: 2-3 column layouts for features/stats
- **Sidebar**: Fixed 256px width (w-64)
- **Content area**: Full width minus sidebar with max-width constraints

## Component Library

### Navigation
- **Sidebar**: White background, vertical navigation, icons + labels, active state with turquoise accent
- **Header**: White background, user profile, notifications bell, role switcher dropdown
- **Role Switcher**: Dropdown showing available roles with ability to switch context

### Cards & Widgets
- **Stat Cards**: White background, rounded-lg, shadow-sm, icon (colored circle background), number (large, bold), label (small, gray)
- **Gamification Card**: Purple gradient, ranking list, avatars, points display
- **Calendar Widget**: Month view, event markers in turquoise, navigation arrows
- **Inventory Widget**: List view, stock levels, warning badges for low stock

### Forms & Inputs
- **Text inputs**: Border-gray-300, rounded-lg, focus:ring-turquoise
- **Buttons Primary**: bg-turquoise, white text, rounded-lg, hover:brightness-110
- **Buttons Secondary**: bg-gray-100, gray text, border-gray-300
- **Dropdowns**: White background, shadow-lg, rounded-lg

### Data Display
- **Tables**: Striped rows, hover states, sortable headers, action buttons
- **Lists**: Avatar + info layout, badges for status, secondary actions
- **Badges**: Rounded-full, small text, colored backgrounds (success/warning/error)

## Icons
- **Library**: Lucide React (outline style)
- **Sizes**: 
  - Menu icons: 20px (w-5 h-5)
  - Card icons: 24px (w-6 h-6)
  - Action buttons: 16px (w-4 h-4)
- **Style**: Thin stroke, consistent 2px weight

## Images
**No hero images required** - This is a dashboard/admin application focused on data display and functionality rather than marketing content. Avatar placeholders and icon backgrounds use solid colors or gradients.

## Page-Specific Guidelines

### Dashboard
- 4 stat cards in top row (Ministérios, Eventos, Líderes, Voluntários)
- Second row: Gamification card (left 2/3) + Calendar widget (right 1/3)
- Third row: Inventory alerts widget
- All cards have consistent shadow-sm and rounded-lg

### Module Pages (Ministérios, Eventos, etc.)
- Header with title + primary action button (turquoise)
- Filter/search bar below header
- Grid or table layout for content
- Modal overlays for create/edit forms

### Authentication
- Centered login form on light background
- Logo at top, form in white card with shadow
- Turquoise submit button, gray text inputs
- "Remember me" checkbox, "Forgot password" link

## Interaction Patterns
- **Hover states**: Subtle brightness increase (hover:brightness-105)
- **Active states**: Slight scale down (active:scale-95)
- **Transitions**: transition-all duration-200
- **Loading states**: Skeleton screens or spinners in turquoise
- **Minimal animations**: Smooth transitions only, no distracting effects

## Accessibility
- Contrast ratios meet WCAG AA standards
- Focus rings visible on all interactive elements
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Keyboard navigation support throughout