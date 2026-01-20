import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "BenyCar Soluções Automotivas",
  description: "Autopeças e serviços automotivos de qualidade em Coronel Fabriciano, MG. Peças, manutenção e soluções para seu veículo.",
  keywords: ["autopeças", "oficina mecânica", "Coronel Fabriciano", "BenyCar", "peças automotivas", "manutenção veicular"],
  openGraph: {
    title: "BenyCar Soluções Automotivas",
    description: "Autopeças e serviços automotivos de qualidade",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
