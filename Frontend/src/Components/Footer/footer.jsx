import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <>
      <footer>
        <div className="footer-section">
          <h2>Sidor</h2>
          <ul>
            <li>
              <Link to={"/"}>Hem</Link>
            </li>
            <li>
              <Link to={"/convent"}>Event</Link>
            </li>
            <li>
              <Link to={"/profile"}>Om mig</Link>
            </li>
            <li>
              <Link to={"/links"}>Länkar</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Konvent</h2>
          <ul>
            <li>
              <a href="">NärCon</a>
            </li>
            <li>
              <a href="">GothCon</a>
            </li>
          </ul>
        </div>

        <Link to={`/`}>
          <img
            src="/umitzuneProfile.png"
            alt="Umi profilbild"
            className="footer-image"
          />
        </Link>

        <div className="footer-social-section">
          <a
            href="https://www.instagram.com/umitzune/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/instagram.png"
              alt="Instagram"
              className="footer-social-image"
            />
          </a>
          <a
            href="https://umitzune.etsy.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/etsy.png" alt="Etsy" className="footer-social-image" />
          </a>
        </div>
      </footer>
      <small className="footer-small">Utveckad i utbilnings syfte 2026</small>
    </>
  );
}

export default Footer;
