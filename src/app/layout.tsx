import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from 'next/font/google'
import "./globals.css";

// Configuração da fonte Inter
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter', // Variável CSS para usar no Tailwind ou CSS puro
})

// Configuração da fonte Cormorant Garamond
const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant', // Variável CSS
})

export const metadata: Metadata = {
  title: "Marenna - Odontologia",
  description: "Landing Page - Clínica Odontolígica",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
