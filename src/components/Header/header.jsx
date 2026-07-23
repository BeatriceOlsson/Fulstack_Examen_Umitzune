import { useState } from "react";
import "./header.css";

function Header() {
  const [droppDown, setDroppDown] = useState(false);
  const itemInCart = 9;
  const openClowsDrop = () => {
    setDroppDown(!droppDown);
  };

  return (
    <header>
      <div className="header-img">
        <img
          src="/src/assets/dragon.png"
          alt="Umi profilbild"
          className="header-image"
        />
      </div>
      <nav>
        <div className="navigation-wrap">
          <ul>
            <li>
              <a href="/">Hem</a>
            </li>
            <li className="nav-produckt">
              <button className="dropdown-button" onClick={openClowsDrop}>
                Produkter
              </button>
              {droppDown === false ? (
                <img
                  className="nave-arow"
                  src="/src/assets/droppDown.png"
                  alt="drop down of products"
                />
              ) : (
                <img
                  className="nave-arow"
                  src="/src/assets/backUpp.png"
                  alt="back upp of produckt"
                />
              )}
              {droppDown && (
                <ul className="droppDown-meny">
                  <li>
                    <a href="">Keachain</a>
                  </li>
                  <li>
                    <a href="">Resin</a>
                  </li>
                  <li>
                    <a href="">Prints</a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <a href="/eventt">Event</a>
            </li>
            <li>
              <a href="/ommig">Om mig</a>
            </li>
            <li>
              <button
                className="shoping-cart-button"
                onClick={() =>
                  console.log(
                    "Test för att kolla funtion samt antal produkter: " +
                      itemInCart,
                  )
                }
              >
                <img src="/src/assets/shopping-cart.png" alt="" />
                {itemInCart > 0 && (
                  <span className="cart-counter">{itemInCart}</span>
                )}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
