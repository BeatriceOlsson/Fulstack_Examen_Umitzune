import useImageHandeler from "../../Hooks/useImageHandeler";
import "./imageProduct.css";

export function ImageProduct({ images = [] }) {
  const {
    currentImage,
    currentIndex,
    jumpToImage,
    nextImage,
    priviesImage,
  } = useImageHandeler(images);

  if (!images?.length || !currentImage) {
    return (
      <div className="imgProduct">
        <img src="/il_1588xN.6850263878_jxnn.jpg" alt="Bild saknas" />
      </div>
    );
  }

  return (
    <div className="imgProduct">
      <div className="imageBigBox">
        <div className="imageSmallBox">
          <button onClick={priviesImage}>
            <img src="/privius.png" alt="Privies image" />
          </button>
          <img src={currentImage} className="mainImage" alt="Produkt" />
          <button onClick={nextImage}>
            <img src="/next.png" alt="Next image" />
          </button>
        </div>
      </div>
      <div className="allImagesSmallBox">
        {images.map((imageURL, index) => {
          return (
            <button
              key={`${imageURL}-${index}`}
              type="button"
              className={`thumbnailButton${index === currentIndex ? " isActive" : ""}`}
              onClick={() => jumpToImage(index)}
              aria-label={`Visa produktbild ${index + 1}`}
              aria-pressed={index === currentIndex}
            >
              <img src={imageURL} className="smallImage" alt="" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
