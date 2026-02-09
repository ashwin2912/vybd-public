"use client";

import { useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 bg-teal-900">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to focus on your vibe?
        </h2>
        <p className="text-xl text-teal-200 mb-10">
          Join pilot brands already scaling with Vybd
        </p>

        {submitted ? (
          <div className="bg-black/20 backdrop-blur rounded-xl p-8">
            <div className="text-2xl font-bold text-white mb-2">
              You&apos;re on the list!
            </div>
            <p className="text-teal-200">
              We&apos;ll be in touch soon with early access details.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-lg text-lg bg-black/30 border border-teal-700 text-white placeholder-teal-300/50 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-900 transition-colors whitespace-nowrap"
            >
              Get Early Access
            </button>
          </form>
        )}

        <p className="text-teal-300/70 text-sm mt-6">
          Limited spots for Q1 2026
        </p>
      </div>
    </section>
  );
}
