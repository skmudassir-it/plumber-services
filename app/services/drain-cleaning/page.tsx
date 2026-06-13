import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Wrench, ArrowDown, Droplets, ShieldCheck } from "lucide-react";

const drainServices = [
  {
    title: "Kitchen Drain Cleaning",
    description:
      "Grease, food particles, and soap scum build up over time, leading to slow kitchen sinks. We clear kitchen drains with professional snaking and hydro-jetting to restore full flow.",
  },
  {
    title: "Bathroom Drain Cleaning",
    description:
      "Hair, soap residue, and mineral deposits clog shower, tub, and sink drains. Our technicians remove blockages thoroughly without damaging your pipes or fixtures.",
  },
  {
    title: "Main Sewer Line Cleaning",
    description:
      "Tree roots, debris, and collapsed sections can block your main sewer line. We use high-pressure hydro-jetting and video inspection to clear and diagnose the entire line.",
  },
];

const signs = [
  {
    icon: ArrowDown,
    title: "Slow Draining",
    description:
      "Water pooling around your feet in the shower or sinks that take forever to empty are classic signs of a developing clog.",
  },
  {
    icon: Droplets,
    title: "Gurgling Sounds",
    description:
      "Bubbling or gurgling noises from drains or toilets indicate trapped air caused by a blockage somewhere in the line.",
  },
  {
    icon: ShieldCheck,
    title: "Foul Odors",
    description:
      "Persistent sewer smells coming from drains signal decomposing debris or a dry P-trap letting gases escape into your home.",
  },
  {
    icon: Wrench,
    title: "Frequent Clogs",
    description:
      "If you're reaching for the plunger every week, there's a deeper issue that needs professional attention — not another bottle of drain cleaner.",
  },
];

const processSteps = [
  {
    number: 1,
    title: "Inspection",
    description:
      "We start with a thorough video camera inspection of your pipes to pinpoint the exact location and nature of the blockage.",
  },
  {
    number: 2,
    title: "Diagnosis",
    description:
      "Our licensed plumbers analyze the footage and explain what's causing the problem — whether it's grease buildup, tree roots, or pipe damage.",
  },
  {
    number: 3,
    title: "Cleaning",
    description:
      "Using the right tool for the job — hydro-jetting, power snaking, or manual augering — we clear the blockage completely without harming your pipes.",
  },
  {
    number: 4,
    title: "Prevention",
    description:
      "We provide maintenance recommendations and can set up a regular cleaning schedule to keep your drains flowing freely year-round.",
  },
];

export default function DrainCleaningPage() {
  return (
    <>
      {/* Hero Banner */}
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
            title="Drain Cleaning Services"
            description="From slow kitchen sinks to backed-up main sewer lines, our drain cleaning experts use advanced hydro-jetting and professional snaking to get your pipes flowing like new."
            light={true}
          />
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Approach"
            title="Hydro-Jetting & Snaking"
            description="We combine two proven drain cleaning methods to handle any clog, big or small. Professional drain snaking uses a flexible auger to punch through localized blockages — perfect for kitchen and bathroom drains. For more stubborn buildup or sewer lines, hydro-jetting blasts water at up to 4,000 PSI through your pipes, scouring the interior walls clean of grease, scale, and debris. Video camera inspection lets us see exactly what we're dealing with before and after, so nothing is left to guesswork."
          />
        </div>
      </section>

      {/* Our Drain Services */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Offer"
            title="Our Drain Services"
            description="Every drain in your home or business deserves expert care. We service them all with the right tools and techniques."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {drainServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-card p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Wrench className="w-6 h-6 text-primary" />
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

      {/* Signs You Need Drain Cleaning */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Warning Signs"
            title="Signs You Need Drain Cleaning"
            description="Ignoring these early warning signs can turn a simple clog into a costly repair. If you notice any of the following, it's time to call a professional."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signs.map((sign) => (
              <div
                key={sign.title}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <sign.icon className="w-6 h-6 text-accent" />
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

      {/* Our Process */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Process"
            title="How We Clean Your Drains"
            description="Every drain cleaning job follows our proven four-step process to make sure the job is done right the first time."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl shadow-card p-6 relative transition-all duration-300 hover:-translate-y-1"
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

      <CTABanner
        title="Clogged Drain? Let Us Handle It"
        description="Don't let a slow drain become a plumbing emergency. Our licensed technicians are ready to clear your drains fast — with upfront pricing and no hidden fees."
      />
    </>
  );
}
