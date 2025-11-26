// components/TestimonialsSection.tsx
import { FadeInSection } from "./FadeInSection";

type Testimonial = {
  couple: string;
  location: string;
  text: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    couple: "Fauzy & Ajeng",
    location: "Ampelgading, Malang",
    text: "Tim Sam Irul benar-benar detail. Dari awal konsultasi sampai hari H, semuanya terasa tenang karena mereka sigap dan rapi.",
  },
  {
    couple: "Nadia & Akbar",
    location: "Malang Raya",
    text: "Dekornya elegan dan tidak berlebihan, persis seperti yang kami mau. Banyak tamu yang memuji suasana venue.",
  },
  {
    couple: "Sinta & Bima",
    location: "Tirtoyudo",
    text: "Komunikatif, fleksibel, dan sangat membantu kami yang sebelumnya bingung mulai dari mana soal dekor.",
  },
];

export function TestimonialsSection() {
  return (
    <FadeInSection
      id="testimoni"
      className="border-b border-slate-900 bg-slate-950/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Testimoni
          </p>
          <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
            Cerita singkat dari pasangan yang kami bantu.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.couple}
              className="relative flex h-full flex-col rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6"
            >
              <div className="absolute left-0 top-6 h-10 w-0.5 rounded-r-full bg-linear-to-b from-brand-gold/90 to-transparent" />
              <div className="relative">
                <div className="text-3xl text-brand-gold/80">“</div>
                <blockquote className="mt-2 text-sm text-slate-300">
                  {t.text}
                </blockquote>
              </div>
              <figcaption className="relative mt-6 pt-4 text-xs text-slate-400">
                <p className="font-medium text-slate-100">{t.couple}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
