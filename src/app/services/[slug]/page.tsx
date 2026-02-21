import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import { services } from "@/data/services";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} — UNiBUILD Bangladesh`,
    description: service.description.slice(0, 160),
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const currentIndex = services.findIndex((s) => s.slug === slug);
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : null;
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/services" className="hover:text-accent transition">Services</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">{service.shortTitle}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{service.title}</h1>
          <p className="text-accent font-medium text-lg">{service.tagline}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <p className="text-lg text-gray-600 leading-relaxed mb-8">{service.description}</p>

              {service.details.map((detail, i) => (
                <p key={i} className="text-gray-500 leading-relaxed mb-4">{detail}</p>
              ))}

              {/* Benefits */}
              <h3 className="text-2xl font-bold text-primary mt-12 mb-6">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-surface rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-gray-600 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Usage Areas */}
              {service.usageAreas && service.usageAreas.length > 0 && (
                <>
                  <h3 className="text-2xl font-bold text-primary mt-12 mb-6">Usage Areas</h3>
                  <div className="flex flex-wrap gap-3">
                    {service.usageAreas.map((area, i) => (
                      <span key={i} className="px-4 py-2 bg-primary/5 text-primary rounded-full text-sm font-medium">
                        {area}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-surface rounded-2xl p-8 sticky top-24">
                <h3 className="text-xl font-bold text-primary mb-6">All Services</h3>
                <ul className="space-y-3">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={`flex items-center justify-between py-3 px-4 rounded-lg text-sm font-medium transition ${
                          s.slug === slug
                            ? "bg-accent text-white"
                            : "text-gray-600 hover:bg-white hover:text-accent"
                        }`}
                      >
                        {s.shortTitle}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8 p-6 bg-primary rounded-xl text-center">
                  <h4 className="text-white font-bold text-lg mb-2">Need This Service?</h4>
                  <p className="text-gray-400 text-sm mb-4">Get a free consultation and quote today.</p>
                  <Link
                    href="/contact"
                    className="bg-accent text-white px-6 py-3 rounded font-bold text-sm uppercase tracking-wider hover:bg-accent/90 transition inline-block"
                  >
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-16 pt-8 border-t border-gray-100">
            {prevService ? (
              <Link href={`/services/${prevService.slug}`} className="flex items-center gap-2 text-primary hover:text-accent transition font-medium">
                <ArrowLeft className="w-5 h-5" />
                {prevService.shortTitle}
              </Link>
            ) : <div />}
            {nextService ? (
              <Link href={`/services/${nextService.slug}`} className="flex items-center gap-2 text-primary hover:text-accent transition font-medium">
                {nextService.shortTitle}
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Get Started?</h2>
          <p className="text-gray-500 mb-8">Contact us today for a free consultation about your {service.shortTitle.toLowerCase()} project.</p>
          <Link
            href="/contact"
            className="bg-primary text-white px-10 py-5 rounded font-bold uppercase hover:bg-accent transition duration-300 tracking-wider inline-flex items-center gap-2"
          >
            Contact Us <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
