import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNiBUILD Bangladesh — Industrial Flooring Excellence",
  description:
    "Bangladesh's leading industrial flooring company. Epoxy, PU, Polished Concrete, Waterproofing & Construction Chemicals. 12+ years, 500+ projects.",
  keywords:
    "epoxy flooring, industrial flooring, polished concrete, waterproofing, floor hardener, Bangladesh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-surface text-primary">{children}</body>
    </html>
  );
}
