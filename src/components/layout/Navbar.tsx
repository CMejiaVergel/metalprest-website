"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SERVICE_LINKS } from "@/lib/utils";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="relative z-10">
          <Image
            src={
              scrolled
                ? "/logos/logo_metalprest_blanco.jpeg"
                : "/logos/logo_metalprest_color.png"
            }
            alt="MetalPrest Group"
            width={160}
            height={40}
            className="h-10 w-auto object-contain"
            preload={false}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              {link.hasDropdown ? (
                <>
                  <Link
                    href={link.href}
                    className="text-white font-heading font-semibold text-sm uppercase tracking-wider hover:text-primary transition-colors flex items-center gap-1 py-2"
                  >
                    {link.name}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </Link>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 pt-1">
                      <div className="bg-dark border border-dark-alt shadow-xl min-w-[260px]">
                        {SERVICE_LINKS.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className="block px-6 py-3 text-gray-mid hover:text-primary hover:bg-dark-alt transition-colors text-sm font-body border-b border-dark-alt last:border-0"
                          >
                            ▸ {s.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  className="text-white font-heading font-semibold text-sm uppercase tracking-wider hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contacto" variant="primary" className="text-sm py-2.5">
            COTIZAR AHORA →
          </Button>
        </div>

        <button
          className="lg:hidden relative z-10 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "w-6 rotate-45 translate-y-1" : "w-6"
            }`}
          />
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "opacity-0" : "w-6"
            }`}
          />
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "w-6 -rotate-45 -translate-y-1" : "w-6"
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 bg-dark z-0 pt-20">
          <nav className="flex flex-col items-center gap-6 py-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white font-heading font-semibold text-xl uppercase tracking-wider hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {SERVICE_LINKS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="text-gray-mid font-body text-base hover:text-primary transition-colors ml-4"
                onClick={() => setMenuOpen(false)}
              >
                ▸ {s.name}
              </Link>
            ))}
            <Button href="/contacto" variant="primary" className="mt-4">
              COTIZAR AHORA →
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
