import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions — UNiBUILD Bangladesh",
  description: "Terms and conditions for UNiBUILD Bangladesh services.",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">Terms & Conditions</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white">Terms & Conditions</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 prose prose-gray max-w-none">
          <p className="text-gray-500 mb-8">Last updated: February 2026</p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            By accessing and using the services provided by UNiBUILD Bangladesh, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">2. Services</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            UNiBUILD Bangladesh provides industrial flooring, construction chemicals, waterproofing, and related building protection services. All services are subject to availability and our acceptance of your order or project request.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">3. Quotations & Pricing</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            All quotations provided are valid for 30 days from the date of issue unless otherwise stated. Pricing may vary based on site conditions, material requirements, and project scope. Final pricing will be confirmed after site inspection.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">4. Project Execution</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Project timelines are estimates and may be affected by weather conditions, site readiness, material availability, and other factors beyond our control. We strive to complete all projects within the agreed timeline and will communicate any delays promptly.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">5. Warranty</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            UNiBUILD Bangladesh provides warranty on workmanship and materials as specified in individual project contracts. Warranty terms vary by service type and are detailed in the project agreement. Warranty does not cover damage caused by misuse, neglect, or force majeure events.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">6. Payment Terms</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Payment terms will be outlined in the project quotation and contract. Generally, an advance payment is required before project commencement, with the balance due upon project completion and handover. Late payments may incur additional charges.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">7. Client Responsibilities</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Clients are responsible for ensuring site access, providing accurate project specifications, obtaining necessary permits, and ensuring the site is ready for work as agreed. Any delays caused by client-side issues may affect the project timeline and cost.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">8. Limitation of Liability</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            UNiBUILD Bangladesh shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the total amount paid for the specific service in question.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">9. Intellectual Property</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            All content on this website, including text, images, logos, and designs, is the property of UNiBUILD Bangladesh and is protected by intellectual property laws. Unauthorized use or reproduction is prohibited.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">10. Contact Information</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            For any questions regarding these terms, please contact us at:
          </p>
          <ul className="text-gray-600 space-y-2 mb-4">
            <li>Email: info.unibuildbd@gmail.com</li>
            <li>Phone: +88 01718-846364</li>
            <li>Address: Ripon Tower, House: 2049, Road: Faydabad Transmitter, Dakshin Khan, Dhaka -1230</li>
          </ul>
        </div>
      </section>
    </>
  );
}
