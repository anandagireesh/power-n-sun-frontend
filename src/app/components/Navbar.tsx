// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
        backgroundColor: "black", // ✅ black nav
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Link href="/" style={{ fontWeight: "bold", fontSize: "1.2rem", color: "white", textDecoration: "none" }}>
        <img src="./Power-Sun-Logo-Png (1).webp" alt="Logo" width={130} height={60} style={{ marginRight: '10px' }} />
        {/* 🔆 PowerNSun */}
      </Link>

      <Link
        href="/cart"
        style={{ position: "relative", fontSize: "1.5rem", color: "white", textDecoration: "none" }}
      >
        🛒
        {totalItems > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-6px",
              right: "-10px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "0.75rem",
            }}
          >
            {totalItems}
          </span>
        )}
      </Link>
    </nav>
  );
}