# School Chatbot Design Guidelines

## Design Approach

**Selected Approach:** Design System (Material Design principles) + Chat Application References (Intercom, ChatGPT, Google Classroom)

**Rationale:** Educational tools require accessibility, clarity, and consistency. The application serves diverse users (students, parents, teachers) who need efficient information retrieval without learning curves.

**Key Principles:**
- Clarity over cleverness - straightforward interactions
- Accessibility-first for all age groups
- Familiar chat patterns for immediate usability
- Professional educational aesthetic

---

## Typography

**Font System:** Inter (Google Fonts)
- **Primary Interface:** Inter Regular (400) for body text, Medium (500) for emphasis, Semibold (600) for headings
- **Chat Messages:** Inter Regular (400) at 15px for readability
- **Admin Headings:** Inter Semibold (600) at 24px, 20px, 18px
- **Metadata:** Inter Regular (400) at 13px for timestamps, labels

**Scale:**
- Large headings: text-2xl (24px)
- Section headings: text-xl (20px)
- Subheadings: text-lg (18px)
- Body text: text-base (16px)
- Chat messages: text-[15px]
- Small text: text-sm (14px)
- Metadata: text-xs (12px)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 3, 4, 6, 8, 12, 16
- **Component padding:** p-4, p-6, p-8
- **Section spacing:** space-y-4, space-y-6, space-y-8
- **Margins:** m-2, m-4, m-8
- **Gaps:** gap-3, gap-4, gap-6

**Layout Structure:**
- **Max widths:** Chat container max-w-4xl, Admin forms max-w-2xl, Full-width admin tables w-full
- **Grid systems:** Admin dashboard uses grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for stats/cards

---

## Core Components

### Chat Interface
**Chat Window:**
- Fixed height container with scrollable message area
- Messages alternate sides (user right, bot left)
- Message bubbles with rounded-2xl corners
- Max width per message: max-w-[85%] on mobile, max-w-[70%] on desktop
- Timestamps in text-xs below each message
- Avatar icons: 32px circles for bot, 28px for users

**Input Area:**
- Sticky bottom position
- Text area with auto-expand (max 5 lines)
- Send button integrated within input (absolute right positioning)
- Upload document button adjacent to input
- Minimum height: h-14

**Welcome State:**
- Centered welcome message with school icon/logo
- Suggested prompts as clickable chips/buttons (3-4 suggestions)
- Arranged in 2x2 grid on desktop, stacked on mobile

### Admin Panel
**Navigation:**
- Left sidebar on desktop (w-64), collapsible hamburger menu on mobile
- Navigation items with icons from Heroicons
- Active state with subtle indicator
- Sections: Dashboard, Announcements, Events, Assignments, Documents

**Dashboard Cards:**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: p-6, rounded-xl shadow
- Large number display (text-3xl) with label below
- Icon in top-right corner (w-12 h-12)

**Data Tables:**
- Responsive table with horizontal scroll on mobile
- Headers with text-sm font-medium
- Row height: py-4
- Action buttons in right column
- Pagination controls at bottom

**Forms:**
- Stacked layout with space-y-6
- Label above input (text-sm font-medium)
- Input fields: px-4 py-3, rounded-lg, border
- Rich text editor for announcements (Quill or TipTap pattern)
- Document upload area with drag-drop zone (h-32, border-2 dashed)
- Submit buttons: w-full on mobile, w-auto on desktop

### Navigation & Headers
**Main Header:**
- Full-width, sticky top, h-16
- Logo/school name left, user menu right
- "Switch to Admin" toggle for authorized users

**Page Headers:**
- Breadcrumbs: text-sm with chevron separators
- Page title: text-2xl font-semibold
- Action button(s) aligned right on same line

---

## Conversation History
- Displayed within chat window
- Each message includes sender name, timestamp, message content
- Scroll to load earlier messages (infinite scroll pattern)
- Visual separator between different days (date chips)

---

## Accessibility Features
- All interactive elements min h-11 (44px) for touch targets
- Focus indicators: 2px outline with offset
- ARIA labels for icon-only buttons
- Keyboard navigation fully supported (tab, enter, escape)
- Screen reader announcements for new messages
- Form inputs with associated labels (not placeholders as labels)
- Consistent heading hierarchy throughout

---

## Responsive Breakpoints
- Mobile: < 640px (single column, stacked layout)
- Tablet: 640px - 1024px (2-column admin, full-width chat)
- Desktop: > 1024px (sidebar navigation, 3-column grids)

**Mobile Optimizations:**
- Bottom navigation bar for main sections (chat/admin toggle)
- Full-screen modals for forms
- Collapsible sidebar menu
- Chat input fixed to bottom with safe area padding

---

## Images

**School Branding:**
- School logo/icon: Place in top-left header (h-8 w-auto)
- Bot avatar: 32px circular icon representing the school (mascot or building silhouette)

**Admin Dashboard:**
- Empty states with illustrative SVG (centered, max-w-sm)
- Document preview thumbnails in upload list (64px square)

**No hero section required** - this is a utility application where users should immediately access the chat interface.

---

## Component Patterns

**Buttons:**
- Primary: px-6 py-3, rounded-lg, font-medium
- Secondary: px-4 py-2, rounded-lg, border
- Icon buttons: p-2, rounded-full (for close, menu, etc.)

**Cards:**
- rounded-xl, shadow-sm, p-6
- Header with title + optional action
- Content area with appropriate spacing

**Modals:**
- Centered overlay with backdrop blur
- max-w-lg on mobile, max-w-2xl on desktop
- Close button in top-right (text-2xl)
- Footer with action buttons aligned right

**Notifications/Alerts:**
- Fixed top-right position
- Auto-dismiss after 3-5 seconds
- Include icon (success/error/info) and message
- Close button optional