"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Play, Award } from "lucide-react";

const HexFloor = dynamic(() => import("./HexFloor"), { ssr: false });

export default function HeroSection() {
  return (
    <section id="home" className="relative py-20 lg:py-32 overflow-hidden bg-surface">
      {/* Three.js Canvas Container */}
      <div id="hero-canvas-container">
        <HexFloor />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="relative">
          <span className="inline-block py-1 px-3 rounded bg-accent/10 text-accent text-xs font-bold tracking-widest uppercase mb-6">
            Industrial Flooring & Construction Chemicals
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
            Building <br />
            <span className="text-accent">Protection</span> <br />
            Excellence.
          </h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
            Bangladesh&apos;s leading industrial flooring company. We specialize in Epoxy, PU,
            Polished Concrete, Waterproofing & Construction Chemical solutions. Quality Products,
            Professional Services since 2011.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/services"
              className="bg-accent text-white px-8 py-4 rounded font-bold uppercase shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition duration-300 tracking-wider"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="border border-primary text-primary px-8 py-4 rounded font-bold uppercase hover:bg-primary hover:text-white transition duration-300 tracking-wider"
            >
              Get A Quote
            </Link>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <div className="relative w-full h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                alt="Industrial Construction Site"
                fill
                className="object-cover hover:scale-105 transition duration-700"
                priority
              />
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

            {/* Badge bottom-left */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg border border-white/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-primary font-bold text-lg">12+ Years</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Of Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
