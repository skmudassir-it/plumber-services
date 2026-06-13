import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import {
  Droplets,
  Wrench,
  Flame,
  Plug,
  AlertTriangle,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    description:
      "Advanced leak detection technology to find and fix leaks fast — before they cause serious damage to your property.",
    href: "/services/leak-repair",
  },
  {
    icon: Wrench,
    title: "Drain Cleaning",
    description:
      "Hydro-jetting and professional drain snaking to clear stubborn clogs and keep your pipes flowing freely.",
    href: "/services/drain-cleaning",
  },
  {
    icon: Flame,
    title: "Water Heater Services",
    description:
      "Installation, repair, and maintenance of tank and tankless water heaters. Hot water when you need it.",
    href: "/services/water-heater",
  },
  {
    icon: Plug,
    title: "Pipe Repair & Replacement",
    description:
      "Full pipe repair and replacement services — from small leaks to complete repiping. Durable, code-compliant solutions.",
    href: "/services/pipe-repair",
  },
  {
    icon: Droplets,
    title: "Fixture Installation",
    description:
      "Expert installation of sinks, faucets, toilets, showers, garbage disposals, and all plumbing fixtures.",
    href: "/services/fixture-installation",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Plumbing",
    description:
      "24/7 emergency response for burst pipes, major leaks, sewer backups, and any plumbing crisis.",
    href: "/services/emergency",
  },
  {
    icon: Building2,
    title: "Commercial Plumbing",
    description:
      "Full-service commercial plumbing for offices, restaurants, retail, and multi-unit properties.",
    href: "/services/commercial",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden py-20">
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Plumbing Services"
            description="From routine maintenance to emergency repairs, our licensed plumbers handle it all with precision and care."
            light={true}
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group bg-white rounded-2xl shadow-card hover:-translate-y-1 p-6 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Learn more
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
