// components/ContactSection.tsx
"use client";

import { FadeInSection } from "./FadeInSection";

const WA_NUMBER = "6281234567890";
const WA_TEXT =
  "Halo Sam Irul Decoration, saya ingin konsultasi untuk dekorasi acara.";

const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  WA_TEXT
)}`;

export function ContactSection() {
  return (
    <FadeInSection
      id="kontak"
      className="border-b border-slate-900 bg-slate-950/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* Info Kontak */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
              Hubungi Kami
            </p>
            <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
              Siap ngobrol tentang dekorasi impianmu.
            </h2>
            <p className="mt-4 text-sm text-slate-300">
              Kirim pesan via WhatsApp atau isi formulir singkat di samping.
              Kami akan menghubungi kembali untuk konsultasi awal dan cek
              ketersediaan tanggal.
            </p>

            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  WhatsApp
                </p>
                <p className="mt-1 text-base text-slate-100">
                  +62 812-3456-7890
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Basecamp
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Ampelgading, Malang – Jawa Timur, Indonesia
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={WA_LINK}
                target="_blank"
                className="inline-flex items-center justify-center rounded-full border border-brand-gold/90 bg-brand-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-gold-soft transition hover:bg-brand-goldSoft hover:border-brand-goldSoft"
              >
                Chat via WhatsApp
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-xs text-slate-400">
              <p className="font-medium text-slate-200">
                Placeholder Maps / Lokasi
              </p>
              <p className="mt-2">
                Di sini kamu bisa menambahkan embed Google Maps untuk
                menunjukan lokasi basecamp Sam Irul Decoration.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-sm sm:p-7">
            <form
              className="space-y-4 text-sm"
              onSubmit={(e) => {
                e.preventDefault();
                // nanti bisa ditambah: kirim ke backend / show toast, dll.
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    placeholder="Nama kamu"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    No. WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="08xx xxxx xxxx"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Tanggal Acara
                  </label>
                  <input
                    type="date"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Lokasi Acara
                  </label>
                  <input
                    type="text"
                    placeholder="Kecamatan / Kota"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Jenis Acara
                </label>
                <select
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pilih jenis acara
                  </option>
                  <option>Akad Nikah</option>
                  <option>Resepsi Pernikahan</option>
                  <option>Akad &amp; Resepsi</option>
                  <option>Lamaran / Tunangan</option>
                  <option>Event Keluarga / Lainnya</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Ceritakan singkat kebutuhanmu (opsional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tulis konsep, jumlah tamu, atau info lain yang ingin kamu sampaikan."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-gold/70 focus:outline-none focus:ring-1 focus:ring-brand-gold/70"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-slate-600/80 bg-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:border-brand-gold/80 hover:bg-brand-gold hover:text-slate-950"
              >
                Kirim Formulir
              </button>

              <p className="mt-2 text-[11px] text-slate-500">
                Dengan mengirim formulir ini, kamu setuju untuk dihubungi oleh
                tim Sam Irul Decoration melalui WhatsApp atau telepon.
              </p>
            </form>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
