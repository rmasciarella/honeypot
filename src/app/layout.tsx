import type { Metadata } from "next";
import { Cormorant, Montserrat } from "next/font/google";

import { CartProvider } from "@/components/storefront/cart-provider";

import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Honeypot Las Vegas",
  description:
    "Modern storefront rebuild for Honeypot Las Vegas: crystals, ritual oils, herbs, candles, books, bracelets, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${montserrat.variable}`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
