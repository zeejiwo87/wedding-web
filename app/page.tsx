// app/page.tsx
import { Hero } from "@/components/Hero";
import { PackagesSection } from "@/components/PackagesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { StepsSection } from "@/components/StepsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { RunningText } from "@/components/RunningText";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main>
        <Hero />
        <RunningText />
        <PackagesSection />
        <PortfolioSection />
        <StepsSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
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
