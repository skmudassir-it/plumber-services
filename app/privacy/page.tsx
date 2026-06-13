import { SectionHeading } from "@/components/ui/SectionHeading";

export default function PrivacyPage() {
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
            title="Privacy Policy"
            description="Last updated: January 1, 2024"
            light
          />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold mb-4">
            1. Information We Collect
          </h2>
          <p className="text-muted-foreground mb-6">
            When you use our website or services, we may collect the following
            types of information:
          </p>
          <ul className="space-y-2 mb-6 ml-6 list-disc text-muted-foreground">
            <li>
              <strong>Personal Information:</strong> Name, email address, phone
              number, and mailing address when you fill out our contact form or
              request a quote.
            </li>
            <li>
              <strong>Service Information:</strong> Details about your plumbing
              needs, property address, and service history.
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you interact
              with our website, including pages visited and time spent.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">
            2. How We Use Your Information
          </h2>
          <p className="text-muted-foreground mb-6">
            We use the information we collect to:
          </p>
          <ul className="space-y-2 mb-6 ml-6 list-disc text-muted-foreground">
            <li>Provide, maintain, and improve our plumbing services</li>
            <li>Respond to your inquiries and service requests</li>
            <li>Send you quotes, invoices, and appointment confirmations</li>
            <li>
              Communicate with you about promotions, updates, and service
              reminders (with your consent)
            </li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">
            3. Information Sharing
          </h2>
          <p className="text-muted-foreground mb-6">
            We do not sell, trade, or rent your personal information to third
            parties. We may share your information with:
          </p>
          <ul className="space-y-2 mb-6 ml-6 list-disc text-muted-foreground">
            <li>
              Service providers who assist us in operating our business (e.g.,
              payment processors, scheduling software)
            </li>
            <li>
              Law enforcement or regulatory agencies when required by law
            </li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
          <p className="text-muted-foreground mb-6">
            We implement appropriate technical and organizational measures to
            protect your personal information against unauthorized access,
            alteration, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-bold mb-4">5. Your Rights</h2>
          <p className="text-muted-foreground mb-6">
            You have the right to:
          </p>
          <ul className="space-y-2 mb-6 ml-6 list-disc text-muted-foreground">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
          <p className="text-muted-foreground mb-6">
            If you have any questions about this Privacy Policy, please contact
            us at:
          </p>
          <p className="text-muted-foreground">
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
