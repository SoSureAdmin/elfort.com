import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    name: "Erfaring Indefra",
    category: "Social Impact",
    href: "https://www.erfaringindefra.dk",
  },
  {
    name: "NAFAS",
    category: "Philanthropy",
    href: "/projects",
  },
  {
    name: "FinnFlyer",
    category: "Market Development",
    href: "https://www.finnflyer.fi",
  },
  {
    name: "4D-CUBE",
    category: "Modular Building Systems",
    href: "/projects",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative py-16 md:py-24">
      {/* Main hero */}
      <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="max-w-[760px]">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#c9a962]/70" />

            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#c9a962]">
              Enterprise Perspective
            </span>
          </div>

          <h1 className="mt-8 text-[clamp(3.2rem,7vw,6.5rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-white">
            Daniel Conn
            <br />
            Elfort<span className="text-[#c9a962]">.</span>
          </h1>

          <div className="mt-10 border-l border-[#c9a962]/50 pl-6 md:pl-8">
            <p className="text-xl font-medium leading-relaxed tracking-[-0.025em] text-white md:text-3xl">
              Technology connects systems.
            </p>

            <p className="text-xl font-medium leading-relaxed tracking-[-0.025em] text-[#c9a962] md:text-3xl">
              Trust connects people.
            </p>
          </div>

          <div className="mt-9 max-w-[600px] space-y-5 text-base leading-8 text-white/60 md:text-lg md:leading-9">
            <p>
              For more than four decades, I have worked with founders,
              engineers, executives, investors and global enterprises.
            </p>

            <p>
              Technology has always been part of the journey.
              <br />
              <span className="text-white/85">
                People have always been the reason.
              </span>
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/perspective"
              className="group inline-flex items-center gap-4 rounded-xl border border-[#c9a962]/35 bg-[#c9a962]/[0.07] px-6 py-4 text-sm font-semibold text-[#c9a962] transition-all duration-300 hover:border-[#c9a962]/70 hover:bg-[#c9a962]/[0.12]"
            >
              What Experience Taught Me

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-xl border border-white/10 px-6 py-4 text-sm font-medium text-white/65 transition-all duration-300 hover:border-white/25 hover:text-white"
            >
              Current Projects

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:ml-auto">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-full bg-[#c9a962]/[0.045] blur-[100px]"
          />

          <div className="group relative rounded-[28px] border border-[#c9a962]/20 bg-white/[0.025] p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
              <Image
                src="/daniel-new.png"
                alt="Daniel Conn Elfort"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.025]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d17]/25 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/35">
              Copenhagen, Denmark
            </span>

            <span className="h-px flex-1 bg-white/[0.08]" />

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c9a962]/70">
              Elfort
            </span>
          </div>
        </div>
      </div>

      {/* Personal philosophy */}
      <div className="mt-20 grid divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:mt-24">
        <div className="py-7 sm:pr-8">
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a962]/70">
            01
          </div>

          <h2 className="mt-3 text-xl font-medium tracking-tight text-white">
            Patterns.
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/45">
            Understanding what connects the dots.
          </p>
        </div>

        <div className="py-7 sm:px-8">
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a962]/70">
            02
          </div>

          <h2 className="mt-3 text-xl font-medium tracking-tight text-white">
            Systems.
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/45">
            Seeing how the pieces work together.
          </p>
        </div>

        <div className="py-7 sm:pl-8">
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a962]/70">
            03
          </div>

          <h2 className="mt-3 text-xl font-medium tracking-tight text-white">
            Decisions.
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/45">
            Turning understanding into direction.
          </p>
        </div>
      </div>

      {/* Current focus */}
      <div className="mt-16 md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
              Current Focus
            </div>

            <h2 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-white md:text-3xl">
              Different fields. Shared principles.
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-sm font-medium text-white/50 transition hover:text-[#c9a962]"
          >
            Explore all projects

            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        {/* Featured project */}
        <a
          href="https://www.sosure.us"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-8 block overflow-hidden rounded-[24px] border border-[#c9a962]/25 bg-[#c9a962]/[0.035] p-7 transition-all duration-300 hover:border-[#c9a962]/50 hover:bg-[#c9a962]/[0.055] md:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#c9a962]/[0.06] blur-[90px]"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div>
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#c9a962]/80">
                Enterprise AI Governance
              </div>

              <h3 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white md:text-5xl">
                So<span className="text-[#c9a962]">Sure</span>
              </h3>

              <p className="mt-3 text-base leading-7 text-white/65">
                Independent control plane for enterprise AI.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <div className="text-xs font-medium tracking-[0.18em] text-[#c9a962]">
                SEE. GOVERN. CONTROL.
              </div>

              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c9a962]/25 text-[#c9a962] transition-all duration-300 group-hover:border-[#c9a962]/60 group-hover:bg-[#c9a962]/10"
              >
                ↗
              </span>
            </div>
          </div>
        </a>

        {/* Supporting projects */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => {
            const external = project.href.startsWith("https://");

            const card = (
              <>
                <div className="text-[9px] font-medium uppercase tracking-[0.15em] text-white/40">
                  {project.category}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-tight text-white/85 transition-colors group-hover:text-white">
                    {project.name}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="text-sm text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#c9a962]"
                  >
                    {external ? "↗" : "→"}
                  </span>
                </div>
              </>
            );

            const className =
              "group block rounded-[18px] border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a962]/25 hover:bg-white/[0.04]";

            return external ? (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {card}
              </a>
            ) : (
              <Link
                key={project.name}
                href={project.href}
                className={className}
              >
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}