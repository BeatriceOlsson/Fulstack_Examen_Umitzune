import "./innerProducktBox.css";
import { Link } from "react-router-dom";

function InnerProducktBox({ product }) {
  const categoryParam = encodeURIComponent(product.category);
  const productPara = encodeURIComponent(product.title);

  return (
    <>
      <Link to={`/category/${categoryParam}/${productPara}`}>
        <li key={product.id} className="productBox-inner">
          <img src={product.images} alt="Produckt image" />
          <h2>{product.title}</h2>
          <h3>{product.price} kr</h3>
        </li>
      </Link>
    </>
  );
}

export default InnerProducktBox;
