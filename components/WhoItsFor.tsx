"use client";

const stats = [
  {
    value: "$500K-5M",
    label: "revenue in home market",
  },
  {
    value: "14-day",
    label: "US market launch",
  },
];

const industries = ["Beauty", "Fashion", "Food", "Home Goods"];

export default function WhoItsFor() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Built for ambitious international brands
          </h2>
          <p className="text-xl text-gray-400">
            International brands entering the US market
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-teal-500 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((industry, index) => (
            <span
              key={index}
              className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-full text-gray-300 font-medium"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
