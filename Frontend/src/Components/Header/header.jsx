import { useContext, useState } from "react";
import "./header.css";
import useCategoryFetch from "../../Hooks/useCategoryFetch";
import useDropDown from "../../Hooks/useDropDown";
import { Link } from "react-router-dom";
import { ShoppingCartContext } from "../../Context/shopingCartContext";

function Header() {
  const { dropDown, desktopRef, mobileRef, openClows, closeDropDown } =
    useDropDown();
  const { totalItem } = useContext(ShoppingCartContext);
  const { categorys, error } = useCategoryFetch();
  const [mobileMenyOpen, setMobileMenyOpen] = useState(false);

  const openClowsMobileMeny = () => {
    setMobileMenyOpen(!mobileMenyOpen);
  };

  if (error) return <p>Fel uppstog vid ladning</p>;

  return (
    <header>
      <div className="header-img">
        <Link to={`/`}>
          <img
            src="/umitzuneProfile.png"
            alt="Umi profilbild"
            className="header-image"
          />
        </Link>
      </div>
      <nav>
        <div className="navigation-wrap" ref={desktopRef}>
          <ul>
            <li>
              <Link to={"/"}>Hem</Link>
            </li>
            <li className="nav-produckt">
              <button className="dropdown-button" onClick={openClows}>
                Kategori
                {dropDown === false ? (
                  <img
                    className="nave-arow"
                    src="/droppDown.png"
                    alt="drop down of products"
                  />
                ) : (
                  <img
                    className="nave-arow"
                    src="/backUpp.png"
                    alt="back upp of produckt"
                  />
                )}
              </button>
              {/*Slice skall tas bort när riktig data hämtas */}
              {dropDown && (
                <ul className="droppDown-meny-desk">
                  {categorys.slice(0, 10).map((kat) => (
                    <li key={kat._id}>
                      <Link to={`/category/${kat._id}`} onClick={closeDropDown}>
                        {kat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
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
            <li>
              <button
                className="shoping-cart-button"
                onClick={() =>
                  console.log(
                    "Test för att kolla funtion samt antal produkter: " +
                      alert(),
                  )
                }
              >
                <img src="/shopping-cart.png" alt="" />
                {totalItem > 0 && (
                  <span className="cart-counter">{totalItem}</span>
                )}
              </button>
            </li>
          </ul>
        </div>

        {/*Meny för mobile */}
        <div className="mobile-nav-wrap" ref={mobileRef}>
          <button className="mobile-hamburger" onClick={openClowsMobileMeny}>
            <img src="/hamburger.png" alt="" />
          </button>
          <div
            className={`mobile-nav-popup-mobile ${mobileMenyOpen ? "is-open" : ""}`}
          >
            <ul>
              <li>
                <Link to={`/`}>Hem</Link>
              </li>
              <li className="nav-produckt">
                <button className="dropdown-button" onClick={openClows}>
                  Kategori
                  {dropDown === false ? (
                    <img
                      className="nave-arow"
                      src="/droppDown.png"
                      alt="drop down of products"
                    />
                  ) : (
                    <img
                      className="nave-arow"
                      src="/backUpp.png"
                      alt="back upp of produckt"
                    />
                  )}
                </button>
                {/*Slice skall tas bort när riktig data hämtas */}
                {dropDown && (
                  <ul className="droppDown-meny-mobile">
                    {categorys.slice(0, 10).map((kat) => (
                      <li key={kat._id}>
                        <Link
                          to={`/category/${kat._id}`}
                          onClick={closeDropDown}
                        >
                          {kat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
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
              <li>
                <button
                  className="bottom-clows-meny"
                  onClick={openClowsMobileMeny}
                >
                  <img src="/cross.png" alt="Clows meny" />
                </button>
              </li>
            </ul>
          </div>

          <button
            className="shoping-cart-button"
            onClick={() =>
              console.log(
                "Test för att kolla funtion samt antal produkter: " + alert(),
              )
            }
          >
            <img src="/shopping-cart.png" alt="" />
            {totalItem > 0 && <span className="cart-counter">{totalItem}</span>}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
