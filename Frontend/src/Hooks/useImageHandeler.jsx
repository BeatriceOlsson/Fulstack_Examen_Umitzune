import { useState } from "react";

export default function useImageHandeler(images = [], initsialIndex = 0) {
  const [currentImage, setCurrentImage] = useState(initsialIndex);

  const jumpToImage = (index) => {
    if (index >= 0 && index < images.length) {
      setCurrentImage(index);
    }
  };

  const nextImage = () => {
    if (images.length === 0) return;
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const priviesImage = () => {
    if (images.length === 0) return;
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return {
    currentImage: images[currentImage] || null,
    currentIndex: currentImage,
    jumpToImage,
    nextImage,
    priviesImage,
  };
}
