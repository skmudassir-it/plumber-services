import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldCheck, Clock, BadgeCheck, Wrench } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description:
      "Every plumber on our team is fully licensed, bonded, and insured for your peace of mind.",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description:
      "We respect your time. If we're late, your service call is free — that's our promise.",
  },
  {
    icon: BadgeCheck,
    title: "Upfront Pricing",
    description:
      "No hidden fees or surprises. You'll know the cost before any work begins.",
  },
  {
    icon: Wrench,
    title: "Quality Workmanship",
    description:
      "All work backed by our satisfaction guarantee. We stand behind every job we do.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Choose Us"
            title="The FlowRight Difference"
            description="We're not just plumbers — we're your neighbors, committed to keeping your home and business running smoothly."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesOverview />
      <CTABanner />
    </>
  );
}
