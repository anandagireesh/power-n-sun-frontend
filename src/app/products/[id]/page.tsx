// app/products/[id]/page.tsx
import axios from "axios";
import ProductDetailClient from "./ProductDetailClient";

async function getProduct(id: string) {
  const { data } = await axios.get(`http://localhost:8000/api/products/${id}`);
  return data.data;
}

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return <ProductDetailClient product={product} />;
}