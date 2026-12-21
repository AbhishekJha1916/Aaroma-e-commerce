export const metadata = {
  title: "Terms & Conditions | Aaroma",
  description:
    "Read the terms and conditions governing the use of Aaroma's website and services.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.3em] text-accent">
        Customer Care
      </p>

      <h1 className="mt-5 font-serif text-4xl text-primary md:text-5xl">
        Terms & Conditions
      </h1>

      <p className="mt-6 text-sm leading-7 text-muted">
        Welcome to Aaroma. These draft terms describe the proposed
        conditions for accessing and using our website and services.
      </p>

      <div className="mt-12 space-y-10 text-sm leading-7 text-muted">
        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using the Aaroma website, visitors agree
            to comply with the applicable terms and conditions.
            Customers should review these terms before placing an order.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            2. Products and Information
          </h2>
          <p>
            We aim to provide accurate product descriptions, images
            and pricing. Product availability, descriptions and
            specifications may change. Any product-specific details
            must be verified before purchase.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            3. Pricing and Payments
          </h2>
          <p>
            Prices, applicable taxes, shipping charges and available
            payment methods will be displayed during checkout.
            An order will be processed according to the final
            payment and order confirmation procedure.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            4. Orders and Cancellation
          </h2>
          <p>
            Order acceptance, cancellation eligibility and
            modification procedures will be communicated through
            the final order and customer support policies.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            5. Account Responsibilities
          </h2>
          <p>
            Customers will be responsible for maintaining the
            confidentiality of their account credentials and
            providing accurate information when using account
            services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            6. Intellectual Property
          </h2>
          <p>
            Website content, branding, logos, product imagery,
            text and design elements may be protected by applicable
            intellectual property laws. They must not be reproduced
            or commercially used without appropriate authorization.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            7. Limitation of Liability
          </h2>
          <p>
            Any limitations of liability will be subject to
            applicable law and must be clearly defined in the
            final legally reviewed terms.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            8. Changes to These Terms
          </h2>
          <p>
            Aaroma may update these terms when necessary.
            The applicable version and its effective date
            will be published on the website.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-primary">
            9. Contact Us
          </h2>
          <p>
            For questions regarding these terms, please visit
            our{" "}
            <a href="/contact" className="text-accent underline">
              Contact Us
            </a>{" "}
            page.
          </p>
        </section>
      </div>

      <p className="mt-12 border-t border-border pt-6 text-xs text-muted">
        Draft terms — commercial terms, cancellation rules,
        jurisdiction and other legal provisions must be reviewed
        and finalized before launch.
      </p>
    </main>
  );
}
