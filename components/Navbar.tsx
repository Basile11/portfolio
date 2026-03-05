"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/work", label: "GRAPHIC DESIGN" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      <div className="w-full" style={{ paddingLeft: "120px", paddingRight: "120px" }}>
        <div className="flex h-16 items-center justify-between">
          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-[18px] font-bold tracking-[0.2em] transition-opacity duration-300 hover:opacity-50 ${
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(link.href))
                      ? "opacity-100 text-[#5386D8]"
                      : "opacity-70 text-black"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Name — right side */}
          <span className="hidden md:block text-[18px] font-bold tracking-[0.2em] uppercase">
            LUCAS WALSON
          </span>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[1.5px] bg-black transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-black transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-black transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <ul className="px-6 pb-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
                <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-[11px] font-semibold tracking-[0.2em] transition-opacity duration-300 hover:opacity-50 ${
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href))
                    ? "opacity-100 text-[#0D2758]"
                    : "opacity-70 text-black"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
