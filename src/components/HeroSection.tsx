"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Play, Award } from "lucide-react";

const HexFloor = dynamic(() => import("./HexFloor"), { ssr: false });

export default function HeroSection() {
  return (
    <section id="home" className="relative py-20 lg:py-32 overflow-hidden bg-surface">
      {/* Three.js Canvas Container — exact same as HTML */}
      <div id="hero-canvas-container">
        <HexFloor />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="relative">
          <span className="inline-block py-1 px-3 rounded bg-accent/10 text-accent text-xs font-bold tracking-widest uppercase mb-6">
            Precision Industrial Flooring
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
            Engineering <br />
            <span className="text-accent">Perfection</span> <br />
            Underfoot.
          </h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
            We specialize in high-performance Epoxy, PU, and Polished Concrete solutions for
            Bangladesh&apos;s leading industries. Durable, seamless, and built to last.
          </p>
          <div className="flex gap-4">
            <a
              href="#services"
              className="bg-accent text-white px-8 py-4 rounded font-bold uppercase shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition duration-300 tracking-wider"
            >
              Discover Solutions
            </a>
            <a
              href="#contact"
              className="border border-primary text-primary px-8 py-4 rounded font-bold uppercase hover:bg-primary hover:text-white transition duration-300 tracking-wider"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            {/* Main image (exact Unsplash from HTML) */}
            <div className="relative w-full h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Industrial Factory Floor"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>

            {/* Play button — exact CSS class from HTML */}
            <div className="play-btn-pulse">
              <Play className="w-8 h-8 ml-1 fill-current" />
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
