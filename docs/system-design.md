# System Design — Zeus Shop

## 1. Overview

Zeus Shop is an e-commerce platform built as a Modular Monolith.  
This choice was based on the project context: a 1-person team, ~2.5 month timeline, and a focus on progressive learning.

---

## 2. Questions that guided the decisions

| Question | Answer |
|---|---|
| How many concurrent users expected? | ~100 to 1,000 |
| Does the system need to be 24/7? | Yes |
| Are there parts that scale differently? | Yes (catalog and payment have more traffic) |
| Team size? | 1 person |
| Timeline? | ~2.5 months |

---

## 3. Architecture — Modular Monolith

The system is divided into independent modules within a single application.  
Each module has its own responsibility and does not directly access another module's database.

```
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── products/
│   ├── categories/
│   ├── cart/
│   ├── orders/
│   ├── payments/
│   └── notifications/
```

---

## 4. Architecture Diagram

```
                        ┌─────────────┐
                        │   Next.js   │  ← Frontend
                        │  (Browser)  │
                        └──────┬──────┘
                               │ HTTPS
                        ┌──────▼──────┐
                        │   NestJS    │  ← API (Modular Monolith)
                        │     API     │
                        └──────┬──────┘
               ┌───────────────┼───────────────┐
               │               │               │
        ┌──────▼─────┐  ┌──────▼─────┐  ┌─────▼──────┐
        │ PostgreSQL │  │   Redis    │  │   BullMQ   │
        │   (data)   │  │  (cache /  │  │  (queues)  │
        └────────────┘  │   cart)    │  └─────┬──────┘
                        └────────────┘        │
                                       ┌──────▼──────┐
                                       │   Workers   │
                                       └─────────────┘

        External services:
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │  Stripe  │  │  AWS S3  │  │   SMTP   │
        └──────────┘  └──────────┘  └──────────┘
```

---

## 5. Layered Architecture

Within each module, the code follows a layered architecture:

```
HTTP Request
     │
     ▼
┌─────────────┐
│  Controller │  → receives the request, validates format (DTOs)
└─────────────┘
     │
     ▼
┌─────────────┐
│   Service   │  → contains the business logic
└─────────────┘
     │
     ▼
┌─────────────┐
│ Repository  │  → runs queries on the database via Prisma
└─────────────┘
     │
     ▼
┌─────────────┐
│  Database   │  → PostgreSQL / Redis
└─────────────┘
```

**Rule:** each layer only communicates with the layer immediately below.  
Controllers never access the database directly.

---

## 6. Databases

### PostgreSQL — Relational and transactional data
**Used for:** users, products, orders, payments, addresses

**Reasons:**
- Orders require ACID transactions
- Data has clear relationships
- Consistency is critical for financial data

### Redis — Cache and temporary data
**Used for:** cart, sessions, rate limiting, token blacklist, queues

**Reasons:**
- Cart changes constantly — does not need strong persistence
- Product listing cache avoids repeated queries
- Extremely fast for simple read/write operations

### Database decision rule:
```
Needs transactions / relationships / strong consistency?
├── Yes → PostgreSQL
└── No
    ├── Extreme speed / cache / temporary? → Redis
    ├── Advanced full-text search? → Elasticsearch
    ├── Flexible documents without schema? → MongoDB
    └── Time-series data? → InfluxDB
```

---

## 7. Main Flows

### 7.1 Purchase Flow

```
Buyer                     API                    External Services
  │                        │                            │
  │── POST /checkout ─────>│                            │
  │                        │── validate cart            │
  │                        │── reserve stock            │
  │                        │── create order (PENDING)   │
  │                        │── create PaymentIntent ───>│ Stripe
  │                        │<─ return client_secret ────│
  │<─ return checkout ─────│                            │
  │                        │                            │
  │── confirm payment ──────────────────────────────>   │ Stripe
  │                        │<── webhook: paid ──────────│
  │                        │── update order (PAID)      │
  │                        │── debit stock              │
  │                        │── send email ──> Queue ──> Worker
  │<─ confirmation email ──│                            │
```

### 7.2 Product Cache Flow

```
GET /products
      │
      ▼
In Redis? ── YES ──→ return from cache (< 100ms)
      │
      NO
      │
      ▼
Query PostgreSQL
      │
      ▼
Save in Redis (TTL: 5 min)
      │
      ▼
Return to user
```

### 7.3 Authentication Flow

```
Login
  │── validate password (bcrypt)
  │── generate access_token  (JWT, 15min)
  │── generate refresh_token (JWT, 7 days)
  │── save refresh_token in Redis
  └── return both tokens

Authenticated request
  │── verify access_token
  │   ├── valid → proceed
  │   └── expired → return 401

Token refresh
  │── receive refresh_token
  │── check if it exists in Redis (not revoked)
  │── generate new access_token
  └── return new access_token

Logout
  └── remove refresh_token from Redis (immediate invalidation)
```

### 7.4 Order State Machine

```
PENDING ──(payment approved)──→ PAID
   │                              │
   └──(cancelled)──→ CANCELLED    └──→ SHIPPED ──→ DELIVERED
                                  │
                                  └──(cancelled)──→ CANCELLED
```

---

## 8. External Services

| Service | Usage | Reason |
|---|---|---|
| Stripe | Payment processing | Excellent API, widely used in the market |
| AWS S3 | Product image storage | Scalable, cheap and industry standard |
| SMTP (SendGrid/SES) | Transactional email sending | Reliable with a good free tier |

---

## 9. Architectural Decisions

All decisions are documented in `/docs/adr`:

| ADR | Decision |
|---|---|
| [ADR-001](./adr/ADR-001-modular-monolith.md) | Modular Monolith over Microservices |
| [ADR-002](./adr/ADR-002-postgresql-redis.md) | PostgreSQL + Redis as databases |
| [ADR-003](./adr/ADR-003-stripe-payment.md) | Stripe as payment provider |
