import { useState, useEffect } from "react";
import "./Carousel.css";

const images = [
  "/images/pet12.avif",
  "/images/pet10.jpg",
  "/images/pet11.jpg"
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-wrapper">
      <div className="carousel-container">
        <button className="nav-btn left" onClick={() =>
          setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1)
        }>
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt="Pet"
          className="carousel-image"
        />

        <button className="nav-btn right" onClick={() =>
          setCurrentIndex((currentIndex + 1) % images.length)
        }>
          ❯
        </button>
      </div>
    </div>
  );
}

export default Carousel;
