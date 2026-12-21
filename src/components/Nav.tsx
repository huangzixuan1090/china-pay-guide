"use client";
import { useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={
        isHome
          ? "absolute top-0 left-0 right-0 z-50"
          : "sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100"
      }
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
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

        {/* Mobile menu button — keyboard accessible and reflects open state */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className={`md:hidden p-2 cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-current ${
            isHome ? "text-white" : "text-gray-700"
          }`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-nav"
        className={`md:hidden border-t ${menuOpen ? "block" : "hidden"} ${
          isHome
            ? "bg-[#0d1f14]/95 backdrop-blur border-white/10"
            : "bg-white border-gray-100"
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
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
          onClick={() => setMenuOpen(false)}
          className="block mx-6 my-3 text-center text-sm font-semibold px-4 py-2.5 rounded-full"
          style={{ background: "#c8ff00", color: "#111" }}
        >
          Diagnose issue
        </Link>
      </div>
    </header>
  );
}
