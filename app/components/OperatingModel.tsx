const stages = [
  "DISCOVER",
  "UNDERSTAND",
  "CLASSIFY",
  "GOVERN",
  "CONTROL",
];

export default function OperatingModel() {
  return (
    <section
      id="operating-model"
      className="relative border-t border-white/[0.08] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* INTRODUCTION */}

        <div className="mb-9 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Enterprise AI Operating Model
          </span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-[#f4f1eb] md:text-5xl lg:text-6xl">
            From visibility
            <br />

            <span className="italic text-[#c9a962]">
              to executive control.
            </span>
          </h2>

          <p className="max-w-[520px] text-base leading-8 text-white/65 md:text-lg md:leading-9">
            Enterprise AI cannot be governed through
            isolated tools. It requires an operational
            model that connects discovery, understanding,
            governance and continuous executive oversight.
          </p>
        </div>

        {/* OPERATING MODEL */}

        <div className="relative isolate mt-12 overflow-hidden border border-[#c9a962]/20 bg-gradient-to-br from-[#151c29] via-[#111722] to-[#0b111c] p-6 md:mt-16 md:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-[#c9a962]/[0.06]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-[#c9a962]/[0.08]"
          />

          <ol className="relative grid gap-3 lg:grid-cols-5 lg:gap-4">
            {stages.map((stage, index) => (
              <li
                key={stage}
                className="group relative"
              >
                <div className="relative flex h-full flex-col overflow-hidden border border-[#c9a962]/15 bg-[#0d1521] px-5 py-7 transition-colors duration-500 hover:border-[#c9a962]/45 hover:bg-[#17202d]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962] to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-3xl tracking-[-0.035em] text-[#c9a962]/70 transition-colors duration-300 group-hover:text-[#c9a962]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#c9a962]/30 transition-colors duration-300 group-hover:bg-[#c9a962]"
                    />
                  </div>

                  <div className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
                    Step {index + 1}
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-[#f4f1eb]">
                    {stage}
                  </h3>

                  <div className="mt-auto pt-6">
                    <div
                      aria-hidden="true"
                      className="h-px w-8 bg-[#c9a962]/35 transition-all duration-500 group-hover:w-14 group-hover:bg-[#c9a962]/80 motion-reduce:transition-none"
                    />
                  </div>
                </div>

                {index < stages.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#c9a962]/25 bg-[#111722] text-xs text-[#c9a962] lg:-right-5 lg:bottom-auto lg:left-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2"
                  >
                    <span className="lg:hidden">↓</span>
                    <span className="hidden lg:inline">→</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}