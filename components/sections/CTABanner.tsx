import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CTABannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  title = "Ready to Get Started?",
  description = "Contact us today for a free estimate. Our team is standing by to help with all your plumbing needs.",
  primaryLabel = "Get a Free Quote",
  primaryHref = "/contact",
  secondaryLabel = "Call (555) 123-4567",
  secondaryHref = "tel:+15551234567",
}: CTABannerProps) {
  return (
    <section className="bg-primary py-16 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            render={<Link href={primaryHref} />}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8"
          >
            {primaryLabel}
          </Button>
          <a
            href={secondaryHref}
            className="text-white hover:text-accent font-medium transition-colors"
          >
            {secondaryLabel} &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
