import shoppingCart from "../assets/shopping-cart.png";
import logo from "../assets/sahaaya-logo.png";

export default function Header() {
  return (
    <div className="header-container">
      <header>
        <a href="#hero-section">
          <img src={logo} alt="Shahaaya logo" className="logo" />
        </a>
        <nav className="navbar">
          <ul>
            <li>
              <a href="#seller-stories-section">Seller Stories</a>
            </li>
            <li>
              <a href="#top-products-section">Top Products</a>
            </li>
            <li>
              <a href="/about.html">About us</a>
            </li>
            <li>
              <a href="/contact.html">Contact us</a>
            </li>
          </ul>
        </nav>
        <div className="signin-div">
          <a href="/authenticate.html" className="signin-btn">
            Sign In
          </a>
          <img src={shoppingCart} alt="" />
        </div>
      </header>
    </div>
  );
}
