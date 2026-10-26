import { useState } from "react";

export default function useImageHandeler(images = [], initsialIndex = 0) {
  const [currentImage, setCurrentImage] = useState(initsialIndex);

  const jumpToImage = (index) => {
    if (index >= 0 && index < images.length) {
      setCurrentImage(index);
    }
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const priviesImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return {
    currentImage: images[currentImage] || null,
    jumpToImage,
    nextImage,
    priviesImage,
  };
}
