import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amarasnails.com.gh"),
  title: {
    default: "AMARA's NAIL SUPPLYS",
    template: "%s | AMARA's NAIL SUPPLYS",
  },
  description:
    "Premium nail supplies for nail techs. Shop gel polishes, nail tools, care products, and accessories for salon-quality results.",
  openGraph: {
    title: "AMARA's NAIL SUPPLYS - Premium Nail Supplies",
    description: "Professional-grade nail supplies trusted by nail techs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
