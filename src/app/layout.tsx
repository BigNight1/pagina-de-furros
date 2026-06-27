import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FurryVerse | Portal Inmersivo de la Comunidad Furry",
  description: "Explora arte digital, comisiones de personajes, eventos en vivo y un espacio creativo diseñado por y para el fandom furry. Únete a FurryVerse.",
  keywords: ["furry", "furry art", "furry fandom", "comisiones", "fursonas", "dibujo digital", "furcon", "comunidad furry"],
  authors: [{ name: "FurryVerse Team" }],
  openGraph: {
    title: "FurryVerse | El Portal Inmersivo de la Comunidad Furry",
    description: "Explora el mejor arte digital, comisiones de personajes, eventos en vivo y únete a la comunidad más creativa del fandom.",
    url: "https://furryverse.com",
    siteName: "FurryVerse",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FurryVerse | El Portal Inmersivo de la Comunidad Furry",
    description: "Explora arte digital, comisiones de personajes y eventos en vivo del fandom furry.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
