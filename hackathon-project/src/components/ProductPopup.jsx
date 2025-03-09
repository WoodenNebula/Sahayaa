import "../styles/product-popup.css";

export default function ProductPopup({
  id,
  name,
  seller,
  price,
  imagePath,
  description,
  onClose,
}) {
  return (
    <div className="product-popup-overlay">
      <div className="product-popup-container">
        <button onClick={onClose} className="close-button" aria-label="Close">
          x
        </button>

        <div className="product-popup-grid">
          {/* Product Section - Left */}
          <div className="product-section">
            <div className="popup-product-image-container">
              <img
                src={imagePath || "/placeholder.svg?height=400&width=400"}
                alt={name}
                fill
                className="popup-product-image"
              />
            </div>
            <div className="popup-product-details">
              <h2 className="product-name">{name}</h2>
              <p className="popup-product-price">NPR. {price}</p>
              <button className="buy-now-btn" size="lg">
                Buy Now
              </button>
            </div>
          </div>

          {/* Seller Section - Right */}
          <div className="seller-section">
            <div className="seller-header">
              <div className="seller-info">
                <div className="seller-image-container">
                  <img
                    src={
                      seller.image ||
                      `/placeholder.svg?height=100&width=100&text=${seller.name.charAt(
                        0
                      )}`
                    }
                    alt={seller.name}
                    fill
                    className="seller-image"
                  />
                </div>
                <h3 className="seller-name">{seller.name}</h3>
                <p className="seller-contact">{seller.contact}</p>
              </div>
            </div>

            <div className="seller-story-container">
              <h4 className="section-title">Know The Seller</h4>
              <p className="section-text">{seller.story}</p>
            </div>

            <div className="product-description-container">
              <h4 className="section-title">Product Description</h4>
              <p className="section-text">{description}</p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
