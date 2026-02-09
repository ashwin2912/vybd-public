"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="flex flex-col items-center md:items-start gap-3 mb-8 md:mb-0">
            <img src="/logo.svg" alt="Vybd" className="h-8" />
            <div className="text-gray-500 text-sm">
              The operating system for vibe-commerce
            </div>
          </div>
          <a
            href="mailto:hello@vybd.com"
            className="text-gray-400 hover:text-teal-500 transition-colors"
          >
            hello@vybd.com
          </a>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          &copy; 2026 Vybd. Built for brand builders.
        </div>
      </div>
    </footer>
  );
}
