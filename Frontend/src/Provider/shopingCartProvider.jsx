import { useCallback, useEffect, useState } from "react";
import { ShoppingCartContext } from "../Context/shopingCartContext";

export function ShoppingCartProvider({ children }) {
  const [shoppingCart, setShoppingCart] = useState([]);

  const setQuantity = useCallback((item, number) => {
    setShoppingCart((prevState) => {
      if (number <= 0) {
        return prevState.filter((p) => p.id !== item.id);
      }

      const product = prevState.find((p) => p.id === item.id);

      if (product) {
        return prevState.map((p) =>
          p.id === item.id ? { ...p, quantity: number } : p,
        );
      }

      return [...prevState, { ...item, quantity: number }];
    });
  }, []);

  const removeItem = useCallback((item) => {
    setShoppingCart((prevState) => {
      return prevState.filter((p) => p.id !== item.id);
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
