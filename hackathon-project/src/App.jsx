import { useEffect, useMemo, useState } from "react";
import mithilaArt from "./assets/shop-art-mithila.svg";
import dhakaTextile from "./assets/shop-art-dhaka.svg";
import honeyJar from "./assets/shop-art-honey.svg";
import loktaJournal from "./assets/shop-art-journal.svg";
import copperBowl from "./assets/shop-art-bowl.svg";
import incenseSticks from "./assets/shop-art-incense.svg";
import { addProduct, addUser, authenticate, createOrder, DEMO_USERS, INITIAL_PRODUCTS, searchProducts } from "./ecom/store.js";
import "./ecom.css";

const STORAGE_KEY = "sahaayaa-ecom-store";
const SESSION_KEY = "sahaayaa-ecom-session";
const emptyCart = {};
const PRODUCT_IMAGES = {
  "shop-art-mithila": mithilaArt,
  "shop-art-dhaka": dhakaTextile,
  "shop-art-honey": honeyJar,
  "shop-art-journal": loktaJournal,
  "shop-art-bowl": copperBowl,
  "shop-art-incense": incenseSticks,
};

function imageSource(product) {
  return PRODUCT_IMAGES[product.image] || product.image || mithilaArt;
}

function readStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.products) && Array.isArray(saved.users)) {
      return {
        products: saved.products,
        users: saved.users,
        orders: Array.isArray(saved.orders) ? saved.orders : [],
        cart: saved.cart || emptyCart,
      };
    }
  } catch {
    // Ignore malformed demo data and restore the documented seed catalogue.
  }
  return {
    products: INITIAL_PRODUCTS,
    users: DEMO_USERS,
    orders: [],
    cart: emptyCart,
  };
}

function money(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-NP")}`;
}

