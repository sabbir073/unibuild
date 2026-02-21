import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Our Projects — UNiBUILD Bangladesh",
  description: "Browse our portfolio of 500+ completed industrial flooring projects across Bangladesh.",
};

const projects = [
  { title: "Pharmaceutical Warehouse Epoxy", category: "Industrial", image: "https://images.unsplash.com/photo-1559252092-7a9cc9ef1933?q=80&w=2070&auto=format&fit=crop" },
  { title: "Factory Floor Hardener", category: "Heavy Industry", image: "https://images.unsplash.com/photo-1617617558346-d157b6ae0aeb?q=80&w=2070&auto=format&fit=crop" },
  { title: "ETP Protective Coating", category: "Chemical Plant", image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=2069&auto=format&fit=crop" },
  { title: "Rooftop Waterproofing", category: "Commercial", image: "https://images.unsplash.com/photo-1553169507-38833977274b?q=80&w=2070&auto=format&fit=crop" },
  { title: "Fair Face Skim Coating", category: "Architecture", image: "https://images.unsplash.com/photo-1562392014-7f146e573dbd?q=80&w=2070&auto=format&fit=crop" },
  { title: "Decorative Concrete Flooring", category: "Residential", image: "https://images.unsplash.com/photo-1638368885492-7df8ff32920d?q=80&w=2070&auto=format&fit=crop" },
  { title: "Surface Treatment Project", category: "Industrial", image: "https://images.unsplash.com/photo-1685464197603-787dabbdecbd?q=80&w=2070&auto=format&fit=crop" },
  { title: "Car Parking Flooring", category: "Commercial", image: "https://images.unsplash.com/photo-1657499573591-077d5a7fbf76?q=80&w=2070&auto=format&fit=crop" },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">Projects</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Projects</h1>
          <p className="text-gray-400 max-w-2xl text-lg">Over 500+ completed projects across Bangladesh — Industrial, Commercial, and Residential.</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ gridAutoRows: "300px" }}>
            {projects.map((project, i) => (
              <div
                key={i}
                className={`group relative rounded-xl overflow-hidden cursor-pointer ${i === 0 || i === 5 ? "lg:col-span-2" : ""}`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-8">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition duration-500 delay-75">
                    {project.category}
                  </span>
                  <h3 className="text-white text-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition duration-500 delay-100">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Have A Project In Mind?</h2>
          <p className="text-gray-500 mb-8">Contact us to discuss your flooring requirements and get a free quote.</p>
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
