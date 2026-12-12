import fs from "fs";
import { NextRequest } from "next/server";
import path from "path";

const CART_FILE = path.join(process.cwd(), "data", "cart.json");

function readCart() {
  try {
    const raw = fs.readFileSync(CART_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeCart(cart: unknown) {
  fs.writeFileSync(CART_FILE, JSON.stringify(cart, null, 2));
}

export function GET() {
  const cart = readCart();
  return new Response(JSON.stringify(cart), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productId, quantity } = body as { productId: string; quantity?: number };
  const qty = typeof quantity === "number" ? quantity : 1;

  const cart = readCart();
  const existing = cart.find((item: any) => item.productId === productId);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ productId, quantity: qty });
  }

  writeCart(cart);
  return new Response(JSON.stringify(cart), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { productId, quantity } = body as { productId: string; quantity: number };
  const cart = readCart();

  const updated = cart
    .map((item: any) =>
      item.productId === productId ? { ...item, quantity } : item
    )
    .filter((item: any) => item.quantity > 0);

  writeCart(updated);

  return new Response(JSON.stringify(updated), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const clear = searchParams.get("action") === "clear";

  if (clear) {
    writeCart([]);
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await request.json();
  const { productId } = body as { productId: string };
  const cart = readCart();
  const updated = cart.filter((item: any) => item.productId !== productId);
  writeCart(updated);

  return new Response(JSON.stringify(updated), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
