import { useEffect, useState } from "react";
import { ProductContext } from "../Context/produktFetchContext";

const ProductFetchProvider = ({ children }) => {
  const [products, setProducks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const respons = await fetch("https://dummyjson.com/products");

        if (!respons.ok) {
          throw new Error("Error, respons from network: " + respons.statusText);
        }

        const data = await respons.json();
        setProducks(data.products);
      } catch (err) {
        setError(err.message);
        console.error("Error status: " + err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  return (
    <ProductContext.Provider value={{ products, error, loading }}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductFetchProvider;
