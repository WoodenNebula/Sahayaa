import { test } from "node:test";
import assert from "node:assert/strict";
import { addProduct, addUser, authenticate, createOrder, DEMO_USERS, INITIAL_PRODUCTS, searchProducts } from "./store.js";

const initialState = () => ({
  products: INITIAL_PRODUCTS.map((product) => ({ ...product })),
  users: DEMO_USERS.map((user) => ({ ...user })),
  orders: [],
  cart: {},
});

test("login finds the matching account without case-sensitive email", () => {
  assert.equal(authenticate(DEMO_USERS, "ADMIN@sahaayaa.test", "admin123")?.role, "admin");
  assert.equal(authenticate(DEMO_USERS, "user@sahaayaa.test", "wrong"), null);
});

test("browse search matches maker and category filters", () => {
  assert.equal(searchProducts(INITIAL_PRODUCTS, "sabita").length, 1);
  assert.equal(searchProducts(INITIAL_PRODUCTS, "", "Art & Stationery").length, 2);
  assert.equal(searchProducts(INITIAL_PRODUCTS, "not-a-product").length, 0);
});

test("customer login, browse, and checkout create a local eSewa order", () => {
  const user = authenticate(DEMO_USERS, "user@sahaayaa.test", "user123");
  assert.ok(user);
  const [product] = searchProducts(INITIAL_PRODUCTS, "journal");
  assert.ok(product);
  const state = initialState();
  state.cart = { [product.id]: 1 };
  const completed = createOrder(state, {
    userId: user.id,
    shipping: { name: user.name, phone: "9800000000", address: "Kathmandu" },
    paymentReference: "ESEWA-LOCAL-INTEGRATION",
  });
  assert.equal(completed.orders[0].userId, user.id);
  assert.equal(completed.orders[0].items[0].id, product.id);
  assert.equal(completed.orders[0].status, "Paid");
  assert.equal(completed.orders[0].paymentReference, "ESEWA-LOCAL-INTEGRATION");
});

test("admin catalogue and account entry validation protects required fields", () => {
  const state = initialState();
  const extended = addUser(state, { name: "New Customer", email: "NEW@example.test", password: "pass123" });
  assert.equal(extended.users.at(-1).email, "new@example.test");
  assert.throws(() => addUser(extended, { name: "Duplicate", email: "new@example.test", password: "pass123" }), /already uses/);
  assert.throws(() => addProduct(state, { name: "Bad item", price: 0, stock: -1, description: "" }), /Enter a name/);
  assert.equal(
    addProduct(state, {
      name: "Test mug",
      category: "Home & Living",
      price: "750",
      stock: "4",
      description: "Handmade mug",
      image: "",
    }).products.length,
    state.products.length + 1,
  );
});

test("checkout records a paid order, decrements stock, and empties the cart", () => {
  const state = initialState();
  state.cart = { "lokta-journal": 2 };
  const updated = createOrder(state, {
    userId: "customer-demo",
    shipping: { name: "Customer Name", phone: "9800000000", address: "Kathmandu" },
    paymentReference: "ESEWA-LOCAL-1",
  });
  const order = updated.orders[0];
  assert.equal(order.total, 1700);
  assert.equal(order.status, "Paid");
  assert.equal(updated.products.find((product) => product.id === "lokta-journal").stock, 18);
  assert.deepEqual(updated.cart, {});
  assert.deepEqual(state.cart, { "lokta-journal": 2 });
});

test("checkout rejects an empty cart and quantities above available stock", () => {
  const state = initialState();
  const shipping = { name: "Demo", phone: "9800000000", address: "Kathmandu" };
  assert.throws(() => createOrder(state, { userId: "customer-demo", shipping, paymentReference: "x" }), /cart is empty/);
  state.cart = { "lokta-journal": 1 };
  assert.throws(
    () => createOrder(state, { userId: "customer-demo", shipping: { ...shipping, address: "" }, paymentReference: "x" }),
    /complete delivery details/,
  );
  state.cart = { "copper-bowl": 6 };
  assert.throws(() => createOrder(state, { userId: "customer-demo", shipping, paymentReference: "x" }), /exceeds current stock/);
});
