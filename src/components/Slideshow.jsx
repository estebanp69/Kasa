import { useState } from "react";
import "../styles/Slideshow.scss";

function Slideshow({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalPictures = pictures.length;

  const previousSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalPictures - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === totalPictures - 1 ? 0 : prevIndex + 1
    );
  };

  if (totalPictures === 0) {
    return null;
  }

  return (
    <div className="slideshow">
      <img
        className="slideshow__image"
        src={pictures[currentIndex]}
        alt={`Photo ${currentIndex + 1}`}
      />

      {totalPictures > 1 && (
        <>
          <button
            className="slideshow__arrow slideshow__arrow--left"
            onClick={previousSlide}
            aria-label="Image précédente"
          >
            &#10094;
          </button>

          <button
            className="slideshow__arrow slideshow__arrow--right"
            onClick={nextSlide}
            aria-label="Image suivante"
          >
            &#10095;
          </button>

          <span className="slideshow__counter">
            {currentIndex + 1}/{totalPictures}
          </span>
        </>
      )}
    </div>
  );
}

export default Slideshow;