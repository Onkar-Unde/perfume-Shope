import React from "react";
import "./Style/Banner.css";
import banner1 from "./images/banner1.jpg";
import banner2 from "./images/banner2.jpg";
import banner3 from "./images/banner3.jpg";

// Change the names and photos to match your store
const tiles = [
  { image: banner1, label: "New arrivals", size: "tall" },
  { image: banner2, label: "Everyday wear", size: "small" },
  { image: banner3, label: "Bestsellers", size: "small" },
];

function Banner({ onShop }) {
  return (
    <section className="hero">
      <div className="hero-intro">
        <h1>Wear what feels like you.</h1>
        <p>Fresh styles for work, weekends and everything in between.</p>
        <button className="hero-btn" onClick={() => onShop?.("All")}>
          Shop now
        </button>
      </div>

      {tiles.map((tile) => (
        <button
          key={tile.label}
          className={`hero-tile hero-tile-${tile.size}`}
          onClick={() => onShop?.(tile.label)}
        >
          <img src={tile.image} alt="" />
          <span>{tile.label}</span>
        </button>
      ))}
    </section>
  );
}

export default Banner;