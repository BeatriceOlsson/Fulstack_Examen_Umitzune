import { useState } from "react";
import "./header.css";
import useCategoryFetch from "../../Hooks/useCategoryFetch";
import useDropDown from "../../Hooks/useDropDown";

function Header() {
  const { dropDown, desktopRef, mobileRef, openClows, closeDropDown } =
    useDropDown();
  const { categorys, error } = useCategoryFetch();
  const [mobileMenyOpen, setMobileMenyOpen] = useState(false);

  const itemInCart = 1;

  const openClowsMobileMeny = () => {
    setMobileMenyOpen(!mobileMenyOpen);
  };

  if (error) return <p>Fel uppstog vid ladning</p>;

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
        <div className="navigation-wrap" ref={desktopRef}>
          <ul>
            <li>
              <a href="/">Hem</a>
            </li>
            <li className="nav-produckt">
              <button className="dropdown-button" onClick={openClows}>
                Kategori
                {dropDown === false ? (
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
              </button>
              {/*Slice skall tas bort när riktig data hämtas */}
              {dropDown && (
                <ul className="droppDown-meny-desk">
                  {categorys.slice(0, 10).map((kat) => (
                    <li key={kat}>
                      <a href="{`/category/${kat}´}" onClick={closeDropDown}>
                        {kat}
                      </a>
                    </li>
                  ))}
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
              <a href="/länkar">Länkar</a>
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

        {/*Meny för mobile */}
        <div className="mobile-nav-wrap" ref={mobileRef}>
          <button className="mobile-hamburger" onClick={openClowsMobileMeny}>
            <img src="/src/assets/hamburger.png" alt="" />
          </button>
          <div
            className={`mobile-nav-popup-mobile ${mobileMenyOpen ? "is-open" : ""}`}
          >
            <ul>
              <li>
                <a href="/">Hem</a>
              </li>
              <li className="nav-produckt">
                <button className="dropdown-button" onClick={openClows}>
                  Kategori
                  {dropDown === false ? (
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
                </button>
                {/*Slice skall tas bort när riktig data hämtas */}
                {dropDown && (
                  <ul className="droppDown-meny-mobile">
                    {categorys.slice(0, 10).map((kat) => (
                      <li key={kat}>
                        <a href="{`/category/${kat}´}" onClick={closeDropDown}>
                          {kat}
                        </a>
                      </li>
                    ))}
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
                <a href="/länkar">Länkar</a>
              </li>
              <li>
                <button
                  className="bottom-clows-meny"
                  onClick={openClowsMobileMeny}
                >
                  <img src="/src/assets/cross.png" alt="Clows meny" />
                </button>
              </li>
            </ul>
          </div>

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
        </div>
      </nav>
    </header>
  );
}

export default Header;
