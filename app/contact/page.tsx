"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
    sub: "Available 24/7",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@flowrightplumbing.com",
    href: "mailto:hello@flowrightplumbing.com",
    sub: "We reply within 1 hour",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 Pipe Street, Suite 100",
    href: "https://maps.google.com",
    sub: "Springfield, IL 62701",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Open 24/7",
    href: null,
    sub: "Including holidays",
  },
];

const inquiryTypes = [
  "General Inquiry",
  "Request a Quote",
  "Emergency Service",
  "Schedule Maintenance",
  "Commercial Service",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <SectionHeading
            label="Get in Touch"
            title="Contact FlowRight Plumbing"
            description="Have a question or need a quote? Fill out the form below or give us a call — we're here to help!"
            light
          />
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl shadow-card p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  Thank You for Reaching Out!
                </h2>
                <p className="text-muted-foreground mb-6">
                  We&apos;ve received your message and will get back to you
                  within 1 hour. For emergencies, please call us directly at{" "}
                  <a
                    href="tel:+15551234567"
                    className="text-accent font-semibold hover:underline"
                  >
                    (555) 123-4567
                  </a>
                  .
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      inquiryType: "",
                      message: "",
                    });
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-card p-8 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inquiryType">Inquiry Type</Label>
                    <select
                      id="inquiryType"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm({ ...form, inquiryType: e.target.value })
                      }
                      className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="">Select type...</option>
                      {inquiryTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project or issue..."
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {contactInfo.map((item) => {
              const content = (
                <>
                  <item.icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">
                      {item.value}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.sub}
                    </p>
                  </div>
                </>
              );

              return (
                <div
                  key={item.label}
                  className="bg-white rounded-2xl shadow-card p-5"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-start gap-3 hover:opacity-80 transition-opacity"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-start gap-3">{content}</div>
                  )}
                </div>
              );
            })}

            {/* Trust badge */}
            <div className="bg-white rounded-2xl shadow-card p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">
                    Licensed & Insured
                  </p>
                  <p className="text-sm text-muted-foreground">
                    License #PLM-2024-00123
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
