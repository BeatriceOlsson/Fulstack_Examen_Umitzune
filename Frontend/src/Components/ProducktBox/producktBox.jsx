import { useProduktFetch } from "../../Hooks/useProductFetch";
import InnerProducktBox from "../SmallerComponents/InnerProducktBox/innerProducktBox";
import "./producktBox.css";

function ProducktBox({ limit = null, columns = 6, selectedCategory = null }) {
  const { products, error, loading } = useProduktFetch();
  let productList = [...products];

  if (loading) return <p>Loading ...</p>;
  if (error) return <p>Ett fel uppstog. Error: ${error}.</p>;

  if (limit !== null) {
    productList = productList.slice(0, limit);
  }

  if (selectedCategory !== null) {
    productList = productList.filter(
      (product) => product.categoryId === selectedCategory,
    );
  }

  const columnClass = columns === 3 ? "columns-3" : "columns-6";

  return (
    <div className={`productBox-utter ${columnClass}`}>
      {productList.map((product) => (
        <InnerProducktBox key={product._id} product={product} />
      ))}
    </div>
  );
}

export default ProducktBox;
