import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Aaroma",
  description:
    "Get in touch with Aaroma for product enquiries, customer support and other questions.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">
            We'd Love to Hear From You
          </p>

          <h1 className="mt-5 font-serif text-4xl text-primary md:text-6xl">
            Get in Touch
          </h1>

          <p className="mt-6 text-sm leading-7 text-muted md:text-base">
            Have a question about Aaroma, our products or your experience?
            Send us a message and we'll be happy to hear from you.
          </p>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-2">
          {/* Contact information */}
          <div>
            <h2 className="font-serif text-2xl text-primary">
              How Can We Help?
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              Whether you have a product enquiry, need assistance or simply
              want to share your thoughts, we're here to listen.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-accent">
                  Customer Support
                </h3>
                <p className="mt-2 text-sm text-muted">
                  For product and order-related enquiries.
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-accent">
                  Business Enquiries
                </h3>
                <p className="mt-2 text-sm text-muted">
                  For partnerships, retail and collaboration opportunities.
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-accent">
                  Response Time
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Our support details and response commitments will be
                  published before launch.
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="border border-border bg-white/50 p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
