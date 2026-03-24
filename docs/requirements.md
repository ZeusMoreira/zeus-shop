# Requirements — Zeus Shop

## 1. Functional Requirements

Functional requirements describe **what the system must do** — features visible to the user.

| ID | Description |
|---|---|
| FR-01 | The system must allow user registration with name, email and password |
| FR-02 | The system must authenticate users via email and password |
| FR-03 | The system must allow password recovery via email |
| FR-04 | The system must support three user roles: Buyer, Seller and Admin |
| FR-05 | The system must allow product listing with pagination |
| FR-06 | The system must allow product search by name and description |
| FR-07 | The system must allow product filtering by category and price range |
| FR-08 | The system must display a product detail page |
| FR-09 | The system must allow adding and removing products from the cart |
| FR-10 | The system must maintain an anonymous cart and merge it upon login |
| FR-11 | The system must process payments via credit card (Stripe) |
| FR-12 | The system must send a confirmation email after a purchase is completed |
| FR-13 | The system must allow order status tracking |
| FR-14 | The system must display the buyer's order history |
| FR-15 | The system must allow sellers to create and manage their products |
| FR-16 | The system must allow sellers to update order statuses |
| FR-17 | The system must display a sales dashboard for sellers |
| FR-18 | The system must allow admins to approve or reject products |
| FR-19 | The system must allow admins to block and unblock users |
| FR-20 | The system must display a general metrics panel for admins |

---

## 2. Non-Functional Requirements

Non-functional requirements describe **how the system must behave** — quality, performance and technical constraints.

### 2.1 Performance
| ID | Description |
|---|---|
| NFR-01 | The API must respond in under 500ms for 95% of requests (p95) |
| NFR-02 | Product listing must use cache and respond in under 100ms |
| NFR-03 | The system must support up to 1,000 concurrent users |

### 2.2 Availability
| ID | Description |
|---|---|
| NFR-04 | The system must have a minimum availability of 99.5% (max downtime: ~3.6h/month) |
| NFR-05 | The system must expose a health check endpoint for monitoring |

### 2.3 Security
| ID | Description |
|---|---|
| NFR-06 | All passwords must be stored with bcrypt hash (salt rounds: 12) |
| NFR-07 | All communication must be done over HTTPS |
| NFR-08 | The system must implement rate limiting: 100 req/min per IP |
| NFR-09 | The system must be protected against OWASP Top 10 vulnerabilities |
| NFR-10 | Card data must never transit through or be stored on the server |

### 2.4 Maintainability
| ID | Description |
|---|---|
| NFR-11 | The codebase must have a minimum test coverage of 80% |
| NFR-12 | The project must follow SOLID principles and Clean Code practices |
| NFR-13 | All environment variables must be documented in .env.example |

### 2.5 Scalability
| ID | Description |
|---|---|
| NFR-14 | The architecture must allow extraction of modules into microservices in the future |
| NFR-15 | Heavy processing (emails, notifications) must be asynchronous via queues |

---

## 3. Constraints

| ID | Description |
|---|---|
| C-01 | The project must be developed by 1 person in approximately 2.5 months |
| C-02 | Infrastructure costs must be minimal (use free tiers when possible) |
| C-03 | The system must run in a containerized environment (Docker) |
