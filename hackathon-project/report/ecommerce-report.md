# Sahaayaa: Academic E-commerce System Report

**Project branch:** `ecom`

**Project type:** React/Vite e-commerce proof of concept

**Prepared by:** [Student name]

**Course / code:** [Course title and code]

**Institution:** [Institution name]

**Instructor:** [Instructor name]

**Submission date:** [Date]

**Currency and setting:** Nepal; prices shown in Nepalese rupees (NPR)
**Payment scope:** Local eSewa-branded checkout flow; no live eSewa transaction

## Executive summary

Sahaayaa is a functional e-commerce proof of concept built for an academic e-commerce course. It provides customer and administrator/seller workflows for browsing and searching products, maintaining accounts and catalogue entries, managing a cart, checking out, and reviewing orders. The eSewa-branded checkout follows a local order-confirmation flow. The current project does not send transactions to eSewa; this distinction should be preserved when adapting the report to a course template.

## 1. Website scenario

Sahaayaa is a small online marketplace for handmade Nepali goods. Customers browse and search the catalogue, review products, manage a cart, enter delivery details, and complete the local eSewa checkout flow. The administrator also performs seller tasks: publishing catalogue entries and creating customer accounts. Orders, catalogue changes, accounts, and cart data persist in the current browser.

The application runs in one browser. Seed products and sample accounts are provided, and changes are saved in that browser's local storage. Account details for the course walkthrough are `admin@sahaayaa.test` / `admin123` and `user@sahaayaa.test` / `user123`.

## 2. Requirement specification

### Functional requirements

| ID | Requirement | Status | Acceptance evidence |
|---|---|---|---|
| FR-01 | A visitor can browse the product catalogue and open product details. | Met | Product cards, category controls, and product detail dialog. |
| FR-02 | A visitor can search by product name, maker, category, or description and filter by category. | Met | Search results update as text is entered; category filter narrows results. |
| FR-03 | A customer can sign in and sign out. | Met for local POC | Customer account flow; invalid credentials show an error. |
| FR-04 | A signed-in customer can add products, change quantities, and remove products from the cart. | Met | Cart badge, stock-aware quantity controls, and subtotal. |
| FR-05 | A customer can enter delivery details and complete an eSewa payment. | Partially met | Local eSewa-branded confirmation records an order. It does not call eSewa or transfer funds. |
| FR-06 | The system records an order, reduces stock, clears the cart, and displays order history. | Met locally | Confirmation view and “My orders” page. |
| FR-07 | An administrator/seller can create customer accounts. | Met locally | Admin workspace user form and recent-user list. |
| FR-08 | An administrator/seller can add a catalogue entry with price, category, stock, description, and an image URL or uploaded image. | Met locally | New product appears in the catalogue and admin inventory list. |
| FR-09 | A customer can review previous orders. | Met locally | My orders page lists the customer's orders and item summaries. |

### Quality and scope requirements

| ID | Requirement |
|---|---|
| QR-01 | The primary flows must be understandable without production infrastructure and useful for academic demonstrations. |
| QR-02 | Invalid login, duplicate email, invalid catalogue data, empty cart, and insufficient stock must not create successful-looking results. |
| QR-03 | Core shop, cart, and admin pages should remain usable on narrow screens. |
| QR-04 | The checkout must not collect wallet passwords, PINs, or verification codes. |
| QR-05 | Authentication, authorization, inventory, and orders are client-side demonstrations only. A production deployment requires a server, database, secure sessions, and server-side authorization. |

**Out of scope:** server-backed accounts and inventory, live eSewa gateway transactions or settlement, shipping provider, refunds, and inventory concurrency across browsers.

## 3. Gantt chart

The following is a proposed five-week academic schedule (● = planned activity), rather than a claim about elapsed development time.

| Work package | W1 | W2 | W3 | W4 | W5 |
|---|:---:|:---:|:---:|:---:|:---:|
| Scenario, scope, and requirements | ● |  |  |  |  |
| Use cases, data model, and wireframes | ● | ● |  |  |  |
| Catalogue, search, product detail |  | ● | ● |  |  |
| Login, roles, cart, and checkout |  |  | ● | ● |  |
| Admin catalogue and user management |  |  | ● | ● |  |
| Local eSewa checkout flow and order history |  |  |  | ● |  |
| Unit/integration testing and defect fixes |  |  |  | ● | ● |
| Screenshots, evaluation, and report |  |  |  |  | ● |

## 4. Schedule chart

