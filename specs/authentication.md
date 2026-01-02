# Authentication Specification

## Overview
User authentication system with email/password login, registration, and password recovery.

---

## Login Flow

### UI Components
- Modal overlay with dark backdrop
- Email input field
- Password input field (with show/hide toggle)
- "Remember me" checkbox
- "Forgot password?" link
- "Sign In" button

### Behavior
1. Validate email format
2. Show loading state on submit
3. Display inline errors for invalid credentials
4. Redirect to `/dashboard` on success

---

## Registration Flow

### Required Fields
| Field | Validation |
|-------|------------|
| Full Name | Min 2 characters |
| Email | Valid email format, unique |
| Password | Min 8 chars, 1 uppercase, 1 number |
| Confirm Password | Must match password |

### Optional
- Terms & Conditions checkbox (required to proceed)
- Marketing opt-in checkbox

### Post-Registration
- Email verification (optional for MVP)
- Redirect to onboarding or dashboard

---

## Password Recovery

1. User enters email
2. System sends reset link (valid 1 hour)
3. User clicks link → New password form
4. Password updated → Redirect to login

---

## Session Management

- JWT tokens stored in httpOnly cookies
- Refresh token rotation
- Auto-logout after 30 days of inactivity
