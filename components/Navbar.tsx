// components/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const WA_LINK =
  "https://wa.me/6281234567890?text=Halo%20Sam%20Irul%20Decoration,%20saya%20ingin%20konsultasi%20dekorasi%20acara.";

// 🔹 Semua link section diarahkan ke halaman utama
const NAV_ITEMS = [
  { href: "/#paket", label: "Paket" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#steps", label: "Alur" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#kontak", label: "Kontak" },
  { href: "/booking", label: "Booking" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/70 bg-slate-900/80 text-xs font-semibold tracking-[0.18em] text-brand-gold">
              SI
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                Wedding Organizer
              </p>
              <p className="font-display text-lg text-slate-50">
                Sam Irul Decoration
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300/80 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-brand-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* 🔹 Tombol kembali ke beranda (desktop), hanya muncul jika bukan di "/" */}
            {!isHome && (
              <Link
                href="/"
                className="hidden rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 md:inline-flex"
              >
                ← Beranda
              </Link>
            )}

            {/* Desktop CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              className="hidden rounded-full border border-brand-gold/70 bg-brand-gold px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-gold-soft transition hover:border-brand-goldSoft hover:bg-brand-goldSoft md:inline-flex"
            >
              Konsultasi
            </a>

            {/* Mobile WA */}
            <a
              href={WA_LINK}
              target="_blank"
              className="inline-flex rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100 md:hidden"
            >
              WhatsApp
            </a>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-100 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? (
                <X className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`md:hidden transition-[max-height,opacity] duration-200 ${
            open ? "max-h-80 opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-slate-800 bg-slate-950/95 pb-4 pt-3">
            <nav className="flex flex-col gap-1 text-[12px] font-medium uppercase tracking-[0.18em] text-slate-200">
              {/* 🔹 Tombol kembali ke beranda (mobile) */}
              {!isHome && (
                <Link
                  href="/"
                  className="mb-1 flex items-center justify-between rounded-lg px-2 py-2 text-xs tracking-[0.22em] text-slate-300 hover:bg-slate-900"
                  onClick={() => setOpen(false)}
                >
                  <span>← Beranda</span>
                  <span className="h-px w-8 bg-slate-600" />
                </Link>
              )}

              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between px-2 py-2 text-xs tracking-[0.22em] hover:bg-slate-900"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="h-px w-8 bg-brand-gold/60" />
                </Link>
              ))}

              <a
                href={WA_LINK}
                target="_blank"
                className="mt-2 inline-flex items-center justify-center rounded-full border border-brand-gold/70 bg-brand-gold px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-slate-950 hover:border-brand-goldSoft hover:bg-brand-goldSoft"
                onClick={() => setOpen(false)}
              >
                Konsultasi via WhatsApp
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
