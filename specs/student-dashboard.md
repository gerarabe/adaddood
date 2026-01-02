# Student Dashboard Specification

## Overview
Central hub where students view progress, access learning modules, and track activity.

---

## Layout

### Header
- Logo (links to dashboard)
- Navigation: Lesen | Hören | Schreiben | Sprechen
- User profile dropdown (Profile, Settings, Billing, Logout)

### Main Content
Dark-themed card-based layout.

---

## Dashboard Widgets

### 1. Welcome Banner
- Personalized greeting: "Willkommen zurück, [Name]!"
- Current subscription status (Free/Pro/Premium)
- Quick CTA to upgrade if on Free tier

### 2. Progress Overview
| Metric | Display |
|--------|---------|
| Current Level | Badge (e.g., "Telc B2") |
| Overall Average | Percentage with trend indicator |
| Exams Passed | Count |

### 3. Module Cards (x4)
One card per learning area:

```
┌─────────────────────────────┐
│ [Icon] Lesen                │
│ Average: 75%                │
│ ███████░░░ 12 passed, 3 failed│
│ [Continue Practice →]       │
└─────────────────────────────┘
```

Each card shows:
- Module name & icon
- Average score
- Progress bar with pass/fail counts
- "Continue Practice" button

### 4. Recent Activity
Table/list of recent exercises:
- Exercise name
- Module type
- Score
- Timestamp

### 5. Promotional Banners
- Upgrade prompts for free users
- New feature announcements
- Upcoming exam date reminders

---

## Mobile Responsiveness
- Cards stack vertically
- Bottom navigation bar for modules
- Collapsible sidebar
