export const metadata = {
  title: "Shipping Policy | Aaroma",
  description: "Learn about Aaroma's shipping and delivery process.",
};

export default function ShippingPolicyPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">
          Customer Care
        </p>

        <h1 className="mt-5 font-serif text-4xl text-primary md:text-5xl">
          Shipping Policy
        </h1>

        <p className="mt-6 text-sm leading-7 text-muted">
          At Aaroma, we want your shopping experience to be thoughtful
          from the moment you place an order until it reaches your home.
        </p>

        <div className="mt-12 space-y-10 text-sm leading-7 text-muted">
          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              1. Order Processing
            </h2>
            <p>
              Orders will be reviewed and prepared for dispatch after
              successful payment confirmation. Processing timelines will
              be communicated before the store officially launches.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              2. Shipping and Delivery
            </h2>
            <p>
              Delivery availability, shipping charges and estimated
              delivery timelines will be displayed during checkout.
              Actual delivery times may vary depending on the destination
              and courier service.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              3. Order Tracking
            </h2>
            <p>
              Tracking information will be shared once an order has
              been dispatched, where tracking is supported by the
              delivery partner.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              4. Shipping Charges
            </h2>
            <p>
              Applicable shipping charges, if any, will be shown
              separately before payment.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl text-primary">
              5. Contact Us
            </h2>
            <p>
              For shipping-related questions, please visit our{" "}
              <a href="/contact" className="text-accent underline">
                Contact Us
              </a>{" "}
              page.
            </p>
          </section>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted">
          Draft policy — delivery timelines, shipping charges and
          operational terms must be finalized before commercial launch.
        </p>
      </section>
    </main>
  );
}
