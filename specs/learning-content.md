# Learning Content Specification

## Overview
Four core learning modules aligned with Telc/Goethe exam structure.

---

## Module Structure

Each module contains:
- **Topic Library**: Grid of content cards
- **Exercise View**: Interactive learning interface
- **Results View**: Score breakdown and explanations

---

## 1. Lesen (Reading)

### Content Types (Verified)
| Teil | Type | Description |
|------|------|-------------|
| Teil 1 | Zuordnung | Match headings (A-J) to paragraphs |
| Teil 2 | Multiple Choice | Answer questions about text |
| Teil 3 | Lückentext | Gap-fill exercises |

### Exercise Interface (Verified)
```
┌─────────────────────────┬────────────────────────────┐
│ Reading Text            │ Answer Options             │
│                         │                            │
│ "Sport ist gesund"      │ [A] Überschrift 1          │
│                         │ [B] Überschrift 2          │
│ (Actual German text     │ [C] Überschrift 3          │
│  fully displayed)       │ ...                        │
│                         │ [J] Überschrift 10         │
└─────────────────────────┴────────────────────────────┘
     [Zurück] [Check Answers] [Weiter]  Timer: 00:00
```

### Actual Features (Verified)
- Split-screen: text left, answer options right
- Full reading passages displayed
- Clickable answer options (A-J)
- Pagination: Teil 1 von 5, Zurück/Weiter buttons
- Exam timer
- "Check Answers" button

### Features NOT Implemented
- **NO** dedicated highlighting tool (only browser text selection)
- **NO** vocabulary lookup/popup
- **NO** word definitions

---

## 2. Hören (Listening)

> [!IMPORTANT]
> **Verified Reality**: zertify.app does NOT have an integrated audio player. The Hören section functions as an **electronic answer sheet** - students use external audio sources (TELC textbooks, CDs, or exam audio).

### Content Types
| Teil | Type | Description |
|------|------|-------------|
| Teil 1 | Globalverstehen | General understanding - 5 question cards |
| Teil 2 | Detailverstehen | Detailed comprehension - 10 question cards |
| Teil 3 | Aussagen | True/False statements - 10 question cards |

### Exercise Interface (Verified)
```
┌─────────────────────────────────────────────────────┐
│  ← Back        Hören - Teil 1 Globalverstehen      │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌───────────────┐  ┌───────────────┐              │
│  │  Erdbeben     │  │  TU Dresden   │              │
│  │   [1][2][3]   │  │   [1][2][3]   │              │
│  │   [4][5]      │  │   [4][5]      │              │
│  └───────────────┘  └───────────────┘              │
│                                                     │
│  ┌───────────────┐  ┌───────────────┐              │
│  │  Marathon     │  │  Recycling    │              │
│  │   [1][2][3]   │  │   [1][2][3]   │              │
│  │   [4][5]      │  │   [4][5]      │              │
│  └───────────────┘  └───────────────┘              │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Actual Features (Verified)
- Text-based question/topic cards
- Numeric answer buttons (1-5 for Teil 1, 1-10 for Teil 2/3)
- Answer submission and grading
- Progress tracking per Teil
- **NO audio player**
- **NO playback controls**
- **NO transcript**

### User Flow
1. User has external audio (CD, MP3, textbook materials)
2. User plays audio externally
3. User enters answers using numeric buttons on zertify.app
4. System grades answers against correct key

---


## 3. Schreiben (Writing)

### Exercise Interface
```
┌──────────────────────┬──────────────────────┐
│ Prompt/Situation     │ Writing Area         │
│                      │                      │
│ • Instructions       │ [Rich text editor]   │
│ • Required points    │                      │
│ • Word count target  │ Words: 0/150         │
└──────────────────────┴──────────────────────┘
              [Submit for AI Grading]
```

### AI Grading Criteria
| Category | Weight |
|----------|--------|
| Inhalt (Content) | 33% |
| Wortschatz & Konnektoren | 33% |
| Korrektheit (Correctness) | 34% |

### Features
- 30-minute timer
- Autosave every 60 seconds
- Word/character count
- AI-powered instant feedback
- Suggested improvements

---

## 4. Sprechen (Speaking)

> [!CAUTION]
> **Verified: IN DEVELOPMENT** - This module is NOT functional (34% complete).

### Current Status (Verified)
- Module shows "IN DEVELOPMENT" badge
- Launch Progress: 34%
- NO exercises available
- NO recording functionality

### Planned Features (Marketing Copy)
| Feature | Status |
|---------|--------|
| AI Pronunciation Coach | Planned |
| Exam Simulations | Planned |
| Real-time Scoring | Planned |
| Partner Matching | Planned |

### Exercise Interface (Verified)
```
┌─────────────────────────────────────────────────┐
│                                                 │
│                  SPRECHEN                       │
│                                                 │
│            ┌─ IN DEVELOPMENT ─┐                │
│                                                 │
│       Launch Progress: ████░░░░░░ 34%          │
│                                                 │
│  Coming Soon:                                  │
│  • AI Pronunciation Coach                      │
│  • Exam Simulations                            │
│  • Real-time Scoring                           │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Actual Features (Verified)
- Static landing/teaser page
- Progress indicator
- Feature descriptions (marketing)
- **NO microphone button**
- **NO recording**
- **NO exercises**
- **NO tips panel**
