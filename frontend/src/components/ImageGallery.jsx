import React, { useState } from "react";
import "./Style/ImageGallery.css";

function ImageGallery({ images = [] }) {
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState(null);
  const total = images.length;
  if (!total) return null;

  const index = current % total;
  const move = (step) => {
    setZoom(null);
    setCurrent((index + step + total) % total);
  };

  // Where the pointer is on the photo, as a percentage
  const point = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    return `${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`;
  };

  return (
    <div
      className="shot"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div className="shot-main">
        <button
          type="button"
          className={`shot-photo ${zoom ? "zoomed" : ""}`}
          onClick={(e) => setZoom(zoom ? null : e.detail ? point(e) : "50% 50%")}
          onPointerMove={(e) => zoom && setZoom(point(e))}
          aria-label={zoom ? "Zoom out" : "Zoom in"}
        >
          <img src={images[index]} alt={`Product ${index + 1}`} style={{ transformOrigin: zoom || "center" }} />
        </button>

        {total > 1 && (
          <>
            <button type="button" className="shot-arrow prev" onClick={() => move(-1)} aria-label="Previous photo">‹</button>
            <button type="button" className="shot-arrow next" onClick={() => move(1)} aria-label="Next photo">›</button>
            <span className="shot-count">{index + 1} / {total}</span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="shot-thumbs">
          {images.map((image, i) => (
            <button
              type="button"
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => { setZoom(null); setCurrent(i); }}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === index}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageGallery;