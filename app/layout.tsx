import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/hooks/useLanguage";
import { ChatWidget } from "@/components/chat/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alkar Al-Khayr | Where Amanah Becomes Impact",
  description: "Building trust, serving communities, and creating lasting humanitarian impact across the Philippines. Over 35 years of service, 200+ mosques built.",
  keywords: ["humanitarian", "charity", "Philippines", "mosques", "Islamic education", "community development"],
  authors: [{ name: "Mahmud Afif Alkar" }],
  openGraph: {
    title: "Alkar Al-Khayr | Where Amanah Becomes Impact",
    description: "Building trust, serving communities, and creating lasting humanitarian impact across the Philippines.",
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${notoArabic.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <ChatWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
