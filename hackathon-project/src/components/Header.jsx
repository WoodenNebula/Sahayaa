import shoppingCart from "../assets/shopping-cart.png";
import logo from "../assets/sahaaya-logo.png";
import Auth from "./Auth";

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
        <div className="signin-btn">
          {/* <div className="signin-btn"> */}
          {Auth()}
          {/* <div/> */}
          {/* Sign In */}
        </div>
        <img src={shoppingCart} alt="" />
      </header>
    </div>
  );
}

function handleLogin() {}
