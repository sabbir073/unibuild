"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden z-10">
      {/* Fixed parallax background image */}
      <div
        className="absolute inset-0 bg-cover bg-fixed bg-center opacity-10"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop')",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
          Ready to Transform Your{" "}
          <span className="text-accent">Industrial Space?</span>
        </h2>
        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
          Get a free consultation and quote for your next flooring project. Our experts are ready to
          assist you with over 12 years of experience and 500+ completed projects.
        </p>
        <Link
          href="/contact"
          className="bg-primary text-white px-10 py-5 rounded font-bold uppercase hover:bg-black transition duration-300 shadow-2xl tracking-wider inline-flex items-center gap-2"
        >
          Get Free Quote <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
