const pillars = [
  {
    title: "SEE.",
    subtitle: "AI Discovery & Visibility",
    description:
      "Understand where and how AI exists across the enterprise.",
  },
  {
    title: "GOVERN.",
    subtitle: "Governance & Policy",
    description:
      "Establish accountability, policies and governance across AI environments.",
  },
  {
    title: "CONTROL.",
    subtitle: "Operational Oversight & Monitoring",
    description:
      "Maintain operational oversight and continuous monitoring of enterprise AI.",
  },
];

type Project = {
  number: string;
  category: string;
  title: string;
  subtitle?: string;
  description: string;
  principle: string;
  href?: string;
  linkLabel?: string;
  status?: string;
  location?: string;
};

const projects: Project[] = [
  {
    number: "02",
    category: "Social Impact",
    title: "Erfaring Indefra",
    description:
      "Turning lived experience into practical insight to help improve how professionals and institutions understand situations from the inside.",
    principle:
      "Better understanding can lead to better first responses.",
    href: "https://www.erfaringindefra.dk/",
    linkLabel: "Visit Erfaring Indefra",
  },
  {
    number: "03",
    category: "Philanthropy",
    title: "NAFAS",
    subtitle: "Humanity First.",
    description:
      "An emerging philanthropic initiative bringing together human well-being, responsible technology, professional education and scientific integrity.",
    principle: "For humanity. For generations.",
    status: "Founding Stage",
    location: "Switzerland · Denmark",
  },
  {
    number: "04",
    category: "Market Development",
    title: "FinnFlyer",
    description:
      "Helping introduce premium Nordic boating craftsmanship to new markets through strategic partnerships, commercial development and long-term relationships.",
    principle: "Building markets begins with building trust.",
    href: "https://finnflyer.fi/",
    linkLabel: "Visit FinnFlyer",
  },
  {
    number: "05",
    category: "Modular Building Systems",
    title: "4D-CUBE",
    description:
      "Exploring how modular thinking, standardized connections and intelligent construction systems can create simpler ways to build, adapt and expand.",
    principle: "Connect. Build. Expand.",
  },
];

