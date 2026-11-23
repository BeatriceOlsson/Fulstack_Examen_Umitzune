import { useParams } from "react-router-dom";
import { useProduktFetch } from "../Hooks/useProductFetch";
import { ImageProduct } from "../Components/ImageProduct/imageProduct";
import "./productDitail.css";
import { NumberOfProduct } from "../Components/SmallerComponents/NumberOfProduct/numberOfProduct";

function ProducktDitail() {
  const { id } = useParams();
  const { products, loading, error } = useProduktFetch();

  if (loading) {
    return <h2>Laddar...</h2>;
  }

  if (error) {
    return <h2>Fel uppstog och produkt kunde inte hittas.</h2>;
  }

  const product = products.find((p) => p._id === id);

  if (!product) {
    return <h2>Produkt hittades inte.</h2>;
  }

  const images = (product.images ?? []).map((image) =>
    image.startsWith("data:") ? image : `data:image/png;base64,${image}`,
  );

  return (
    <div className="productBigBox">
      <div className="imageBigBox">
        <ImageProduct images={images} />
      </div>
      <div className="productInfoBox">
        <h2>{product.title}</h2>
        <h2>Pris: {product.price} kr</h2>
        <div>
          <NumberOfProduct _id={id} />
        </div>
        <h3>Produkt beskrivning</h3>
        <div className="productDetails">
          <p>{product.specifications}</p>
          <ul>
            {product?.productInformation?.map((text, index) => (
              <li key={index}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProducktDitail;
