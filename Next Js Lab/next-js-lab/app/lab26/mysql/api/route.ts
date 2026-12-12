import { db } from "@/lib/mysql";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM employee");
  return NextResponse.json(rows);
}