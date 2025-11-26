"use client";

import { useState } from "react";

const MAX_BOOKINGS_PER_DATE = 2;

type Availability = {
  date: string;
  remainingSlots: number;
};

export default function BookingPage() {
  const [date, setDate] = useState("");
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    venue: "",
    package: "",
    note: "",
  });

  const todayISO = new Date().toISOString().split("T")[0];

  async function handleCheckAvailability() {
    if (!date) return;
    setIsChecking(true);
    try {
      const res = await fetch(`/api/availability?date=${date}`);
      const data = await res.json();
      setAvailability(data);
    } catch (err) {
      console.error(err);
      alert("Gagal mengecek ketersediaan tanggal.");
    } finally {
      setIsChecking(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date) {
      alert("Pilih tanggal dulu.");
      return;
    }
    if (!form.name || !form.whatsapp || !form.venue || !form.package) {
      alert("Lengkapi semua field wajib.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, ...form }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.message || "Gagal membuat booking.");
        return;
      }

      alert(
        "Booking berhasil dikirim. Admin Sam Irul Decoration akan menghubungi Anda via WhatsApp."
      );
      setForm({ name: "", whatsapp: "", venue: "", package: "", note: "" });
      setAvailability(null);
      setDate("");
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan saat mengirim booking.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const remaining = availability?.remainingSlots ?? MAX_BOOKINGS_PER_DATE;
  const isFull = remaining <= 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">
          Booking Tanggal
        </h1>
        <p className="mt-3 max-w-xl text-sm text-slate-400">
          Pilih tanggal acara, cek ketersediaan slot, lalu isi form booking.
          Setiap tanggal hanya tersedia maksimal 2 klien (2 tim wedding
          organizer).
        </p>

        {/* Step 1: pilih tanggal */}
        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Langkah 1 — Pilih tanggal
          </h2>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-300">
                Tanggal acara
              </label>
              <input
                type="date"
                min={todayISO}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setAvailability(null);
                }}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>

            <button
              type="button"
              onClick={handleCheckAvailability}
              disabled={!date || isChecking}
              className="mt-2 w-full rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700 sm:mt-6 sm:w-auto"
            >
              {isChecking ? "Mengecek..." : "Cek ketersediaan"}
            </button>
          </div>

          {availability && (
            <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm">
              {isFull ? (
                <p className="font-medium text-red-300">
                  Tanggal ini sudah penuh (0 / {MAX_BOOKINGS_PER_DATE} slot
                  tersisa). Silakan pilih tanggal lain.
                </p>
              ) : (
                <p className="font-medium text-emerald-300">
                  Tanggal tersedia. Slot tersisa:{" "}
                  <span className="font-semibold">
                    {remaining} / {MAX_BOOKINGS_PER_DATE}
                  </span>
                </p>
              )}
            </div>
          )}
        </section>

        {/* Step 2: form booking */}
        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Langkah 2 — Isi data booking
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Lengkapi data berikut. Kami akan menghubungi Anda untuk konfirmasi
            dan detail lebih lanjut.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  placeholder="Mis. Fajar & Nisa"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  No. WhatsApp
                </label>
                <input
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, whatsapp: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  placeholder="08xxxx"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Lokasi acara
              </label>
              <input
                type="text"
                value={form.venue}
                onChange={(e) =>
                  setForm((f) => ({ ...f, venue: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                placeholder="Gedung, kota, dll."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Pilih paket
              </label>
              <select
                value={form.package}
                onChange={(e) =>
                  setForm((f) => ({ ...f, package: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              >
                <option value="">– Pilih paket –</option>
                <option value="intimate">Paket Intimate</option>
                <option value="standard">Paket Standard</option>
                <option value="premium">Paket Premium</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Catatan tambahan (opsional)
              </label>
              <textarea
                rows={3}
                value={form.note}
                onChange={(e) =>
                  setForm((f) => ({ ...f, note: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                placeholder="Warna tema, adat, jam akad, dll."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !date || isFull}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300"
            >
              {isSubmitting ? "Mengirim..." : "Kirim booking"}
            </button>
          </form>

          {!date && (
            <p className="mt-2 text-xs text-slate-500">
              * Pilih dan cek tanggal terlebih dahulu sebelum mengirim booking.
            </p>
          )}
        </section>
      </main>
      <footer className="border-t border-slate-900/80 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm text-slate-100">
              Sam Irul Decoration
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Wedding Organizer & Dekorasi
            </p>
          </div>
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} Sam Irul Decoration. Dibuat dengan (❤) oleh Zeejiwo87.
          </p>
        </div>
      </footer>
    </div>
  );
}
