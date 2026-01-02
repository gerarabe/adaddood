# Pricing Specification

## Overview
Tiered subscription model with free trial and premium features.

---

## Pricing Tiers

| Tier | Price | Duration | Target |
|------|-------|----------|--------|
| **Free** | €0 | Unlimited | Trial users |
| **Pro** | €9.99 | /month | Active learners |
| **Premium** | €14.99 | 60 days | Intensive prep |

---

## Feature Matrix

| Feature | Free | Pro | Premium |
|---------|------|-----|---------|
| **Lesen** | 3 topics | All | All |
| **Hören** | Part 1 only | All parts | All parts |
| **Schreiben** | 3 templates | All + AI | All + AI |
| **Sprechen** | Tips only | Full access | Full + AI |
| **Progress Tracking** | Basic | Advanced | Advanced |
| **AI Grading** | ❌ | ✅ | ✅ + Priority |
| **Exam Simulations** | 1 per module | Unlimited | Unlimited |
| **Support** | Community | Email | Priority |

---

## Payment Integration

### Provider
Stripe (recommended) or Paddle for EU compliance

### Features
- Credit/debit cards
- Regional pricing (Morocco: MAD, UAE: AED, EU: EUR)
- Automatic renewal
- Invoice generation

---

## Billing Flow

1. User clicks "Upgrade" on dashboard
2. Select tier → Payment form
3. Stripe checkout session
4. Webhook confirms payment
5. Update user subscription in database
6. Send confirmation email

---

## Subscription Management

### User Controls
- View current plan
- Upgrade/downgrade
- Cancel subscription
- View payment history
- Download invoices

### Admin Controls
- Manual tier override
- Gift subscriptions
- Bulk promotions
