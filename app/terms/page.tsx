import { SectionHeading } from "@/components/ui/SectionHeading";

export default function TermsPage() {
  return (
    <>
      <section className="bg-primary py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Terms of Service"
            description="Last updated: January 1, 2024"
            light
          />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-6">
            By accessing or using FlowRight Plumbing&apos;s website and services,
            you agree to be bound by these Terms of Service. If you do not agree
            with any part of these terms, you may not use our services.
          </p>

          <h2 className="text-2xl font-bold mb-4">2. Services Provided</h2>
          <p className="text-muted-foreground mb-6">
            FlowRight Plumbing provides residential and commercial plumbing
            services including but not limited to leak detection, drain
            cleaning, water heater services, pipe repair, fixture installation,
            and emergency plumbing. All services are performed by licensed and
            insured professionals.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            3. Estimates and Pricing
          </h2>
          <ul className="space-y-2 mb-6 ml-6 list-disc text-muted-foreground">
            <li>
              All estimates are valid for 30 days from the date of issue.
            </li>
            <li>
              Final pricing may vary based on site conditions discovered during
              the work.
            </li>
            <li>
              Any additional work beyond the original scope will be communicated
              and approved before proceeding.
            </li>
            <li>
              Emergency and after-hours services may incur additional charges.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">4. Payment Terms</h2>
          <p className="text-muted-foreground mb-6">
            Payment is due upon completion of services unless otherwise agreed
            in writing. We accept cash, check, and major credit cards. For
            larger projects, a deposit may be required before work begins.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            5. Cancellation and Rescheduling
          </h2>
          <p className="text-muted-foreground mb-6">
            We require at least 24 hours notice for appointment cancellations or
            rescheduling. Failure to provide adequate notice may result in a
            cancellation fee.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            6. Warranty and Guarantee
          </h2>
          <p className="text-muted-foreground mb-6">
            We stand behind our workmanship with a satisfaction guarantee. All
            labor is warranted for 1 year from the date of service.
            Manufacturer warranties apply to all parts and fixtures installed.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            7. Limitation of Liability
          </h2>
          <p className="text-muted-foreground mb-6">
            FlowRight Plumbing shall not be liable for any indirect, incidental,
            or consequential damages arising from the use of our services. Our
            total liability is limited to the amount paid for the specific
            service in question.
          </p>

          <h2 className="text-2xl font-bold mb-4">8. Contact Information</h2>
          <p className="text-muted-foreground">
            For questions about these Terms of Service, please contact:
          </p>
          <p className="text-muted-foreground mt-2">
            FlowRight Plumbing
            <br />
            123 Pipe Street, Suite 100
            <br />
            Springfield, IL 62701
            <br />
            Phone: (555) 123-4567
            <br />
            Email: hello@flowrightplumbing.com
          </p>
        </div>
      </section>
    </>
  );
}
