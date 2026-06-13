import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

export function ServicesOverview() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Services"
          title="Complete Plumbing Solutions"
          description="From routine maintenance to emergency repairs, our licensed plumbers handle it all with precision and care."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group bg-white rounded-2xl shadow-card hover:shadow-elevated hover:-translate-y-1 p-6 transition-all duration-300"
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

        <div className="mt-12 text-center">
          <Button
            render={<Link href="/services" />}
            variant="outline"
            size="lg"
          >
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
