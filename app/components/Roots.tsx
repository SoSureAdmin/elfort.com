export default function Roots() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[900px]">
        <div className="text-xs font-medium uppercase tracking-[0.22em] text-white/44">
          Roots
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <svg
            viewBox="0 0 64 32"
            role="img"
            aria-label="Canadian flag"
            className="h-8 w-16 shrink-0"
          >
            <rect width="64" height="32" fill="#fff" />
            <rect width="16" height="32" fill="#d80621" />
            <rect x="48" width="16" height="32" fill="#d80621" />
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

          <div className="text-xs font-medium uppercase tracking-[0.18em] text-[#c9a962]">
            Halifax · Nova Scotia · Canada
          </div>
        </div>

        <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-white md:text-6xl">
          Part of the story
          <br />
          <span className="text-white/48">
            before mine began.
          </span>
        </h1>

        <div className="mt-10 max-w-[760px] space-y-5 text-lg leading-9 text-white/62">
          <p>
            In the early 1950s, my parents left Denmark as young
            adults and built a life in Halifax, Nova Scotia.
          </p>

          <p>
            Decades later, I would make my own move across the
            Atlantic and build a life and business in Boston.
          </p>

          <p className="text-white/82">
            Different generation. Different circumstances.
            But perhaps some of the willingness to leave what
            was familiar and build somewhere new travelled
            with me.
          </p>
        </div>

        {/* My father */}

        <div className="mt-20 border-t border-white/10 pt-16 md:mt-24 md:pt-20">
          <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
            Denmark · The 1980s
          </div>

          <h2 className="mt-6 text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white md:text-5xl">
            My father.
            <br />
            <span className="text-white/48">
              A pioneer in his own time.
            </span>
          </h2>

          <div className="mt-10 max-w-[760px] space-y-6 text-lg leading-9 text-white/62">
            <p>
              In the 1980s, my father founded Bygnings Akustisk
              Målevirksomhed, a Danish company specialising in
              building acoustics and professional acoustic
              measurements using instruments from Brüel &amp; Kjær.
            </p>

            <p>
              Recognising the potential of emerging computer
              technology, he acquired a Commodore 64. When the
              software he needed did not exist, he taught himself
              programming and went on to write an estimated
              100,000 lines of code, transforming his manual
              measurement and analysis processes into a digital
              workflow.
            </p>

            <p>
              Long before digital transformation became a
              familiar business concept, he was already putting
              it into practice.
            </p>
          </div>

          {/* His technological achievements */}

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#c9a962]/30">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                Technology
              </div>

              <div className="mt-4 text-2xl font-semibold tracking-tight text-[#c9a962]">
                Commodore 64
              </div>

              <p className="mt-3 text-sm leading-6 text-white/55">
                A personal computer turned into a professional
                business tool.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#c9a962]/30">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                Engineering
              </div>

              <div className="mt-4 text-2xl font-semibold tracking-tight text-[#c9a962]">
                Brüel &amp; Kjær
              </div>

              <p className="mt-3 text-sm leading-6 text-white/55">
                Professional acoustic measurement instruments.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#c9a962]/30">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                Determination
              </div>

              <div className="mt-4 text-2xl font-semibold tracking-tight text-[#c9a962]">
                ~100,000
              </div>

              <p className="mt-3 text-sm leading-6 text-white/55">
                Estimated lines of code written by a
                self-taught programmer.
              </p>
            </div>
          </div>

          {/* Entrepreneurial perspective */}

          <div className="mt-14 max-w-[760px] border-l-2 border-[#c9a962]/60 pl-6 md:mt-16 md:pl-9">
            <p className="text-2xl font-light leading-relaxed tracking-[-0.02em] text-white/85 md:text-3xl">
              He was not following a trend.
              <br />
              He was solving a problem.
            </p>
          </div>

          <div className="mt-10 max-w-[760px] text-lg leading-9 text-white/62">
            <p>
              His curiosity, entrepreneurial thinking and
              practical approach to technology have undoubtedly
              influenced my own.
            </p>
          </div>
        </div>

        {/* The signature */}

        <div className="relative mt-16 overflow-hidden rounded-[24px] border border-[#c9a962]/20 bg-[#c9a962]/[0.035] px-7 py-10 md:mt-20 md:px-10 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-20 select-none font-serif text-[280px] leading-none text-[#c9a962]/[0.035] md:text-[360px]"
          >
            E
          </div>

          <div className="relative">
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
              The signature
            </div>

            <p className="mt-6 max-w-[650px] text-xl font-light leading-relaxed text-white/80 md:text-2xl">
              The golden E on this website is derived from
              my father's signature — a connection between
              generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}