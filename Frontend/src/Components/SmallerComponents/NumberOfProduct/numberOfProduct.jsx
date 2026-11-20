import { useState } from "react";
import { useShoppingCartProvider } from "../../../Hooks/useShoppingCartHook";
import "./numberOfProduct.css";

export function NumberOfProduct({ item }) {
  const { setQuantity, shoppingCart } = useShoppingCartProvider();
  const [number, setNumber] = useState(() => {
    const existingNumber = shoppingCart.find((p) => p.id === item.id);
    return existingNumber?.quantity ?? 1;
  });

  return (
    <div className="addToCartBox">
      <div className="addProductBox">
        <button
          className="productButton"
          onClick={() => setNumber(Math.max(0, number - 1))}
        >
          -
        </button>
        <h3>{number}</h3>
        <button className="productButton" onClick={() => setNumber(number + 1)}>
          +
        </button>
      </div>
      <button
        className="productButton"
        onClick={() => {
          setQuantity(item, number);
        }}
      >
        Lägg till i kundvagn
      </button>
    </div>
  );
}
