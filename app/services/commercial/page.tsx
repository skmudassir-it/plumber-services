import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/button";
import {
  Wrench,
  ShieldCheck,
  Clock,
  Droplets,
  Flame,
  Star,
} from "lucide-react";

const industries = [
  {
    icon: Flame,
    title: "Restaurants",
    description:
      "Grease traps, dishwashers, ice machines, and high-volume kitchens demand specialized plumbing that meets health code standards. We keep your kitchen running so you can focus on your guests.",
  },
  {
    icon: Star,
    title: "Offices",
    description:
      "Restroom banks, kitchenettes, water fountains, and break rooms — your employees and clients expect working plumbing. We handle scheduled maintenance and emergency repairs with minimal disruption.",
  },
  {
    icon: Star,
    title: "Retail",
    description:
      "Customer restrooms, back-of-house sinks, and fire sprinkler tie-ins. We work around your business hours to keep your store open and your customers comfortable.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Family",
    description:
      "Apartment complexes, condominiums, and senior living facilities with hundreds of units rely on us for central boiler systems, drain stacks, and tenant emergency calls — all coordinated with property management.",
  },
  {
    icon: Wrench,
    title: "Industrial",
    description:
      "Large-diameter process piping, backflow preventers, booster pumps, and water treatment systems. Our commercial team handles high-capacity systems that standard residential plumbers can't touch.",
  },
  {
    icon: ShieldCheck,
    title: "Healthcare",
    description:
      "Hospitals, clinics, and dental offices require medical gas piping, sterilization-ready plumbing, and fail-safe backflow prevention. We're certified for healthcare-grade installations and maintenance.",
  },
];

const commercialServices = [
  {
    icon: Clock,
    title: "Preventative Maintenance",
    description:
      "Scheduled inspections, drain cleaning, water heater flushing, and backflow testing. Our maintenance programs catch small issues before they become expensive emergencies that shut down your business.",
  },
  {
    icon: ShieldCheck,
    title: "Backflow Prevention",
    description:
      "Annual testing, repair, and installation of RPZ and double-check backflow preventers to protect your water supply. We file compliance paperwork with your municipality so you stay code-compliant.",
  },
  {
    icon: Droplets,
    title: "Grease Trap Service",
    description:
      "Complete grease trap cleaning, maintenance, and replacement for restaurants and commercial kitchens. We handle the messy work and ensure you pass health department inspections every time.",
  },
  {
    icon: Flame,
    title: "Commercial Water Heaters",
    description:
      "High-BTU tank systems, boiler-fed storage tanks, and tankless rack systems for hotels, gyms, and apartment buildings. We install, repair, and maintain commercial-grade water heating at any scale.",
  },
];

const whyBusinesses = [
  {
    icon: Clock,
    title: "Minimal Downtime",
    description:
      "We schedule work around your operating hours — nights, weekends, and after close. Our team works fast and clean so your business keeps running with as little interruption as possible.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description:
      "Every technician carries full commercial licensing, bonding, and liability insurance. Your property and operations are protected, and we meet every insurance and compliance requirement.",
  },
  {
    icon: Wrench,
    title: "Single-Source Solution",
    description:
      "No need to juggle multiple contractors. From grease traps to boiler rooms to tenant units, our commercial team handles everything plumbing-related across your entire property.",
  },
  {
    icon: Star,
    title: "Long-Term Partnerships",
    description:
      "Most of our commercial clients have been with us for years. We learn your building's plumbing inside and out so we can anticipate issues and plan preventive work before problems arise.",
  },
];

export default function CommercialPlumbingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden py-20">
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
            label="Commercial"
            title="Commercial Plumbing Services"
            description="Reliable, code-compliant plumbing for businesses of every size — from single-location restaurants to multi-building industrial campuses. We keep your operations running with planned maintenance and rapid emergency response."
            light={true}
          />
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              render={<Link href="/contact" />}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8"
            >
              Request a Commercial Quote
            </Button>
            <a
              href="tel:+15551234567"
              className="text-white hover:text-accent font-medium transition-colors"
            >
              Call (555) 123-4567 &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Who We Work With"
            title="Industries We Serve"
            description="Every industry has unique plumbing demands. Our commercial team brings the right expertise, equipment, and certifications for your specific business."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry) => (
              <div
                key={industry.title}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{industry.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commercial Services */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Offer"
            title="Our Commercial Services"
            description="Comprehensive commercial plumbing — from preventive maintenance programs to emergency repairs and large-scale system installations."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {commercialServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="The Difference"
            title="Why Businesses Choose Us"
            description="More than just a plumbing contractor — we're a partner who understands that your business can't afford downtime, compliance risk, or surprise invoices."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyBusinesses.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Partner with a Commercial Plumbing Team You Can Trust?"
        description="Whether you need a preventive maintenance plan, an emergency repair, or a complete plumbing system for a new build, our commercial team has the experience and capacity to deliver."
        primaryLabel="Get a Commercial Quote"
        primaryHref="/contact"
        secondaryLabel="Call (555) 123-4567"
        secondaryHref="tel:+15551234567"
      />
    </>
  );
}
