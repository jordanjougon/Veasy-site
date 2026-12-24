import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import Medidas from "@/components/Medidas";
import { ICONES } from "@/lib/site";
import { Providers } from "../providers";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Page interne : jamais indexée, jamais suivie.
export const metadata: Metadata = {
  title: "Premium partenaire",
  icons: ICONES,
  robots: { index: false, follow: false, nocache: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={manrope.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#1A1A1A] font-sans antialiased">
        <Providers>{children}</Providers>
        <Medidas />
      </body>
    </html>
  );
}
