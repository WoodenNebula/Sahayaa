export function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.imagePath || "/placeholder.svg"} alt={product.name} className="product-image" />
      </div>
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <a className="seller-name">{product.sellerName}</a>
        <div className="product-footer">
          <p className="product-price">${product.price.toFixed(2)}</p>
          <a href={`/product/${product.id}`} className="buy-button">
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}
