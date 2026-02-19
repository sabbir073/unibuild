"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Check, Quote } from "lucide-react";

const FloatingShapes = dynamic(() => import("./FloatingShapes"), { ssr: false });

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "500+", label: "Projects Done" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Team" },
];

const checkItems = [
  "Imported High-Grade Raw Materials",
  "Certified & Experienced Applicators",
  "On-Time Project Handover",
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-primary relative overflow-hidden text-white">
      {/* Floating shapes background (opacity-30 exact from HTML) */}
      <div
        id="features-canvas-container"
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
      >
        <FloatingShapes />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm block mb-2">
              Why Choose UNiBUILD?
            </span>
            <h2 className="text-4xl font-bold leading-tight mb-6">
              Built To Last. <br /> Engineered For{" "}
              <span className="text-accent">Success.</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              We don&apos;t just pour concrete; we engineer surfaces that withstand the toughest
              industrial environments. With over a decade of experience, we are the trusted partner
              for Bangladesh&apos;s top conglomerates.
            </p>

            {/* Stats 2×2 grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm"
                >
                  <h4 className="text-3xl font-bold text-accent mb-1">{s.value}</h4>
                  <p className="text-sm text-gray-400 uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Checklist */}
            <ul className="space-y-4">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Testimonial card (exact from HTML) */}
          <div className="relative">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
              <Quote className="w-12 h-12 text-accent mb-6" />
              <p className="text-xl italic text-gray-300 mb-6">
                &ldquo;UNiBUILD&apos;s team transformed our factory floor. The epoxy coating is
                durable, easy to clean, and looks fantastic. Highly recommended for heavy industrial
                use.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-500 rounded-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                    alt="Client"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h5 className="font-bold text-white">Project Manager</h5>
                  <p className="text-xs text-accent uppercase tracking-wider">
                    Leading Pharma Co.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
