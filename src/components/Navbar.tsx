"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, Facebook, Linkedin, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Epoxy Flooring", href: "/services/epoxy-flooring" },
      { label: "Polished Concrete", href: "/services/polished-concrete" },
      { label: "Waterproofing", href: "/services/waterproofing" },
      { label: "Floor Hardener", href: "/services/floor-hardener" },
      { label: "ETP Coating", href: "/services/etp-coating" },
      { label: "Car Parking", href: "/services/car-parking" },
      { label: "Fair Face Plaster", href: "/services/fair-face-plaster" },
      { label: "PU Flooring", href: "/services/pu-flooring" },
      { label: "View All Services", href: "/services" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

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
            <a href="#" className="hover:text-accent transition" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-accent transition" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm relative">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="UNiBUILD Bangladesh"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-sm text-primary">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                {link.children ? (
                  <>
                    <Link
                      href={link.href}
                      className="hover:text-accent transition uppercase tracking-wide flex items-center gap-1 py-2"
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </Link>
                    {/* Dropdown */}
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[220px]">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-5 py-2.5 text-sm hover:text-accent hover:bg-surface transition ${
                              child.label === "View All Services"
                                ? "border-t border-gray-100 mt-1 pt-3 font-bold text-accent"
                                : "text-gray-600"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="hover:text-accent transition uppercase tracking-wide py-2"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="bg-primary text-white px-6 py-3 rounded text-sm font-bold uppercase hover:bg-accent transition duration-300 tracking-wider"
            >
              Get A Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  {link.children ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="w-full flex items-center justify-between py-3 text-primary font-medium uppercase tracking-wide text-sm"
                      >
                        {link.label}
                        <ChevronDown className={`w-4 h-4 transition ${servicesOpen ? "rotate-180" : ""}`} />
                      </button>
                      {servicesOpen && (
                        <div className="pl-4 pb-2 space-y-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block py-2 text-sm text-gray-600 hover:text-accent transition"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="block py-3 text-primary font-medium uppercase tracking-wide text-sm hover:text-accent transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="block text-center bg-primary text-white px-6 py-3 rounded text-sm font-bold uppercase hover:bg-accent transition duration-300 tracking-wider"
                  onClick={() => setMobileOpen(false)}
                >
                  Get A Quote
                </Link>
              </div>
              <div className="pt-4 space-y-2 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  +88 01718-846364
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent" />
                  info.unibuildbd@gmail.com
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
