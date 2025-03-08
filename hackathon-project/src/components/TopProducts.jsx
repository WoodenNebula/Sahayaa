export default function SellerStories() {
  return (
    <section id="seller-stories-section" className="seller-stories">
      <div className="story-description extra-top-margin">
        <h2>This Month's Featured Product</h2>
        <p class="extra-bottom-margin">
          Each month, we select a product based on the quantity sold and the
          reviews given by our valued customers. This month, on the same basis,
          we have chosen Mr. Ramesh Barahi's peace paintings as the product of
          the month. Click the below button to buy the product or scroll down to
          read Mr. Barahi's story.
        </p>
      </div>
      <div className="story-article">
        <div className="left-container">
          <h3>Paintings of Peace</h3>
          <p>
            These beautiful paintings are sources of escape for Mr. Barahi, but
            they can be yours now for a reasonable price. Support Mr. Barahi
            create an income for him and help us support more such talents.
          </p>
          <p className="price">Rs. 1599</p>
          <button className="buy-now-btn">Buy Now</button>
        </div>
        <div className="right-container">
          <img
            className="product-img"
            src="https://english.onlinekhabar.com/wp-content/uploads/2020/01/185A2607.jpg"
            alt="Image of a handwoven thaili"
          />
        </div>
      </div>
    </section>
  );
}
