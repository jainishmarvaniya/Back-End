import { pgClient } from "@/lib/postgre";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await pgClient.query("SELECT * FROM employee");
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}