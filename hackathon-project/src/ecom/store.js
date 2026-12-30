export const DEMO_USERS = [
  {
    id: "admin-demo",
    name: "Sahaayaa Admin",
    email: "admin@sahaayaa.test",
    password: "admin123",
    role: "admin",
  },
  {
    id: "customer-demo",
    name: "Demo Customer",
    email: "user@sahaayaa.test",
    password: "user123",
    role: "customer",
  },
];

export const INITIAL_PRODUCTS = [
  {
    id: "mithila-art",
    name: "Mithila Art Painting",
    category: "Art & Stationery",
    seller: "Janakpur Arts Collective",
    price: 4500,
    stock: 8,
    image: "shop-art-mithila",
    description: "A vivid, hand-painted artwork celebrating the rich Mithila tradition of Nepal.",
  },
  {
    id: "dhaka-shawl",
    name: "Handwoven Dhaka Shawl",
    category: "Accessories",
    seller: "Sabita Handlooms",
    price: 2500,
    stock: 12,
    image: "shop-art-dhaka",
    description: "A colourful handwoven shawl from a women-led weaving initiative.",
  },
  {
    id: "himalayan-honey",
    name: "Himalayan Organic Honey",
    category: "Food & Wellness",
    seller: "Ram Bahadur Raut",
    price: 1200,
    stock: 16,
    image: "shop-art-honey",
    description: "Raw, golden honey sourced from the pristine foothills of the Himalayas.",
  },
  {
    id: "lokta-journal",
    name: "Lokta Paper Journal",
    category: "Art & Stationery",
    seller: "Everest Handmade Paper",
    price: 850,
    stock: 20,
    image: "shop-art-journal",
    description: "A durable journal handcrafted from sustainable Nepali Lokta paper.",
  },
  {
    id: "copper-bowl",
    name: "Copper Singing Bowl",
    category: "Home & Living",
    seller: "Tibetan Harmony",
    price: 5000,
    stock: 5,
    image: "shop-art-bowl",
    description: "A handcrafted copper bowl with a warm, resonant tone for quiet moments.",
  },
  {
    id: "incense-sticks",
    name: "Handmade Incense Sticks",
    category: "Food & Wellness",
    seller: "Garima Sapkota",
    price: 150,
    stock: 35,
    image: "shop-art-incense",
    description: "A gentle, aromatic incense handmade by a small family business.",
  },
];

export function authenticate(users, email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  return users.find(
    (user) => user.email.toLowerCase() === normalizedEmail && user.password === password,
  ) || null;
}

export function searchProducts(products, query = "", category = "All") {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const searchable = `${product.name} ${product.seller} ${product.category} ${product.description}`.toLowerCase();
    return matchesCategory && searchable.includes(normalizedQuery);
  });
}

export function addUser(store, user) {
  const name = user.name.trim();
  const email = user.email.trim().toLowerCase();
  const password = user.password;
  if (name.length < 2 || !email.includes("@") || password.length < 6) {
    throw new Error("Enter a name, valid email, and password with at least 6 characters.");
  }
  if (store.users.some((existing) => existing.email.toLowerCase() === email)) {
    throw new Error("An account already uses this email address.");
  }
  return {
    ...store,
    users: [...store.users, { id: `user-${Date.now()}`, name, email, password, role: "customer" }],
  };
}

export function addProduct(store, details, seller = "Sahaayaa Admin") {
  const name = details.name.trim();
  const price = Number(details.price);
  const stock = Number(details.stock);
  if (name.length < 2 || !details.description.trim() || !Number.isFinite(price) || price <= 0 ||
      !Number.isInteger(stock) || stock < 0) {
    throw new Error("Enter a name, description, positive price, and whole-number stock of zero or more.");
  }
  return {
    ...store,
    products: [{
      id: `product-${Date.now()}`,
      name,
      category: details.category,
      seller,
      price,
      stock,
      image: details.image || "shop-art-mithila",
      description: details.description.trim(),
    }, ...store.products],
  };
}

export function createOrder(store, { userId, shipping, paymentReference }) {
  const items = Object.entries(store.cart)
    .map(([id, quantity]) => {
      const product = store.products.find((item) => item.id === id);
      if (!product || !Number.isInteger(quantity) || quantity <= 0 || quantity > product.stock) {
        throw new Error("Cart item is unavailable or exceeds current stock. Review your cart.");
      }
      return { id: product.id, name: product.name, price: product.price, quantity };
    });
  if (items.length === 0) throw new Error("Your cart is empty.");
  if (!userId || !shipping.name.trim() || !shipping.phone.trim() || !shipping.address.trim()) {
    throw new Error("Sign in and provide complete delivery details before checkout.");
  }
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: `ORD-${Date.now()}`,
    userId,
    items,
    total,
    shipping: { ...shipping },
    paymentReference,
    status: "Paid (simulated)",
    createdAt: new Date().toISOString(),
  };
  const quantities = Object.fromEntries(items.map((item) => [item.id, item.quantity]));
  return {
    ...store,
    products: store.products.map((product) => ({
      ...product,
      stock: product.stock - (quantities[product.id] || 0),
    })),
    orders: [order, ...store.orders],
    cart: {},
  };
}
