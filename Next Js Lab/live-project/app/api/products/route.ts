import type { NextRequest } from "next/server";
import { products } from "../../lib/products";

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const category = searchParams.get("category")?.trim().toLowerCase() ?? "";

  let list = products;

  if (search) {
    list = list.filter((product) =>
      [product.name, product.description, ...(product.tags ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }

  if (category) {
    list = list.filter((product) =>
      product.category.toLowerCase() === category
    );
  }

  const categories = Array.from(new Set(products.map((p) => p.category))).sort();

  return new Response(JSON.stringify({ products: list, categories }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
