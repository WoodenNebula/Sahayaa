import ProductGrid from "./ProductGrid";
import "../styles/productCard.css";
import Footer from "./Footer";
import data from "../data";

export default function ProductView() {
  return (
    <div>
      <div className="product-container">
        <h2 className="page-title">Handcrafted With Heart</h2>
        <ProductGrid products={data} />
      </div>
      <Footer />
    </div>
  );
}
