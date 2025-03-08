import logo from "../assets/sahaaya-logo.png";
import fbLogo from "../assets/facebook-icon.png";
import igLogo from "../assets/instagram-logo.png";
import xLogo from "../assets/x-icon.png";

export default function Footer() {
  return (
    <footer>
      <div className="footer-info">
        <div className="logo-social">
          <img src={logo} className="footer-logo" alt="Sahaaya logo" />
          <div className="socials">
            <img className="social-logo" src={fbLogo} alt="facebook logo" />
            <img className="social-logo" src={igLogo} alt="facebook logo" />
            <img className="social-logo" src={xLogo} alt="facebook logo" />
          </div>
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
        </div>
        <div className="subscribe">
          <h3>Subscribe to Our Stories</h3>
          <p>Get to know our sellers through their inspiring stories.</p>
          <div className="subscribe-input">
            <input type="email" placeholder="johndoe@example.com" />
            <button onClick="submit">Submit</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
