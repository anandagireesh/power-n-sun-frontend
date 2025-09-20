"use client";

import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const shipping = cart.length > 0 ? 150 : 0;
  const discount = subtotal * 0.15;
  const tax = (subtotal - discount) * 0.088;
  const total = subtotal + shipping - discount + tax;

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock Order ID
    const orderId = "PN" + Math.floor(Math.random() * 1000000);
    clearCart();
    router.push(`/order-confirmation?orderId=${orderId}&total=${total.toFixed(2)}`);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        maxWidth: "1200px",
        margin: "auto",
        alignItems: "flex-start",
      }}
    >
      {/* Left Side: Form */}
      <form onSubmit={handleSubmit} style={{ flex: 2 }}>
        <h1>Checkout</h1>
        
        <h3>Shipping Information</h3>
        <input required type="text" placeholder="Full Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={inputStyle}/>
        <input required type="email" placeholder="Email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={inputStyle}/>
        <input required type="text" placeholder="Street Address"
          value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
          style={inputStyle}/>

        <div style={{ display: "flex", gap: "10px" }}>
          <input required type="text" placeholder="City"
            value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
            style={{ ...inputStyle, flex: 1 }}/>
          <input required type="text" placeholder="ZIP"
            value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })}
            style={{ ...inputStyle, flex: 1 }}/>
        </div>

        <h3 style={{ marginTop: "20px" }}>Payment Method</h3>
        <input required type="text" placeholder="Card Number"
          value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
          style={inputStyle}/>
        <div style={{ display: "flex", gap: "10px" }}>
          <input required type="text" placeholder="MM/YY"
            value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })}
            style={{ ...inputStyle, flex: 1 }}/>
          <input required type="text" placeholder="CVC"
            value={form.cvc} onChange={(e) => setForm({ ...form, cvc: e.target.value })}
            style={{ ...inputStyle, flex: 1 }}/>
        </div>

        <button type="submit" style={buttonStyle}>✅ Place Order</button>
      </form>

      {/* Right Side: Order Summary */}
      <div style={summaryBox}>
        <h3>Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id} style={summaryRow}>
            <span>{item.name} × {item.quantity}</span>
            <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr/>
        <div style={summaryRow}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
        <div style={summaryRow}><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
        <div style={{ ...summaryRow, color: "green" }}><span>Discount</span><span>- ${discount.toFixed(2)}</span></div>
        <div style={summaryRow}><span>Tax</span><span>${tax.toFixed(2)}</span></div>
        <hr/>
        <div style={{ ...summaryRow, fontWeight: "bold", fontSize: "1.2rem" }}>
          <span>Total</span><span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  marginBottom: "12px",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const buttonStyle: React.CSSProperties = {
  marginTop: "20px",
  width: "100%",
  background: "#007bff",
  color: "white",
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  fontSize: "1rem",
  cursor: "pointer",
};

const summaryBox: React.CSSProperties = {
  flex: 1,
  border: "1px solid #eee",
  borderRadius: "8px",
  padding: "20px",
  background: "white",
};

const summaryRow: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
};