import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Archivo({
  variable: "--nf-display",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
});

const body = Inter({
  variable: "--nf-body",
  subsets: ["latin"],
});

const code = JetBrains_Mono({
  variable: "--nf-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Cael · @satigrafia — Audiovisual, fotografia e direção criativa que posicionam e vendem",
  description:
    "Imagem com direção e estratégia para marcas, artistas e eventos em Ribeirão Preto – SP: videoclipes, ensaios, cobertura de eventos, design e sites que vendem.",
  openGraph: {
    title: "Cael · @satigrafia",
    description:
      "Audiovisual, fotografia e direção criativa que posicionam e vendem.",
    images: ["/portfolio/01.JPG"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${code.variable} antialiased`}
    >
      <body className="grain min-h-screen font-sans">{children}</body>
    </html>
  );
}
