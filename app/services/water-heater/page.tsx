import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/button";
import {
  Flame,
  Wrench,
  Clock,
  Droplets,
  Settings,
  ShieldCheck,
} from "lucide-react";

const serviceCards = [
  {
    icon: Wrench,
    title: "Installation",
    subtitle: "Tank & Tankless",
    description:
      "Professional installation of both traditional tank and modern tankless water heaters. We help you choose the right system for your home — properly sized, code-compliant, and warrantied.",
  },
  {
    icon: Settings,
    title: "Repair",
    subtitle: "All Makes & Models",
    description:
      "Fast, reliable repair for all major brands including Rheem, AO Smith, Bradford White, Navien, and Rinnai. Most repairs completed same-day with fully-stocked trucks.",
  },
  {
    icon: Clock,
    title: "Maintenance",
    subtitle: "Annual Flushing & Inspection",
    description:
      "Extend the life of your water heater with regular maintenance. We flush sediment buildup, inspect the anode rod, check the pressure relief valve, and test all safety controls.",
  },
];

const comparisonPoints = [
  { label: "Lifespan", tank: "10–15 years", tankless: "20+ years" },
  { label: "Upfront Cost", tank: "Lower ($800–$1,800)", tankless: "Higher ($1,500–$4,500)" },
  { label: "Energy Efficiency", tank: "Moderate (EF 0.60–0.70)", tankless: "High (EF 0.90+)", winner: "tankless" },
  { label: "Hot Water Supply", tank: "Limited by tank size", tankless: "Endless on-demand", winner: "tankless" },
  { label: "Space Required", tank: "Large footprint", tankless: "Wall-mounted, compact", winner: "tankless" },
  { label: "Maintenance", tank: "Annual flushing recommended", tankless: "Annual descaling required" },
  { label: "Best For", tank: "Budget-conscious households", tankless: "Energy-conscious homeowners" },
];

const warningSigns = [
  {
    icon: Flame,
    title: "No Hot Water",
    description:
      "If you're getting little to no hot water, your heating element or thermostat may have failed. This is the most obvious sign — don't ignore it.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: Droplets,
    title: "Rusty Water",
    description:
      "Brown or rust-colored water from hot taps indicates corrosion inside the tank. The anode rod may be depleted, or the tank itself may be failing.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Settings,
    title: "Strange Noises",
    description:
      "Popping, banging, or rumbling sounds mean sediment has built up at the bottom of the tank. This reduces efficiency and can lead to tank failure if left unaddressed.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Droplets,
    title: "Water Pooling",
    description:
      "Moisture or standing water around the base of your water heater is a sign of a leak — possibly from a loose connection, a faulty valve, or a cracked tank.",
    color: "bg-blue-50 text-blue-600",
  },
];

export default function WaterHeaterPage() {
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
            label="Our Services"
            title="Water Heater Services"
            description="Expert installation, repair, and maintenance for tank and tankless water heaters — keeping your home warm and comfortable all year round."
            light={true}
          />
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Overview"
                title="Tank vs Tankless: What's Right for You?"
                description="Choosing the right water heater means balancing upfront cost, long-term savings, and your household's hot water demands."
                align="left"
              />
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Traditional tank water heaters store and constantly heat 40–80
                gallons of water, ready when you need it. Tankless models heat
                water on demand, using less energy and never running out — but
                they cost more up front. Whether you're replacing an aging unit
                or building new, our licensed plumbers will guide you through
                the right choice for your home, your budget, and your family's
                needs.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Did You Know?</h3>
                  <p className="text-sm text-muted-foreground">
                    Water heating accounts for ~18% of your home's energy use.
                  </p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  Tank water heaters lose heat through standby energy loss —
                  tankless models eliminate this.
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  A tankless water heater can save $100+ per year on energy
                  bills for an average household.
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  Switching from tank to tankless can qualify you for
                  federal tax credits and local utility rebates.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Water Heater Services */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Do"
            title="Our Water Heater Services"
            description="Complete water heater solutions — from new installations to emergency repairs and preventive maintenance."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((service) => (
              <div
                key={service.title}
                className="group bg-white rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-primary/70 mb-2">
                  {service.subtitle}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tank vs Tankless Comparison */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Comparison"
            title="Tank vs Tankless"
            description="See how traditional tank water heaters stack up against modern tankless systems side by side."
          />
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              {/* Header Row */}
              <div className="grid grid-cols-3 bg-primary text-white">
                <div className="p-4 font-semibold text-sm">Feature</div>
                <div className="p-4 font-semibold text-sm border-x border-white/20">
                  Tank
                </div>
                <div className="p-4 font-semibold text-sm">Tankless</div>
              </div>
              {/* Comparison Rows */}
              {comparisonPoints.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-3 text-sm ${
                    i % 2 === 0 ? "bg-muted/30" : "bg-white"
                  }`}
                >
                  <div className="p-4 font-medium text-foreground">
                    {row.label}
                  </div>
                  <div className="p-4 text-muted-foreground border-x border-border">
                    {row.tank}
                    {row.winner === "tankless" && (
                      <span className="ml-2 inline-block text-xs font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                        Runner-up
                      </span>
                    )}
                  </div>
                  <div className="p-4 text-muted-foreground">
                    {row.tankless}
                    {row.winner === "tankless" && (
                      <span className="ml-2 inline-block text-xs font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                        Winner
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Not sure which is right for your home? Our experts can help you
                decide.
              </p>
              <Button
                render={<Link href="/contact" />}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8"
              >
                Get a Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Watch For"
            title="Signs Your Water Heater Needs Attention"
            description="Catching problems early can save you from a cold shower — or worse, a flooded basement. Here's what to look for."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {warningSigns.map((sign) => (
              <div
                key={sign.title}
                className="bg-white rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${sign.color}`}
                >
                  <sign.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{sign.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {sign.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
