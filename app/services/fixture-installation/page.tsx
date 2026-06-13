import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import {
  Wrench,
  Droplets,
  Home,
  Settings,
  Plug,
  ShieldCheck,
} from "lucide-react";

const fixtures = [
  {
    icon: Droplets,
    title: "Sinks & Faucets",
    description:
      "Kitchen, bathroom, bar, and utility sinks — plus all faucet types including pull-down, touchless, and vessel. We handle supply line hookups, drain connections, and flawless sealing.",
  },
  {
    icon: Home,
    title: "Toilets",
    description:
      "Standard, comfort-height, dual-flush, and pressure-assist toilets. Full installation includes wax ring replacement, flange inspection, tank setup, and water line connection.",
  },
  {
    icon: Wrench,
    title: "Showers & Tubs",
    description:
      "Shower valve replacement, bathtub installs, shower enclosures, and tub-to-shower conversions. We ensure proper waterproofing, drainage, and code-compliant connections.",
  },
  {
    icon: Settings,
    title: "Garbage Disposals",
    description:
      "Continuous-feed and batch-feed disposals from InSinkErator, Waste King, and Moen. Includes electrical wiring, mounting assembly, and dishwasher drain connection.",
  },
  {
    icon: ShieldCheck,
    title: "Water Softeners",
    description:
      "Whole-house water softener installation with brine tank setup, bypass valve configuration, and hardness testing. Enjoy scale-free plumbing and softer skin with every shower.",
  },
  {
    icon: Plug,
    title: "Outdoor Spigots",
    description:
      "Frost-free hose bibbs, yard hydrants, and outdoor faucet installations. We install with proper backflow prevention and winterization shutoffs to protect against freezing.",
  },
];

const processSteps = [
  {
    number: 1,
    title: "Assessment",
    description:
      "We inspect your existing plumbing, take measurements, and discuss your needs — from fixture style preferences to water pressure considerations.",
  },
  {
    number: 2,
    title: "Preparation",
    description:
      "We shut off water supply lines, protect surrounding surfaces, and prepare the space. Any old fixtures are carefully removed and disposed of.",
  },
  {
    number: 3,
    title: "Installation",
    description:
      "Your new fixtures are mounted, connected, sealed, and leveled with precision. We test every connection for leaks and confirm proper operation before we leave.",
  },
  {
    number: 4,
    title: "Cleanup & Walkthrough",
    description:
      "We clean the work area, haul away debris, and walk you through your new fixtures — including care tips and warranty information so you get the most from your investment.",
  },
];

export default function FixtureInstallationPage() {
  return (
    <>
      {/* ── Hero ── */}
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
            title="Fixture Installation"
            description="From sinks and toilets to water softeners and outdoor spigots — our licensed plumbers install every residential fixture with precision, speed, and a clean finish you'll love."
            light
          />
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Overview"
                title="Expert Fixture Installation, Done Right"
                description="Whether you're remodeling a bathroom, upgrading your kitchen, or replacing a worn-out toilet, proper installation is the difference between a fixture that lasts decades and one that leaks within months."
                align="left"
              />
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Our licensed plumbers bring years of hands-on experience to every
                job — no subcontractors, no shortcuts. We use only industry-grade
                fittings, ensure every connection is properly torqued and sealed,
                and pressure-test everything before we pack up. Plus, every
                installation is backed by our workmanship guarantee so you can
                feel confident the job was done right the first time.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-primary/10 flex items-center justify-center">
              <Wrench className="w-20 h-20 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Fixtures We Install ── */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Install"
            title="Fixtures We Install"
            description="We work with every major brand and fixture type — from budget-friendly replacements to high-end upgrades that transform your space."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fixtures.map((fixture) => (
              <div
                key={fixture.title}
                className="group bg-white rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <fixture.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {fixture.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {fixture.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Installation Process ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Process"
            title="Our Installation Process"
            description="Every fixture installation follows our proven four-step process to ensure consistent quality, clear communication, and complete satisfaction."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-lg">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <CTABanner
        title="Ready to Upgrade Your Fixtures?"
        description="Whether it's a single toilet replacement or a full bathroom remodel, our team is ready to deliver quality installation with upfront pricing and zero surprises."
      />
    </>
  );
}
