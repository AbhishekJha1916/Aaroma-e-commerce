export const metadata = {
  title: "Privacy Policy | Aaroma",
  description:
    "Learn how Aaroma intends to collect, use and protect customer information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.3em] text-accent">
        Customer Care
      </p>

      <h1 className="mt-5 font-serif text-4xl text-primary md:text-5xl">
        Privacy Policy
      </h1>

      <p className="mt-6 text-sm leading-7 text-muted">
        At Aaroma, we believe that customer trust is essential.
        This draft explains how we intend to handle personal
        information when customers use our website and services.
      </p>

      <div className="mt-12 space-y-10 text-sm leading-7 text-muted">
        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            1. Information We May Collect
          </h2>
          <p>
            We may collect information such as a customer's name,
            email address, phone number, delivery address, account
            details and order information when they use our services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            2. How We Use Information
          </h2>
          <p>
            Customer information may be used to process orders,
            provide customer support, manage accounts, communicate
            important updates and improve our services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            3. Payment Information
          </h2>
          <p>
            Payments will be handled through an appropriate payment
            service provider. We intend to avoid storing sensitive
            payment credentials directly on our application servers.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            4. Cookies and Website Data
          </h2>
          <p>
            Our website may use cookies or similar technologies
            to support essential functionality, maintain shopping
            sessions and understand website usage.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            5. Information Sharing
          </h2>
          <p>
            Information may be shared with service providers such
            as payment processors, delivery partners and technical
            service providers when necessary to operate the store.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            6. Data Security
          </h2>
          <p>
            We intend to implement appropriate technical and
            organizational measures to protect customer information
            against unauthorized access, misuse or disclosure.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            7. Customer Rights
          </h2>
          <p>
            Customers should be able to request access to, correction
            of or deletion of their personal information, subject to
            applicable legal requirements.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            8. Contact Us
          </h2>
          <p>
            For privacy-related questions or requests, please use
            our{" "}
            <a href="/contact" className="text-accent underline">
              Contact Us
            </a>{" "}
            page.
          </p>
        </section>
      </div>

      <p className="mt-12 border-t border-border pt-6 text-xs text-muted">
        Draft policy — actual data practices, retention periods,
        applicable legal requirements and customer contact procedures
        must be reviewed and finalized before commercial launch.
      </p>
    </main>
  );
}
