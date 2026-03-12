import type { Metadata } from "next";
import { Inter, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-kufi",
});

export const metadata: Metadata = {
  title: {
    default: "DEYAR — Building Real Value",
    template: "%s | DEYAR",
  },
  description:
    "Egypt's Premier Real Estate Brokerage Platform. Discover premium properties, villas, apartments, and commercial spaces.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  keywords: [
    "real estate",
    "Egypt",
    "properties",
    "brokerage",
    "DEYAR",
    "villa",
    "apartment",
    "New Cairo",
    "North Coast",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${notoKufi.variable} font-sans antialiased text-gray-900 bg-gray-50`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
