import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const products = await db.collection("products").find({ status: "active" }).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json({ data: products });
  } catch {
    return NextResponse.json({ error: "Database belum terhubung. Periksa konfigurasi MongoDB." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const price = Number(body.price);
    if (!title || title.length > 120 || !Number.isFinite(price) || price < 0) {
      return NextResponse.json({ error: "Nama produk wajib diisi (maks. 120 karakter) dan harga harus valid." }, { status: 400 });
    }
    const db = await getDb();
    const result = await db.collection("products").insertOne({
      title, description: description.slice(0, 1000), price,
      status: "active", createdAt: new Date()
    });
    return NextResponse.json({ id: result.insertedId.toString(), message: "Produk berhasil dibuat." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan produk. Pastikan MongoDB sudah terhubung." }, { status: 503 });
  }
}
