import type { Metadata } from "next";
import Perspective from "../components/Perspective";

export const metadata: Metadata = {
  title: "Perspective",
  description:
    "A personal perspective on strategic thinking, international business development, technology, leadership and human relationships.",
};

const capabilities = [
  {
    number: "01",
    title: "Strategic vision.",
    description:
      "Recognising emerging opportunities and understanding the connections between technology, markets, distribution and long-term business value.",
  },
  {
    number: "02",
    title: "Commercial understanding.",
    description:
      "Developing business propositions that create meaningful economic value for customers, organisations and strategic partners.",
  },
  {
    number: "03",
    title: "Relational intelligence.",
    description:
      "Building, maintaining and reconnecting trusted professional relationships across organisations, cultures and generations.",
  },
  {
    number: "04",
    title: "Executive relationships.",
    description:
      "Establishing meaningful dialogue with founders, executives and decision-makers across international business environments.",
  },
  {
    number: "05",
    title: "International perspective.",
    description:
      "Understanding how businesses, technologies and opportunities evolve across different markets, cultures and organisational structures.",
  },
  {
    number: "06",
    title: "Recognising talent.",
    description:
      "Identifying complementary capabilities in people and bringing them together around a shared purpose and vision.",
  },
  {
    number: "07",
    title: "Strategic communication.",
    description:
      "Translating complex technological and commercial opportunities into clear, credible and meaningful conversations.",
  },
  {
    number: "08",
    title: "Entrepreneurial orchestration.",
    description:
      "Connecting technology, people, capital, distribution and strategic relationships to create the foundations for sustainable development.",
  },
  {
    number: "09",
    title: "Initiative and execution.",
    description:
      "Turning ideas into practical initiatives, creating opportunities and moving forward with the resources available.",
  },
  {
    number: "10",
    title: "Resilience and adaptability.",
    description:
      "Learning from experience, adapting to changing circumstances and recognising new possibilities when established paths no longer apply.",
  },
];

const principles = [
  {
    number: "01",
    title: "Recognise.",
    description:
      "See the opportunity and understand its potential.",
  },
  {
    number: "02",
    title: "Connect.",
    description:
      "Bring the right people and capabilities together.",
  },
  {
    number: "03",
    title: "Develop.",
    description:
      "Create the conditions for meaningful progress.",
  },
];

export default function PerspectivePage() {
  return (
    <>
      <Perspective />

      {/* Experience and understanding */}

      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Experience &amp; understanding
          </span>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-white md:text-5xl lg:text-6xl">
            Seeing possibilities.
            <br />

            <span className="italic text-[#c9a962]">
              Connecting the pieces.
            </span>
          </h2>

          <div className="space-y-5 text-base leading-relaxed text-white/65 md:leading-8">
            <p>
              Meaningful progress rarely comes from technology,
              capital or individual expertise alone. It comes
              from understanding how these elements can work
              together.
            </p>

            <p>
              Recognising an opportunity is only the beginning.
              Finding the right people, establishing trust and
              creating a shared direction are what give an idea
              the possibility to become something meaningful.
            </p>
          </div>
        </div>
      </section>

      {/* Core capabilities */}

      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Capabilities shaped by experience
          </span>
        </div>

        <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-white md:text-5xl lg:text-6xl">
            Different capabilities.
            <br />

            <span className="italic text-[#c9a962]">
              One way of thinking.
            </span>
          </h2>

          <p className="max-w-[540px] text-base leading-relaxed text-white/60 md:leading-8">
            Complementary capabilities shaped by experience,
            relationships, responsibility and the challenges
            of building something new.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
          {capabilities.map((capability) => (
            <article
              key={capability.number}
              className="group relative flex flex-col overflow-hidden bg-[#0D1521] p-7 transition-colors duration-500 hover:bg-[#141D2A] md:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962]/80 to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              <div className="mb-6 flex items-center justify-between">
                <span className="text-[10px] font-medium tracking-[0.25em] text-[#c9a962]">
                  {capability.number}
                </span>

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#c9a962]/25 transition-all duration-500 group-hover:bg-[#c9a962] group-hover:shadow-[0_0_12px_rgba(201,169,98,0.5)]"
                />
              </div>

              <h3 className="mb-3 font-serif text-2xl tracking-[-0.025em] text-white md:text-3xl">
                {capability.title}
              </h3>

              <p className="max-w-[460px] text-sm leading-[1.8] text-white/65 md:text-[15px]">
                {capability.description}
              </p>

              <div className="mt-auto pt-6">
                <div
                  aria-hidden="true"
                  className="h-px w-8 bg-[#c9a962]/35 transition-all duration-500 group-hover:w-16 group-hover:bg-[#c9a962]/80 motion-reduce:transition-none"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The connecting principle */}

      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="relative overflow-hidden border border-[#c9a962]/20 bg-gradient-to-br from-[#c9a962]/[0.07] via-[#111722] to-[#0B111C] px-7 py-10 md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#c9a962]/[0.06]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#c9a962]/[0.08]"
          />

          <div className="relative">
            <div className="mb-8 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#c9a962]/60"
              />

              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
                The connecting principle
              </span>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-white md:text-5xl lg:text-6xl">
                From vision
                <br />

                <span className="italic text-[#c9a962]">
                  to possibility.
                </span>
              </h2>

              <div className="space-y-5 text-base leading-relaxed text-white/65 md:leading-8">
                <p>
                  What has remained consistent throughout my
                  journey is the ability to recognise an
                  opportunity, formulate a vision, identify
                  the right people and connect complementary
                  capabilities around a shared direction.
                </p>

                <p>
                  For me, entrepreneurship is about creating
                  the conditions in which ideas, people and
                  opportunities can develop into something
                  of lasting value.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className="group bg-[#0D1521] p-6 transition-colors duration-300 hover:bg-[#141D2A] md:p-7"
                >
                  <span className="text-[10px] tracking-[0.25em] text-[#c9a962]">
                    {principle.number}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl text-white transition-colors duration-300 group-hover:text-[#c9a962]">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* People and trust */}

      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            A personal conviction
          </span>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-white md:text-5xl lg:text-6xl">
            Relationships endure.
            <br />

            <span className="italic text-[#c9a962]">
              Trust makes them matter.
            </span>
          </h2>

          <div className="space-y-5 text-base leading-relaxed text-white/65 md:leading-8">
            <p>
              Some of the most meaningful professional
              relationships in my life began decades ago.
              They have been shaped by mutual respect,
              shared experiences and professional integrity.
            </p>

            <p>
              Technologies evolve. Organisations change.
              Markets move on. The trust established between
              people can endure far beyond any individual
              business venture.
            </p>

            <p className="font-serif text-xl italic leading-relaxed text-[#c9a962] md:text-2xl">
              People have always been the reason.
            </p>
          </div>
        </div>
      </section>

      {/* Closing statement */}

      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mx-auto max-w-[1050px] text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-8 h-px w-12 bg-[#c9a962]/60"
          />

          <blockquote className="font-serif text-3xl leading-[1.25] tracking-[-0.035em] text-white md:text-4xl lg:text-5xl">
            <span className="block">
              Experience tells you what happened.
            </span>

            <span className="mt-3 block italic text-[#c9a962]">
              Perspective helps you decide what comes next.
            </span>
          </blockquote>
        </div>
      </section>
    </>
  );
}