"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="py-12 text-center">
        <h2 className="font-serif text-2xl text-primary">
          Thank You!
        </h2>
        <p className="mt-4 text-sm text-muted">
          Your form has been submitted in this demo.
        </p>
        <p className="mt-2 text-xs text-muted">
          Message delivery will be connected to our backend later.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="mb-2 block text-xs uppercase tracking-widest text-primary">
          Your Name
        </label>
        <input
          type="text"
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
          placeholder="Enter your name"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-widest text-primary">
          Email Address
        </label>
        <input
          type="email"
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
          placeholder="Enter your email"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-widest text-primary">
          Subject
        </label>
        <input
          type="text"
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
          placeholder="How can we help?"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-widest text-primary">
          Message
        </label>
        <textarea
          required
          rows={5}
          className="w-full resize-none border border-border bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
          placeholder="Write your message..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary px-6 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#344E43]"
      >
        Send Message
      </button>
    </form>
  );
}
