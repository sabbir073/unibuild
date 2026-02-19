"use client";

import { Phone, Mail, Facebook, Linkedin, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 text-sm hidden md:block relative z-20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent" />
              +88 01718-846364
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent" />
              info.unibuildbd@gmail.com
            </span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-accent transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm relative">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">
              U
            </div>
            <div>
              <span className="block font-bold text-2xl text-primary leading-none tracking-tight">
                UNiBUILD
              </span>
              <span className="block text-xs font-medium text-gray-400 tracking-widest uppercase">
                Bangladesh
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-primary">
            <a href="#home" className="hover:text-accent transition uppercase tracking-wide">
              Home
            </a>
            <a href="#about" className="hover:text-accent transition uppercase tracking-wide">
              About
            </a>
            <a href="#services" className="hover:text-accent transition uppercase tracking-wide">
              Services
            </a>
            <a href="#projects" className="hover:text-accent transition uppercase tracking-wide">
              Projects
            </a>
            <a href="#contact" className="hover:text-accent transition uppercase tracking-wide">
              Contact
            </a>
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-primary text-white px-6 py-3 rounded text-sm font-bold uppercase hover:bg-accent transition duration-300 tracking-wider"
            >
              Get A Quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-primary">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>
    </>
  );
}
