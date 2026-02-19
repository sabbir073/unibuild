"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    alt: "Warehouse Epoxy",
    category: "Industrial",
    title: "Pharmaceutical Warehouse",
    large: true,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=2000&auto=format&fit=crop",
    alt: "Car Parking",
    category: "Commercial",
    title: "Shopping Mall Parking",
    large: false,
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
    alt: "Factory Floor",
    category: "Heavy Industry",
    title: "Textile Mill Floor",
    large: false,
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2069&auto=format&fit=crop",
    alt: "Polished Concrete",
    category: "Architecture",
    title: "Start-up Office Polished Concrete",
    large: true,
  },
];

export default function ProjectsGallery() {
  return (
    <section id="projects" className="py-24 bg-surface relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              Portfolio
            </span>
            <h2 className="text-4xl font-bold text-primary mt-2">Recent Projects</h2>
            <div className="w-20 h-1 bg-accent mt-4 rounded" />
          </div>
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-accent transition mt-6 md:mt-0"
          >
            View All Projects <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Masonry grid — exact from HTML: auto-rows-[300px] */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ gridAutoRows: "300px" }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative rounded-xl overflow-hidden cursor-pointer ${
                project.large ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={project.src}
                alt={project.alt}
                fill
                className="object-cover transform group-hover:scale-110 transition duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
              />
              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-8">
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition duration-500 delay-75">
                  {project.category}
                </span>
                <h3
                  className={`text-white font-bold transform translate-y-4 group-hover:translate-y-0 transition duration-500 delay-100 ${
                    project.large ? "text-2xl" : "text-xl"
                  }`}
                >
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition"
          >
            View All Projects <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
