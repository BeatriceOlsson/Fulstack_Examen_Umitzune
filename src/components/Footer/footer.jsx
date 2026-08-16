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
              <Link to="/">Hem</Link>
            </li>
            <li>
              <Link href="/">Produkter</Link>
            </li>
            <li>
              <Link href="/">Om mig</Link>
            </li>
            <li>
              <Link href="/">Länkar</Link>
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
            src="/dragon.png"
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
            href="https://www.etsy.com/shop/umidraws"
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
