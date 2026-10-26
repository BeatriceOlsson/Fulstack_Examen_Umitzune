import useImageHandeler from "../../../Hooks/useImageHandeler";
import "./productImage.css";

function ProductImage({ product }) {
  const images = product.images || ["/il_1588xN.6850263878_jxnn.jpg"];
  const { currentImage, jumpToImage, nextImage, priviesImage } =
    useImageHandeler(images);

  return (
    <>
      <div>
        <div>
          <button onClick={() => nextImage()}>
            <img src="/next.png" alt="Nästa bild" />
          </button>
        </div>
        <div>
          <button onClick={() => priviesImage()}>
            <img src="/privius.png" alt="Föregående bild" />
          </button>
        </div>
        <img src={currentImage} alt={product.titel} />
      </div>
      {images.length > 1 && (
        <div>
          {images.map((imageUrl, index) => (
            <button key={index} onClick={() => jumpToImage(index)}>
              <img src={imageUrl} alt="" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export default ProductImage;
