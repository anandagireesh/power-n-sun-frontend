"use client";

import { useCart } from "../../../context/CartContext";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
};

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        alignItems: "flex-start",
        maxWidth: "1100px",
        margin: "auto",
      }}
    >
      {/* Left: Product image */}
      <div style={{ flex: "1", textAlign: "center" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            maxWidth: "100%",
            maxHeight: "400px",
            border: "1px solid #eee",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* Right: Details */}
      <div style={{ flex: "2" }}>
        <h1 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
          {product.name}
        </h1>
        <p style={{ color: "#555", marginBottom: "16px" }}>
          {product.description}
        </p>

        {/* Price */}
        <div style={{ marginBottom: "20px" }}>
          <span
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#28a745",
              marginRight: "12px",
            }}
          >
            ${product.price}
          </span>
          {/* Optional old price + discount % */}
          <span
            style={{
              textDecoration: "line-through",
              color: "#888",
              marginRight: "10px",
            }}
          >
            ${(Number(product.price) + 50).toFixed(2)}
          </span>
          <span
            style={{
              color: "red",
              fontWeight: "bold",
            }}
          >
            10% OFF
          </span>
        </div>

        {/* Quantity Selector */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <span style={{ marginRight: "10px", fontWeight: "bold" }}>Quantity:</span>
          <button
            onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
            style={{
              padding: "6px 12px",
              background: "#eee",
              border: "1px solid #ccc",
              cursor: "pointer",
            }}
          >
            -
          </button>
          <span style={{ margin: "0 12px", fontSize: "1rem" }}>{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            style={{
              padding: "6px 12px",
              background: "#eee",
              border: "1px solid #ccc",
              cursor: "pointer",
            }}
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          style={{
            background: "#007bff",
            color: "white",
            padding: "12px 20px",
            borderRadius: "5px",
            border: "none",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}