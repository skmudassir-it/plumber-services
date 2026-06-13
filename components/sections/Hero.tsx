import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, ShieldCheck, Clock, Star } from "lucide-react";

const stats = [
  {
    icon: Clock,
    value: "24/7",
    label: "Emergency Service",
  },
  {
    icon: ShieldCheck,
    value: "20+",
    label: "Years Experience",
  },
  {
    icon: Star,
    value: "5,000+",
    label: "Happy Customers",
  },
];

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-white space-y-6 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Expert Plumbing Services{" "}
              <span className="text-accent">When You Need Them Most</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-lg">
              Licensed & insured plumbers providing fast, reliable service for
              residential and commercial properties. Available 24/7 for
              emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                render={<Link href="/contact" />}
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6"
              >
                Get a Free Quote
              </Button>
              <a
                href="tel:+15551234567"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 text-white hover:bg-white/10 px-8 py-3 font-medium transition-colors"
              >
                <Phone className="w-5 h-5" />
                (555) 123-4567
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <Image
                src="/images/hero-plumber.jpg"
                alt="Professional plumber at work"
                width={640}
                height={480}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-elevated px-5 py-3 flex items-center gap-3">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">
                4.9 / 5 Rating
              </span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-sm text-white/60 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
