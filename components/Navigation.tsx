"use client";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#">
          <img src="/logo.svg" alt="Vybd" className="h-8" />
        </a>
        <a
          href="#contact"
          className="bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-teal-600 transition-colors"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
