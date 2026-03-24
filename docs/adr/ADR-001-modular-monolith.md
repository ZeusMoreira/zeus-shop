# ADR-001 — Modular Monolith over Microservices

**Date:** 2024-01-10  
**Status:** Accepted  
**Author:** Zeus Shop Team

---

## Context

Zeus Shop is a portfolio project developed by 1 person with a timeline of approximately 2.5 months.  
A decision was needed between Monolith, Modular Monolith and Microservices.

---

## Decision

Adopt a **Modular Monolith** with NestJS, where each business domain is an independent module within the same application.

---

## Reasons

| Factor | Modular Monolith | Microservices |
|---|---|---|
| 1-person team | ✅ Ideal | ❌ High overhead |
| 2.5-month timeline | ✅ Feasible | ❌ Not feasible |
| Operational complexity | ✅ Low (1 deployment) | ❌ High (N deployments) |
| Debugging | ✅ Simple | ❌ Complex (distributed tracing) |
| Demonstrates organization | ✅ Yes (well-separated modules) | ✅ Yes |
| Future scalability | ✅ Modules can be extracted | ✅ Already separated |

---

## Consequences

**Positive:**
- Lower development and operational complexity
- Easier to debug and test
- Single deployment simplifies CI/CD
- Well-separated modules allow future extraction into microservices

**Negative:**
- To scale, the entire application must be scaled even if only 1 module needs it
- Risk of coupling between modules if boundaries are not respected

---

## Risk mitigation

- Each module only communicates with others via service interfaces (never direct access to another module's repository)
- Integration tests ensure that contracts between modules are respected
