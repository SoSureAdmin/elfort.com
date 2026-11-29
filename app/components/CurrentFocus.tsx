export default function CurrentFocus() {
  return (
    <section
      id="current-work"
      className="border-t border-white/[0.08] py-20 md:py-28"
    >
      <div className="max-w-[860px]">
        <div className="text-xs font-medium uppercase tracking-[0.22em] text-white/44">
          Current Focus
        </div>

        <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.025em] text-white md:text-5xl">
          Today, my focus spans enterprise AI, social impact,
          philanthropy, international market development and
          modular building systems.
        </h2>

        <p className="mt-6 max-w-[720px] text-lg leading-9 text-white/58">
          Different fields, but connected by the same principles:
          understanding the context, finding what matters and bringing
          the right people together to build something useful.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">

        {/* 01 — SoSure */}

        <article className="group relative overflow-hidden rounded-[28px] border border-[#c9a962]/20 bg-[#c9a962]/[0.035] p-8 transition-all duration-500 hover:border-[#c9a962]/40 hover:bg-[#c9a962]/[0.055] md:col-span-2 md:p-12">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[360px] rounded-full bg-[#c9a962]/[0.05] blur-[100px]"
          />

          <div className="relative">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#c9a962]">
              01 · Enterprise AI Governance
            </div>

            <h3 className="mt-8 text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
              So<span className="text-[#c9a962]">Sure</span>
            </h3>

            <p className="mt-5 text-xl font-light leading-relaxed text-white/80 md:text-2xl">
              Independent control plane for enterprise AI.
            </p>

            <div className="mt-8 max-w-[760px] space-y-5 text-base leading-8 text-white/62">
              <p>
                Years of observing enterprise technology led to one
                recurring conclusion: adoption always outpaces control.
              </p>

              <p>
                As artificial intelligence becomes embedded across
                enterprise systems, organisations need independent
                visibility, governance and operational oversight.
              </p>

              <p className="font-medium text-white/85">
                SoSure is my response.
              </p>
            </div>

            {/* SEE · GOVERN · CONTROL */}

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#c9a962]/15 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a962]/40">
                <div className="text-2xl font-semibold tracking-tight text-[#c9a962]">
                  SEE.
                </div>

                <div className="mt-3 text-sm font-medium text-white/85">
                  AI Discovery &amp; Visibility
                </div>

                <p className="mt-3 text-sm leading-6 text-white/50">
                  Understand where AI exists across the enterprise.
                </p>
              </div>

              <div className="rounded-2xl border border-[#c9a962]/15 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a962]/40">
                <div className="text-2xl font-semibold tracking-tight text-[#c9a962]">
                  GOVERN.
                </div>

                <div className="mt-3 text-sm font-medium text-white/85">
                  Governance &amp; Policy
                </div>

                <p className="mt-3 text-sm leading-6 text-white/50">
                  Establish accountability, policies and governance
                  across AI environments.
                </p>
              </div>

              <div className="rounded-2xl border border-[#c9a962]/15 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a962]/40">
                <div className="text-2xl font-semibold tracking-tight text-[#c9a962]">
                  CONTROL.
                </div>

                <div className="mt-3 text-sm font-medium text-white/85">
                  Operational Oversight
                </div>

                <p className="mt-3 text-sm leading-6 text-white/50">
                  Maintain operational oversight and continuous
                  monitoring of enterprise AI.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#c9a962]/15 pt-7 sm:flex-row sm:items-center">
              <a
                href="https://www.sosure.us"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#c9a962]/30 bg-[#c9a962]/[0.08] px-6 py-3 text-sm font-semibold text-[#c9a962] transition-all duration-300 hover:border-[#c9a962]/60 hover:bg-[#c9a962]/[0.15]"
              >
                Explore SoSure
                <span aria-hidden="true">↗</span>
              </a>

              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#c9a962]/70">
                See. Govern. Control.
              </div>
            </div>
          </div>
        </article>

        {/* 02 — Erfaring Indefra */}

        <article className="flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.04]">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/75">
            02 · Social Impact
          </div>

          <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
            Erfaring Indefra
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/62">
            Turning lived experience into practical insight to help
            improve how professionals and institutions understand
            situations from the inside.
          </p>

          <p className="mt-4 text-sm font-medium leading-7 text-white/82">
            Better understanding can lead to better first responses.
          </p>

          <div className="mt-auto pt-7">
            <a
              href="https://www.erfaringindefra.dk/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
            >
              Visit Erfaring Indefra
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        {/* 03 — NAFAS */}

        <article className="flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/75">
              03 · Philanthropy
            </div>

            <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">
              Founding Stage
            </span>
          </div>

          <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
            NAFAS
          </h3>

          <p className="mt-2 text-sm font-medium text-[#c9a962]">
            Humanity First.
          </p>

          <p className="mt-4 text-sm leading-7 text-white/62">
            An emerging philanthropic initiative bringing together
            human well-being, responsible technology, professional
            education and scientific integrity.
          </p>

          <p className="mt-4 text-sm font-medium leading-7 text-white/82">
            For humanity. For generations.
          </p>

          <div className="mt-auto pt-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
                Website coming soon
                <span aria-hidden="true">→</span>
              </div>

              <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                Switzerland · Denmark
              </span>
            </div>
          </div>
        </article>

        {/* 04 — FinnFlyer */}

        <article className="flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.04]">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/75">
            04 · Market Development
          </div>

          <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
            FinnFlyer
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/62">
            Helping introduce premium Nordic boating craftsmanship
            to new markets through strategic partnerships,
            commercial development and long-term relationships.
          </p>

          <p className="mt-4 text-sm font-medium leading-7 text-white/82">
            Building markets begins with building trust.
          </p>

          <div className="mt-auto pt-7">
            <a
              href="https://finnflyer.fi/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
            >
              Visit FinnFlyer
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        {/* 05 — 4D-CUBE */}

        <article className="flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.04]">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-300/75">
            05 · Modular Building Systems
          </div>

          <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
            4D-CUBE
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/62">
            Exploring how modular thinking, standardized connections
            and intelligent construction systems can create simpler
            ways to build, adapt and expand.
          </p>

          <p className="mt-4 text-sm font-medium leading-7 text-white/82">
            Connect. Build. Expand.
          </p>

          <div className="mt-auto pt-7">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
              Website coming soon
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}