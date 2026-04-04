# Zeus Shop

> A full-featured e-commerce platform built to demonstrate software engineering skills — from planning to production deployment.

---

## Architecture

Modular Monolith using **NestJS**, **PostgreSQL**, **Redis**, and **BullMQ**.  
All architectural decisions are documented in [`/docs/adr`](./docs/adr).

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

## What this project covers

| Stage | Description |
|---|---|
| Requirements | Functional, non-functional requirements and User Stories |
| System Design | Architecture, flows and decisions (ADRs) |
| Infrastructure | Docker, Docker Compose, environment variables |
| Authentication | JWT with Access + Refresh Token, RBAC |
| Catalog | Products, categories, search, filters, Redis cache |
| Cart | Anonymous + authenticated cart with Redis |
| Payment | Stripe with Webhooks and idempotency |
| Orders | State machine, async queues with BullMQ |
| Testing | Unit, integration and E2E tests |
| CI/CD | GitHub Actions with automated deployment |
| Monitoring | Grafana + Prometheus + structured logs |
| Security | OWASP Top 10, Rate Limiting, Helmet |

---

## Getting started

```bash
# Clone the repository
git clone https://github.com/your-username/zeus-shop.git
cd zeus-shop

# Copy environment variables
cp .env.example .env

# Start containers
docker-compose up -d

# Install dependencies
npm install

# Run migrations
npx prisma migrate dev

# Start the server
npm run start:dev
```

---

## Running tests

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e
```

---

## API Documentation

With the server running, access:  
`http://localhost:3000/api/docs` (Swagger UI)

---

## Technical documentation

| Document | Description |
|---|---|
| [Requirements](./docs/requirements.md) | Functional and non-functional requirements |
| [User Stories](./docs/user-stories.md) | User stories by persona |
| [System Design](./docs/system-design.md) | Architecture and system flows |
| [ADR-001](./docs/adr/ADR-001-modular-monolith.md) | Why Modular Monolith |
| [ADR-002](./docs/adr/ADR-002-postgresql-redis.md) | Why PostgreSQL + Redis |
| [ADR-003](./docs/adr/ADR-003-stripe-payment.md) | Why Stripe |

---

## Roadmap

- [x] Phase 0 — Planning and documentation
- [x] Phase 1 — Environment setup
- [x] Phase 2 — Authentication and authorization
- [x] Phase 3 — Product catalog
- [ ] Phase 4 — Cart and orders
- [ ] Phase 5 — Payment with Stripe
- [ ] Phase 6 — Full test suite
- [ ] Phase 7 — CI/CD
- [ ] Phase 8 — Monitoring
- [ ] Phase 9 — Security
- [ ] Phase 10 — Deploy and final documentation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (React) |
| Backend | NestJS (Node.js) |
| Relational Database | PostgreSQL |
| Cache / Queues | Redis + BullMQ |
| ORM | Prisma |
| Authentication | JWT + Refresh Token |
| Payment | Stripe |
| Storage | AWS S3 |
| Containerization | Docker + Docker Compose |
| CI/CD | GitHub Actions |
| Monitoring | Grafana + Prometheus |
| Testing | Jest + Supertest + Cypress |

---

*Project developed as a software engineering portfolio.*
