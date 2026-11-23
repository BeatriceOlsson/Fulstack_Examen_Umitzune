import { useEffect, useState } from "react";
import { ProductContext } from "../Context/produktFetchContext";
import CommunicateBackend from "../backendCommunication";

const ProductFetchProvider = ({ children }) => {
  const [products, setProducks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const respons = await CommunicateBackend({ url: "/api/products" });

        setProducks(respons);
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
