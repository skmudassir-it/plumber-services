import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { MapPin, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "FlowRight Plumbing serves the greater metro area including Downtown, Northside, Southside, West End, East Village, Oak Park, Riverside, Lakeview, and more. Available 24/7.",
};

const serviceAreas = [
  {
    name: "Downtown",
    description:
      "Fast response for high-rise condos, office towers, and commercial kitchens in the central business district.",
  },
  {
    name: "Northside",
    description:
      "Serving historic homes, new builds, and everything in between across the Northside neighborhoods.",
  },
  {
    name: "Southside",
    description:
      "Trusted plumbers for single-family homes, apartment complexes, and local businesses on the Southside.",
  },
  {
    name: "West End",
    description:
      "Full-service plumbing for the West End's residential communities and growing commercial district.",
  },
  {
    name: "East Village",
    description:
      "From boutique storefronts to renovated brownstones, we keep the East Village flowing smoothly.",
  },
  {
    name: "Oak Park",
    description:
      "Family-owned homes and tree-lined streets — we're the neighborhood plumber Oak Park trusts.",
  },
  {
    name: "Riverside",
    description:
      "Specializing in waterfront property plumbing, sump pumps, and flood prevention for Riverside homes.",
  },
  {
    name: "Lakeview",
    description:
      "Prompt, professional plumbing services for Lakeview's apartments, condos, and lakeside residences.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white animate-fade-in-up">
            Service Areas
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto animate-fade-in-up">
            Proudly serving the greater metro area with fast, reliable plumbing
            services — wherever you are, we&apos;re on our way.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Where We Work"
            title="Covering the Greater Metro Area"
            description="From the heart of downtown to the quiet streets of the suburbs, FlowRight Plumbing brings expert service to every corner of the metro area. No matter where you're located, our team is just a call away."
          />
        </div>
      </section>

      {/* Neighborhood Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceAreas.map((area) => (
              <div
                key={area.name}
                className="group bg-white rounded-2xl shadow-card hover:shadow-elevated hover:-translate-y-1 p-6 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {area.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 24/7 Availability Info Card */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/90 p-8 sm:p-12 shadow-elevated">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  24/7 Emergency Service, Rapid Response
                </h2>
                <p className="text-white/70 leading-relaxed mb-6">
                  Plumbing emergencies don&apos;t wait for business hours —
                  and neither do we. Our team is on call around the clock,
                  ready to dispatch to any neighborhood in our service area
                  within minutes. When you need a plumber fast, FlowRight
                  is already on the way.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    render={<Link href="/contact" />}
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8"
                  >
                    Request Emergency Service
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                  <Clock className="w-8 h-8 text-accent mb-3" />
                  <p className="text-2xl font-bold text-white">24/7</p>
                  <p className="text-sm text-white/60 mt-1">Availability</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                  <MapPin className="w-8 h-8 text-accent mb-3" />
                  <p className="text-2xl font-bold text-white">60 min</p>
                  <p className="text-sm text-white/60 mt-1">
                    Average Response
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                  <ShieldCheck className="w-8 h-8 text-accent mb-3" />
                  <p className="text-2xl font-bold text-white">Licensed</p>
                  <p className="text-sm text-white/60 mt-1">&amp; Insured</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                  <Clock className="w-8 h-8 text-accent mb-3" />
                  <p className="text-2xl font-bold text-white">No Extra</p>
                  <p className="text-sm text-white/60 mt-1">
                    After-Hours Fee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Proudly Serving Your Neighborhood"
        description="Wherever you are in the metro area, FlowRight Plumbing is ready to help. Get in touch today for a free, no-obligation estimate."
      />
    </>
  );
}
