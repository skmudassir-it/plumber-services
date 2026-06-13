import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Clock } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  services: [
    { label: "Leak Detection & Repair", href: "/services/leak-repair" },
    { label: "Drain Cleaning", href: "/services/drain-cleaning" },
    { label: "Water Heater Services", href: "/services/water-heater" },
    { label: "Pipe Repair", href: "/services/pipe-repair" },
    { label: "Fixture Installation", href: "/services/fixture-installation" },
    { label: "Emergency Plumbing", href: "/services/emergency" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/images/logo.png"
                alt="FlowRight Plumbing"
                width={36}
                height={36}
                className="rounded brightness-0 invert"
              />
              <span className="font-bold text-lg text-white">
                FlowRight Plumbing
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Licensed & insured plumbing professionals serving the community
              since 2005. Available 24/7 for emergencies.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
              <span>Licensed • Bonded • Insured</span>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@flowrightplumbing.com"
                  className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  hello@flowrightplumbing.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>123 Pipe Street, Suite 100<br />Springfield, IL 62701</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 flex-shrink-0 text-accent" />
              <span>Available 24/7 — Emergency Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} FlowRight Plumbing. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
