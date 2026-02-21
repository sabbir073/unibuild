import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check, Target, Eye, Award, Users, Clock, Shield } from "lucide-react";

export const metadata = {
  title: "About Us — UNiBUILD Bangladesh",
  description: "Bangladesh-based Industrial, Commercial, and residential Flooring and construction chemicals application company since 2011.",
};

const stats = [
  { icon: Award, value: "12+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Projects Completed" },
  { icon: Clock, value: "40+", label: "Chemical Categories" },
  { icon: Shield, value: "500+", label: "Products Available" },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About UNiBUILD Bangladesh</h1>
          <p className="text-gray-400 max-w-2xl text-lg">Building Protection Services, Construction Chemicals & Water Proofing since 2011.</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-bold tracking-widest uppercase text-sm block mb-2">Who We Are</span>
              <h2 className="text-4xl font-bold text-primary mb-6">Leading Industrial Flooring Company in Bangladesh</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                UNiBUILD Bangladesh is a Bangladesh-based Industrial, Commercial, and residential Flooring and construction chemicals application company. We deal with all types of construction chemicals like waterproofing, floor hardener, epoxy flooring, and all types of industrial flooring systems like Self-leveling Epoxy Flooring and polyurethane flooring systems, Epoxy PU Flooring, Epoxy Floor Coating, etc.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                UNiBUILD has built a reputation by working with quality products, economical solutions, and efficient service since the company&apos;s inception. Our constant research and a passion to do something different from the rest have enabled us to gain a respectable position in the related field and a cutting edge from our competitors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                With our immense knowledge, we become the leading Industrial flooring company & construction chemicals and are handling most of the prestigious projects in Bangladesh. We have rightly utilized our valuable experience of a decade in the related field and made a mark on our own.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="text-center p-4 bg-surface rounded-xl">
                      <Icon className="w-8 h-8 text-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold text-primary">{stat.value}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                  alt="UNiBUILD Bangladesh Services"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authorized Distributor */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-accent font-bold tracking-widest uppercase text-sm block mb-2">Trusted Partner</span>
            <h2 className="text-3xl font-bold text-primary mb-6">Authorized Applicator & Distributor</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              UNiBUILD is the authorized Applicator and Contractor of class construction chemical company, Elite PIDILITE, CP Crete — more than 500 products serving 40 construction chemical categories.
            </p>
            <p className="text-gray-600 leading-relaxed">
              UNiBUILD Bangladesh is the authorized distributor and applicator of world-leading industrial flooring company & construction chemicals Products in the USA, UK, Malaysia, Germany, Vietnam, and Singapore, Bangladesh. In Bangladesh since 2011, UNiBUILD Bangladesh with over 12 years of industry expertise, we are trusted for Epoxy PU flooring. We genuinely care about our customers, our objective is to provide the highest level of service, the highest quality products, and the best technical support in the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="p-8 bg-surface rounded-2xl border border-gray-100">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                To develop and adopt the country&apos;s industrial sector by using our knowledge, raw materials, and manpower efficiency applying also expanding our idea sharing.
              </p>
              <p className="text-gray-600 leading-relaxed">
                To provide our clients with the resources to complete their projects safely, on-time delivery projects, budget allocation fulfillment, and serve high-quality standards by integrating motivated, flexible and focused teamwork, a dedicated project management team, and outstanding craftsmanship in an injury and drugs-free work environment that encourages new ideas, new innovation and growth.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 bg-surface rounded-2xl border border-gray-100">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                To build and maintain long-term relationships based on the highest levels of professionalism, integrity, performance, value, honesty, and client satisfaction in our relationship with our suppliers, sub-contractors, Business partners, and clients.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are dynamic and visionary and committed to improving industrial protective coating through the transforming power of chemistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose UNiBUILD?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Quality Products", desc: "Imported high-grade raw materials from world-leading manufacturers." },
              { title: "Expert Team", desc: "Certified & experienced applicators with 12+ years of industry expertise." },
              { title: "On-Time Delivery", desc: "Dedicated project management ensuring on-time project handover every time." },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white/5 rounded-xl border border-white/10">
                <h4 className="text-xl font-bold text-accent mb-3">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Work With Us?</h2>
          <p className="text-gray-500 mb-8">Get in touch to discuss your next project.</p>
          <Link href="/contact" className="bg-primary text-white px-10 py-5 rounded font-bold uppercase hover:bg-accent transition duration-300 tracking-wider inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
