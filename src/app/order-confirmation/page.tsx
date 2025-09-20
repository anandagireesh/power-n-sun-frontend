"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function OrderConfirmationPage() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const total = params.get("total");

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto", textAlign: "center" }}>
      <h1>🎉 Thank You for Your Order!</h1>
      <p style={{ fontSize: "1.1rem", marginTop: "10px" }}>
        Your order <strong>{orderId}</strong> has been placed successfully.
      </p>
      <p style={{ fontSize: "1.1rem", marginTop: "10px" }}>
        Order Total: <strong>${total}</strong>
      </p>

      <div style={{ marginTop: "30px" }}>
        <Link
          href="/"
          style={{
            background: "#007bff",
            color: "white",
            padding: "12px 20px",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "1rem",
            marginRight: "10px",
          }}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}