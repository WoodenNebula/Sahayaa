# Sahaayaa E-commerce Learning Prototype

A client-side React/Vite marketplace prototype for exploring the customer and seller/admin workflows of an e-commerce system. The app includes catalogue search and filtering, product details, customer sign-in, cart and stock rules, delivery checkout, order history, seller catalogue entry, and customer account creation.

## Run locally

```sh
npm ci
npm run dev
```

The demo accounts are:

| Role | Email | Password |
|---|---|---|
| Seller / administrator | `admin@sahaayaa.test` | `admin123` |
| Customer | `user@sahaayaa.test` | `user123` |

Catalogue updates, accounts, cart contents, and orders are saved in the current browser's local storage. Use a fresh browser profile or clear the `sahaayaa-ecom-store` and `sahaayaa-ecom-session` local-storage entries to reset the demo.

## Payment and security scope

The eSewa-branded screen is a simulation only. It never connects to eSewa, collects payment credentials, or transfers money. A real sandbox connection needs a backend to sign provider requests and verify payment responses; merchant secrets must not be put in this browser app. Login, roles, and user data are also demonstration-only and are not production security.

## Tests and report

Run the domain unit/integration tests with `npm test`. Run a production build with `npm run build`. The academic project report, including requirements, schedule and Gantt charts, use-case diagram, wireframes, evaluation, and browser screenshots, is in [`report/ecommerce-report.md`](report/ecommerce-report.md).
