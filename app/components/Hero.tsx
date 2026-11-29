import Image from "next/image";
import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Patterns.",
    description: "Understanding what connects the dots.",
  },
  {
    number: "02",
    title: "Systems.",
    description: "Seeing how the pieces work together.",
  },
  {
    number: "03",
    title: "Decisions.",
    description: "Turning understanding into direction.",
  },
];

const projects = [
  {
    number: "02",
    name: "Erfaring Indefra",
    category: "Social Impact",
    description:
      "Turning lived experience into practical insight.",
    href: "https://www.erfaringindefra.dk",
    external: true,
  },
  {
    number: "03",
    name: "NAFAS",
    category: "Philanthropy",
    description:
      "Humanity First. For humanity. For generations.",
    href: "/projects",
    external: false,
  },
  {
    number: "04",
    name: "FinnFlyer",
    category: "Market Development",
    description:
      "Nordic craftsmanship. International perspective.",
    href: "https://www.finnflyer.fi",
    external: true,
  },
  {
    number: "05",
    name: "4D-CUBE",
    category: "Modular Building Systems",
    description: "Connect. Build. Expand.",
    href: "/projects",
    external: false,
  },
];

function PrincipleVisual({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      aria-hidden="true"
      className="h-[90px] w-[120px] text-[#c9a962]"
    >
      {index === 0 && (
        <g>
          <path
            d="M14 64L36 22L60 48L88 15L108 64M14 64L60 48L108 64M36 22L88 15"
            stroke="currentColor"
            strokeOpacity=".35"
          />

          {[
            [14, 64],
            [36, 22],
            [60, 48],
            [88, 15],
            [108, 64],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="8"
                stroke="currentColor"
                strokeOpacity=".15"
              />
              <circle
                cx={x}
                cy={y}
                r="3"
                fill="currentColor"
              />
            </g>
          ))}
        </g>
      )}

      {index === 1 && (
        <g stroke="currentColor">
          <path
            d="M60 8L106 32L60 56L14 32Z"
            strokeOpacity=".8"
          />
          <path
            d="M14 32V58L60 82L106 58V32"
            strokeOpacity=".4"
          />
          <path
            d="M60 56V82M37 20L83 44M83 20L37 44"
            strokeOpacity=".3"
          />
          <path
            d="M14 45L60 69L106 45"
            strokeOpacity=".25"
          />
          <circle
            cx="60"
            cy="56"
            r="3"
            fill="currentColor"
          />
        </g>
      )}

      {index === 2 && (
        <g stroke="currentColor">
          <path
            d="M12 68H38L60 44L82 20H108"
            strokeWidth="1.5"
          />
          <path
            d="M96 8L108 20L96 32"
            strokeWidth="1.5"
          />
          <path
            d="M38 68L60 76L82 76"
            strokeOpacity=".2"
            strokeDasharray="4 5"
          />
          <path
            d="M38 68L60 44L82 48"
            strokeOpacity=".25"
            strokeDasharray="4 5"
          />
          <circle
            cx="38"
            cy="68"
            r="4"
            fill="currentColor"
          />
          <circle
            cx="60"
            cy="44"
            r="4"
            fill="currentColor"
          />
        </g>
      )}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative">

      {/* EDITORIAL HERO */}

      <div className="relative isolate py-12 md:py-20 lg:py-24">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#17304e]/20 blur-[150px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#c9a962]/[0.045] blur-[130px]"
        />

        <div className="mb-10 flex items-center justify-between gap-6 border-b border-white/10 pb-5 md:mb-16">

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9a962]" />

            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#c9a962]">
              Enterprise Perspective
            </span>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
            Copenhagen · Denmark
          </span>

        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* PERSONAL INTRODUCTION */}

          <div className="relative z-10">

            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c9a962]/70" />

              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                A personal perspective
              </span>
            </div>

            <h1 className="text-[clamp(3.4rem,6.2vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-[#f4f1eb]">
              Daniel Conn
              <br />
              Elfort
              <span className="text-[#c9a962]">.</span>
            </h1>

            <div className="mt-10 md:mt-12">

              <p className="font-serif text-[clamp(1.5rem,2.5vw,2.4rem)] leading-[1.4] tracking-[-0.035em] text-[#f4f1eb]">
                Technology connects systems.
              </p>

              <p className="font-serif text-[clamp(1.5rem,2.5vw,2.4rem)] italic leading-[1.4] tracking-[-0.035em] text-[#c9a962]">
                Trust connects people.
              </p>

            </div>

            <div className="mt-9 max-w-[530px] space-y-5 text-[15px] leading-8 text-white/65 md:text-base">

              <p>
                For more than four decades, I have worked with
                founders, engineers, executives, investors and
                global enterprises.
              </p>

              <p>
                Technology has always been part of the journey.
                <br />

                <span className="text-white/90">
                  People have always been the reason.
                </span>
              </p>

            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">

              <Link
                href="/perspective"
                className="group inline-flex items-center gap-6 border border-[#c9a962]/60 bg-[#c9a962] px-6 py-4 text-sm font-semibold text-[#10151d] transition-all duration-300 hover:bg-[#e0c58b]"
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
                href="/roots"
                className="group inline-flex items-center gap-3 border-b border-white/20 pb-2 text-sm font-medium text-white/65 transition-colors hover:border-[#c9a962] hover:text-[#c9a962]"
              >
                My Roots

                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

            </div>

          </div>

          {/* EDITORIAL PORTRAIT */}

          <div className="relative mx-auto w-full max-w-[570px] lg:mx-0 lg:ml-auto">

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-[#c9a962]/50 md:-right-4 md:-top-4"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-[#c9a962]/50 md:-bottom-4 md:-left-4"
            />

            <div className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#111820]">

              <Image
                src="/daniel-new.png"
                alt="Daniel Conn Elfort"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 570px"
                className="object-cover object-center grayscale transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d17]/80 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 md:p-8">

                <div>

                  <div className="text-[9px] uppercase tracking-[0.25em] text-[#c9a962]">
                    Experience & Perspective
                  </div>

                  <p className="mt-3 font-serif text-2xl italic text-white/90 md:text-3xl">
                    People first.
                  </p>

                </div>

                <Image
                  src="/brand/monogram-gold.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-auto opacity-90"
                />

              </div>

            </div>

          </div>

        </div>

        <div className="mt-12 flex items-center justify-between gap-6 border-b border-white/10 pb-6 md:mt-16">

          <span className="text-[10px] uppercase tracking-[0.25em] text-white/35">
            Patterns. Systems. Decisions.
          </span>

          <a
            href="#principles"
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#c9a962]/80 transition hover:text-[#c9a962]"
          >
            Explore

            <span
              aria-hidden="true"
              className="text-lg transition-transform group-hover:translate-y-1"
            >
              ↓
            </span>
          </a>

        </div>

      </div>

      {/* PERSONAL PHILOSOPHY */}

      <div id="principles" className="scroll-mt-24 py-12 md:py-20">

        <div className="flex flex-wrap items-end justify-between gap-6">

          <div>

            <div className="flex items-center gap-3">

              <span className="h-px w-8 bg-[#c9a962]/60" />

              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c9a962]">
                Perspective
              </span>

            </div>

            <h2 className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] text-[#f4f1eb] md:text-5xl">
              A way of thinking.
            </h2>

          </div>

          <Link
            href="/perspective"
            className="group inline-flex items-center gap-4 text-sm text-white/50 transition hover:text-[#c9a962]"
          >
            Explore my perspective

            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">

          {principles.map((principle, index) => (
            <article
              key={principle.number}
              className="group relative overflow-hidden bg-[#0d131e] p-7 transition-colors duration-500 hover:bg-[#151c27] md:p-9"
            >

              <div className="flex items-start justify-between">

                <span className="text-[11px] tracking-[0.2em] text-[#c9a962]">
                  {principle.number}
                </span>

                <div className="opacity-60 transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-100 motion-reduce:transform-none">
                  <PrincipleVisual index={index} />
                </div>

              </div>

              <h3 className="mt-7 font-serif text-3xl tracking-[-0.035em] text-[#f4f1eb] md:text-4xl">
                {principle.title}
              </h3>

              <p className="mt-4 max-w-[240px] text-sm leading-7 text-white/55">
                {principle.description}
              </p>

              <div className="mt-8 h-px w-8 bg-[#c9a962]/50 transition-all duration-500 group-hover:w-16" />

            </article>
          ))}

        </div>

      </div>

      {/* CURRENT PROJECTS */}

      <div className="border-t border-white/10 py-16 md:py-24">

        <div className="flex flex-wrap items-end justify-between gap-6">

          <div>

            <div className="flex items-center gap-3">

              <span className="h-px w-8 bg-[#c9a962]/60" />

              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c9a962]">
                Current Focus
              </span>

            </div>

            <h2 className="mt-5 font-serif text-4xl leading-[1.15] tracking-[-0.04em] text-[#f4f1eb] md:text-5xl">
              Different fields.
              <br />

              <span className="italic text-[#c9a962]">
                Shared principles.
              </span>
            </h2>

          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-4 border-b border-white/20 pb-2 text-sm text-white/60 transition hover:border-[#c9a962] hover:text-[#c9a962]"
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

        {/* SOSURE — FEATURED PROJECT */}

        <a
          href="https://www.sosure.us"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-12 block overflow-hidden border border-[#c9a962]/25 bg-gradient-to-br from-[#171b22] via-[#101620] to-[#0c121c] p-7 transition-all duration-500 hover:border-[#c9a962]/60 md:p-12"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-40 h-[400px] w-[400px] rounded-full bg-[#c9a962]/[0.07] blur-[110px]"
          />

          <div className="relative">

            <div className="flex flex-wrap items-center justify-between gap-5">

              <span className="text-[10px] uppercase tracking-[0.22em] text-[#c9a962]">
                01 · Enterprise AI Governance
              </span>

              <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                Featured Project
              </span>

            </div>

            <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">

              <div>

                <h3 className="text-5xl font-semibold tracking-[-0.06em] text-white md:text-7xl">
                  So<span className="text-[#c9a962]">Sure</span>
                </h3>

                <p className="mt-5 max-w-[550px] text-lg leading-relaxed text-white/80 md:text-2xl">
                  Independent control plane for enterprise AI.
                </p>

                <p className="mt-5 max-w-[550px] text-sm leading-7 text-white/55">
                  Years of observing enterprise technology led to
                  one recurring conclusion: adoption always
                  outpaces control.
                </p>

              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a962]/35 text-2xl text-[#c9a962] transition-all duration-300 group-hover:border-[#c9a962] group-hover:bg-[#c9a962] group-hover:text-[#10151d]">

                <span aria-hidden="true">↗</span>

              </div>

            </div>

            <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">

              {[
                {
                  title: "SEE.",
                  description: "AI Discovery & Visibility",
                },
                {
                  title: "GOVERN.",
                  description: "Governance & Policy",
                },
                {
                  title: "CONTROL.",
                  description: "Operational Oversight",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-[#121820] p-5 md:p-6"
                >

                  <div className="text-lg font-semibold tracking-tight text-[#c9a962]">
                    {pillar.title}
                  </div>

                  <p className="mt-2 text-xs leading-6 text-white/60">
                    {pillar.description}
                  </p>

                </div>
              ))}

            </div>

            <div className="mt-8 flex items-center justify-between gap-5">

              <span className="text-sm font-medium text-[#c9a962]">
                Explore SoSure
              </span>

              <span className="hidden text-[9px] uppercase tracking-[0.2em] text-white/35 sm:block">
                SEE. GOVERN. CONTROL.
              </span>

            </div>

          </div>

        </a>

        {/* SUPPORTING PROJECTS */}

        <div className="mt-5 grid gap-5 sm:grid-cols-2">

          {projects.map((project) => {
            const className =
              "group relative flex min-h-[220px] flex-col overflow-hidden border border-white/10 bg-[#0e1520] p-7 transition-all duration-300 hover:border-[#c9a962]/40 hover:bg-[#151c27] md:p-9";

            const content = (
              <>

                <div className="flex items-center justify-between gap-4">

                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#c9a962]/80">
                    {project.number} · {project.category}
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-xl text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c9a962]"
                  >
                    {project.external ? "↗" : "→"}
                  </span>

                </div>

                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.035em] text-[#f4f1eb] md:text-3xl">
                  {project.name}
                </h3>

                <p className="mt-4 max-w-[340px] text-sm leading-7 text-white/55">
                  {project.description}
                </p>

                <div className="mt-auto pt-7">

                  <div className="h-px w-8 bg-[#c9a962]/40 transition-all duration-500 group-hover:w-16" />

                </div>

              </>
            );

            return project.external ? (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            ) : (
              <Link
                key={project.name}
                href={project.href}
                className={className}
              >
                {content}
              </Link>
            );
          })}

        </div>

      </div>

      {/* PERSONAL CLOSING */}

      <div className="relative overflow-hidden border-t border-white/10 py-16 text-center md:py-24">

        <Image
          src="/brand/monogram-gold.svg"
          alt=""
          width={72}
          height={72}
          className="mx-auto h-[72px] w-auto"
        />

        <div className="mt-8 text-[10px] uppercase tracking-[0.3em] text-[#c9a962]">
          Elfort
        </div>

        <p className="mt-6 font-serif text-2xl leading-relaxed text-[#f4f1eb] md:text-4xl">
          Technology connects systems.
          <br />

          <span className="italic text-[#c9a962]">
            Trust connects people.
          </span>
        </p>

        <div className="mx-auto mt-9 h-px w-12 bg-[#c9a962]/50" />

        <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-4">

          <Link
            href="/roots"
            className="text-sm text-white/55 transition hover:text-[#c9a962]"
          >
            Roots →
          </Link>

          <Link
            href="/observations"
            className="text-sm text-white/55 transition hover:text-[#c9a962]"
          >
            Observations →
          </Link>

          <Link
            href="/contact"
            className="text-sm text-white/55 transition hover:text-[#c9a962]"
          >
            Contact →
          </Link>

        </div>

      </div>

    </section>
  );
}