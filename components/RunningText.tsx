// components/RunningText.tsx
"use client"

import { useEffect, useRef } from "react"

const TEXT_CONTENT =
  "Sam Irul Decoration · Dekorasi Pernikahan & Event · Area Malang dan Sekitarnya · Booking Sekarang"

export function RunningText() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const scroller = scrollRef.current
    if (!container || !scroller) return

    const speed = 1 // px per frame (atur sesuai selera)
    let position = 0

    const animate = () => {
      if (!scrollRef.current) return

      position -= speed

      // karena teks kita gandakan (base + base), cukup reset setelah jalan setengah lebar
      const width = scrollRef.current.scrollWidth / 2
      if (-position >= width) {
        position = 0
      }

      scrollRef.current.style.transform = `translateX(${position}px)`
      animationRef.current = window.requestAnimationFrame(animate)
    }

    animationRef.current = window.requestAnimationFrame(animate)

    return () => {
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // sama kayak file upload: bikin base text panjang, lalu digandakan
  const baseText = Array(30).fill(TEXT_CONTENT).join("   ")
  const repeatedText = baseText + "   " + baseText

  return (
    <section
      aria-label="Highlight Sam Irul Decoration"
      className="border-y border-slate-900 bg-slate-950/95"
    >
      <div
        ref={containerRef}
        className="relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-6 lg:px-8"
      >
        {/* Gradien pinggir (perbaiki: pakai bg-gradient-to-*) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-slate-950 to-transparent sm:w-12 lg:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-l from-slate-950 to-transparent sm:w-12 lg:w-16" />

        {/* Track yang digerakkan dengan requestAnimationFrame */}
        <div ref={scrollRef} className="will-change-transform">
          <div
            className="
              inline-flex items-center gap-4 py-2
              text-[13px] leading-[1.4] font-medium uppercase tracking-[0.18em]
              text-slate-100/90
              sm:gap-6 sm:py-3 sm:text-[12px] sm:tracking-[0.22em]
              lg:gap-8 lg:text-[12px] lg:tracking-[0.26em]
              whitespace-nowrap
            "
          >
            <span className="h-px w-6 bg-brand-gold/80 sm:w-8" />
            <span>{repeatedText}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
