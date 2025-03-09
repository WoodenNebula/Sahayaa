import logo from "../assets/sahaaya-logo.png";
import Auth from "./Auth";
import searchIcon from "../assets/search.svg";
// import searchIconWhite from "../assets/search-white.svg";

export default function Header(props) {
  return (
    <>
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
                <a onClick={() => props.handleClick("contact")}>Contact us</a>
              </li>
            </ul>
          </nav>
          <div class="user-search-icons">
            <div className="search-btn">
              <img src={searchIcon} alt="search icon" />
            </div>
            <div className="signin-btn">
              {/* <div className="signin-btn"> */}
              {Auth()}
              {/* <div/> */}
              {/* Sign In */}
            </div>
          </div>
        </header>
      </div>

      {/* {props.currentPage === "landing" || props.currentPage === "products" ? (
        <div class="search-bar-container">
          <input
            id="search-input"
            type="text"
            placeholder="Search a product or story"
          />
          <button>
            <p>Search</p>
            <img src={searchIconWhite} alt="search icon" />
          </button>
        </div>
      ) : (
        <></>
      )} */}
    </>
  );
}

// function handleLogin() {}
