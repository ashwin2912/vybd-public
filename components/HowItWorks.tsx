"use client";

const steps = [
  {
    number: "01",
    title: "Tell us your vision",
    description:
      "Share your product, brand story, and target market. We'll understand what makes you unique.",
  },
  {
    number: "02",
    title: "We build your team",
    description:
      "AI agents and specialist providers are matched to your specific needs and market requirements.",
  },
  {
    number: "03",
    title: "You approve, we execute",
    description:
      "Strategic decisions stay with you. Operations, compliance, and logistics—that's on us.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Focus on what you do best
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center md:text-left">
              <div className="text-6xl font-bold text-teal-600 mb-4">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
