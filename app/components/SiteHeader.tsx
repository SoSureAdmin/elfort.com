"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/perspective", label: "Perspective" },
  { href: "/roots", label: "Roots" },
  { href: "/observations", label: "Observations" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-50 border-b border-white/[0.08]">
      <div className="flex min-h-[96px] items-center justify-between gap-6 py-5">
        {/* Brand identity */}

        <Link
          href="/"
          aria-label="Elfort — Home"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-4"
        >
          <div className="relative h-[50px] w-[50px] shrink-0">
            <Image
              src="/brand/monogram-gold.svg"
              alt=""
              fill
              priority
              sizes="50px"
              className="object-contain transition-opacity duration-300 group-hover:opacity-75"
            />
          </div>

          <div className="border-l border-white/10 pl-4">
            <div className="text-sm font-medium uppercase tracking-[0.24em] text-white/90">
              Elfort
            </div>

            <div className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-white/40">
              Patterns. Systems. Decisions.
            </div>
          </div>
        </Link>

        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-3 text-[13px] font-medium transition-colors duration-300 ${
                  active
                    ? "text-[#c9a962]"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-0 h-px bg-[#c9a962] transition-all duration-300 ${
                    active
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-60"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] transition-colors hover:border-[#c9a962]/40 hover:bg-white/[0.05] lg:hidden"
        >
          <span className="relative block h-5 w-5">
            <span
              className={`absolute left-0 top-[4px] h-px w-5 bg-[#c9a962] transition-transform duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-[10px] h-px w-5 bg-[#c9a962] transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />

            <span
              className={`absolute left-0 top-[16px] h-px w-5 bg-[#c9a962] transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation */}

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 border-t border-white/[0.06] py-5">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-[#c9a962]/[0.07] text-[#c9a962]"
                      : "text-white/60 hover:bg-white/[0.035] hover:text-white"
                  }`}
                >
                  {item.label}

                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#c9a962]"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}