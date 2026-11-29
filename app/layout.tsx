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
  title: "Cael · @satigrafia — Fotografia, audiovisual e direção criativa",
  description:
    "Fotógrafo, videomaker e designer em Ribeirão Preto – SP. Ensaios, videoclipes, cobertura de eventos, identidade visual e, nos bastidores, sites e sistemas com IA.",
  openGraph: {
    title: "Cael · @satigrafia",
    description:
      "Fotografia, audiovisual e direção criativa em Ribeirão Preto – SP.",
    images: ["/portfolio/cael-camera.jpg"],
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
