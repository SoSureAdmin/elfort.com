import Image from "next/image";

const milestones = [
  {
    label: "Engineering",
    title: "Brüel & Kjær",
    description:
      "Professional acoustic measurement instruments.",
  },
  {
    label: "Technology",
    title: "Commodore 64",
    description:
      "A personal computer turned into a professional business tool.",
  },
  {
    label: "Determination",
    title: "~100,000",
    description:
      "Estimated lines of code written by a self-taught programmer.",
  },
];

export default function Roots() {
  return (
    <section id="roots" className="relative">
      {/* FAMILY ROOTS */}

      <div className="relative isolate py-16 md:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#17304e]/15 blur-[150px]"
        />

        <div className="mb-10 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Roots
          </span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <svg
                viewBox="0 0 64 32"
                role="img"
                aria-label="Canadian flag"
                className="h-6 w-12 shrink-0"
              >
                <rect width="64" height="32" fill="#fff" />

                <rect
                  width="16"
                  height="32"
                  fill="#d80621"
                />

                <rect
                  x="48"
                  width="16"
                  height="32"
                  fill="#d80621"
                />

                <path
                  fill="#d80621"
                  d="M32 4
                     34.3 9.2 36.5 8
                     35.5 15 39.5 12
                     40.2 14.5 44 14
                     42.5 18 44 19
                     36 24 36.8 26
                     32.8 25.4 32.8 29
                     31.2 29 31.2 25.4
                     27.2 26 28 24
                     20 19 21.5 18
                     20 14 23.8 14.5
                     24.5 12 28.5 15
                     27.5 8 29.7 9.2 Z"
                />
              </svg>

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/60">
                Halifax · Nova Scotia · Canada
              </span>
            </div>

            <h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] text-[#f4f1eb] md:text-6xl lg:text-7xl">
              Part of the story
              <br />

              <span className="italic text-[#c9a962]">
                before mine began.
              </span>
            </h1>

            <div className="mt-9 h-px w-16 bg-[#c9a962]/40" />

            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-white/50">
              Denmark · Canada · United States
            </p>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/65 md:text-lg md:leading-9 lg:pt-14">
            <p>
              In the early 1950s, my parents left Denmark
              as young adults and built a life in Halifax,
              Nova Scotia.
            </p>

            <p>
              Decades later, I would make my own move across
              the Atlantic and build a life and business
              in Boston.
            </p>

            <p className="text-white/85">
              Different generation. Different circumstances.
              But perhaps some of the willingness to leave
              what was familiar and build somewhere new
              travelled with me.
            </p>
          </div>
        </div>
      </div>

      {/* A PIONEER IN HIS OWN TIME */}

      <div className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mb-9 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Denmark · The 1980s
          </span>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-[#f4f1eb] md:text-5xl lg:text-6xl">
              My father.
              <br />

              <span className="italic text-[#c9a962]">
                A pioneer in his own time.
              </span>
            </h2>

            <div className="mt-10 border-l border-[#c9a962]/50 py-2 pl-6">
              <blockquote className="font-serif text-2xl leading-relaxed tracking-[-0.025em] text-white md:text-3xl">
                He was not following a trend.
                <br />

                <span className="italic text-[#c9a962]">
                  He was solving a problem.
                </span>
              </blockquote>
            </div>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/65 md:text-lg md:leading-9">
            <p>
              In the 1980s, my father founded Bygnings
              Akustisk Målevirksomhed, a Danish company
              specialising in building acoustics and
              professional acoustic measurements using
              instruments from Brüel &amp; Kjær.
            </p>

            <p>
              Recognising the potential of emerging computer
              technology, he acquired a Commodore 64. When
              the software he needed did not exist, he
              taught himself programming and went on to
              write an estimated 100,000 lines of code.
            </p>

            <p>
              In doing so, he transformed his manual
              measurement and analysis processes into
              a digital workflow.
            </p>

            <p className="text-white/85">
              Long before digital transformation became
              a familiar business concept, he was already
              putting it into practice.
            </p>
          </div>
        </div>

        {/* TECHNOLOGY, ENGINEERING AND DETERMINATION */}

        <div className="mt-12 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:mt-16 md:grid-cols-3">
          {milestones.map((milestone) => (
            <article
              key={milestone.label}
              className="group relative flex flex-col overflow-hidden bg-[#0D1521] p-7 transition-colors duration-500 hover:bg-[#141D2A] md:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962]/80 to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                  {milestone.label}
                </span>

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#c9a962]/35 transition-colors duration-300 group-hover:bg-[#c9a962]"
                />
              </div>

              <h3 className="mt-6 font-serif text-3xl tracking-[-0.035em] text-[#c9a962] md:text-4xl">
                {milestone.title}
              </h3>

              <p className="mt-4 max-w-[280px] text-sm leading-7 text-white/65">
                {milestone.description}
              </p>

              <div className="mt-auto pt-7">
                <div
                  aria-hidden="true"
                  className="h-px w-8 bg-[#c9a962]/35 transition-all duration-500 group-hover:w-16 group-hover:bg-[#c9a962]/80 motion-reduce:transition-none"
                />
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-[760px] text-center font-serif text-xl leading-relaxed text-white/75 md:mt-12 md:text-2xl">
          His curiosity, entrepreneurial thinking and
          practical approach to technology have undoubtedly
          influenced my own.
        </p>
      </div>

      {/* THE SIGNATURE */}

      <div className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="relative isolate overflow-hidden border border-[#c9a962]/20 bg-gradient-to-br from-[#c9a962]/[0.06] via-[#111722] to-[#0B111C] px-8 py-12 md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-[#c9a962]/[0.06]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-[#c9a962]/[0.08]"
          />

          <div className="grid items-center gap-10 md:grid-cols-[0.65fr_1.35fr] md:gap-16">
            {/* Original family signature */}

            <div className="flex justify-center md:border-r md:border-[#c9a962]/15 md:pr-12">
              <div className="relative h-[150px] w-[150px] md:h-[210px] md:w-[210px]">
                <Image
                  src="/brand/monogram-gold.svg"
                  alt="The golden Elfort monogram, derived from my father's signature"
                  fill
                  sizes="(max-width: 768px) 150px, 210px"
                  className="object-contain"
                />
              </div>
            </div>

            <div>
              <div className="mb-7 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[#c9a962]/60"
                />

                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
                  The signature
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-[#f4f1eb] md:text-5xl">
                A connection
                <br />

                <span className="italic text-[#c9a962]">
                  between generations.
                </span>
              </h2>

              <p className="mt-7 max-w-[540px] text-base leading-8 text-white/65 md:text-lg">
                The golden E on this website is derived
                from my father&apos;s signature — a personal
                connection between generations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CLOSING REFLECTION */}

      <div className="border-t border-white/[0.08] py-14 text-center md:py-20">
        <div
          aria-hidden="true"
          className="mx-auto mb-7 h-px w-12 bg-[#c9a962]/60"
        />

        <p className="mx-auto max-w-[900px] font-serif text-3xl leading-[1.3] tracking-[-0.035em] text-[#f4f1eb] md:text-4xl lg:text-5xl">
          Different generations.
          <br />

          <span className="italic text-[#c9a962]">
            A shared curiosity.
          </span>
        </p>
      </div>
    </section>
  );
}