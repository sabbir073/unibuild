import Link from "next/link";
import { ArrowRight, ChevronRight, Layers, Gem, Droplets, Factory, FlaskConical, CarFront, Paintbrush, PaintBucket, Hammer, Palette, Pipette, LinkIcon, Wrench, Sparkles, Split, Package } from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, any> = {
  Layers, Gem, Droplets, Factory, FlaskConical, CarFront, Paintbrush, PaintBucket, Hammer, Palette, Pipette, Link: LinkIcon, Wrench, Sparkles, Split, Package,
};

export const metadata = {
  title: "Our Services — UNiBUILD Bangladesh",
  description: "Comprehensive industrial flooring and construction chemical solutions. Epoxy, Polished Concrete, Waterproofing, Floor Hardener and more.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">Services</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-gray-400 max-w-2xl text-lg">Comprehensive industrial flooring and construction chemical solutions tailored for heavy industry, commercial spaces, and residential complexes.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Layers;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition">{service.shortTitle}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed text-sm line-clamp-3">{service.description}</p>
                  <span className="inline-flex items-center text-sm font-bold text-primary uppercase tracking-wider group-hover:text-accent transition">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Need A Custom Solution?</h2>
          <p className="text-gray-500 mb-8">Contact us today for a free consultation about your flooring project.</p>
          <Link
            href="/contact"
            className="bg-primary text-white px-10 py-5 rounded font-bold uppercase hover:bg-accent transition duration-300 tracking-wider inline-flex items-center gap-2"
          >
            Get Free Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