export default function CurrentFocus() {
  return (
    <section id="current-work" className="relative">
      {/* PROJECTS INTRODUCTION */}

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
            Projects &amp; initiatives
          </span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] text-[#f4f1eb] md:text-6xl lg:text-7xl">
            Different fields.
            <br />

            <span className="italic text-[#c9a962]">
              Shared principles.
            </span>
          </h1>

          <div className="max-w-[520px] space-y-5 text-base leading-8 text-white/65 md:text-lg md:leading-9">
            <p>
              My interests span enterprise AI, social impact,
              philanthropy, international market development
              and modular building systems.
            </p>

            <p>
              Different fields, connected by the same
              principles: understanding the context, finding
              what matters and bringing the right people
              together to build something useful.
            </p>
          </div>
        </div>
      </div>

      {/* FEATURED PROJECT — SOSURE */}

      <div className="border-t border-white/[0.08] py-12 md:py-16">
        <article className="group relative isolate overflow-hidden border border-[#c9a962]/25 bg-gradient-to-br from-[#151c29] via-[#111722] to-[#0b111c] p-7 transition-colors duration-500 hover:border-[#c9a962]/45 md:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-[#c9a962]/[0.045] blur-[120px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-[#c9a962]/[0.07]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-[#c9a962]/[0.09]"
          />

          <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#c9a962]/60"
              />

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a962]">
                01 · Enterprise AI Governance
              </span>
            </div>

            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
              Featured Project
            </span>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-6xl font-semibold leading-none tracking-[-0.055em] text-white md:text-7xl lg:text-[88px]">
                <span className="text-[#3E8BFF]">So</span><span className="text-[#C9A962]">Sure</span>
              </h2>

              <p className="mt-7 max-w-[500px] font-serif text-2xl leading-relaxed tracking-[-0.025em] text-[#f4f1eb] md:text-3xl">
                Independent control plane
                <br className="hidden sm:block" />
                {" "}for enterprise AI.
              </p>

              <div className="mt-8 h-px w-16 bg-[#c9a962]/45" />

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
                SEE. GOVERN. CONTROL.
              </p>
            </div>

            <div className="space-y-5 text-base leading-8 text-white/65 md:text-lg">
              <p>
                Years of observing enterprise technology
                led to one recurring conclusion:
                adoption often outpaces control.
              </p>

              <p>
                As artificial intelligence becomes embedded
                across enterprise systems, organisations
                need independent visibility, governance
                and operational oversight.
              </p>

              <p className="font-serif text-xl italic text-[#c9a962] md:text-2xl">
                SoSure is my response.
              </p>
            </div>
          </div>

          {/* SEE · GOVERN · CONTROL */}

          <div className="mt-10 grid gap-px border border-[#c9a962]/15 bg-[#c9a962]/15 md:mt-12 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="group/pillar relative flex flex-col overflow-hidden bg-[#0d1521] p-6 transition-colors duration-500 hover:bg-[#17202d] md:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962] to-transparent transition-transform duration-500 group-hover/pillar:scale-x-100 motion-reduce:transition-none"
                />

                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#c9a962] md:text-3xl">
                  {pillar.title}
                </h3>

                <p className="mt-4 text-sm font-medium leading-6 text-white/85">
                  {pillar.subtitle}
                </p>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  {pillar.description}
                </p>

                <div className="mt-auto pt-6">
                  <div
                    aria-hidden="true"
                    className="h-px w-8 bg-[#c9a962]/35 transition-all duration-500 group-hover/pillar:w-14 group-hover/pillar:bg-[#c9a962]/80 motion-reduce:transition-none"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* SOSURE LINK */}

          <div className="mt-9 flex flex-wrap items-center justify-between gap-6 border-t border-[#c9a962]/15 pt-7">
            <a
              href="https://www.sosure.us"
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-6 border border-[#c9a962]/35 bg-[#c9a962]/[0.07] px-6 py-3.5 text-sm font-medium text-[#c9a962] transition-all duration-300 hover:border-[#c9a962]/70 hover:bg-[#c9a962]/[0.13]"
            >
              Explore SoSure

              <span
                aria-hidden="true"
                className="text-lg transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
              >
                ↗
              </span>
            </a>

            <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
              Enterprise Technology
            </span>
          </div>
        </article>
      </div>

      {/* OTHER PROJECTS AND INITIATIVES */}

      <div className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Other projects &amp; initiatives
          </span>
        </div>

        <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] text-[#f4f1eb] md:text-5xl lg:text-6xl">
            Different perspectives.
            <br />

            <span className="italic text-[#c9a962]">
              A common curiosity.
            </span>
          </h2>

          <p className="max-w-[480px] text-base leading-8 text-white/60">
            Exploring how experience, relationships and
            complementary capabilities can create value
            across different fields.
          </p>
        </div>

        <div className="grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group relative flex flex-col overflow-hidden bg-[#0d1521] p-7 transition-colors duration-500 hover:bg-[#141d2a] md:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962]/80 to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              {/* PROJECT CATEGORY */}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c9a962]">
                  {project.number} · {project.category}
                </div>

                {project.status ? (
                  <span className="text-[9px] uppercase tracking-[0.14em] text-white/45">
                    {project.status}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#c9a962]/25 transition-colors duration-300 group-hover:bg-[#c9a962]"
                  />
                )}
              </div>

              {/* PROJECT CONTENT */}

              <h3 className="mt-7 font-serif text-3xl leading-tight tracking-[-0.035em] text-[#f4f1eb] md:text-4xl">
                {project.title}
              </h3>

              {project.subtitle && (
                <p className="mt-2 text-sm font-medium text-[#c9a962]">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-5 max-w-[480px] text-[15px] leading-8 text-white/65">
                {project.description}
              </p>

              <p className="mt-5 max-w-[480px] font-serif text-lg italic leading-relaxed text-[#c9a962]/90">
                {project.principle}
              </p>

              {/* PROJECT FOOTER */}

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:text-[#c9a962]"
                    >
                      {project.linkLabel}

                      <span
                        aria-hidden="true"
                        className="text-[#c9a962] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span className="text-xs tracking-wide text-white/45">
                      Website coming soon
                    </span>
                  )}

                  {project.location && (
                    <span className="text-[9px] uppercase tracking-[0.14em] text-white/45">
                      {project.location}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CLOSING REFLECTION */}

      <div className="border-t border-white/[0.08] py-14 text-center md:py-20">
        <div
          aria-hidden="true"
          className="mx-auto mb-7 h-px w-12 bg-[#c9a962]/60"
        />

        <p className="mx-auto max-w-[950px] font-serif text-3xl leading-[1.3] tracking-[-0.035em] text-[#f4f1eb] md:text-4xl lg:text-5xl">
          Technology connects systems.
          <br />

          <span className="italic text-[#c9a962]">
            Trust connects people.
          </span>
        </p>
      </div>
    </section>
  );
}