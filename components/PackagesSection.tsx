// components/PackagesSection.tsx
import { FadeInSection } from "./FadeInSection";

type Package = {
  name: string;
  label: string;
  price: string;
  features: string[];
  highlight?: boolean;
};

const PACKAGES: Package[] = [
  {
    name: "Hemat",
    label: "Paket Hemat",
    price: "Mulai dari Rp 5.000.000",
    features: [
      "Dekor pelaminan simple & manis",
      "Backdrop akad / resepsi",
      "Bunga kombinasi fresh & artificial",
      "Karpet & properti pendukung",
      "Pemasangan & pembongkaran",
    ],
  },
  {
    name: "Standard",
    label: "Paket Standard",
    price: "Mulai dari Rp 8.000.000",
    features: [
      "Dekor pelaminan modern",
      "Dekor area tamu & photobooth",
      "Standing flower & jalan pengantin",
      "Pencahayaan dekor basic",
      "Konsultasi konsep 1x pertemuan",
    ],
  },
  {
    name: "Premium",
    label: "Paket Premium",
    price: "Mulai dari Rp 15.000.000",
    features: [
      "Dekor pelaminan full konsep",
      "Dekor panggung hiburan",
      "Meja akad / resepsi lengkap",
      "Konsultasi konsep unlimited",
      "Survey lokasi & layouting",
      "Tim teknis penuh di hari H",
    ],
    highlight: true,
  },
  {
    name: "Exclusive",
    label: "Paket Exclusive",
    price: "Mulai dari Rp 25.000.000",
    features: [
      "Dekorasi custom sesuai impian",
      "Permainan lighting lebih dramatis",
      "Signature photobooth & entrance",
      "Koordinasi intensif menjelang hari H",
      "Styling detail meja & corner decor",
      "Prioritas jadwal & support ekstra",
    ],
  },
];

const WA_BASE =
  "https://wa.me/6281234567890?text=Halo%20Sam%20Irul%20Decoration,%20saya%20ingin%20tanya%20lebih%20lanjut%20tentang%20";

export function PackagesSection() {
  return (
    <FadeInSection
      id="paket"
      className="border-b border-slate-900 bg-slate-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Paket Unggulan
          </p>
          <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
            Paket dekorasi untuk berbagai skala acara.
          </h2>
          <p className="mt-4 text-sm text-slate-300">
            Dari akad intimate hingga resepsi besar, Sam Irul Decoration
            menyiapkan paket yang fleksibel, tanpa mengorbankan rasa
            elegan dan sentuhan personal.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`group relative flex h-full flex-col justify-between rounded-3xl border bg-slate-900/50 p-6 shadow-[0_0_0_rgba(0,0,0,0)] transition duration-300 hover:-translate-y-2 hover:border-brand-gold/70 hover:shadow-gold-soft sm:p-7 ${
                pkg.highlight
                  ? "border-brand-gold/80 bg-slate-900/80"
                  : "border-slate-800/80"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute right-6 top-6 rounded-full border border-brand-gold/80 bg-slate-950/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                  Terfavorit
                </div>
              )}

              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
                  {pkg.label}
                </p>
                <h3 className="mt-2 font-display text-xl text-slate-50">
                  {pkg.name} Package
                </h3>
                <p className="mt-3 text-sm font-medium text-brand-gold">
                  {pkg.price}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-[7px] inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold/80" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4">
                <a
                  href={`${WA_BASE}${encodeURIComponent(
                    pkg.label
                  )}%20(${encodeURIComponent(pkg.price)})`}
                  target="_blank"
                  className={`inline-flex w-full items-center justify-center rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    pkg.highlight
                      ? "border-brand-gold/90 bg-brand-gold text-slate-950 hover:bg-brand-goldSoft hover:border-brand-goldSoft"
                      : "border-slate-600/80 bg-slate-900 text-slate-100 hover:border-brand-gold/80 hover:text-brand-gold"
                  }`}
                >
                  Tanya Sekarang
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
