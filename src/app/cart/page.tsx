"use client";

import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();
  const router = useRouter();

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const shipping = cart.length > 0 ? 150 : 0;
  const tax = (subtotal) * 0.088;
  const total = subtotal + shipping + tax;

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        padding: "30px",
        maxWidth: "1200px",
        margin: "auto",
      }}
    >
      {/* Left: Cart Items */}
      <div style={{ flex: 2 }}>
        <h1 style={{ marginBottom: "20px" }}>Shopping Cart</h1>
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div
            style={{
              border: "1px solid #eee",
              borderRadius: "8px",
              overflow: "hidden",
              background: "white",
            }}
          >
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                {/* Product info */}
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "6px",
                      border: "1px solid #ddd",
                    }}
                  />
                  <div>
                    <h4 style={{ margin: 0, fontSize: "1rem" }}>{item.name}</h4>
                    <p style={{ margin: "4px 0", fontSize: "0.9rem", color: "#777" }}>
                      Brand: {item.brand || "N/A"}
                    </p>

                    {/* Qty Controls – extend CartContext later */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span>Quantity:</span>
                      <span>{item.quantity}</span>
                    </div>
                  </div>
                </div>

                {/* Price & remove */}
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      margin: 0,
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                    }}
                  >
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                  <button
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "red",
                      cursor: "pointer",
                      marginTop: "6px",
                    }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: "20px" }}>
          <a
            href="/"
            style={{ color: "#007bff", textDecoration: "none", fontSize: "0.9rem" }}
          >
            ← Continue Shopping
          </a>
        </div>
      </div>

      {/* Right: Order Summary */}
      <div
        style={{
          flex: 1,
          border: "1px solid #eee",
          borderRadius: "8px",
          padding: "20px",
          height: "fit-content",
          background: "white",
        }}
      >
        <h3 style={{ marginBottom: "20px" }}>Order Summary</h3>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span>Subtotal ({cart.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <hr />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
            fontSize: "1.1rem",
            margin: "10px 0",
          }}
        >
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        {/* ✅ Checkout Button Navigates */}
        <button
          onClick={() => router.push("/checkout")}
          style={{
            width: "100%",
            background: "#007bff",
            color: "white",
            padding: "12px",
            borderRadius: "6px",
            border: "none",
            fontSize: "1rem",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}