import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — UNiBUILD Bangladesh",
  description: "Privacy policy for UNiBUILD Bangladesh website and services.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-accent transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent">Privacy Policy</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 prose prose-gray max-w-none">
          <p className="text-gray-500 mb-8">Last updated: February 2026</p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            UNiBUILD Bangladesh collects information that you voluntarily provide when contacting us, requesting quotes, or using our services. This may include your name, email address, phone number, company name, and project details.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 leading-relaxed mb-4">We use the information collected to:</p>
          <ul className="text-gray-600 space-y-2 mb-4 list-disc pl-6">
            <li>Respond to your inquiries and provide quotes</li>
            <li>Deliver and manage our services</li>
            <li>Communicate about ongoing projects</li>
            <li>Send relevant updates about our services (with your consent)</li>
            <li>Improve our website and services</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">3. Information Sharing</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We do not sell, trade, or rent your personal information to third parties. We may share information with trusted partners who assist us in operating our website and conducting our business, as long as those parties agree to keep this information confidential.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">4. Data Security</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We implement reasonable security measures to protect your personal information. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">5. Cookies</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our website. You can choose to disable cookies through your browser settings.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">6. Third-Party Links</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">7. Your Rights</h2>
          <p className="text-gray-600 leading-relaxed mb-4">You have the right to:</p>
          <ul className="text-gray-600 space-y-2 mb-4 list-disc pl-6">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal data</li>
            <li>Opt out of marketing communications</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">8. Changes to This Policy</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">9. Contact Us</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            If you have any questions about this Privacy Policy, please contact us:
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
