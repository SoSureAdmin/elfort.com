import Image from "next/image";
import Link from "next/link";

const principles = [
  {
    title: "Patterns.",
    description: "Understanding what connects the dots.",
  },
  {
    title: "Systems.",
    description: "Seeing how the pieces work together.",
  },
  {
    title: "Decisions.",
    description: "Turning understanding into direction.",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* PERSONAL HERO */}

      <div className="relative isolate py-10 md:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#17304e]/15 blur-[150px]"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* PERSONAL INTRODUCTION */}

          <div className="relative">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c9a962]/70" />

              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c9a962]">
                A personal perspective
              </span>
            </div>

            <h1 className="text-[clamp(3.2rem,6.2vw,6.6rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-[#f4f1eb]">
              Daniel Conn
              <br />
              Elfort
              <span className="text-[#c9a962]">.</span>
            </h1>

            <div className="mt-9 md:mt-12">
              <p className="font-serif text-[clamp(1.4rem,2.4vw,2.3rem)] leading-[1.4] tracking-[-0.035em] text-[#f4f1eb]">
                Technology connects systems.
              </p>

              <p className="font-serif text-[clamp(1.4rem,2.4vw,2.3rem)] italic leading-[1.4] tracking-[-0.035em] text-[#c9a962]">
                Trust connects people.
              </p>
            </div>

            <div className="mt-8 max-w-[500px] space-y-5 text-[15px] leading-8 text-white/70 md:text-base">
              <p>
                Four decades of experience across technology,
                leadership, entrepreneurship and international
                business have shaped my perspective on the world.
              </p>

              <p className="text-white/85">
                Technology has always been part of the journey.
                <br />
                People have always been the reason.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link
                href="/perspective"
                className="group inline-flex items-center gap-6 border border-[#c9a962]/60 bg-[#c9a962] px-6 py-4 text-sm font-semibold text-[#10151d] transition-colors duration-300 hover:bg-[#e0c58b]"
              >
                Explore my perspective

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

              <Link
                href="/roots"
                className="group inline-flex items-center gap-3 border-b border-white/25 pb-2 text-sm text-white/70 transition-colors hover:border-[#c9a962] hover:text-[#c9a962]"
              >
                My roots

                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-[#c9a962]/80" />

              <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                Copenhagen · Denmark
              </span>
            </div>
          </div>

          {/* EDITORIAL PORTRAIT */}

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-[#c9a962]/40"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-[#c9a962]/40"
            />

            <div className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#111820]">
              <Image
                src="/daniel-new.png"
                alt="Daniel Conn Elfort"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover object-center grayscale transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d17]/70 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 md:p-8">
                <p className="font-serif text-2xl italic text-white/90 md:text-3xl">
                  People first.
                </p>

                <div className="relative h-[42px] w-[42px] shrink-0">
                  <Image
                    src="/brand/monogram-gold.svg"
                    alt=""
                    fill
                    sizes="42px"
                    className="object-contain opacity-90"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PERSONAL PHILOSOPHY */}

      <div
        id="principles"
        className="scroll-mt-24 border-t border-white/[0.08] py-12 md:py-[72px]"
      >
        <div className="text-center">
          <div className="mx-auto mb-5 h-px w-10 bg-[#c9a962]/60" />

          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c9a962]">
            A way of thinking
          </p>
        </div>

        <div className="mt-8 grid gap-8 text-center md:grid-cols-3 md:gap-0">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className={`group px-5 py-3 md:px-8 ${
                index !== 0
                  ? "md:border-l md:border-white/[0.08]"
                  : ""
              }`}
            >
              <h2 className="font-serif text-4xl leading-tight tracking-[-0.045em] text-[#f4f1eb] transition-colors duration-300 group-hover:text-[#c9a962] md:text-5xl">
                {principle.title}
              </h2>

              <p className="mx-auto mt-4 max-w-[260px] text-sm leading-7 text-white/65">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/perspective"
            className="group inline-flex items-center gap-4 text-sm text-[#c9a962] transition-colors hover:text-[#e0c58b]"
          >
            The perspective behind the principles

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>

      {/* FEATURED PROJECT */}

      <div className="border-t border-white/[0.08] py-12 md:py-[72px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#c9a962]/60" />

            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#c9a962]">
              Selected project
            </span>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-[#c9a962]"
          >
            All projects

            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <a
          href="https://www.sosure.us"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden border border-[#c9a962]/20 bg-gradient-to-br from-[#171b22] via-[#101620] to-[#0c121c] p-8 transition-colors duration-500 hover:border-[#c9a962]/50 md:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-40 h-[350px] w-[350px] rounded-full bg-[#c9a962]/[0.05] blur-[110px]"
          />

          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a962]">
                Enterprise AI Governance
              </p>

              <h2 className="mt-4 text-5xl font-semibold tracking-[-0.06em] text-white md:text-6xl">
                <span className="text-[#3E8BFF]">So</span><span className="text-[#C9A962]">Sure</span>
              </h2>

              <p className="mt-4 max-w-[540px] text-base leading-relaxed text-white/80 md:text-xl">
                Independent control plane for enterprise AI.
              </p>

              <p className="mt-6 text-[11px] font-medium tracking-[0.2em] text-[#c9a962]">
                SEE. GOVERN. CONTROL.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <span className="text-sm text-white/65 transition-colors duration-300 group-hover:text-[#c9a962]">
                Explore SoSure
              </span>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c9a962]/35 text-xl text-[#c9a962] transition-all duration-300 group-hover:border-[#c9a962] group-hover:bg-[#c9a962] group-hover:text-[#10151d]">
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}