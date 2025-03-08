import logo from "../assets/sahaaya-logo.png";
import Auth from "./Auth";

export default function Header(props) {
  return (
    <div className="header-container">
      <header id="header-el">
        <a onClick={() => props.handleClick("landing")}>
          <img src={logo} alt="Shahaaya logo" className="logo" />
        </a>
        <nav className="navbar">
          <ul>
            <li>
              <a onClick={() => props.handleClick("about")}>About us</a>
            </li>
            <li>
              <a href="#seller-stories-section">Stories</a>
            </li>
            <li>
              {/* <a href="/products.html">Products</a> */}
              <a onClick={() => props.handleClick("products")}>Products</a>
            </li>
            <li>
              <a target="_blank" href="/contact.html">
                Contact us
              </a>
            </li>
          </ul>
        </nav>
        <div className="signin-btn">
          {/* <div className="signin-btn"> */}
          {Auth()}
          {/* <div/> */}
          {/* Sign In */}
        </div>
      </header>
    </div>
  );
}

// function handleLogin() {}
