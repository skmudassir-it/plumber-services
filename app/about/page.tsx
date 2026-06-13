import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShieldCheck, Star, Clock, Users, Wrench } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We believe in honest, transparent service. No upsells, no unnecessary repairs — just the work you actually need at a fair price.",
  },
  {
    icon: Star,
    title: "Quality",
    description:
      "Every job is held to the highest standard. We use top-grade materials, proven techniques, and back every repair with our satisfaction guarantee.",
  },
  {
    icon: Heart,
    title: "Community",
    description:
      "We're your neighbors first. From sponsoring local youth sports to volunteering at community events, we invest in the people we serve.",
  },
];

const stats = [
  { icon: Clock, value: "20+", label: "Years" },
  { icon: Users, value: "5,000+", label: "Customers" },
  { icon: Star, value: "100%", label: "Satisfaction" },
  { icon: Wrench, value: "24/7", label: "Available" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary py-20 relative overflow-hidden">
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
            label="Our Story"
            title="About FlowRight Plumbing"
            description="For nearly two decades, we've been the plumbing partner our community relies on — combining old-fashioned values with modern expertise."
            light
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="space-y-6">
              <div>
                <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-3">
                  Founded in 2005
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  A Family Tradition of{" "}
                  <span className="text-primary">Excellence</span>
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  FlowRight Plumbing started in 2005 with one truck, one plumber,
                  and a simple promise: treat every home like it's your own. What
                  began as a small family operation has grown into one of the
                  area's most trusted plumbing companies — but our values have
                  never changed.
                </p>
                <p>
                  As a family-owned and operated business, we understand the
                  importance of reliability, honesty, and craftsmanship. When you
                  call FlowRight, you're not getting a faceless corporation —
                  you're getting neighbors who take pride in keeping your home
                  safe, dry, and running smoothly.
                </p>
                <p>
                  We've served thousands of families across the community, from
                  emergency pipe repairs in the middle of the night to complete
                  bathroom remodels. No matter the size of the job, we bring the
                  same dedication, skill, and genuine care that built our
                  reputation nearly two decades ago.
                </p>
              </div>
            </div>

            {/* Right: Image Placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-primary/10 flex flex-col items-center justify-center gap-4 shadow-card">
                <Wrench className="w-20 h-20 text-primary/30" />
                <span className="text-sm text-primary/40 font-medium">
                  FlowRight Plumbing — Est. 2005
                </span>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Values"
            title="What We Stand For"
            description="These three principles guide every decision we make — from the way we answer the phone to the way we clean up after the job."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center p-8">
                <CardContent className="flex flex-col items-center gap-4 px-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats Bar */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-7 h-7 text-accent mx-auto mb-3" />
                <p className="text-3xl sm:text-4xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-white/60 mt-1 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
