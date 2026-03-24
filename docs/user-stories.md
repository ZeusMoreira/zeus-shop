# User Stories — Zeus Shop

> **Format:** `As a [persona], I want to [action] so that [benefit]`  
> **Acceptance criteria:** conditions that define when the story is complete.

---

## Persona 1 — Buyer

### Authentication

**US-01 — Sign up**
> As a buyer, I want to register with my name, email and password so that I can access the platform.

**Acceptance criteria:**
- [ ] Email must be unique in the system
- [ ] Password must have at least 8 characters, 1 number and 1 special character
- [ ] A welcome email must be sent after registration
- [ ] Registration with an already existing email must not be allowed

---

**US-02 — Sign in**
> As a buyer, I want to log in with my email and password so that I can access my account.

**Acceptance criteria:**
- [ ] Must return a valid access token (expires in 15 minutes)
- [ ] Must return a valid refresh token (expires in 7 days)
- [ ] After 5 failed attempts, lock the account for 15 minutes
- [ ] Error message must be generic ("invalid credentials") — never indicate which field is wrong

---

**US-03 — Password recovery**
> As a buyer, I want to recover my password via email so that I don't lose access to my account.

**Acceptance criteria:**
- [ ] Must send an email with a reset link valid for 1 hour
- [ ] Link must be single-use
- [ ] After resetting, all active tokens must be invalidated

---

### 🛍️ Catalog

**US-04 — Product listing**
> As a buyer, I want to see a list of available products so that I can find what I want to buy.

**Acceptance criteria:**
- [ ] Display name, image, price and average rating
- [ ] Pagination of 20 products per page
- [ ] Sorting by: most relevant, lowest price, highest price, newest
- [ ] Do not display products with zero stock (or display as "unavailable")

---

**US-05 — Product search**
> As a buyer, I want to search for products by name or description so that I can quickly find what I need.

**Acceptance criteria:**
- [ ] Search must be case-insensitive
- [ ] Return partial results (e.g., "sneak" finds "sneakers")
- [ ] Display a friendly message when no results are found
- [ ] Search must respond in under 500ms

---

**US-06 — Product filtering**
> As a buyer, I want to filter products by category and price range so that I can refine my search.

**Acceptance criteria:**
- [ ] Filter by one or more categories simultaneously
- [ ] Filter by minimum and/or maximum price
- [ ] Filters must be combinable with each other
- [ ] URL must reflect applied filters (for sharing)

---

**US-07 — Product detail**
> As a buyer, I want to see the product detail page so that I can make a purchase decision.

**Acceptance criteria:**
- [ ] Display: name, full description, price, images, available stock, reviews
- [ ] Display related products from the same category
- [ ] Clearly indicate if the product is unavailable

---

### Cart

**US-08 — Add to cart**
> As a buyer, I want to add products to my cart so that I can buy them later.

**Acceptance criteria:**
- [ ] Must be possible to add without being logged in (anonymous cart)
- [ ] Upon login, anonymous cart must be merged with the user's cart
- [ ] Must not allow adding a quantity greater than available stock
- [ ] Display item count on the cart icon

---

**US-09 — Manage cart**
> As a buyer, I want to change quantities and remove items from my cart so that I can adjust my purchase.

**Acceptance criteria:**
- [ ] Update total price when quantity changes
- [ ] Alert if an item became unavailable since it was added
- [ ] Display subtotal per item and grand total
- [ ] Cart must persist for 7 days

---

### 💳 Checkout and Orders

**US-10 — Checkout**
> As a buyer, I want to complete my purchase by providing an address and payment so that I can receive my order.

**Acceptance criteria:**
- [ ] Must be possible to select a saved address or register a new one
- [ ] Display order summary before confirming
- [ ] Process payment via credit card (Stripe)
- [ ] Stock must be reserved when checkout starts and debited upon payment confirmation
- [ ] Send confirmation email with order number

---

**US-11 — Track order**
> As a buyer, I want to track my order status so that I know when I will receive it.

**Acceptance criteria:**
- [ ] Display status history with date and time of each change
- [ ] Notify by email on each status change
- [ ] Visible statuses: Awaiting payment → Paid → Processing → Shipped → Delivered

---

**US-12 — Order history**
> As a buyer, I want to see my order history so that I can review past purchases.

**Acceptance criteria:**
- [ ] List orders from most recent to oldest
- [ ] Display: order number, date, total and current status
- [ ] Allow accessing the detail of each order

---

## 🏪 Persona 2 — Seller

**US-13 — Create product**
> As a seller, I want to register new products so that I can make them available on the platform.

**Acceptance criteria:**
- [ ] Required fields: name, description, price, stock, category, at least 1 image
- [ ] Upload up to 5 images per product
- [ ] Created product has status "Under review" until admin approval
- [ ] Validate that price is greater than zero and stock is a non-negative integer

---

**US-14 — Manage products**
> As a seller, I want to edit and deactivate my products so that I can keep the catalog up to date.

**Acceptance criteria:**
- [ ] Can only edit/deactivate own products
- [ ] When deactivated, product disappears from catalog but order history is preserved
- [ ] Price changes do not affect already placed orders

---

**US-15 — Manage received orders**
> As a seller, I want to view and update the status of orders for my products so that I can manage deliveries.

**Acceptance criteria:**
- [ ] View only orders containing their products
- [ ] Can update status to: "Processing" and "Shipped" (with tracking code)
- [ ] Cannot cancel an order that has already been shipped

---

**US-16 — Sales dashboard**
> As a seller, I want to see a summary of my sales so that I can track my performance.

**Acceptance criteria:**
- [ ] Display: total sold this month, number of orders, best-selling product
- [ ] Sales chart for the last 30 days
- [ ] Filter by period

---

## 🔧 Persona 3 — Admin

**US-17 — Approve products**
> As an admin, I want to approve or reject products registered by sellers so that I can ensure catalog quality.

**Acceptance criteria:**
- [ ] View queue of products "Under review"
- [ ] When rejecting, provide a reason that will be sent to the seller by email
- [ ] Approved product becomes immediately visible in the catalog

---

**US-18 — Manage users**
> As an admin, I want to view, block and unblock users so that I can maintain platform security.

**Acceptance criteria:**
- [ ] Search user by name or email
- [ ] When blocked, user loses access immediately (tokens invalidated)
- [ ] Log who blocked, when and why

---

**US-19 — General dashboard**
> As an admin, I want to see general platform metrics so that I can monitor business health.

**Acceptance criteria:**
- [ ] Display: active users, orders today, revenue this month, conversion rate
- [ ] Visual alerts for orders stalled for more than 48h
- [ ] Data updated every 5 minutes

---

## Summary

| ID | Persona | Module | Priority |
|---|---|---|---|
| US-01 to 03 | Buyer | Auth | 🔴 High |
| US-04 to 07 | Buyer | Catalog | 🔴 High |
| US-08 to 09 | Buyer | Cart | 🔴 High |
| US-10 to 12 | Buyer | Orders | 🔴 High |
| US-13 to 16 | Seller | Products/Orders | 🟡 Medium |
| US-17 to 19 | Admin | Management | 🟡 Medium |