| Week | Planned activities | Deliverable / review point |
|---|---|---|
| 1 | Agree the marketplace scenario, roles, functional scope, and success criteria. | Approved requirement list and scenario. |
| 2 | Sketch screens and define product, user, cart, and order data. | Use-case diagram, wireframes, and data model. |
| 3 | Build and review browsing, search, product details, account flows, and admin entry forms. | Working catalogue and admin workspace. |
| 4 | Complete cart, stock checks, checkout, payment simulation, order history, and focused tests. | Demonstrable customer order flow and test results. |
| 5 | Run acceptance checks, capture feature evidence, evaluate limitations, and prepare the report. | Submission-ready prototype and report. |

## 5. Methodology and implementation

An iterative, feature-slice approach was used: define a small user-visible outcome, implement it, verify the rule behind it, and then continue to the next connected flow. The slices are catalogue discovery, login and role views, seller administration, cart and checkout, local eSewa order confirmation, and validation/report evidence.

The interface is a React single-page application built with Vite. Search, account creation, catalogue updates, cart state, stock, and orders use JavaScript domain functions in `src/ecom/store.js`; Node tests exercise login, browse, catalogue, and checkout rules. The browser stores the application state in `localStorage`. Administrators can select an image file for a catalogue entry or provide an image URL.

The checkout uses eSewa's official logo and brand name in a local payment flow. Confirming the payment creates an order in the browser store, decrements product stock, clears the cart, and records an eSewa-prefixed order reference. The flow does not send a transaction to eSewa or collect wallet credentials. This local behavior keeps the checkout available when the provider is unavailable and is not equivalent to a live gateway integration.

## 6. UML / use-case diagram

```mermaid
flowchart LR
  Visitor[Visitor] --> Browse((Browse catalogue))
  Visitor --> Search((Search and filter))
  Visitor --> Details((View product details))
  Customer[Customer] --> Login((Sign in))
  Customer --> Cart((Manage cart))
  Customer --> Checkout((Enter delivery details))
  Checkout --> Payment((Complete local eSewa checkout))
  Payment --> Order((View confirmation and order history))
  Seller[Seller / administrator] --> AdminLogin((Sign in as admin))
  AdminLogin --> Product((Add catalogue entry))
  AdminLogin --> Account((Create customer account))
  AdminLogin --> Inventory((Review catalogue and stock))
  Browse --> Details --> Cart
  Login --> Cart
  Cart --> Checkout --> Payment
```

### Text wireframes

**Customer shop**

```text
┌ SAHAAYAA ───────────── Shop | My orders ───── Cart (n) | Account ┐
│ Thoughtful goods. Meaningful livelihoods.       [Explore]         │
├ THE CATALOGUE ─────────────────── [Search products or makers] ────┤
│ [All] [Art] [Accessories] [Food] [Home]                          │
│ [Product photo]       [Product photo]       [Product photo]       │
│ Maker · Product       Maker · Product       Maker · Product       │
│ Price        [+]      Price        [+]      Price        [+]      │
└───────────────────────────────────────────────────────────────────┘
```

**Customer checkout and payment**

```text
┌ Your cart: product, quantity controls, subtotal ─┐ ┌ Delivery ─────┐
│ Product photo | name | − 1 + | line total       │ │ Name           │
│                                                  │ │ Phone          │
│                                                  │ │ Address        │
│                                                  │ │ Total          │
└──────────────────────────────────────────────────┘ │ [Pay via eSewa]│
                                                     └────────────────┘
Payment dialog: eSewa logo | merchant | total
               [Confirm payment] [Cancel]
```

**Seller / administrator**

```text
┌ Seller workspace: product count | users | orders ─────────────────┐
│ Add catalogue entry                    │ Create customer account  │
│ Name / category / price / stock        │ Name / email / password  │
│ Description / image URL or upload      │ [Create account]         │
│ [Publish product]                      │ Recent users and roles    │
├ Published catalogue: name, category, stock, price ─────────────────┤
└───────────────────────────────────────────────────────────────────┘
```

## 7. Feature and page screenshots

Screenshots were recaptured from the current application at a 1440-pixel desktop viewport. The order and catalogue data shown in the images are sample records stored in that browser.

### Customer pages

**Shop, product browsing, and category controls**

![Customer storefront and product catalogue](screenshots/01-storefront.png)

**Product detail and add-to-cart action**

![Product detail dialog](screenshots/13-product-details.png)

**Sign-in dialog**

