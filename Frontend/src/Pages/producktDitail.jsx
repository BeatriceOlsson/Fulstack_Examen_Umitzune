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

  const product = products.find((p) => p.id === Number(id));

  return (
    <div className="productBigBox">
      <div className="imageBigBox">
        <ImageProduct images={product.images} />
      </div>
      <div className="productInfoBox">
        <h2>{product.title}</h2>
        <h2>Pris: {product.price} kr</h2>
        <div>
          <NumberOfProduct item={id} />
        </div>
        <h3>Produkt beskrivning</h3>
        <p>{product.description}</p>
        <div className="productDetails">
          <p>
            {product.specifications} Dummy datta då det inte fins någon av denna
            datan i domu api. Each coaster is 100% handmade with Epoxy Resin and
            can withstand the heat from regular cups for your tea or coffee.
          </p>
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
