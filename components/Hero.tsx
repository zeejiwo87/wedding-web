// components/Hero.tsx
import { FadeInSection } from "./FadeInSection";

const WA_LINK =
  "https://wa.me/6281234567890?text=Halo%20Sam%20Irul%20Decoration,%20saya%20ingin%20melihat%20paket%20dan%20konsultasi%20dekorasi%20acara.";

export function Hero() {
  return (
    <FadeInSection
      id="hero"
      className="border-b border-slate-900/80 bg-linear-to-b from-slate-950 via-slate-950 to-slate-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 pb-16 pt-5 sm:px-6 md:flex-row md:items-center md:pb-24 md:pt-24 lg:px-8">
        {/* Left text */}
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Dekorasi Pernikahan &amp; Event
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
            <span className="block">Momen sakral,</span>
            <span className="block">
              dekorasi{" "}
              <span className="text-brand-gold">yang bercerita.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-sm text-slate-300 sm:text-base">
            Sam Irul Decoration menghadirkan dekorasi pernikahan dan event
            dengan sentuhan elegan, intimate hingga resepsi besar. Berbasis di
            Ampelgading – Malang, siap melayani Area Malang dan sekitarnya.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#paket"
              className="inline-flex items-center justify-center rounded-full border border-brand-gold/80 bg-brand-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-gold-soft transition hover:bg-brand-goldSoft hover:border-brand-goldSoft"
            >
              Lihat Paket
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              className="inline-flex items-center justify-center rounded-full border border-slate-600/80 bg-slate-900 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-brand-gold/70 hover:text-brand-gold"
            >
              Konsultasi via WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-6 rounded-full bg-brand-gold/80" />
              Intimate &amp; grand wedding
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-6 rounded-full bg-slate-600" />
              Tim dekor berpengalaman
            </span>
          </div>
        </div>

        {/* Right visual card */}
<div className="flex-1">
  <div className="relative mx-auto max-w-md">
    {/* Glow border */}
    <div className="absolute -inset-0.5 rounded-3xl bg-linear-to-tr from-brand-gold/10 via-transparent to-brand-gold/5 blur-2xl" />

    <div className="relative overflow-hidden rounded-3xl border border-brand-gold/40 bg-slate-950/80 p-5 shadow-gold-soft backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
            Portfolio
          </p>
          <p className="mt-2 font-display text-sm text-slate-50">
            Pelaminan Akad Intimate
          </p>
          <p className="text-xs text-slate-400">
            Ampelgading, Malang – nuansa putih, greenery, dan gold hangat.
          </p>
        </div>
        <div className="rounded-full border border-brand-gold/40 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-brand-gold">
          High-End
        </div>
      </div>

      {/* Video portfolio */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800/90">
        <video
          src="/video/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-44 w-full object-cover sm:h-56 md:h-64"
        />
      </div>

      <p className="mt-4 text-[11px] text-slate-400">
        *Video Dokumentasi Acara Pernikahan Fulan & Fulanah, yang bertempatkan di Malang-Indonesia
      </p>
    </div>
  </div>
</div>

      </div>
    </FadeInSection>
  );
}
