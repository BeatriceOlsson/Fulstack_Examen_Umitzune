import { useContext } from "react";
import { ProductContext } from "../Context/produktFetchContext";

export const useProduktFetch = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("Kunde inte visa produkter.");
  }

  return context;
};
