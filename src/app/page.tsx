"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AddToCartButton } from "./products/AddToCartButton";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category?: { name: string };
  brand?: { name: string };
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Fetch products from Laravel API
  useEffect(() => {
    async function load() {
      const res = await fetch("http://localhost:8000/api/products");
      const data = await res.json();
      setProducts(data.data);
      setFiltered(data.data);
    }
    load();
  }, []);

  // Filtering logic
  useEffect(() => {
    let result = products;

    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.includes(p.category?.name || "")
      );
    }

    if (selectedBrands.length > 0) {
      result = result.filter((p) =>
        selectedBrands.includes(p.brand?.name || "")
      );
    }

    setFiltered(result);
  }, [selectedCategories, selectedBrands, products]);

  // Unique categories & brands
  const categories = [...new Set(products.map((p) => p.category?.name))];
  const brands = [...new Set(products.map((p) => p.brand?.name))];

  // toggle helpers
  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };
  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "220px",
          borderRight: "1px solid #eee",
          paddingRight: "20px",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Categories</h3>
        <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
          {categories.map(
            (cat) =>
              cat && (
                <li key={cat}>
                  <label style={{ cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      style={{ marginRight: "6px" }}
                    />
                    {cat}
                  </label>
                </li>
              )
          )}
        </ul>

        <h3 style={{ margin: "20px 0 10px" }}>Brands</h3>
        <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
          {brands.map(
            (brand) =>
              brand && (
                <li key={brand}>
                  <label style={{ cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      style={{ marginRight: "6px" }}
                    />
                    {brand}
                  </label>
                </li>
              )
          )}
        </ul>
      </aside>

      {/* Product Grid */}
      <main style={{ flex: 1 }}>
        <h2 style={{ marginBottom: "20px" }}>Solar Products</h2>

        {filtered.length === 0 && <p>No products found.</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {filtered.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                background: "white",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{ width: "100%", height: "180px", objectFit: "cover" }}
              />
              <div style={{ padding: "12px", flex: "1" }}>
                <h4
                  style={{
                    fontSize: "1rem",
                    marginBottom: "6px",
                    fontWeight: "bold",
                  }}
                >
                  {p.name}
                </h4>
                <p style={{ color: "#777", fontSize: "0.9rem", minHeight: "40px" }}>
                  {p.description.length > 50
                    ? p.description.slice(0, 50) + "..."
                    : p.description}
                </p>
                <h3 style={{ color: "#2c7", marginTop: "8px" }}>
                  ${p.price}
                </h3>
              </div>
              <div style={{ padding: "12px", borderTop: "1px solid #eee" }}>
                <Link
                  href={`/products/${p.id}`}
                  style={{
                    marginRight: "10px",
                    padding: "6px 12px",
                    background: "#eee",
                    borderRadius: "4px",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                  }}
                >
                  View
                </Link>
                <AddToCartButton product={p} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}