![Sign-in screen](screenshots/02-sign-in.png)

**Cart and delivery checkout**

![Customer cart and checkout page](screenshots/03-cart-checkout.png)

**eSewa payment page**

![eSewa payment screen](screenshots/04-esewa-payment.png)

**Order confirmation**

![Order confirmation](screenshots/05-payment-confirmation.png)

**Customer order history**

![Customer order history](screenshots/06-user-orders.png)

### Seller / administrator pages

**Admin workspace, account creation, and catalogue**

![Seller and admin workspace](screenshots/07-admin-workspace.png)

**Catalogue entry form and saved catalogue**

![Admin catalogue entry form](screenshots/08-admin-catalogue.png)

**Create user form and user list**

![Admin user creation form](screenshots/09-admin-users.png)

## 8. Testing

### Automated cases

Run from the project root with `npm test`. Tests use Node's built-in `node:test` runner, so no additional testing package is required.

| Test | Type | Expected result | Result |
|---|---|---|---|
| Valid admin login and incorrect password | Unit | Correct role is returned only for valid credentials. | PASS |
| Search by maker, category filter, and no-result query | Unit | Matching products are returned; nonmatches are excluded. | PASS |
| Add customer, reject duplicate email, validate catalogue input | Unit | Valid entries are accepted; duplicate/invalid entries throw a visible validation error. | PASS |
| Customer login → browse → checkout | Integration (domain flow) | Order belongs to the customer, includes the browsed item, and records its payment reference. | PASS |
| Create order from cart | Integration (domain flow) | Total is correct, stock is decremented, and the cart is cleared without mutating the prior state. | PASS |
| Empty cart and over-stock checkout | Unit | Checkout is rejected and no order is returned. | PASS |

**Validation summary:** `npm test` completed with 6 passing tests; `npm run build` succeeded; `npm run lint` succeeded.

### Browser evidence for key tests

The following captures show the interactive states used to manually verify the corresponding flows. Automated Node tests cover the domain behavior; these pictures are interface evidence, not screenshots emitted by a test runner.

**Customer login**

![Customer login state after successful sign in](screenshots/10-customer-login.png)

**Browse and search**

![Search results for a product query](screenshots/11-browse-search.png)

**Product detail and add-to-cart**

![Product detail and cart action](screenshots/13-product-details.png)

**Cart and quantity management**

![Cart and checkout state](screenshots/03-cart-checkout.png)

**eSewa payment screen**

![eSewa payment screen](screenshots/04-esewa-payment.png)

**Order creation and history**

![Completed order](screenshots/05-payment-confirmation.png)

![Order history](screenshots/06-user-orders.png)

**Seller/admin catalogue and account creation**

![Product entry and catalogue update](screenshots/08-admin-catalogue.png)

![Customer account creation and recent users](screenshots/09-admin-users.png)

## 9. Critical evaluation

The project connects the main marketplace concepts in one flow: product discovery, seller-managed catalogue data, customer accounts, a stock-aware cart, delivery details, payment confirmation, and order history. Domain rules are separated from React rendering, and local persistence makes the flow straightforward to inspect during coursework.

The largest limitation is that the store remains browser-local. Credentials are plain sample data, role checks run in the browser, and local storage can be edited by its user; this is not secure authentication or authorization. Multiple users do not share data, simultaneous checkouts are not coordinated, uploaded images consume browser storage, and no order fulfillment or refund process exists. The eSewa screen records a local order and does not contact eSewa or transfer funds. A production extension should add authenticated server-side order creation, durable transaction storage, hashed passwords and server-enforced roles, transactional stock reservation, image storage, and verified payment processing.

## 10. Conclusion

Sahaayaa demonstrates the core interactions and data rules of a small e-commerce website with customer and administrator/seller views. Its catalogue, account management, browse and search, cart, local eSewa checkout, and order history provide a foundation for academic study. Server-backed order data and access control would be needed for production use.

## 11. References

1. eSewa, **Official logo asset**. <https://cdn.esewa.com.np/ui/images/esewa_og.png?111>
2. eSewa, **Logo guidelines**. <https://cdn.esewa.com.np/ui/notice/Logo_Guidelines.pdf>
3. React, **React documentation**. <https://react.dev/learn>
4. Vite, **Getting Started**. <https://vite.dev/guide/>
5. Node.js, **Test runner documentation**. <https://nodejs.org/api/test.html>
6. MDN Web Docs, **Web Storage API**. <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
