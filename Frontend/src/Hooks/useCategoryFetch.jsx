import { useEffect, useState } from "react";
import CommunicateBackend from "../backendCommunication";

const useCategoryFetch = () => {
  const [categorys, setCategorys] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategorys() {
      try {
        const respons = await CommunicateBackend({
          url: "/api/categories",
        });

        setCategorys(respons);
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
