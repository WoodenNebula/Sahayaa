# Sahaayaa: Academic E-commerce System Report

**Project branch:** `ecom`

**Project type:** React/Vite client-side learning prototype

**Currency and setting:** Nepal; prices shown in Nepalese rupees (NPR)
**Payment scope:** eSewa-branded sandbox simulation; no real eSewa request or charge

## 1. Website scenario

Sahaayaa is a small online marketplace for handmade Nepali goods. A customer discovers local makers, searches or filters the catalogue, reviews an item, places it in a cart, supplies delivery details, and completes a simulated eSewa test payment. A seller (the same role as administrator in this project) publishes catalogue entries and creates customer accounts. This scenario gives students a complete, small e-commerce lifecycle without requiring a production backend, merchant credentials, or real money.

The prototype runs in one browser. Seed products and demonstration accounts are provided, and changes are saved in that browser's local storage. Demo credentials are `admin@sahaayaa.test` / `admin123` and `user@sahaayaa.test` / `user123`.

## 2. Requirement specification

### Functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| FR-01 | A visitor can browse the product catalogue and open product details. | Product cards, category controls, and product detail dialog. |
| FR-02 | A visitor can search by product name, maker, category, or description and filter by category. | Search results update as text is entered; category filter narrows results. |
| FR-03 | A customer can sign in and sign out. | Customer demo credentials; invalid credentials show an error. |
| FR-04 | A signed-in customer can add products, change quantities, and remove products from the cart. | Cart badge, stock-aware quantity controls, and subtotal. |
| FR-05 | A customer can enter delivery details and complete a simulated eSewa payment. | Required delivery fields and a clear test-mode confirmation screen. |
| FR-06 | The system records an order, reduces stock, clears the cart, and displays order history. | Confirmation view and “My orders” page. |
| FR-07 | An administrator/seller can create customer accounts. | Admin workspace user form and recent-user list. |
| FR-08 | An administrator/seller can add a catalogue entry with price, category, stock, description, and an image URL or uploaded image. | New product appears in the catalogue and admin inventory list. |

### Quality and scope requirements

| ID | Requirement |
|---|---|
| QR-01 | The primary flows must be understandable without production infrastructure and useful for academic demonstrations. |
| QR-02 | Invalid login, duplicate email, invalid catalogue data, empty cart, and insufficient stock must not create successful-looking results. |
| QR-03 | Core shop, cart, and admin pages should remain usable on narrow screens. |
| QR-04 | The payment mock must identify itself as simulated, must not request or retain payment credentials, and must not imply that money moved. |
| QR-05 | Authentication, authorization, inventory, and orders are client-side demonstrations only. A production deployment requires a server, database, secure sessions, and server-side authorization. |

**Out of scope:** production account security, database/API service, shipping provider, refunds, real eSewa credentials or settlement, and inventory concurrency across browsers.

## 3. Gantt chart

The following is a proposed five-week academic schedule (● = planned activity), rather than a claim about elapsed development time.

| Work package | W1 | W2 | W3 | W4 | W5 |
|---|:---:|:---:|:---:|:---:|:---:|
| Scenario, scope, and requirements | ● |  |  |  |  |
| Use cases, data model, and wireframes | ● | ● |  |  |  |
| Catalogue, search, product detail |  | ● | ● |  |  |
| Login, roles, cart, and checkout |  |  | ● | ● |  |
| Admin catalogue and user management |  |  | ● | ● |  |
| Simulated eSewa flow and order history |  |  |  | ● |  |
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

An iterative, feature-slice approach was used: define a small user-visible outcome, implement it, verify the rule behind it, and then continue to the next connected flow. The slices are catalogue discovery, login and role views, seller administration, cart and checkout, simulated payment and order history, and validation/report evidence.

The interface is a React single-page application built with Vite. Search, account creation, catalogue updates, cart state, stock, and orders use small JavaScript domain functions in `src/ecom/store.js`; focused Node tests exercise those rules. The browser stores the demo state in `localStorage`, making a classroom walkthrough possible without a server. Images can be selected locally or supplied as a URL.

The payment screen is deliberately a mock adapter, not an eSewa gateway integration. It labels test mode, accepts no payment password or card data, and creates a clearly simulated paid order only when the user confirms. To connect the actual eSewa sandbox in a later project stage, the client should call a backend that creates and signs the provider request with sandbox-only credentials, verifies the provider's return/callback server-side, and then updates order/payment status. Merchant secrets must never be embedded in this Vite client. Consult the current eSewa merchant integration documentation before implementing that server flow.

## 6. UML / use-case diagram

