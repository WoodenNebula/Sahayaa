import { ProductGrid } from "./ProductGrid";
import "../components/productCard.css";

// Sample product data
const products = [
  {
    id: "1",
    name: "Vintage Leather Backpack",
    sellerName: "Ramesh Barahi",
    // sellerProfileLink: "/seller/artisan-goods",
    price: 129.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
  {
    id: "2",
    name: "Wireless Noise-Cancelling Headphones",
    sellerName: "Tech Haven",
    // sellerProfileLink: "/seller/tech-haven",
    price: 249.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
  {
    id: "3",
    name: "Handcrafted Ceramic Mug Set",
    sellerName: "Pottery Studio",
    // sellerProfileLink: "/seller/pottery-studio",
    price: 49.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
  {
    id: "4",
    name: "Organic Cotton T-Shirt",
    sellerName: "Eco Apparel",
    // sellerProfileLink: "/seller/eco-apparel",
    price: 34.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
  {
    id: "5",
    name: "Smart Home Security Camera",
    sellerName: "Tech Haven",
    // sellerProfileLink: "/seller/tech-haven",
    price: 179.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
  {
    id: "6",
    name: "Stainless Steel Water Bottle",
    sellerName: "Eco Essentials",
    // sellerProfileLink: "/seller/eco-essentials",
    price: 24.99,
    imagePath:
      "https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2582.jpg",
  },
];

export default function ProductView() {
  return (
    <div className="product-container">
      <h1 className="page-title">Featured Products</h1>
      <ProductGrid products={products} />
    </div>
  );
}
