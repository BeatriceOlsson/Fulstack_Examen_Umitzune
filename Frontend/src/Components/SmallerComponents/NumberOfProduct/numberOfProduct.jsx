import { useState } from "react";
import { useShoppingCartProvider } from "../../../Hooks/useShoppingCartHook";
import "./numberOfProduct.css";

export function NumberOfProduct({ _id }) {
  const { setQuantity, shoppingCart } = useShoppingCartProvider();
  const [number, setNumber] = useState(() => {
    const existingNumber = shoppingCart.find((p) => p._id === _id);
    return existingNumber?.quantity ?? 1;
  });

  console.log("Product id: ", _id, "Quantity: ", number);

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
          setQuantity(_id, number);
        }}
      >
        Lägg till i kundvagn
      </button>
    </div>
  );
}
