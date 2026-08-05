import "./footer.css";

function Footer() {
  return (
    <>
      <footer>
        <div className="footer-section">
          <h2>Sidor</h2>
          <ul>
            <li>
              <a href="/">Hem</a>
            </li>
            <li>
              <a href="/produkter">Produkter</a>
            </li>
            <li>
              <a href="/ommig">Om mig</a>
            </li>
            <li>
              <a href="/länkar">Länkar</a>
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

        <img
          src="/src/assets/dragon.png"
          alt="Umi profilbild"
          className="footer-image"
        />

        <div className="footer-social-section">
          <a
            href="https://www.instagram.com/umidraws/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/src/assets/instagram.png"
              alt="Instagram"
              className="footer-social-image"
            />
          </a>
          <a
            href="https://www.etsy.com/shop/umidraws"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/src/assets/etsy.png"
              alt="Etsy"
              className="footer-social-image"
            />
          </a>
        </div>
      </footer>
      <small className="footer-small">Utveckad i utbilnings syfte 2026</small>
    </>
  );
}

export default Footer;
