"use client";

import Link from "next/link";
import { Layers, Gem, Droplets, Factory, FlaskConical, CarFront, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Epoxy Flooring",
    slug: "epoxy-flooring",
    desc: "Self-levelling, 3D, and industrial grade epoxy systems designed for extreme durability and chemical resistance.",
  },
  {
    icon: Gem,
    title: "Polished Concrete",
    slug: "polished-concrete",
    desc: "Transform ordinary concrete into a stunning, mirror-like surface. Dust-proof, eco-friendly, and low maintenance.",
  },
  {
    icon: Droplets,
    title: "Waterproofing",
    slug: "waterproofing",
    desc: "Advanced protection for rooftops, basements, and water tanks. Leak-proof membranes with heat resistance.",
  },
  {
    icon: Factory,
    title: "Floor Hardener",
    slug: "floor-hardener",
    desc: "Non-metallic, non-oxidising concrete floor hardener. Increases abrasion resistance for heavy duty areas.",
  },
  {
    icon: FlaskConical,
    title: "ETP Coating",
    slug: "etp-coating",
    desc: "Chemical resistant protective coating for Effluent Treatment Plants. Acid and corrosion protection.",
  },
  {
    icon: CarFront,
    title: "Car Parking",
    slug: "car-parking",
    desc: "Anti-skid, abrasion resistant floor coating systems specifically designed for car parking decks.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            What We Do
          </span>
          <h2 className="text-4xl font-bold text-primary mt-2 mb-4">
            Professional Flooring Services
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded" />
          <p className="mt-6 text-gray-500">
            Comprehensive construction chemical solutions tailored for heavy industry, commercial
            spaces, and residential complexes.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 relative overflow-hidden"
              >
                <div className="service-icon w-16 h-16 bg-surface rounded-full flex items-center justify-center text-primary mb-6 transition-all duration-500">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition">
                  {service.title}
                </h3>
                <p className="text-gray-500 mb-6 leading-relaxed">{service.desc}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-sm font-bold text-primary uppercase tracking-wider hover-underline-animation"
                >
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                {/* Bottom accent bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </div>
            );
          })}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded font-bold uppercase hover:bg-accent transition duration-300 tracking-wider"
          >
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
