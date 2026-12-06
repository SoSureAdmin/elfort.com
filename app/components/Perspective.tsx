export default function Perspective() {
  return (
    <section
      id="perspective"
      className="py-20 md:py-28 lg:py-32"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Perspective identity */}

        <div>
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#c9a962]/60" />

            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
              What Experience Taught Me
            </span>
          </div>

          <h1 className="mt-10 text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white md:text-7xl lg:text-[88px]">
            Patterns.
            <br />
            Systems.
            <br />
            Decisions<span className="text-[#c9a962]">.</span>
          </h1>

          <div className="mt-10 font-serif text-2xl leading-relaxed tracking-[-0.025em] text-white md:text-3xl">
            Technology changes.
            <br />

            <span className="italic text-[#c9a962]">
              People remain remarkably familiar.
            </span>
          </div>

          <div className="mt-10 h-px w-16 bg-[#c9a962]/40" />

          <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-white/40">
            Four decades of experience
          </p>
        </div>

        {/* Personal perspective */}

        <div className="space-y-7 lg:pt-16">
          <p className="text-lg leading-relaxed text-white/70 md:text-xl md:leading-9">
            Over the years, I have worked with people who built
            companies, transformed organisations and invested
            in new ideas.
          </p>

          <p className="text-base leading-8 text-white/60 md:text-lg">
            Different industries, cultures and technologies.
            Remarkably similar human challenges.
          </p>

          <p className="text-base leading-8 text-white/60 md:text-lg">
            Experience has taught me that trust is built long
            before technology creates value, that listening
            leads to better decisions, and that great
            organisations are built by exceptional people.
          </p>

          <p className="text-base leading-8 text-white/60 md:text-lg">
            Leadership is rarely about having all the answers.
          </p>

          <p className="font-serif text-2xl leading-relaxed tracking-[-0.02em] text-white md:text-3xl">
            It is about asking better questions.
          </p>

          {/* Leadership principle */}

          <div className="border-l border-[#c9a962]/50 py-2 pl-6">
            <blockquote className="font-serif text-xl italic leading-relaxed text-[#c9a962] md:text-2xl">
              I only hire people who are better than myself.
            </blockquote>

            <p className="mt-4 text-sm leading-7 text-white/50">
              A leadership principle I expressed in an
              interview with Børsen in the early 2000s —
              and one I still believe today.
            </p>
          </div>

          <p className="text-base leading-8 text-white/60 md:text-lg">
            Some opportunities take months. Others take years.
            I have never been in a hurry to build something
            that matters.
          </p>
        </div>
      </div>
    </section>
  );
}