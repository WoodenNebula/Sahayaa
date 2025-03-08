export default function Hero(props) {
  return (
    <section id="hero-section" className="hero">
      <div className="title">
        <h1>Where Hope Meets Market</h1>
      </div>
      <div className="about-section">
        <p>
          At Sahaaya, we are dedicated to empowering marginalized communities by
          promoting and elevating their locally produced goods. Our mission is
          to bridge the gap between skilled artisans and a broader market,
          ensuring that their craftsmanship gains the recognition and value it
          deserves.
        </p>
        <button
          className="explore-btn"
          onClick={() => props.handleClick("products")}
        >
          Explore Products
        </button>
      </div>
    </section>
  );
}
