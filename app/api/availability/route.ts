import { NextResponse } from "next/server";

const MAX_BOOKINGS_PER_DATE = 2;

// Dummy data. Nanti ganti dengan query ke database.
const MOCK_BOOKINGS: Record<string, number> = {
  "2025-12-01": 1,
  "2025-12-10": 2,
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json(
      { message: "Parameter 'date' wajib diisi." },
      { status: 400 }
    );
  }

  const booked = MOCK_BOOKINGS[date] ?? 0;
  const remainingSlots = Math.max(0, MAX_BOOKINGS_PER_DATE - booked);

  return NextResponse.json({ date, remainingSlots });
}
