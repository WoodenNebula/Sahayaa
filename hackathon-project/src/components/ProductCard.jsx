import { useState } from "react";
import ProductPopup from "./ProductPopup";

export default function ProductCard({ product }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.imagePath || "/placeholder.svg"}
          alt={product.name}
          className="product-image"
        />
      </div>
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <a className="seller-name">{product.seller.name}</a>
        <div className="product-footer">
          <p className="product-price">NRP {product.price}</p>
          <a onClick={() => setIsOpen(true)} className="view-button">
            View Details
            {/* <p className="product-price">NPR {product.price}</p> */}
            {/* <a href={`/product/${product.id}`} className="buy-button">
            Buy Now */}
          </a>

          {isOpen && (
            <ProductPopup {...product} onClose={() => setIsOpen(false)} />
          )}
        </div>
      </div>
    </div>
  );
}
