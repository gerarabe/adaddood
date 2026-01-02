# Quiz System Specification

## Overview
Core quiz engine powering all exam simulations with AI-enhanced grading.

---

## Question Types

| Type | Modules | Description |
|------|---------|-------------|
| Multiple Choice | Lesen, Hören | 4 options, single correct |
| Matching | Lesen | Drag headings to paragraphs |
| Gap Fill | Lesen | Select word for blank |
| True/False | Hören | Mark statements T/F |
| Free Text | Schreiben | Open-ended writing |
| Audio Recording | Sprechen | Voice capture |

---

## Quiz Flow

```
1. Select Module → 2. Choose Topic → 3. Start Quiz
                                         ↓
4. Answer Questions → 5. Submit → 6. View Results
```

### Timer Modes
- **Practice Mode**: No timer, unlimited attempts
- **Exam Mode**: Strict timer, single attempt

---

## Grading System

### Automated Grading
- Multiple choice: Instant correct/incorrect
- Matching: Check against answer key
- Gap fill: Flexible matching (case-insensitive)

### AI Grading (Writing)
| Criterion | Points | AI Analysis |
|-----------|--------|-------------|
| Inhalt | 0-10 | Topic coverage, task completion |
| Wortschatz | 0-10 | Vocabulary variety, connectors |
| Korrektheit | 0-10 | Grammar, spelling, punctuation |

### AI Analysis (Speaking) - Future
- Pronunciation score
- Fluency metrics
- Structure adherence

---

## Results View

### Summary
- Total score / Maximum
- Pass/Fail indicator (threshold: 60%)
- Time taken

### Detailed Breakdown
Per-question review:
- User's answer vs correct answer
- Explanation text
- Related study tip

---

## Data Model

```typescript
interface Quiz {
  id: string;
  title: string;
  module: 'lesen' | 'hören' | 'schreiben' | 'sprechen';
  level: 'B1' | 'B2';
  questions: Question[];
  timeLimit?: number; // in seconds
}

interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
  points: number;
}

interface QuizAttempt {
  userId: string;
  quizId: string;
  answers: Answer[];
  score: number;
  startedAt: Date;
  completedAt: Date;
}
```
