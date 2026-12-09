import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Daniel Conn Elfort. Conversations about technology, people, ideas and new perspectives.",
};

const contactLinks = [
  {
    number: "01",
    label: "Email",
    description: "Personal correspondence",
    value: "daniel@elfort.com",
    href: "mailto:daniel@elfort.com",
    external: false,
  },
  {
    number: "02",
    label: "LinkedIn",
    description: "Professional relationships and perspectives",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/elfort",
    external: true,
  },
  {
    number: "03",
    label: "Instagram",
    description: "A more personal perspective",
    value: "Find me on Instagram",
    href: "https://www.instagram.com/dcecph/",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <section id="contact" className="relative">
      {/* INTRODUCTION */}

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
            Conversation
          </span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] text-[#f4f1eb] md:text-6xl lg:text-7xl">
              Let&apos;s continue
              <br />

              <span className="italic text-[#c9a962]">
                the conversation.
              </span>
            </h1>

            <div className="mt-9 h-px w-16 bg-[#c9a962]/40" />

            <div className="mt-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#c9a962]"
              />

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">
                Copenhagen · Denmark
              </span>
            </div>
          </div>

          <div className="max-w-[520px] space-y-6 text-base leading-8 text-white/65 md:text-lg md:leading-9 lg:pt-8">
            <p>
              The most valuable opportunities in my career
              rarely started with a presentation.
            </p>

            <p className="font-serif text-2xl italic leading-relaxed text-[#c9a962] md:text-3xl">
              They started with a conversation.
            </p>

            <p>
              If something you have read here resonates
              with you, I&apos;d be pleased to hear from you.
            </p><div className="mt-8 flex items-center gap-5"><img src="/daniel-new.png" alt="Daniel Conn Elfort" width={110} height={140} className="h-[140px] w-[110px] border border-[#c9a962]/35 object-cover" /><div><p className="font-serif text-lg text-[#f4f1eb]">Daniel Conn Elfort</p><p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45">Copenhagen, Denmark</p></div></div>
          </div>
        </div>
      </div>

      {/* CONTACT CHANNELS */}

      <div className="border-t border-white/[0.08] py-12 md:py-16">
        <div className="mb-9 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#c9a962]/60"
          />

          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#c9a962]">
            Get in touch
          </span>
        </div>

        <div className="grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {contactLinks.map((contact) => (
            <a
              key={contact.number}
              href={contact.href}
              target={contact.external ? "_blank" : undefined}
              rel={
                contact.external
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group relative flex flex-col overflow-hidden bg-[#0d1521] p-7 transition-colors duration-500 hover:bg-[#141d2a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c9a962] md:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a962]/80 to-transparent transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
              />

              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#c9a962]/70">
                  {contact.number}
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c9a962]/20 text-lg text-[#c9a962] transition-all duration-300 group-hover:border-[#c9a962] group-hover:bg-[#c9a962] group-hover:text-[#111722] motion-reduce:transition-none"
                >
                  ↗
                </span>
              </div>

              <h2 className="mt-7 font-serif text-3xl tracking-[-0.035em] text-[#f4f1eb] md:text-4xl">
                {contact.label}
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/55">
                {contact.description}
              </p>

              <div className="mt-auto pt-8">
                <div className="border-t border-white/[0.08] pt-5">
                  <span className="break-words text-sm font-medium text-[#c9a962]">
                    {contact.value}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* PERSONAL CLOSING */}

      <div className="border-t border-white/[0.08] py-16 text-center md:py-24">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px w-12 bg-[#c9a962]/60"
        />

        <p className="mx-auto max-w-[900px] font-serif text-3xl leading-[1.3] tracking-[-0.035em] text-[#f4f1eb] md:text-4xl lg:text-5xl">
          Technology connects systems.
          <br />

          <span className="italic text-[#c9a962]">
            Trust connects people.
          </span>
        </p>

        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.24em] text-white/45">
          Daniel Conn Elfort
        </p>
      </div>
    </section>
  );
}