function App() {
  const [store, setStore] = useState(readStore);
  const [page, setPage] = useState("shop");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem(SESSION_KEY));
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notice, setNotice] = useState("");
  const [shipping, setShipping] = useState({ name: "", phone: "", address: "" });
  const [paymentStarted, setPaymentStarted] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Home & Living",
    price: "",
    stock: "",
    description: "",
    image: "",
  });
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId);
    else localStorage.removeItem(SESSION_KEY);
  }, [currentUserId]);

  const currentUser = store.users.find((user) => user.id === currentUserId) || null;
  const isAdmin = currentUser?.role === "admin";
  const categories = ["All", ...new Set(store.products.map((product) => product.category))];
  const products = useMemo(() => searchProducts(store.products, query, category), [store.products, query, category]);
  const cartItems = Object.entries(store.cart)
    .map(([id, quantity]) => {
      const product = store.products.find((item) => item.id === id);
      return product ? { ...product, quantity } : null;
    })
    .filter(Boolean);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const myOrders = store.orders.filter((order) => order.userId === currentUserId);

  function showNotice(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  }

  function addToCart(product) {
    if (!currentUser) {
      setLoginOpen(true);
      setLoginError("Sign in to add items to your cart.");
      return;
    }
    if (product.stock < (store.cart[product.id] || 0) + 1) {
      showNotice("There is not enough stock to add another item.");
      return;
    }
    setStore((current) => ({
      ...current,
      cart: { ...current.cart, [product.id]: (current.cart[product.id] || 0) + 1 },
    }));
    setSelectedProduct(null);
    showNotice(`${product.name} added to cart.`);
  }

  function changeQuantity(productId, delta) {
    setStore((current) => {
      const product = current.products.find((item) => item.id === productId);
      const quantity = (current.cart[productId] || 0) + delta;
      if (quantity > (product?.stock || 0)) return current;
      const cart = { ...current.cart };
      if (quantity <= 0) delete cart[productId];
      else cart[productId] = quantity;
      return { ...current, cart };
    });
  }

  function login(event) {
    event.preventDefault();
    const user = authenticate(store.users, event.currentTarget.email.value, event.currentTarget.password.value);
    if (!user) {
      setLoginError("Email or password is incorrect.");
      return;
    }
    setCurrentUserId(user.id);
    setLoginOpen(false);
    setLoginError("");
    setPage("shop");
    showNotice(`Signed in as ${user.name}.`);
  }

  function logout() {
    setCurrentUserId(null);
    setPage("shop");
    showNotice("You have signed out.");
  }

  function submitUser(event) {
    event.preventDefault();
    try {
      setStore((current) => addUser(current, newUser));
      setNewUser({ name: "", email: "", password: "" });
      setFormMessage("User account created.");
    } catch (error) {
      setFormMessage(error.message);
    }
  }

  function submitProduct(event) {
    event.preventDefault();
    try {
      setStore((current) => addProduct(current, newProduct));
      setNewProduct({
        name: "",
        category: "Home & Living",
        price: "",
        stock: "",
        description: "",
        image: "",
      });
      setFormMessage("Product published to the catalogue.");
    } catch (error) {
      setFormMessage(error.message);
    }
  }

  function chooseImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormMessage("Choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setNewProduct((current) => ({ ...current, image: String(reader.result) }));
    reader.onerror = () => setFormMessage("The selected image could not be read.");
    reader.readAsDataURL(file);
  }

  function confirmPayment() {
    if (!currentUser) {
      setLoginOpen(true);
      return;
    }
    if (!shipping.name.trim() || !shipping.phone.trim() || !shipping.address.trim()) {
      showNotice("Complete all delivery details before payment.");
      setPaymentStarted(false);
      return;
    }
    try {
      const result = createOrder(store, {
        userId: currentUser.id,
        shipping,
        paymentReference: `ESEWA-LOCAL-${Date.now()}`,
      });
      setStore(result);
      setLastOrder(result.orders[0]);
      setPaymentStarted(false);
      setPage("order-confirmation");
    } catch (error) {
      setPaymentStarted(false);
      showNotice(error.message);
    }
  }

  return (
    <div className="store-app">
      <header className="store-header">
        <button className="brand" onClick={() => setPage("shop")} aria-label="Sahaayaa home">
          <span className="brand-mark">S</span>
          <span>
            SAHAAYAA <small>MADE WITH PURPOSE</small>
          </span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={page === "shop" ? "nav-active" : ""} onClick={() => setPage("shop")}>
            Shop
          </button>
          {currentUser && (
            <button className={page === "orders" ? "nav-active" : ""} onClick={() => setPage("orders")}>
              My orders
            </button>
          )}
          {isAdmin && (
            <button
              className={page === "admin" ? "nav-active" : ""}
              onClick={() => {
                setPage("admin");
                setFormMessage("");
              }}
            >
              Seller / admin
            </button>
          )}
        </nav>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setPage("checkout")} aria-label={`Cart, ${cartCount} items`}>
            Cart <span className="cart-count">{cartCount}</span>
          </button>
          {currentUser ? (
            <div className="account-actions">
              <span className="welcome-name">Hi, {currentUser.name.split(" ")[0]}</span>
              <button className="text-button" onClick={logout}>
                Sign out
              </button>
            </div>
          ) : (
            <button
              className="primary-button compact"
              onClick={() => {
                setLoginOpen(true);
                setLoginError("");
              }}
            >
              Sign in
            </button>
          )}
        </div>
      </header>

      {notice && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}

      {page === "shop" && (
        <main>
          <section className="hero-panel">
            <div>
              <span className="eyebrow">A LITTLE GOOD IN EVERY ORDER</span>
              <h1>
                Thoughtful goods.
                <br />
                Meaningful livelihoods.
              </h1>
              <p>Discover handmade Nepali products and support the people who make them.</p>
              <button className="primary-button" onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })}>
                Explore the catalogue <span aria-hidden="true">↓</span>
              </button>
            </div>
            <div className="hero-art" role="img" aria-label="Handmade Nepali crafts">
              <div className="hero-art-label">
                Handmade in Nepal <span>✦</span>
              </div>
            </div>
          </section>
          <section className="catalogue-section" id="catalogue">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE CATALOGUE</span>
                <h2>Find your next favourite</h2>
              </div>
              <label className="search-field">
                <span aria-hidden="true">⌕</span>
                <input aria-label="Search products" placeholder="Search products or makers" value={query} onChange={(event) => setQuery(event.target.value)} />
              </label>
            </div>
            <div className="category-list" aria-label="Filter by category">
              {categories.map((name) => (
                <button key={name} onClick={() => setCategory(name)} className={category === name ? "category-chip selected" : "category-chip"}>
                  {name}
                </button>
              ))}
            </div>
            <p className="result-count" aria-live="polite">
              {products.length} {products.length === 1 ? "product" : "products"} to discover
            </p>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image-button" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}>
                    <img src={imageSource(product)} alt={product.name} />
                    <span className="image-tag">{product.category}</span>
                  </button>
                  <div className="product-info">
                    <span className="maker-label">BY {product.seller}</span>
                    <h3>{product.name}</h3>
                    <div className="product-card-bottom">
                      <strong>{money(product.price)}</strong>
                      <button className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>
                        +
                      </button>
                    </div>
                    <span className="stock-label">{product.stock > 0 ? `${product.stock} in stock` : "Sold out"}</span>
                  </div>
                </article>
              ))}
            </div>
            {products.length === 0 && (
              <div className="empty-state">
                <h3>No matching products</h3>
                <p>Try a different search or category.</p>
              </div>
            )}
          </section>
        </main>
      )}

      {page === "checkout" && (
        <main className="content-page">
          <span className="eyebrow">YOUR BAG</span>
          <h1>Cart & checkout</h1>
          {lastOrder && <div className="inline-success">Your last order {lastOrder.id} is confirmed.</div>}
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <h2>Your cart is waiting</h2>
              <p>Browse the catalogue and add something handmade.</p>
              <button className="primary-button" onClick={() => setPage("shop")}>
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="checkout-layout">
              <section className="panel cart-panel">
                <h2>Items ({cartCount})</h2>
                {cartItems.map((item) => (
                  <div className="cart-line" key={item.id}>
                    <img src={imageSource(item)} alt="" />
                    <div className="cart-product">
                      <strong>{item.name}</strong>
                      <span>{money(item.price)} each</span>
                    </div>
                    <div className="quantity-control">
                      <button aria-label={`Remove one ${item.name}`} onClick={() => changeQuantity(item.id, -1)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button aria-label={`Add one ${item.name}`} onClick={() => changeQuantity(item.id, 1)}>
                        +
                      </button>
                    </div>
                    <strong>{money(item.price * item.quantity)}</strong>
                  </div>
                ))}
                <div className="total-line">
                  <span>Subtotal</span>
                  <strong>{money(cartTotal)}</strong>
                </div>
              </section>
              <section className="panel delivery-panel">
                <h2>Delivery details</h2>
                <label>
                  Full name
                  <input value={shipping.name} onChange={(event) => setShipping({ ...shipping, name: event.target.value })} autoComplete="name" />
                </label>
                <label>
                  Phone number
                  <input value={shipping.phone} onChange={(event) => setShipping({ ...shipping, phone: event.target.value })} autoComplete="tel" />
                </label>
                <label>
                  Delivery address
                  <textarea rows="3" value={shipping.address} onChange={(event) => setShipping({ ...shipping, address: event.target.value })} autoComplete="street-address" />
                </label>
                <div className="total-line">
                  <span>Total</span>
                  <strong>{money(cartTotal)}</strong>
                </div>
                <button
                  className="esewa-button"
                  onClick={() => {
                    if (!currentUser) {
                      setLoginOpen(true);
                      setLoginError("Sign in before starting checkout.");
                    } else if (shipping.name && shipping.phone && shipping.address) setPaymentStarted(true);
                    else showNotice("Complete all delivery details before payment.");
                  }}
                >
                  Pay via eSewa <span>↗</span>
                </button>
              </section>
            </div>
          )}
        </main>
      )}

      {page === "admin" && isAdmin && (
        <main className="content-page">
          <span className="eyebrow">SELLER WORKSPACE</span>
          <h1>Catalogue & account management</h1>
          <p className="page-intro">Admin and seller tasks share one workspace. </p>
          <div className="admin-stats">
            <div className="stat-card">
              <span>Catalogue products</span>
              <strong>{store.products.length}</strong>
            </div>
            <div className="stat-card">
              <span>Registered users</span>
              <strong>{store.users.length}</strong>
            </div>
            <div className="stat-card">
              <span>Orders placed</span>
              <strong>{store.orders.length}</strong>
            </div>
          </div>
          <div className="admin-grid">
            <section className="panel admin-form">
              <h2>Add catalogue entry</h2>
              <form onSubmit={submitProduct}>
                <label>
                  Product name
                  <input required minLength="2" value={newProduct.name} onChange={(event) => setNewProduct({ ...newProduct, name: event.target.value })} />
                </label>
                <label>
                  Category
                  <select value={newProduct.category} onChange={(event) => setNewProduct({ ...newProduct, category: event.target.value })}>
                    <option>Home &amp; Living</option>
                    <option>Accessories</option>
                    <option>Food &amp; Wellness</option>
                    <option>Art &amp; Stationery</option>
                  </select>
                </label>
                <div className="form-row">
                  <label>
                    Price (NPR)
                    <input required type="number" min="1" value={newProduct.price} onChange={(event) => setNewProduct({ ...newProduct, price: event.target.value })} />
                  </label>
                  <label>
                    Stock
                    <input required type="number" min="0" value={newProduct.stock} onChange={(event) => setNewProduct({ ...newProduct, stock: event.target.value })} />
                  </label>
                </div>
                <label>
                  Description
                  <textarea required rows="3" value={newProduct.description} onChange={(event) => setNewProduct({ ...newProduct, description: event.target.value })} />
                </label>
                <label>
                  Image URL
                  <input
                    type="url"
                    placeholder="https://…"
                    value={newProduct.image.startsWith("data:") ? "" : newProduct.image}
                    onChange={(event) => setNewProduct({ ...newProduct, image: event.target.value })}
                  />
                </label>
                <label className="file-control">
                  Or upload an image
                  <input type="file" accept="image/*" onChange={chooseImage} />
                </label>
                <button className="primary-button" type="submit">
                  Publish product
                </button>
              </form>
            </section>
            <section className="panel admin-form">
              <h2>Create user account</h2>
              <form onSubmit={submitUser}>
                <label>
                  Full name
                  <input required minLength="2" value={newUser.name} onChange={(event) => setNewUser({ ...newUser, name: event.target.value })} />
                </label>
                <label>
                  Email address
                  <input required type="email" value={newUser.email} onChange={(event) => setNewUser({ ...newUser, email: event.target.value })} />
                </label>
                <label>
                  Temporary password
                  <input required minLength="6" type="password" value={newUser.password} onChange={(event) => setNewUser({ ...newUser, password: event.target.value })} />
                </label>
                <button className="primary-button" type="submit">
                  Create customer account
                </button>
              </form>
              <p className="form-hint">New accounts receive the customer role.</p>
              <h3 className="subheading">Recent users</h3>
              <ul className="user-list">
                {store.users
                  .slice(-4)
                  .reverse()
                  .map((user) => (
                    <li key={user.id}>
                      <span>
                        {user.name}
                        <small>{user.email}</small>
                      </span>
                      <b>{user.role}</b>
                    </li>
                  ))}
              </ul>
            </section>
          </div>
          {formMessage && (
            <p className="form-feedback" role="status">
              {formMessage}
            </p>
          )}
          <section className="panel catalogue-admin">
            <h2>Published catalogue</h2>
            <div className="admin-product-list">
              {store.products.map((product) => (
                <div key={product.id}>
                  <span>
                    {product.name}
                    <small>
                      {product.category} · {product.stock} in stock
                    </small>
                  </span>
                  <strong>{money(product.price)}</strong>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {page === "orders" && currentUser && (
        <main className="content-page">
          <span className="eyebrow">ACCOUNT</span>
          <h1>My orders</h1>
          {myOrders.length ? (
            <div className="order-list">
              {myOrders.map((order) => (
                <article className="panel order-card" key={order.id}>
                  <div>
                    <span className="eyebrow">{order.id}</span>
                    <h2>{new Date(order.createdAt).toLocaleDateString()}</h2>
                  </div>
                  <div>
                    <strong>{money(order.total)}</strong>
                    <span className="order-status">{order.status}</span>
                  </div>
                  <p>{order.items.map((item) => `${item.quantity} × ${item.name}`).join(", ")}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No orders yet</h2>
              <p>Your completed orders will appear here.</p>
              <button className="primary-button" onClick={() => setPage("shop")}>
                Browse products
              </button>
            </div>
          )}
        </main>
      )}

      {page === "order-confirmation" && lastOrder && (
        <main className="content-page confirmation-page">
          <div className="confirmation-icon">✓</div>
          <span className="eyebrow">PAYMENT COMPLETE</span>
          <h1>Thanks for supporting local makers.</h1>
          <p>
            Order <strong>{lastOrder.id}</strong> has been recorded.
          </p>
          <div className="panel confirmation-summary">
            <span>Order total</span>
            <strong>{money(lastOrder.total)}</strong>
            <span>Payment reference</span>
            <code>{lastOrder.paymentReference}</code>
            <span>Status</span>
            <b>Paid</b>
          </div>
          <div className="confirmation-actions">
            <button className="primary-button" onClick={() => setPage("orders")}>
              View my orders
            </button>
            <button className="secondary-button" onClick={() => setPage("shop")}>
              Continue shopping
            </button>
          </div>
        </main>
      )}

      <footer className="store-footer">
        <span></span>
        <span>
          SAHAAYAA <small>MADE WITH PURPOSE</small>
        </span>
        <span></span>
      </footer>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProduct(null);
          }}
        >
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details">
              ×
            </button>
            <img src={imageSource(selectedProduct)} alt={selectedProduct.name} />
            <div>
              <span className="eyebrow">
                {selectedProduct.category} · BY {selectedProduct.seller}
              </span>
              <h2 id="product-modal-title">{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <strong className="modal-price">{money(selectedProduct.price)}</strong>
              <p className="stock-label">{selectedProduct.stock} available</p>
              <button className="primary-button" onClick={() => addToCart(selectedProduct)}>
                Add to cart
              </button>
            </div>
          </section>
        </div>
      )}

      {loginOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setLoginOpen(false);
              setLoginError("");
            }
          }}
        >
          <section className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
            <button className="modal-close" onClick={() => setLoginOpen(false)} aria-label="Close sign in">
              ×
            </button>
            <span className="eyebrow">WELCOME BACK</span>
            <h2 id="login-title">Sign in to Sahaayaa</h2>
            <form onSubmit={login}>
              <label>
                Email address
                <input name="email" type="email" required autoComplete="username" />
              </label>
              <label>
                Password
                <input name="password" type="password" required autoComplete="current-password" />
              </label>
              {loginError && (
                <p className="form-error" role="alert">
                  {loginError}
                </p>
              )}
              <button className="primary-button" type="submit">
                Sign in
              </button>
            </form>
          </section>
        </div>
      )}

      {paymentStarted && (
        <div className="modal-backdrop">
          <section className="payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title">
            <button className="modal-close" onClick={() => setPaymentStarted(false)} aria-label="Cancel payment">
              ×
            </button>
            <img className="esewa-logo" src="/esewa-logo.png" alt="eSewa" />
            <span className="eyebrow">ESEWA PAYMENT</span>
            <h2 id="payment-title">Review your payment</h2>
            <p>Confirm the order total below to complete your purchase.</p>
            <div className="payment-amount">
              <span>Sahaayaa Store</span>
              <strong>{money(cartTotal)}</strong>
            </div>
            <button className="esewa-button" onClick={confirmPayment}>
              Confirm payment
            </button>
            <button className="secondary-button payment-cancel" onClick={() => setPaymentStarted(false)}>
              Cancel and return to cart
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
