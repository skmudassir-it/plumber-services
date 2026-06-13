import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/button";
import {
  Phone,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Droplets,
  Flame,
  Wrench,
} from "lucide-react";

const emergencyTypes = [
  {
    icon: Droplets,
    title: "Burst Pipes",
    description:
      "A ruptured pipe can flood your property in minutes, causing thousands in water damage. We stop the flow fast and repair the pipe permanently.",
  },
  {
    icon: AlertTriangle,
    title: "Sewer Backup",
    description:
      "Raw sewage backing up into your home is a health hazard that demands immediate action. Our team clears the blockage and sanitizes the affected area.",
  },
  {
    icon: Flame,
    title: "Gas Leak",
    description:
      "Natural gas leaks are life-threatening. If you smell gas, evacuate immediately and call us from outside. Our licensed technicians locate and seal the leak fast.",
  },
  {
    icon: Droplets,
    title: "Flooded Basement",
    description:
      "A flooded basement can destroy belongings, damage your foundation, and breed mold within 24 hours. We pump out the water and fix the source.",
  },
  {
    icon: Wrench,
    title: "No Water",
    description:
      "Losing water to your entire property means a major supply line break or well pump failure. We diagnose and restore your water fast so you're never left dry.",
  },
];

const emergencySteps = [
  {
    number: 1,
    title: "Shut Off the Water",
    description:
      "Locate your main water shut-off valve and turn it clockwise to stop the flow. For gas leaks, shut off the gas valve at the meter. This single step can prevent thousands in damage.",
  },
  {
    number: 2,
    title: "Call Us Immediately",
    description:
      "Dial our 24/7 emergency line at (555) 123-4567. Tell the dispatcher exactly what's happening so we dispatch the right technician with the right equipment — no delays.",
  },
  {
    number: 3,
    title: "Contain the Damage",
    description:
      "Move furniture, electronics, and valuables away from water. Use buckets, towels, or a wet/dry vacuum to minimize spreading while our truck is on the way.",
  },
  {
    number: 4,
    title: "Stay Safe",
    description:
      "Never enter a flooded room if electrical outlets or appliances are submerged. For gas leaks, do not use light switches, phones, or anything that could cause a spark — evacuate and wait outside.",
  },
];

const whyChooseUs = [
  {
    icon: Clock,
    title: "60-Minute Response",
    description:
      "Our dispatchers prioritize emergencies above all else. When you call, we guarantee a licensed plumber is en route to your property within 60 minutes or less.",
  },
  {
    icon: ShieldCheck,
    title: "24/7/365 Availability",
    description:
      "Plumbing disasters don't wait for business hours — and neither do we. Nights, weekends, and holidays, our emergency team is always on call and ready to respond.",
  },
  {
    icon: Wrench,
    title: "Fully Equipped Trucks",
    description:
      "Every emergency truck carries a complete inventory of common parts, pipe materials, pumps, and diagnostic tools so we fix the problem on the first visit — no return trips.",
  },
  {
    icon: Phone,
    title: "No Overtime Fees",
    description:
      "Emergency service at regular rates. We never charge inflated after-hours premiums or hidden overtime surcharges. You get honest pricing regardless of when you call.",
  },
];

export default function EmergencyPlumbingPage() {
  return (
    <>
      {/* Hero — navy gradient with red accent */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-red-900 overflow-hidden py-20">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Red accent glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Available Now"
            title="24/7 Emergency Plumbing"
            description="When a plumbing disaster strikes, every minute counts. Our emergency response team is on standby right now — call us and a fully equipped technician will be at your door within the hour."
            light={true}
          />
        </div>
      </section>

      {/* Prominent Phone CTA Card */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-red-600 to-red-700 rounded-2xl shadow-elevated p-8 sm:p-10 overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <p className="text-red-200 font-semibold uppercase tracking-wider text-sm mb-1">
                  Emergency Hotline — Available Right Now
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  (555) 123-4567
                </h2>
                <p className="mt-2 text-red-100 text-lg">
                  One call gets a licensed plumber to your door in 60 minutes or less.
                </p>
              </div>
              <Button
                render={<a href="tel:+15551234567" />}
                size="lg"
                className="shrink-0 bg-white text-red-700 hover:bg-red-50 text-base px-8 py-6 rounded-xl font-semibold"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Common Emergencies We Handle */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="We Handle It All"
            title="Common Emergencies We Handle"
            description="These are the calls we respond to day and night. If you're facing any of these situations, don't wait — the damage only gets worse."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyTypes.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-red-600" />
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

      {/* What to Do in a Plumbing Emergency */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Act Fast"
            title="What to Do in a Plumbing Emergency"
            description="These four steps can save your property from catastrophic damage. Memorize them — or save our number in your phone so you're never caught off guard."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencySteps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl shadow-card p-6 border border-border/50 relative transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center mb-4">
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

      {/* Why Choose Us for Emergencies */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="We're Ready"
            title="Why Choose Us for Emergencies"
            description="Not all plumbers are equipped for true emergencies. Here's what sets our emergency response team apart from the rest."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item) => (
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
        title="Plumbing Emergency? Don't Wait"
        description="Every minute of delay can mean more damage. Call our 24/7 emergency line now and a licensed plumber will be at your door in 60 minutes — with no overtime fees, ever."
        primaryLabel="Call (555) 123-4567 Now"
        primaryHref="tel:+15551234567"
        secondaryLabel="Request a Callback"
        secondaryHref="/contact"
      />
    </>
  );
}
