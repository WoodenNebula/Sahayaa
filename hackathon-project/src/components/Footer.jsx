import logo from "../assets/sahaaya-logo.png";

export default function Footer() {
  return (
    <footer>
      <div className="footer-info">
        <div className="logo-social">
          <img src={logo} className="footer-logo" alt="Sahaaya logo" />
        </div>
        <div className="links">
          <ul>
            <li>
              <a href="#header-el">Home</a>
            </li>
            <li>
              <a href="about.html">About us</a>
            </li>
            <li>
              <a href="#header-el">Stories</a>
            </li>
            <li>
              <a href="contact.html">Contact us</a>
            </li>
          </ul>
          <div className="subscribe">
            <h3>Subscribe to Our Stories</h3>
            <p>Get to know our sellers with their inspiring stories.</p>
            <input type="email" />
          </div>
        </div>
      </div>
    </footer>
  );
}
