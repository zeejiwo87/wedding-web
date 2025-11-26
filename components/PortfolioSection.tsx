// components/PortfolioSection.tsx
"use client";

import { useState } from "react";
import { FadeInSection } from "./FadeInSection";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PortfolioItem = {
  title: string;
  location: string;
  description: string;
  video: string;
};

const ITEMS: PortfolioItem[] = [
  {
    title: "Acara Pernikahan Fauzy & Ajeng",
    location: "Ampelgading, Malang",
    description: "Palet putih, greenery, dan gold untuk suasana hangat.",
    video: "/video/porto1.mp4",
  },
  {
    title: "Resepsi Outdoor A & N",
    location: "Malang Raya",
    description: "Permainan lighting hangat dan dekor hanging floral.",
    video: "/video/porto2.mp4",
  },
  {
    title: "Engagement Session",
    location: "Gedung Serbaguna",
    description: "Backdrop clean dengan sentuhan modern minimalis.",
    video: "/video/porto3.mp4",
  },
  {
    title: "Wedding Classic",
    location: "Ampelgading, Malang",
    description: "Nuansa klasik dengan detail ornamen kayu elegan.",
    video: "/video/porto4.mp4",
  },
  {
    title: "Resepsi Keluarga",
    location: "Kecamatan Tirtoyudo",
    description: "Dekorasi intimate dengan fokus pada detail meja.",
    video: "/video/porto5.mp4",
  },
  {
    title: "Tunangan Private",
    location: "Villa Area Batu",
    description: "Dekorasi cozy dan warm untuk acara keluarga terbatas.",
    video: "/video/hero.mp4",
  },
];

export function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = ITEMS.length;

  const prev = () => {
    setActiveIndex((i) => (i - 1 + total) % total);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % total);
  };

  return (
    <FadeInSection
      id="portfolio"
      className="border-b border-slate-900 bg-slate-950/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
              Portfolio
            </p>
            <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
              Sekilas dekorasi yang pernah kami tangani.
            </h2>
            <p className="mt-4 text-sm text-slate-300">
              Setiap dekorasi dirancang sesuai karakter pasangan, lokasi acara,
              dan atmosfer yang diinginkan. Video di bawah ini menampilkan hasil
              dokumentasi Sam Irul Decoration.
            </p>
          </div>
          <p className="max-w-sm text-xs text-slate-400">
            *Semua dokumentasi dibawah adalah hasil kerja tim Sam Irul Decoration.{" "}
            <span className="font-mono text-[11px] text-slate-300">
            </span>{" "}
          </p>
        </div>

        {/* MOBILE: Carousel */}
        <div className="mt-10 md:hidden">
          <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-sm">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="w-full shrink-0"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <div className="relative aspect-4/3 overflow-hidden">
                      <video
                        src={item.video}
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="px-4 pb-4 pt-3">
                      <p className="font-display text-sm text-slate-50">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {item.location}
                      </p>
                      <p className="mt-2 text-xs text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls + dots */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={prev}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-100"
            >
              <ChevronLeft className="h-3 w-3" />
              Prev
            </button>

            <div className="flex items-center gap-2">
              {ITEMS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeIndex
                      ? "w-4 bg-brand-gold"
                      : "w-1.5 bg-slate-600"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-100"
            >
              Next
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* DESKTOP/TABLET: Grid */}
        <div className="mt-10 hidden grid-cols-2 gap-6 md:grid lg:grid-cols-3">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-sm transition hover:border-brand-gold/70 hover:shadow-gold-soft"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <video
                  src={item.video}
                  controls
                  playsInline
                  className="h-full w-full object-cover transform transition duration-700 group-hover:scale-105"
                />

                {/* Overlay pada hover */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-sm text-slate-50">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-300">{item.location}</p>
                </div>
              </div>
              <div className="px-4 py-4">
                <p className="text-xs text-slate-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
