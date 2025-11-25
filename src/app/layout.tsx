import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 1. Otimização para Mobile (Essencial para quem precisa de advogado urgente)
export const viewport: Viewport = {
  themeColor: "#020617", // A barra do navegador no celular fica da cor do site (Slate-950)
  width: "device-width",
  initialScale: 1,
};

// 2. SEO Estratégico para Itumbiara
export const metadata: Metadata = {
  title: "Advogado Criminalista em Itumbiara | Plantão 24h",
  description: "Defesa criminal especializada em Itumbiara e Sul de Goiás. Atuação em flagrantes, audiência de custódia e inquéritos. Atendimento imediato e sigiloso.",
  keywords: ["Advogado Criminalista Itumbiara", "Defesa Criminal", "Audiência de Custódia", "Advogado 24h Goiás", "Dr. Nome Sobrenome"],
  openGraph: {
    // Como aparece no WhatsApp/Facebook
    title: "Precisa de Advogado Criminalista Urgente?",
    description: "Atendimento 24h em Itumbiara e Região. Clique para falar com o especialista.",
    url: "https://seusite.adv.br",
    siteName: "Dr. Nome Sobrenome | Advocacia Criminal",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 3. Mudança para pt-BR e Scroll Suave
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased 
          bg-slate-950 
          text-slate-200 
          selection:bg-amber-500/30
        `}
      >
        {children}
      </body>
    </html>
  );
}