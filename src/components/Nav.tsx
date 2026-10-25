"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/guides/setup", label: "Setup Guide" },
  { href: "/faq", label: "FAQ" },
  { href: "/errors", label: "Error Lookup" },
  { href: "/fees", label: "Fees" },
  { href: "/emergency", label: "Emergency" },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "absolute top-0 left-0 right-0 z-50"
          : "sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100"
      }
    >
      {/* CSS-only mobile menu: hidden checkbox drives open/close */}
      <input type="checkbox" id="nav-toggle" className="hidden peer/nav" />

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link
          href="/"
          className={`font-bold text-base tracking-tight ${isHome ? "text-white" : "text-gray-900"}`}
        >
          China<span style={{ color: "#c8ff00" }}>Pay</span> Guide
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                isHome
                  ? "text-white/70 hover:text-white"
                  : pathname === l.href
                  ? "text-gray-900"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/diagnose"
          className="hidden md:inline-flex text-sm font-semibold px-4 py-2 rounded-full"
          style={{ background: "#c8ff00", color: "#111" }}
        >
          Diagnose issue
        </Link>

        {/* Hamburger label — works before JS loads */}
        <label
          htmlFor="nav-toggle"
          className={`md:hidden p-2 cursor-pointer ${isHome ? "text-white" : "text-gray-700"}`}
          aria-label="Toggle menu"
        >
          {/* hamburger icon — always visible; X shown via CSS when checked */}
          <svg
            className="w-5 h-5 peer-checked/nav:hidden"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            className="w-5 h-5 hidden peer-checked/nav:block"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </label>
      </div>

      {/* Mobile dropdown — shown when checkbox is checked, pure CSS */}
      <div
        className={`md:hidden hidden peer-checked/nav:block border-t ${
          isHome
            ? "bg-[#0d1f14]/95 backdrop-blur border-white/10"
            : "bg-white border-gray-100"
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`block px-6 py-3.5 text-sm border-b ${
              isHome
                ? "text-white/80 border-white/5 hover:text-white"
                : "text-gray-700 border-gray-50 hover:text-gray-900"
            }`}
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/diagnose"
          className="block mx-6 my-3 text-center text-sm font-semibold px-4 py-2.5 rounded-full"
          style={{ background: "#c8ff00", color: "#111" }}
        >
          Diagnose issue
        </Link>
      </div>
    </header>
  );
}
