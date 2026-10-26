import { useContext } from "react";
import { ShoppingCartContext } from "../Context/shopingCartContext";

export function useShoppingCartProvider() {
  const context = useContext(ShoppingCartContext);

  return context;
}
