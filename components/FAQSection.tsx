// components/FAQSection.tsx
"use client";

import { useState } from "react";
import { FadeInSection } from "./FadeInSection";
import { ChevronDown, Minus } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

const FAQS: FAQ[] = [
  {
    question: "Minimal DP untuk booking tanggal berapa?",
    answer:
      "Minimal DP biasanya mulai dari 30% dari total nilai paket yang disepakati. Sisa pembayaran dapat dicicil hingga beberapa hari sebelum acara.",
  },
  {
    question: "Apakah bisa custom konsep di luar paket?",
    answer:
      "Bisa. Kamu dapat menyampaikan referensi dekorasi, moodboard, atau tema impian. Tim kami akan membantu mengolah menjadi konsep yang realistis dan sesuai budget.",
  },
  {
    question: "Area layanan Sam Irul Decoration di mana saja?",
    answer:
      "Kami berbasis di Ampelgading – Malang dan melayani area Malang Raya dan sekitarnya. Untuk area di luar itu, akan ada penyesuaian biaya transport & akomodasi.",
  },
  {
    question: "Bagaimana kebijakan reschedule acara?",
    answer:
      "Reschedule dapat dilakukan selama tanggal baru masih tersedia. Tidak ada biaya tambahan untuk satu kali reschedule dalam periode yang disepakati, kecuali ada perubahan signifikan pada konsep atau lokasi.",
  },
  {
    question: "Apakah dekor sudah termasuk lighting?",
    answer:
      "Beberapa paket sudah termasuk pencahayaan dekor basic. Untuk permainan lighting yang lebih dramatis, dapat ditambahkan sebagai add-on atau termasuk dalam paket Premium & Exclusive.",
  },
  {
    question: "Kapan sebaiknya mulai booking dekorasi?",
    answer:
      "Sebaiknya 3–6 bulan sebelum tanggal acara, terutama untuk tanggal-tanggal favorit. Semakin cepat, semakin leluasa dalam merancang konsep bersama.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  return (
    <FadeInSection
      id="faq"
      className="border-b border-slate-900 bg-slate-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Pertanyaan Umum
          </p>
          <h2 className="mt-3 font-display text-2xl text-slate-50 sm:text-3xl">
            Beberapa hal yang sering ditanyakan calon pengantin.
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-slate-100">
                    {faq.question}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700/80 text-slate-300">
                    {isOpen ? (
                      <Minus className="h-3 w-3" />
                    ) : (
                      <ChevronDown className="h-3 w-3" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden border-t border-slate-800/80">
                    <p className="px-5 pb-5 pt-3 text-sm text-slate-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FadeInSection>
  );
}
