import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Snowflakes from "@/components/Snowflakes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Бани в Пензе — мобильные бани под ключ. Каталог, цены, доставка",
    template: "%s | Бани в Пензе",
  },
  description: "Мобильные бани из натурального дерева в Пензе. Готовые модели и индивидуальные проекты. Доставка и установка за 1 день. Цены от 280 000 ₽.",
  keywords: ["бани", "мобильные бани", "бани в Пензе", "баня под ключ", "баня на заказ", "доставка бани"],
  authors: [{ name: "Бани в Пензе" }],
  creator: "Бани в Пензе",
  publisher: "Бани в Пензе",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://bani-v-penze.ru",
    siteName: "Бани в Пензе",
    title: "Бани в Пензе — мобильные бани под ключ",
    description: "Мобильные бани из натурального дерева. Готовые модели и индивидуальные проекты. Доставка и установка за 1 день.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Мобильная баня изнутри",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Бани в Пензе",
    description: "Мобильные бани из натурального дерева в Пензе. Доставка и установка за 1 день.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://bani-v-penze.ru",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#28291f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.telegram.org" />
        <link rel="dns-prefetch" href="https://api.telegram.org" />
      </head>
      <body className="min-h-full flex flex-col bg-[#f7f6f2] text-[#28291f]"><Snowflakes />{children}</body>
    </html>
  );
}
