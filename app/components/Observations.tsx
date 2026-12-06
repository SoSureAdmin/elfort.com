const observations = [
  {
    number: "01",
    title: "Technology connects systems.",
    emphasis: "Trust connects people.",
    text: "Technology makes organisations faster. Trust makes them stronger.",
    category: "Technology & trust",
  },
  {
    number: "02",
    title: "Relationships compound.",
    emphasis: "",
    text: "The most valuable opportunities in my career rarely came from cold introductions. They came from people who remembered how we worked together years earlier.",
    category: "Human relationships",
  },
  {
    number: "03",
    title: "Curiosity ages better than certainty.",
    emphasis: "",
    text: "Every technology wave eventually changes. The willingness to keep learning never goes out of date.",
    category: "Continuous learning",
  },
];

export default function Observations() {
  return (
    <section id="observations" className="relative">
      {/* EDITORIAL INTRODUCTION */}

      <div className="relative isolate py-16 md:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#17304e]/15 blur-[150px]"
        />

        <div className="mb-9 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Observations
          </span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] text-[#f4f1eb] md:text-6xl lg:text-7xl">
            What experience
            <br />

            <span className="italic text-[#c9a962]">
              has taught me.
            </span>
          </h1>

          <div className="max-w-[480px] space-y-5 text-base leading-8 text-white/65 md:text-lg md:leading-9">
            <p>
              Four decades in technology taught me many things.
              These are the observations that continue to
              guide my thinking.
            </p>

            <p>
              Personal reflections on technology, human
              relationships and the value of remaining curious.
            </p>
          </div>
        </div>
      </div>

      {/* SELECTED OBSERVATIONS */}

      <div className="border-t border-white/[0.08] pb-16 md:pb-24">
        {observations.map((observation) => (
          <article
            key={observation.number}
            className="group relative grid gap-7 border-b border-white/[0.08] py-10 md:grid-cols-[0.3fr_1.7fr] md:gap-12 md:py-14"
          >
            {/* Subtle editorial interaction */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962]/60 to-transparent transition-transform duration-700 group-hover:scale-x-100 motion-reduce:transition-none"
            />

            {/* Observation identity */}

            <div>
              <span className="font-serif text-4xl tracking-[-0.04em] text-[#c9a962]/60 transition-colors duration-500 group-hover:text-[#c9a962] md:text-5xl">
                {observation.number}
              </span>

              <div className="mt-4 text-[10px] font-medium uppercase leading-6 tracking-[0.18em] text-white/50">
                {observation.category}
              </div>

              <div
                aria-hidden="true"
                className="mt-5 h-px w-8 bg-[#c9a962]/35 transition-all duration-500 group-hover:w-14 group-hover:bg-[#c9a962]/80 motion-reduce:transition-none"
              />
            </div>

            {/* Observation content */}

            <div>
              <h2 className="max-w-[850px] font-serif text-3xl leading-[1.2] tracking-[-0.035em] text-[#f4f1eb] md:text-4xl lg:text-5xl">
                {observation.title}

                {observation.emphasis && (
                  <span className="mt-1 block italic text-[#c9a962]">
                    {observation.emphasis}
                  </span>
                )}
              </h2>

              <p className="mt-6 max-w-[740px] text-base leading-8 text-white/65 md:text-lg md:leading-9">
                {observation.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}