// app/products/page.tsx
import axios from "axios";
import Link from "next/link";

async function getProducts() {
  const { data } = await axios.get("http://localhost:8000/api/products");
  return data.data;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1>Products</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((p: any) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              width: "200px",
            }}
          >
            <img src={p.image} alt={p.name} width="180" />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <Link href={`/products/${p.id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}