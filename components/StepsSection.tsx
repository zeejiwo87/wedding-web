// components/StepsSection.tsx
import { FadeInSection } from "./FadeInSection";

type Step = {
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    title: "Konsultasi & pilih paket",
    description:
      "Sampaikan konsep impian, budget, dan kebutuhan acara. Kami bantu merekomendasikan paket yang paling tepat.",
  },
  {
    title: "Cek jadwal & survey lokasi",
    description:
      "Kami cek ketersediaan tanggal, lalu lakukan survey lokasi untuk melihat layout dan kebutuhan teknis.",
  },
  {
    title: "DP / tanda jadi",
    description:
      "Setelah konsep disepakati, lanjut dengan DP sebagai tanda jadi dan pemantapan jadwal.",
  },
  {
    title: "Eksekusi di hari H",
    description:
      "Tim Sam Irul Decoration mengeksekusi dekorasi sesuai timeline, sehingga kamu bisa fokus menikmati momen.",
  },
];

export function StepsSection() {
  return (
    <FadeInSection
      id="steps"
      className="border-b border-slate-900 bg-slate-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Cara Pemesanan
          </p>
          <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
            Proses rapi, tanpa ribet.
          </h2>
          <p className="mt-4 text-sm text-slate-300">
            Kami menjaga setiap langkah agar tetap jelas dan terkendali, dari
            pertama kali kamu menghubungi kami sampai dekorasi selesai di hari
            H.
          </p>
        </div>

        <div className="mt-10">
          {/* Desktop: rasa timeline horizontal */}
          <ol className="grid gap-8 md:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative">
                {/* Bullet & line */}
                <div className="flex items-center gap-3">
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/70 bg-slate-950 text-xs font-semibold text-brand-gold">
                    {index + 1}
                    {index !== STEPS.length - 1 && (
                      <div className="pointer-events-none absolute left-full hidden h-px w-16 translate-x-2 bg-linear-to-r from-brand-gold/70 to-transparent md:block" />
                    )}
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                    Langkah {index + 1}
                  </p>
                </div>
                <div className="mt-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5">
                  <h3 className="font-display text-sm text-slate-50">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs text-slate-300">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </FadeInSection>
  );
}
