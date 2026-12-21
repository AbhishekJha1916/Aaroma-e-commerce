export const metadata = {
  title: "Returns & Refunds | Aaroma",
  description:
    "Learn about Aaroma's proposed returns, replacements and refund process.",
};

export default function ReturnsPage() {
  return (
    <main>
        <section className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">
          Customer Care
        </p>

        <h1 className="mt-5 font-serif text-4xl text-primary md:text-5xl">
          Returns & Refunds
        </h1>

        <p className="mt-6 text-sm leading-7 text-muted">
          We want every Aaroma purchase to reach you in the best possible
          condition. This draft explains how we intend to handle
          damaged, defective or incorrect products.
        </p>

        <div className="mt-12 space-y-10 text-sm leading-7 text-muted">
          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              1. Damaged or Defective Products
            </h2>
            <p>
              If your order arrives damaged, defective or incomplete,
              please contact our support team with your order details
              and photographs of the issue.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              2. Incorrect Products
            </h2>
            <p>
              If you receive a product different from the one you
              ordered, please notify us so that the issue can be
              reviewed and an appropriate resolution arranged.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              3. Return Eligibility
            </h2>
            <p>
              Product condition, packaging, hygiene and product
              category may affect return eligibility. Any exclusions
              and applicable conditions will be clearly communicated
              before purchase and in the final policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              4. Refunds
            </h2>
            <p>
              Where a refund is approved, the amount and processing
              method will be communicated to the customer. Actual
              processing time may depend on the payment provider
              and banking institution.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              5. Contact and Support
            </h2>
            <p>
              For assistance with a return, replacement or refund,
              please reach out through our{" "}
              <a href="/contact" className="text-accent underline">
                Contact Us
              </a>{" "}
              page.
            </p>
          </section>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted">
          Draft policy — return windows, eligibility rules, exclusions
          and refund timelines must be finalized before commercial launch.
        </p>
      </section>
    </main>
  );
}
