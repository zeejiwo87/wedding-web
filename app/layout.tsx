// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/Navbar"; // ⬅️ tambahin ini

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Sam Irul Decoration – Wedding Organizer & Dekorasi",
  description:
    "Sam Irul Decoration, spesialis dekorasi pernikahan & event elegan dan berkelas untuk area Ampelgading – Malang dan sekitarnya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="bg-slate-950 text-slate-100 antialiased">
        {/* 🔹 Navbar akan tampil di semua page */}
        <Navbar />

        {/* 🔹 Semua halaman (/ , /booking, dll.) dirender di sini */}
        {children}
      </body>
    </html>
  );
}
