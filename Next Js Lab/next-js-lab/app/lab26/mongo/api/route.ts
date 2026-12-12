import { db } from "@/lib/mongo";
import { NextResponse } from "next/server";

export async function GET() {
  const products = await db.collection("products").find().toArray();
  return NextResponse.json(products);
}