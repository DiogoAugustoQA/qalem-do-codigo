import type { Metadata } from "next";
import "./globals.css";
import { CognitiveProvider } from "@/context/CognitiveContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "QAlém do Código — Laboratório Vivo de Qualidade Humana & QAlém Kids",
  description:
    "Newsletter e plataforma interativa de Diogo Augusto: unindo tecnologia, pessoas e propósitos. Explore edições, Calculadora NASA-TLX, simuladores de empatia e jogos educativos de QA para crianças.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "QAlém do Código",
    title: "QAlém do Código — Laboratório Vivo de Qualidade Humana & QAlém Kids",
    description:
      "Newsletter, laboratórios interativos de QA e jogos educativos por Diogo Augusto: unindo tecnologia, pessoas e propósitos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "QAlém do Código — Diogo Augusto",
    description:
      "Laboratório vivo de Qualidade Humana, psicologia cognitiva, acessibilidade, ética e QAlém Kids.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <CognitiveProvider>
          <Navbar />
          <main id="conteudo-principal" className="flex-1">
            {children}
          </main>
          <Footer />
        </CognitiveProvider>
      </body>
    </html>
  );
}
