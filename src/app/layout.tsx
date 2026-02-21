import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "UNiBUILD Bangladesh — Industrial Flooring Excellence",
  description:
    "Bangladesh's leading industrial flooring company. Epoxy, PU, Polished Concrete, Waterproofing & Construction Chemicals. 12+ years, 500+ projects.",
  keywords:
    "epoxy flooring, industrial flooring, polished concrete, waterproofing, floor hardener, Bangladesh, construction chemicals, UNiBUILD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-surface text-primary">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
