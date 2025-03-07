import { useState } from "react";
import shoppingCart from "../assets/shopping-cart.png";

export default function Header() {
  const [selected, setSelected] = useState("categories");

  return (
    <div className="header-container">
      <header>
        {/* logo */}
        <h1>Sahaaya</h1>
        <nav className="navbar">
          <ul>
            <li
              onClick={() => {
                setSelected("categories");
              }}
            >
              {" "}
              <a href="#categories-section">
                Categories {selected === "categories" ? <hr /> : <></>}
              </a>
            </li>
            <li
              onClick={() => {
                setSelected("offers");
              }}
            >
              <a href="#offers-section">
                Offers {selected === "offers" ? <hr /> : <></>}
              </a>
            </li>
            <li
              onClick={() => {
                setSelected("seller-stories");
              }}
            >
              <a href="#seller-stories-section">
                Seller Stories {selected === "seller-stories" ? <hr /> : <></>}
              </a>
            </li>
          </ul>
        </nav>
        <div className="signin-div">
          <button className="signin-btn">Sign In</button>
          <img src={shoppingCart} alt="" />
        </div>
      </header>
    </div>
  );
}
