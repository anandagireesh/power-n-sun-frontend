// app/products/AddToCartButton.tsx
"use client";

import { useCart } from "../../context/CartContext";

export function AddToCartButton({ product }: { product: any }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() =>
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
        })
      }
      style={{
        background: "#28a745",
        color: "white",
        padding: "6px 12px",
        borderRadius: "4px",
        border: "none",
        fontSize: "0.85rem",
        cursor: "pointer",
      }}
    >
      Add to Cart
    </button>
  );
}