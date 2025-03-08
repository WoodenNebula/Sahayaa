import ProductGrid from "./ProductGrid";
import "../styles/productCard.css";
import data from "../data";

export default function ProductView() {
  return (
    <div className="product-container">
      <h1 className="page-title">Featured Products</h1>
      <ProductGrid products={data} />
    </div>
  );
}
