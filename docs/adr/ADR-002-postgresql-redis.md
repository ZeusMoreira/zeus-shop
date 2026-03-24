# ADR-002 — PostgreSQL + Redis as databases

**Date:** 2024-01-10  
**Status:** Accepted  
**Author:** Zeus Shop Team

---

## Context

The system needs to store different types of data with distinct characteristics:
- Transactional data (orders, payments) that require strong consistency
- Temporary and high-frequency access data (cart, cache, sessions)

---

## Decision

Use **PostgreSQL** as the main relational database and **Redis** as an in-memory database for cache and temporary data.

---

## PostgreSQL

**Used for:** users, products, categories, orders, order items, addresses, payments

**Reasons:**
- Full ACID transaction support — essential for financial operations
- Complex relationships between entities (order → items → products)
- Maturity, reliability and broad community support
- Excellent integration with Prisma ORM
- Native JSON support for flexible fields when needed

**Alternatives considered:**
- MySQL: discarded due to slightly inferior support for advanced PostgreSQL features
- MongoDB: discarded because the data has clear relationships that benefit from the relational model

---

## Redis

**Used for:** shopping cart, listing cache, sessions, refresh token blacklist, rate limiting, queues (BullMQ)

**Reasons:**
- In-memory operations with sub-millisecond latency
- Native data structures (Hash, List, Set, Sorted Set) ideal for cart and queues
- Native TTL for automatic cache and session expiration
- BullMQ uses Redis as the backend for job queues

**Alternatives considered:**
- Memcached: discarded for not supporting complex data structures or persistence
- RabbitMQ for queues: discarded to simplify the stack (Redis already covers the use case)

---

## Consequences

**Positive:**
- Lean stack with only 2 databases covering all use cases
- PostgreSQL ensures consistency in critical data
- Redis ensures performance in high-frequency operations

**Negative:**
- Redis is in-memory: data can be lost on failure without persistence configuration (RDB/AOF)
- Mitigation: critical data is never stored only in Redis; it is used only for cache and temporary data
