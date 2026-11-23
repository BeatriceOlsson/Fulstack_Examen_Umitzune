import { useCallback, useEffect, useState } from "react";
import { ShoppingCartContext } from "../Context/shopingCartContext";

export function ShoppingCartProvider({ children }) {
  const [shoppingCart, setShoppingCart] = useState([]);

  const setQuantity = useCallback((_id, number) => {
    if (_id == null) {
      console.error("Kan inte uppdatera varukorgen: produkten saknar id.", _id);
      return;
    }
    const productId = String(_id);

    setShoppingCart((prevState) => {
      if (number <= 0) {
        return prevState.filter((p) => p._id !== productId);
      }

      const product = prevState.find((p) => p._id === productId);

      if (product) {
        return prevState.map((p) =>
          p._id === _id ? { ...p, quantity: number } : p,
        );
      }

      return [...prevState, { _id: productId, quantity: number }];
    });
  }, []);

  const removeItem = useCallback((_id) => {
    setShoppingCart((prevState) => {
      return prevState.filter((p) => p._id !== _id);
    });
  }, []);

  useEffect(() => {
    console.log("Shopping cart updated:", shoppingCart);
  }, [shoppingCart]);

  const data = {
    shoppingCart,
    setQuantity,
    removeItem,
  };

  return (
    <ShoppingCartContext.Provider value={data}>
      {children}
    </ShoppingCartContext.Provider>
  );
}
