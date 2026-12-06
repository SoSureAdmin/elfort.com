import Image from "next/image";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/perspective", label: "Perspective" },
  { href: "/roots", label: "Roots" },
  { href: "/observations", label: "Observations" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] pb-8 pt-12 md:pt-16">
      {/* Brand and navigation */}

      <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
        <div className="max-w-[480px]">
          <Link
            href="/"
            aria-label="Elfort — Home"
            className="group inline-flex items-center gap-4"
          >
            <div className="relative h-[50px] w-[50px] shrink-0">
              <Image
                src="/brand/monogram-gold.svg"
                alt=""
                fill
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

          <div className="mt-8 text-xl font-light leading-relaxed tracking-[-0.02em] text-white/80 md:text-2xl">
            Technology connects systems.
            <br />
            <span className="text-[#c9a962]">
              Trust connects people.
            </span>
          </div>
        </div>

        {/* Navigation */}

        <div className="lg:min-w-[280px]">
          <div className="text-xs font-medium uppercase tracking-[0.20em] text-[#c9a962]">
            Explore
          </div>

          <nav
            aria-label="Footer navigation"
            className="mt-6 grid grid-cols-2 gap-x-10 gap-y-4"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/55 transition-colors duration-300 hover:text-[#c9a962]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Connect */}

        <div>
          <div className="text-xs font-medium uppercase tracking-[0.20em] text-[#c9a962]">
            Connect
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <a
              href="https://www.linkedin.com/in/elfort/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-sm text-white/55 transition-colors duration-300 hover:text-[#c9a962]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4 text-white/40 transition-colors group-hover:text-[#c9a962]"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.5 10H6V18H8.5V10M7.25 6A1.5 1.5 0 1 0 7.25 9A1.5 1.5 0 0 0 7.25 6M18 13.5C18 11.29 16.88 9.75 14.8 9.75C13.6 9.75 12.8 10.4 12.5 11V10H10V18H12.5V13.75C12.5 12.6 13.1 12 14 12C14.9 12 15.5 12.6 15.5 13.75V18H18V13.5Z" />
              </svg>

              LinkedIn
            </a>

            <Link
              href="/contact"
              className="group flex items-center gap-3 text-sm text-white/55 transition-colors duration-300 hover:text-[#c9a962]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 text-white/40 transition-colors group-hover:text-[#c9a962]"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>

              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}

      <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center md:mt-16">
        <div className="text-xs text-white/35">
          © {new Date().getFullYear()} Daniel Conn Elfort
        </div>

        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#c9a962]/70"
          />

          <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
            Copenhagen, Denmark
          </span>
        </div>
      </div>
    </footer>
  );
}