```mermaid
flowchart LR
  Visitor[Visitor] --> Browse((Browse catalogue))
  Visitor --> Search((Search and filter))
  Visitor --> Details((View product details))
  Customer[Customer] --> Login((Sign in))
  Customer --> Cart((Manage cart))
  Customer --> Checkout((Enter delivery details))
  Checkout --> Payment((Confirm mock eSewa payment))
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
└──────────────────────────────────────────────────┘ │ [eSewa demo]   │
                                                     └────────────────┘
Payment dialog: merchant label | amount | TEST MODE / NO REAL CHARGE
               [Confirm simulated payment] [Cancel]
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

Screenshots are captured from the running prototype at desktop viewport size. Demo records created during capture are not intended as persistent production data.

### Customer pages

**Shop, product browsing, and category controls**

![Customer storefront and product catalogue](screenshots/01-storefront.png)

**Product detail and add-to-cart action**

![Product detail dialog](screenshots/13-product-details.png)

**Sign-in dialog and demo account guidance**

![Sign-in screen](screenshots/02-sign-in.png)

**Cart and delivery checkout**

![Customer cart and checkout page](screenshots/03-cart-checkout.png)

**Simulated eSewa test-payment page**

![eSewa simulation screen](screenshots/04-esewa-test-payment.png)

**Order confirmation**

![Simulated payment confirmation](screenshots/05-payment-confirmation.png)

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

Run from the repository root with `npm --prefix hackathon-project test`. Tests use Node's built-in `node:test` runner, so no additional testing package is required.

| Test | Type | Expected result | Result |
|---|---|---|---|
| Valid admin login and incorrect password | Unit | Correct role is returned only for valid credentials. | PASS |
| Search by maker, category filter, and no-result query | Unit | Matching products are returned; nonmatches are excluded. | PASS |
| Add customer, reject duplicate email, validate catalogue input | Unit | Valid entries are accepted; duplicate/invalid entries throw a visible validation error. | PASS |
| Customer login → browse → simulated checkout | Integration (domain flow) | Order belongs to the customer, includes the browsed item, and has simulated status. | PASS |
| Create order from cart | Integration (domain flow) | Total is correct, stock is decremented, and the cart is cleared without mutating the prior state. | PASS |
| Empty cart and over-stock checkout | Unit | Checkout is rejected and no order is returned. | PASS |

### Browser evidence for key tests

The following captures show the interactive states used to manually verify the corresponding flows. Automated Node tests cover the domain behavior; these pictures are interface evidence, not screenshots emitted by a test runner.

**Customer login**

![Customer login state after successful sign in](screenshots/10-test-login.png)

**Browse and search**

![Search results for a product query](screenshots/11-test-browse-search.png)

**Product detail and add-to-cart**

![Product detail and cart action](screenshots/13-product-details.png)

**Cart and quantity management**

![Cart and checkout state](screenshots/03-cart-checkout.png)

**Simulated eSewa payment**

![Payment sandbox simulation](screenshots/04-esewa-test-payment.png)

**Order creation and history**

![Completed order](screenshots/05-payment-confirmation.png)

![Order history](screenshots/06-user-orders.png)

**Seller/admin catalogue and account creation**

![Product entry and catalogue update](screenshots/08-admin-catalogue.png)

![Customer account creation and recent users](screenshots/09-admin-users.png)

## 9. Critical evaluation

The prototype connects the important marketplace concepts in one understandable flow: discovery, seller-managed catalogue data, customer accounts, stock-aware cart, delivery details, payment status, and order history. The data rules are separated from React rendering, which makes the core behaviors easy to inspect and test. Local persistence and preloaded test users lower the setup cost for an academic demonstration.

The largest limitation is that this is a front-end-only model. Credentials are plain demo data, role checks run in the browser, and local storage can be edited by its user; this is not secure authentication or authorization. Multiple users do not share data, simultaneous checkouts are not coordinated, uploaded images consume browser storage, and no order fulfillment or refund process exists. The payment action only simulates the eSewa outcome; it does not contact the provider's sandbox, validate a callback, or move money. A production extension should add a server API and database, hashed passwords and server-enforced roles, transactional stock reservation, image storage, audit logging, server-verified payment callbacks, and automated browser tests.

## 10. Conclusion

Sahaayaa demonstrates the basic interactions and data rules of a small e-commerce website with separate customer and seller/administrator capabilities. Its testable catalogue, login, cart, checkout, simulated payment, and order flow provide a foundation for academic exploration. It is intentionally a learning prototype rather than a live store; the most valuable next step is a small server-backed version with real access control and a properly verified eSewa sandbox integration.

## 11. References

1. eSewa, **Merchant Integration / ePay documentation**. Review the current provider guide and test environment instructions before implementing a real payment adapter: <https://developer.esewa.com.np/pages/Epay>.
2. React, **React documentation**. <https://react.dev/learn>
3. Vite, **Getting Started**. <https://vite.dev/guide/>
4. Node.js, **Test runner documentation**. <https://nodejs.org/api/test.html>
5. MDN Web Docs, **Web Storage API** (background on browser local storage and its limitations). <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
