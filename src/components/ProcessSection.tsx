"use client";

import { MessageSquare, ClipboardCheck, PaintBucket, ThumbsUp } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Consultation",
    desc: "We analyze your requirements and floor conditions to recommend the perfect solution.",
    num: 1,
  },
  {
    icon: ClipboardCheck,
    title: "Site Preparation",
    desc: "Rigorous surface preparation including grinding and cleaning for maximum adhesion.",
    num: 2,
  },
  {
    icon: PaintBucket,
    title: "Application",
    desc: "Expert application of multi-layer coating systems by our skilled technicians.",
    num: 3,
  },
  {
    icon: ThumbsUp,
    title: "Handover",
    desc: "Final quality inspection and project delivery with warranty assurance.",
    num: 4,
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            How We Work
          </span>
          <h2 className="text-4xl font-bold text-primary mt-2 mb-4">Our Application Process</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded" />
        </div>

        <div className="relative">
          {/* Connecting line desktop — exact from HTML: absolute top-1/2 */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="group text-center bg-white p-6">
                  <div className="w-20 h-20 mx-auto bg-surface rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-6 group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 relative">
                    <Icon className="w-8 h-8" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {step.num}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
