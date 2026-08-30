import useProduktFetch from "../../Hooks/useProduktFetch";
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
      (product) => product.category === selectedCategory,
    );
  }

  const columnClass = columns === 3 ? "columns-3" : "columns-6";

  return (
    <div className={`productBox-utter ${columnClass}`}>
      {productList.map((product) => (
        <li key={product.id} className="productBox-inner">
          <img src={product.images} alt="Produckt image" />
          <h2>{product.title}</h2>
          <h3>{product.price}</h3>
        </li>
      ))}
    </div>
  );
}

export default ProducktBox;
