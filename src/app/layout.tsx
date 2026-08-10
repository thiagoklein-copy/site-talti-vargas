import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/lib/constants";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://taltivargas.com.br"),
  title: {
    default: "Talti Vargas | Personal Trainer em Novo Hamburgo, RS",
    template: "%s | Talti Vargas",
  },
  description:
    "Personal trainer CREF 018945-G/RS em Novo Hamburgo. Treino presencial na i9 Academia e consultoria online. Especialização em Saúde da Mulher e Fisiologia do Exercício.",
  keywords: [
    "personal trainer Novo Hamburgo",
    "Talti Vargas",
    "i9 Academia",
    "treino online",
    "CREF RS",
    "saúde da mulher",
  ],
  authors: [{ name: SITE.fullName }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://taltivargas.com.br",
    siteName: "Talti Vargas Personal Trainer",
    title: "Talti Vargas | Personal Trainer em Novo Hamburgo, RS",
    description:
      "Treino presencial e online com técnica, constância e acompanhamento de perto. CREF 018945-G/RS.",
    images: [
      {
        url: "/images/hero-talti.svg",
        width: 900,
        height: 1200,
        alt: "Talti Vargas, personal trainer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talti Vargas | Personal Trainer em Novo Hamburgo, RS",
    description:
      "Treino presencial e online com técnica, constância e acompanhamento de perto.",
    images: ["/images/hero-talti.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${anton.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-base font-sans text-body">
        <Header />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
