import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Rajdhani } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "BenyCar Soluções Automotivas | Autopeças e Serviços em Coronel Fabriciano",
    template: "%s | BenyCar"
  },
  description: "BenyCar Soluções Automotivas - Autopeças e serviços automotivos de qualidade em Coronel Fabriciano, MG. Peças originais, manutenção preventiva e corretiva, diagnóstico especializado. Atendimento profissional para seu veículo.",
  keywords: [
    "BenyCar",
    "autopeças",
    "oficina mecânica",
    "Coronel Fabriciano",
    "Vale do Aço",
    "Minas Gerais",
    "peças automotivas",
    "manutenção veicular",
    "mecânica automotiva",
    "peças originais",
    "diagnóstico automotivo",
    "serviços automotivos",
    "conserto de carros",
    "revisão automotiva"
  ],
  authors: [{ name: "BenyCar Soluções Automotivas" }],
  creator: "BenyCar Soluções Automotivas",
  publisher: "BenyCar Soluções Automotivas",
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://benycar.com.br',
    title: 'BenyCar Soluções Automotivas | Autopeças e Serviços',
    description: 'Autopeças e serviços automotivos de qualidade em Coronel Fabriciano, MG. Peças originais, manutenção e diagnóstico especializado para seu veículo.',
    siteName: 'BenyCar Soluções Automotivas',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'BenyCar Soluções Automotivas - Autopeças e Serviços',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BenyCar Soluções Automotivas | Autopeças e Serviços',
    description: 'Autopeças e serviços automotivos de qualidade em Coronel Fabriciano, MG. Atendimento profissional para seu veículo.',
    images: ['/logo.png'],
  },
  verification: {
    google: 'google-site-verification-code',
    other: {
      'facebook-domain-verification': 'lnvcjk10dgc58pwg76ueen2m7zxwfc',
    },
  },
  alternates: {
    canonical: 'https://benycar.com.br',
  },
  category: 'Autopeças e Serviços Automotivos',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#F5A623" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '868331479381526');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=868331479381526&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${rajdhani.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
