import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Droplets, AlertTriangle, ArrowRight } from "lucide-react";

const leakServices = [
  {
    title: "Slab Leak Detection",
    description:
      "Non-invasive electronic leak detection to locate leaks beneath concrete slabs without unnecessary demolition. We pinpoint the exact source so repairs are fast and minimally disruptive.",
  },
  {
    title: "Pipe Leak Repair",
    description:
      "Expert repair of leaking pipes inside walls, floors, and ceilings. From pinhole leaks to cracked joints, we restore your plumbing with durable, long-lasting fixes.",
  },
  {
    title: "Gas Leak Detection",
    description:
      "Critical gas line inspection and leak location using sensitive detection equipment. Gas leaks are a safety emergency — our team responds fast to protect your family.",
  },
  {
    title: "Water Main Leak Repair",
    description:
      "Repair and replacement of leaking water main lines from the meter to your home. We handle trenching, pipe replacement, and full restoration with minimal yard disruption.",
  },
];

const warningSigns = [
  {
    title: "High Water Bill",
    description:
      "An unexplained spike in your monthly water bill often signals a hidden leak wasting hundreds of gallons. Even a small drip can add up fast.",
  },
  {
    title: "Damp Spots",
    description:
      "Wet or discolored patches on walls, floors, or ceilings are telltale signs of a pipe leaking inside the structure. Don't wait until the damage spreads.",
  },
  {
    title: "Mold Growth",
    description:
      "Persistent mold, mildew, or musty odors — especially in areas without visible water — almost always point to a hidden moisture source from a leak.",
  },
  {
    title: "Sound of Running Water",
    description:
      "Hearing water move through pipes when no fixtures are on is a strong indicator of a leak somewhere in your plumbing system. It's not your imagination — get it checked.",
  },
];

export default function LeakRepairPage() {
  return (
    <>
      {/* ── Hero Banner ── */}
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
            title="Leak Detection & Repair"
            description="Using advanced acoustic, thermal, and electronic leak detection technology, our licensed plumbers locate leaks with pinpoint accuracy — saving you time, money, and unnecessary property damage."
            light
          />
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text column */}
            <div>
              <SectionHeading
                title="Why Early Leak Detection Matters"
                description="Hidden leaks waste thousands of gallons of water each year, drive up utility bills, and cause structural damage that can cost tens of thousands to repair. Our team combines decades of experience with state-of-the-art detection equipment to find leaks before they become disasters."
                align="left"
              />
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Whether it&apos;s a slab leak eroding your foundation, a pinhole
                leak behind drywall, or a gas leak compromising your
                family&apos;s safety, our comprehensive leak services cover
                every scenario. We don&apos;t just fix the symptom — we diagnose
                the root cause and deliver lasting solutions backed by our
                satisfaction guarantee.
              </p>
            </div>

            {/* Image placeholder */}
            <div className="aspect-[4/3] rounded-2xl bg-primary/10 flex items-center justify-center">
              <Droplets className="w-20 h-20 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Leak Services ── */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Offer"
            title="Our Leak Services"
            description="From detection to repair, we cover every type of leak your property may face."
          />

          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {leakServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-card hover:-translate-y-1 p-6 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6 text-primary" />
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

      {/* ── Warning Signs ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Don't Ignore These"
            title="Warning Signs of a Hidden Leak"
            description="If you notice any of these red flags, it's time to call a professional before the damage gets worse."
          />

          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {warningSigns.map((sign) => (
              <div
                key={sign.title}
                className="bg-red-50 border border-red-200 rounded-2xl shadow-card hover:-translate-y-1 p-6 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-red-900">
                  {sign.title}
                </h3>
                <p className="text-sm text-red-800/70 leading-relaxed">
                  {sign.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-muted-foreground">
              Suspect a leak? Don&apos;t wait — every hour counts.{" "}
              <a
                href="/contact"
                className="inline-flex items-center gap-1 font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Schedule an inspection <ArrowRight className="w-4 h-4" />
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <CTABanner />
    </>
  );
}
