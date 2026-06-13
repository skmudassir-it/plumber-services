import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Wrench, ShieldCheck, ArrowRight } from "lucide-react";

const pipeServices = [
  {
    icon: Wrench,
    title: "Copper Pipe Repair",
    description:
      "Expert soldering and repair of copper pipes including pinhole leaks, corroded joints, and freeze-damaged sections. We match existing pipe sizes and types for seamless, long-lasting repairs.",
  },
  {
    icon: Wrench,
    title: "PVC/PEX Replacement",
    description:
      "Modern replacement of aging or damaged plastic plumbing with durable PVC or flexible PEX. Ideal for areas with aggressive water chemistry that corrodes metal pipes faster than expected.",
  },
  {
    icon: ShieldCheck,
    title: "Galvanized Pipe Upgrade",
    description:
      "Full or partial replacement of outdated galvanized steel pipes that have rusted internally, causing low water pressure and discolored water. Upgrade to copper or PEX for better flow and water quality.",
  },
  {
    icon: Wrench,
    title: "Sewer Line Replacement",
    description:
      "Complete sewer line replacement when repairs are no longer viable — including trenchless pipe bursting and traditional open-trench methods. We handle permitting, excavation, and full restoration.",
  },
];

const repairScenarios = [
  {
    title: "Pinhole Leaks",
    description:
      "Small, isolated leaks in otherwise sound copper pipe can be repaired with spot soldering or epoxy patching — no need to replace an entire run.",
  },
  {
    title: "Loose Joints & Fittings",
    description:
      "A leaking threaded connection or compression fitting can often be tightened, re-taped, or re-soldered without cutting out pipe sections.",
  },
  {
    title: "Minor Freeze Damage",
    description:
      "If a pipe froze but only has a small split, and the surrounding pipe is in good condition, a targeted patch or coupling repair can solve the problem.",
  },
];

const replaceScenarios = [
  {
    title: "Extensive Corrosion",
    description:
      "When rust or mineral buildup has narrowed the pipe interior throughout the house, replacement is the only way to restore full water pressure and prevent future leaks.",
  },
  {
    title: "Outdated Materials",
    description:
      "Galvanized steel and polybutylene pipes are prone to catastrophic failure. Upgrading to copper or PEX eliminates the risk and brings your plumbing up to modern code.",
  },
  {
    title: "Recurring Problems",
    description:
      "If you're calling a plumber for the same section of pipe every few months, the cost of repeated repairs quickly exceeds the cost of a permanent replacement.",
  },
];

const materials = [
  {
    title: "Copper",
    description:
      "The gold standard for residential plumbing — durable, corrosion-resistant, and naturally antimicrobial. Copper lasts 50+ years and adds long-term value to your home. Best for hot and cold water supply lines.",
    features: ["50+ year lifespan", "Naturally antimicrobial", "Recyclable & eco-friendly"],
  },
  {
    title: "PEX",
    description:
      "Flexible, freeze-resistant cross-linked polyethylene tubing that's faster to install and more affordable than copper. PEX expands to resist freezing, reduces water hammer, and requires fewer fittings for fewer potential leak points.",
    features: ["Freeze-resistant", "Fewer fittings = fewer leaks", "Color-coded (red/blue)"],
  },
  {
    title: "PVC",
    description:
      "Lightweight, inexpensive, and highly resistant to chemical corrosion. PVC is the go-to material for drain, waste, and vent lines — as well as cold-water supply in some jurisdictions. Easy to work with and very long-lasting.",
    features: ["Chemical corrosion-proof", "Lightweight & affordable", "60+ year lifespan"],
  },
];

export default function PipeRepairPage() {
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
            title="Pipe Repair & Replacement"
            description="From pinhole leaks to full home repipes, our licensed plumbers diagnose, repair, and replace every type of residential pipe — copper, galvanized, PEX, PVC, and cast iron."
            light
          />
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Overview"
                title="Expert Pipe Repair & Whole-Home Repiping"
                description="Your home's pipes work around the clock — but even the best plumbing doesn't last forever. Whether you're dealing with a sudden leak, low water pressure from corroded galvanized lines, or planning a whole-home upgrade, our team delivers reliable, code-compliant solutions."
                align="left"
              />
              <p className="mt-6 text-muted-foreground leading-relaxed">
                We handle everything from emergency pinhole leak repairs to full
                sewer line replacements. Our plumbers carry a complete inventory
                on every truck — copper fittings, PEX tubing, PVC, and
                specialty tools — so most jobs are completed in a single visit.
                Every repair is backed by our workmanship warranty because we
                stand behind the quality of every joint, every fitting, and
                every foot of pipe we install.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Did You Know?</h3>
                  <p className="text-sm text-muted-foreground">
                    Most homes built before 1970 have galvanized steel pipes.
                  </p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  Galvanized pipes have an average lifespan of 40–50 years —
                  if your home is older, they may already be failing from the inside out.
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  A pinhole leak can waste over 3,000 gallons of water per month —
                  catching it early saves your water bill and your walls.
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  Whole-home repiping typically takes 3–5 days and can
                  increase your property value and insurance eligibility.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Pipe Services ── */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Do"
            title="Our Pipe Services"
            description="From targeted repairs to complete system replacements, we handle every pipe problem with the right solution."
          />
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {pipeServices.map((service) => (
              <div
                key={service.title}
                className="group bg-white rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── When to Replace vs Repair ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Decision Guide"
            title="When to Replace vs Repair"
            description="Not every pipe problem requires a full replacement. Here's how to tell the difference — and make the right call for your home and budget."
          />
          <div className="mt-12 grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Repair Column */}
            <div className="bg-white rounded-2xl shadow-card p-8 border-t-4 border-primary">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">When to Repair</h3>
              </div>
              <ul className="space-y-5">
                {repairScenarios.map((scenario) => (
                  <li key={scenario.title} className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {scenario.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {scenario.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Replace Column */}
            <div className="bg-white rounded-2xl shadow-card p-8 border-t-4 border-amber-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold">When to Replace</h3>
              </div>
              <ul className="space-y-5">
                {replaceScenarios.map((scenario) => (
                  <li key={scenario.title} className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {scenario.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {scenario.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Materials We Use ── */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Quality Materials"
            title="Materials We Use"
            description="We use only industry-leading pipe materials — each chosen for the right application to give you decades of trouble-free performance."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <div
                key={material.title}
                className="group bg-white rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <ShieldCheck className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {material.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {material.description}
                </p>
                <ul className="space-y-1.5">
                  {material.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <CTABanner
        title="Pipe Problem? Don't Wait"
        description="Whether it's a small leak or a full repipe, our licensed plumbers are ready to help. Get a free, no-obligation estimate today."
      />
    </>
  );
}
