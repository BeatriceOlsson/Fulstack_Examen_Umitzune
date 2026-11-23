import "./innerProducktBox.css";
import { Link } from "react-router-dom";

function InnerProducktBox({ product }) {
  const categoryParam = encodeURIComponent(product.categoryId);
  const productPara = encodeURIComponent(product._id);

  return (
    <>
      <Link to={`/category/${categoryParam}/${productPara}`}>
        <li key={product._id} className="productBox-inner">
          <img
            src={
              product.images[0].startsWith("data:")
                ? product.images[0]
                : `data:image/png;base64,${product.images[0]}`
            }
            alt={product.title}
          />
          <h2>{product.title}</h2>
          <h3>{product.price} kr</h3>
        </li>
      </Link>
    </>
  );
}

export default InnerProducktBox;
