"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#layanan", label: "Layanan" },
  { href: "#galeri", label: "Galeri" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

export function MainNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl transition-all duration-500 ${
        isScrolled
          ? "py-2 shadow-[0_18px_60px_rgba(0,0,0,0.75)]"
          : "py-4 shadow-none"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 lg:px-6">
        {/* Logo / Brand */}
        <Link href="#beranda" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            SI
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-400">
              Wedding Organizer
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.26em] text-white">
              Sam Irul Decoration
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-300">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center transition-colors duration-300 hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-white/80 transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#kontak"
            className="rounded-full border border-white/30 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-black shadow-[0_14px_50px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-100 hover:shadow-[0_22px_70px_rgba(0,0,0,0.9)]"
          >
            Konsultasi Sekarang
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-all duration-300 hover:bg-white/10 md:hidden"
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 pt-2 pb-4">
          <div className="rounded-3xl border border-white/15 bg-black/90 px-5 py-4 backdrop-blur-xl">
            <ul className="flex flex-col gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-200">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between py-1.5"
                  >
                    <span>{item.label}</span>
                    <span className="h-px w-8 bg-white/18" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <Link
                href="#kontak"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center rounded-full border border-white/25 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-black shadow-[0_14px_50px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Konsultasi Wedding
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default MainNavbar;
