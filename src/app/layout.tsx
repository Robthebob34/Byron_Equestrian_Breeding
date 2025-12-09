import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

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
  title: "Byron Equestrian | Excellence in Breeding",
  description: "Premier equestrian breeding facility specializing in quality sport horses. Discover our foals, broodmares, stallions, and performance horses.",
  keywords: ["equestrian", "horse breeding", "sport horses", "dressage", "show jumping", "foals for sale", "stallions", "broodmares"],
  openGraph: {
    title: "Byron Equestrian | Excellence in Breeding",
    description: "Premier equestrian breeding facility specializing in quality sport horses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
