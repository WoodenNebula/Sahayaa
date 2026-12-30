# Sahaayaa E-commerce System

A React/Vite marketplace proof of concept for exploring customer and administrator/seller workflows. It includes catalogue management, customer account creation, product browse and search, a stock-aware cart, checkout, and order history.

## Run locally

```sh
npm ci
npm run dev
```

The demo accounts are:

| Role                   | Email                 | Password   |
| ---------------------- | --------------------- | ---------- |
| Seller / administrator | `admin@sahaayaa.test` | `admin123` |
| Customer               | `user@sahaayaa.test`  | `user123`  |

Catalogue updates, accounts, cart contents, and orders are saved in the current browser's local storage. Use a fresh browser profile or clear the `sahaayaa-ecom-store` and `sahaayaa-ecom-session` local-storage entries to reset the demo.

## eSewa checkout and security scope

The checkout uses eSewa branding and completes through the project's local order flow. It does not call eSewa's gateway, collect wallet credentials, or transfer funds. Accounts, roles, products, cart, and orders are stored in the current browser and are for coursework use rather than production security.

## Tests and report

Run the domain unit/integration tests with `npm test`. Run a production build with `npm run build`. The academic project report, including requirements, schedule and Gantt charts, use-case diagram, wireframes, evaluation, and browser screenshots, is in [`report/ecommerce-report.md`](report/ecommerce-report.md).
