# ADR-003 — Stripe as payment provider

**Date:** 2024-01-10  
**Status:** Accepted  
**Author:** Zeus Shop Team

---

## Context

The system needs to process credit card payments securely.  
A payment provider must be chosen that is reliable, secure and well-documented for learning purposes.

---

## Decision

Use **Stripe** as the payment provider via the Payment Intents API.

---

## Reasons

| Criteria | Stripe | PayPal | Braintree |
|---|---|---|---|
| API quality | ✅ Excellent | 🟡 Good | 🟡 Good |
| Documentation | ✅ Excellent | 🟡 Average | 🟡 Good |
| Test environment | ✅ Robust | 🟡 Basic | 🟡 Basic |
| Webhooks | ✅ Reliable | 🟡 Ok | 🟡 Ok |
| Market recognition | ✅ Global | ✅ Global | 🟡 Limited |
| SDKs | ✅ Excellent | 🟡 Ok | 🟡 Ok |

---

## Chosen payment flow: Payment Intents

```
1. Backend creates PaymentIntent on Stripe → receives client_secret
2. Frontend uses client_secret to render secure form (Stripe Elements)
3. Card data goes directly to Stripe (never passes through our server)
4. Stripe processes and sends webhook confirming payment
5. Backend receives webhook, validates signature and updates the order
```

---

## Security

- Card data **never transits through the server** (PCI DSS compliance)
- Webhooks are validated via HMAC signature (Stripe-Signature header)
- Idempotency Keys ensure the same payment is not processed twice

---

## Consequences

**Positive:**
- Maximum security: sensitive data stays at Stripe
- Reliable webhooks to confirm payments asynchronously
- Excellent for portfolio demonstration (globally recognized)
- Complete test environment with test cards

**Negative:**
- For a real production scenario targeting specific regions, a local payment provider might be preferred
- For portfolio and learning purposes, this is not an issue
