import { useCallback, useState } from "react";
import { ShoppingCartContext } from "../Context/shopingCartContext";

export function ShoppingCartProvider({ children }) {
  const [shoppingCart, setShoppingCart] = useState({
    cartItems: [],
    totalPrice: 0,
    totalItems: 0,
  });

  const addToCart = useCallback((item) => {
    setShoppingCart((prevState) => ({
      ...prevState,
      cartItems: [...prevState.cartItems, item],
      totalPrice: prevState.totalPrice + item.price,
      totalItems: prevState.totalItems + 1,
    }));
  }, []);

  const removeFromCart = useCallback((itemId) => {
    const itemToRemove = shoppingCart.cartItems.find(
      (item) => item.id === itemId,
    );
    if (!itemToRemove) return;

    setShoppingCart((prevState) => ({
      ...prevState,
      cartItems: prevState.cartItems.filter((item) => item.id !== itemId),
      totalPrice:
        prevState.totalPrice -
        (prevState.cartItems.find((item) => item.id === itemId)?.price || 0),
      totalItems: prevState.totalItems - 1,
    }));
  }, []);

  const totalCartItems = useCallback(() => {
    return shoppingCart.cartItems([]);
  }, [shoppingCart]);

  const getTotalPrice = useCallback(() => {
    return shoppingCart.totalPrice;
  }, []);

  const nuberOfItemsInCart = useCallback(() => {
    return shoppingCart.totalItems;
  }, []);

  const data = {
    shoppingCart,
    addToCart,
    removeFromCart,
    totalCartItems,
    getTotalPrice,
    nuberOfItemsInCart,
  };

  return (
    <ShoppingCartContext.Provider value={data}>
      {children}
    </ShoppingCartContext.Provider>
  );
}
