import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "./cartUtils";
import "./Style/ProductCard.css";

// Built-in placeholder, so it works without any external site
const FALLBACK =
  "data:image/svg+xml," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 5"><rect width="4" height="5" fill="#eceefd"/></svg>');

function ProductCard({ product }) {
  const navigate = useNavigate();
  const handleAdd = () => {
    addToCart(product);
    navigate("/cart");
  };
  const name = product?.name || "No product name";
  const [first, second] = product?.images || [];
  const price =
    product?.price != null && product.price !== ""
      ? `₹${Number(product.price).toLocaleString("en-IN")}`
      : "Price not available";

  const useFallback = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK;
  };

  return (
    <article className="product-card">
      <div className={`product-media ${second ? "has-second" : ""}`}>
        <img src={first || FALLBACK} alt={name} onError={useFallback} loading="lazy" />
        {second && <img className="second" src={second} alt="" onError={useFallback} loading="lazy" />}
      </div>

      <div className="product-info">
        <h3>
          <Link to={`/product/${product?._id}`}>{name}</Link>
        </h3>
        <p className="description">{product?.description}</p>
        <p className="price">{price}</p>
        <button className="add-to-cart" onClick={handleAdd}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;