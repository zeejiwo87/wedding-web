import { NextResponse } from "next/server";

const MAX_BOOKINGS_PER_DATE = 2;

// Dummy store di memory server (reset tiap restart dev).
const bookings: { date: string }[] = [];

export async function POST(request: Request) {
  const body = await request.json();
  const { date, name, whatsapp, venue, package: pkg } = body;

  if (!date || !name || !whatsapp || !venue || !pkg) {
    return NextResponse.json(
      { message: "Data belum lengkap." },
      { status: 400 }
    );
  }

  const bookedForDate = bookings.filter((b) => b.date === date).length;

  if (bookedForDate >= MAX_BOOKINGS_PER_DATE) {
    return NextResponse.json(
      {
        message:
          "Tanggal ini baru saja penuh. Silakan pilih tanggal lain.",
      },
      { status: 409 }
    );
  }

  bookings.push({ date });

  // Di sini, di versi dengan payment gateway:
  // - Buat record booking di DB
  // - Panggil API Midtrans/Xendit untuk membuat pembayaran
  // - Return redirect URL / snapToken, dll.

  return NextResponse.json({ success: true });
}
