# Admin Panel Specification

## Overview
Back-office dashboard for administrators and content managers.

---

## Access Levels

| Role | Permissions |
|------|-------------|
| **Super Admin** | Full access, user management, billing |
| **Content Manager** | Content CRUD, quiz creation |
| **Analyst** | View-only analytics |

---

## Dashboard (Übersicht)

### Key Metrics
- Active students (with growth %)
- Quizzes completed today
- Revenue (monthly)
- Active teachers

### Recent Activity
- New registrations
- Quiz submissions
- Support tickets

---

## Student Management (/admin/students)

### Features
- Searchable list of all students
- Filter by: Status, Join Date, Subscription
- Individual student profile:
  - Progress across modules
  - Quiz history
  - Subscription status
- Actions: Edit, Suspend, Delete

---

## Teacher Management (/admin/teachers)

### Features
- Teacher directory
- Subject/specialization assignment
- Performance metrics (if applicable)
- Actions: Add, Edit, Remove

---

## Content Management (/admin/content)

### Quiz Builder
1. Create new quiz
   - Title, Module, Level
   - Add questions dynamically
   - Set correct answers
   - Add explanations
2. Edit existing quizzes
3. Publish/Unpublish toggle
4. Preview mode

### Content Cards (Topic Management)
- **Concept**: Cards serving as entry points for students (e.g., "Sport ist gesund").
- **Properties**:
  - Title (e.g., "Marathon")
  - Module (Lesen, Hören, Schreiben, Sprechen)
  - Level (A1-C2)
  - Status (Draft/Published)
  - Linked Quiz/Exercise ID

### Content Library
- Reading texts
- Audio files (upload/manage)
- Writing prompts
- Speaking topics

---

## Settings (/admin/settings)

### Profile Settings
- Update admin name/email
- Change password

### Admin Management
- Invite new admins
- Assign roles
- Revoke access

### Platform Settings
- Toggle maintenance mode
- Update pricing
- Feature flags
