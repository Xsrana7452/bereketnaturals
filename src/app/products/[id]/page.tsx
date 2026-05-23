import { notFound } from "next/navigation";
import { getProductById, allProducts } from "@/data/products";
import ProductDetail from "./ClientProductDetail";

export async function generateStaticParams() {
  return allProducts.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return <ProductDetail product={product} />;
}
