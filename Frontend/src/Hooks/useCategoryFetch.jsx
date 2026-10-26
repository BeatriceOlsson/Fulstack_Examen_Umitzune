import { useEffect, useState } from "react";

const useCategoryFetch = () => {
  const [categorys, setCategorys] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategorys() {
      try {
        const respons = await fetch(
          "https://dummyjson.com/products/category-list",
        );

        if (!respons.ok) {
          throw new Error("Error, respons from network: " + respons.statusText);
        }

        const data = await respons.json();
        setCategorys(data);
      } catch (error) {
        setError(error.message);
        console.error("Error status: " + error);
      }
    }
    fetchCategorys();
  }, []);
  return { categorys, error };
};

export default useCategoryFetch;
