"use client";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #0d9488 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 pt-20">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          You bring the vibe.
          <br />
          <span className="text-teal-500">We bring the operations team.</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Launch and scale your brand in the US market. From customs compliance
          to marketing—all handled by AI agents and specialist providers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-teal-700 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-teal-600 transition-colors"
          >
            Get Early Access
          </a>
          <a
            href="#solution"
            className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-white hover:text-black transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
