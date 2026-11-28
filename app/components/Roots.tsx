import Image from "next/image";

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

        {/* Their journey */}

        <div className="mt-10 max-w-[760px] space-y-5 text-lg leading-9 text-white/62">
          <p>
            In the early 1950s, my parents left Denmark as young adults and
            built a life in Halifax, Nova Scotia.
          </p>

          <p>
            Decades later, I would make my own move across the Atlantic and
            build a life and business in Boston.
          </p>

          <p className="text-white/82">
            Different generation. Different circumstances. But perhaps some
            of the willingness to leave what was familiar and build somewhere
            new travelled with me.
          </p>
        </div>

        {/* One original family photograph — maximum width 360px */}

        <figure className="mx-auto mt-12 max-w-[360px] md:mt-16">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.025] p-2">
            <Image
              src="/images/roots/parents-canada-1957-02.jpg"
              alt="My beloved parents together in Canada in March 1957"
              width={1400}
              height={1400}
              priority
              sizes="(max-width: 400px) 90vw, 360px"
              className="h-auto w-full rounded-sm object-contain"
            />
          </div>

          <figcaption className="mt-5 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#c9a962]">
              My beloved parents
            </p>

            <p className="mt-2 text-xs text-white/45">
              Canada · March 1957
            </p>
          </figcaption>
        </figure>

        <p className="mx-auto mt-8 max-w-[600px] text-center font-serif text-xl italic leading-relaxed text-white/75 md:text-2xl">
          Before my story began, they had the courage to write their own.
        </p>

        {/* My mother */}

        <div className="mt-20 border-t border-white/10 pt-16 md:mt-28 md:pt-24">
          <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
            Courage · Strength · Love
          </div>

          <h2 className="mt-6 text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white md:text-5xl">
            My mother.
            <br />
            <span className="text-white/48">
              The courage to begin again.
            </span>
          </h2>

          <div className="mt-10 max-w-[760px] space-y-6 text-lg leading-9 text-white/62">
            <p>
              In the early 1950s, while still in her early twenties,
              my mother left Denmark and everything familiar to her
              to build a new life with my father in Halifax,
              Nova Scotia.
            </p>

            <p>
              She left behind her family, her friends, her home
              country and the world she had grown up knowing.
              Ahead of her lay a new country, a different culture
              and an entirely new chapter of her life.
            </p>

            <p>
              I believe Canada may originally have been my father's
              dream. I may never know exactly how that decision
              came about, but I have come to appreciate the
              extraordinary courage it took for my mother to make
              that journey.
            </p>

            <p className="text-white/82">
              Whatever the origins of that dream, it took her own
              strength, determination and willingness to embrace
              the unknown to make it a shared reality.
            </p>

            <p>
              Looking at these photographs today, I see more than
              the mother I grew up knowing. I see a young woman
              with her own life ahead of her, making a decision
              that would shape the future of our family.
            </p>

            <p>
              As I grow older, I find myself appreciating her
              strength in ways I could not fully understand when
              I was younger.
            </p>
          </div>

          <div className="mt-14 max-w-[760px] border-l-2 border-[#c9a962]/60 pl-6 md:pl-9">
            <p className="text-2xl font-light leading-relaxed tracking-[-0.02em] text-white/85 md:text-3xl">
              My father's entrepreneurial spirit is part of who I am.
              So too is my mother's courage.
            </p>
          </div>

          <div className="mt-10 max-w-[760px] space-y-6 text-lg leading-9 text-white/62">
            <p>
              Her courage deserves to be remembered in its own right.
              Not simply as part of my father's journey, but as part
              of her own remarkable life.
            </p>

            <p>
              Her story is an essential part of mine.
            </p>
          </div>

          {/* Her legacy */}

          <div className="relative mt-14 overflow-hidden rounded-[28px] border border-[#c9a962]/20 bg-[#c9a962]/[0.035] px-7 py-12 md:px-12 md:py-16">
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
              Her legacy
            </div>

            <p className="mt-7 max-w-[650px] text-xl font-light leading-relaxed text-white/80 md:text-2xl">
              Her courage to leave the familiar and embrace the
              unknown continues to inspire me.
            </p>

            <div className="mt-10 h-px w-12 bg-[#c9a962]/50" />

            <p className="mt-8 font-serif text-3xl italic text-[#c9a962] md:text-4xl">
              I love you, Mum.
            </p>
          </div>
        </div>

        {/* My father */}

        <div className="mt-20 border-t border-white/10 pt-16 md:mt-28 md:pt-24">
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
              In the 1980s, my father founded his own company,
              Bygnings Akustisk Målevirksomhed, specialising in building
              acoustics and professional acoustic measurements.
            </p>

            <p>
              As buildings were constructed and renovated across Denmark,
              they had to comply with acoustic requirements. My father
              recognised a need for specialised measurement, analysis
              and documentation, and built a business around it.
            </p>

            <p>
              His work initially involved manually recording acoustic
              measurements and analysing the results. Professional
              measurement instruments from Brüel &amp; Kjær occupied
              much of his home office.
            </p>

            <p>
              Then came the Commodore 64.
            </p>

            <p>
              The software he needed to digitalise his business did not
              exist. So he bought a book on programming, studied it until
              he knew it by heart, and taught himself how to write software.
            </p>

            <p className="text-white/82">
              He went on to write more than 100,000 lines of code,
              developing his own software to transform a manual
              measurement and analysis process into a digital one.
            </p>

            <p>
              This was long before digital transformation became a
              familiar business concept. He was not following a trend.
              He was solving a problem.
            </p>
          </div>

          {/* A few details from his story */}

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#c9a962]/30">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                Technology
              </div>

              <div className="mt-4 text-2xl font-semibold tracking-tight text-[#c9a962]">
                Commodore 64
              </div>

              <p className="mt-3 text-sm leading-6 text-white/55">
                A personal computer that became a professional business tool.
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
                Professional instruments at the heart of his acoustic
                measurement business.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#c9a962]/30">
              <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                Determination
              </div>

              <div className="mt-4 text-2xl font-semibold tracking-tight text-[#c9a962]">
                100,000+
              </div>

              <p className="mt-3 text-sm leading-6 text-white/55">
                Lines of code written by a man who taught himself
                to programme.
              </p>
            </div>
          </div>

          <div className="mt-16 max-w-[760px] border-l-2 border-[#c9a962]/60 pl-6 md:mt-20 md:pl-9">
            <p className="text-2xl font-light leading-relaxed tracking-[-0.02em] text-white/85 md:text-3xl">
              He did not wait for technology to solve his problem.
              He learned the technology and built the solution himself.
            </p>
          </div>

          {/* The pencil in his pocket */}

          <div className="mt-20 border-t border-white/10 pt-14 md:mt-24 md:pt-16">
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
              A small detail · A lifetime of memories
            </div>

            <h3 className="mt-6 text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white md:text-4xl">
              The pencil in his pocket.
            </h3>

            <div className="mt-9 max-w-[760px] space-y-6 text-lg leading-9 text-white/62">
              <p>
                My father always carried a pencil.
              </p>

              <p>
                Whenever he came across something that might be useful
                later — an idea, an observation or a piece of information
                — he wrote it down.
              </p>

              <p>
                Today, we use our smartphones and computers to capture
                information, preserve knowledge and return to ideas
                whenever we need them.
              </p>

              <p>
                My father did much the same, long before those
                technologies became part of our everyday lives.
                His pencil was always within reach.
              </p>

              <p>
                Looking at these old photographs from Canada, I suddenly
                noticed the writing instruments in his jacket pocket.
                Even when dressed for a special occasion, he had
                something to write with.
              </p>

              <p>
                I could not help but smile.
              </p>

              <p className="text-white/85">
                That was so unmistakably my father.
              </p>
            </div>

            <div className="mt-12 rounded-2xl border border-[#c9a962]/20 bg-[#c9a962]/[0.035] px-7 py-10 md:px-10 md:py-12">
              <div className="text-xs uppercase tracking-[0.18em] text-[#c9a962]">
                A memory of my father
              </div>

              <p className="mt-6 font-serif text-2xl italic leading-relaxed text-white/85 md:text-3xl">
                You never know when you might need a pencil.
              </p>

              <p className="mt-6 text-base leading-8 text-white/60">
                Always curious. Always prepared.
              </p>
            </div>
          </div>

          {/* Personal reflection */}

          <div className="mt-16 max-w-[760px] space-y-6 text-lg leading-9 text-white/62">
            <p>
              Looking back, I recognise how much of his curiosity,
              determination and entrepreneurial spirit has stayed with me
              throughout my own life.
            </p>

            <p>
              My father taught me that when a solution does not exist,
              you can create it yourself.
            </p>

            <p className="text-white/82">
              The older I become, the more I recognise my father in
              myself. Looking back at his life, I find myself
              understanding my own a little better.
            </p>

            <p>
              But beyond his professional achievements, he was my father.
              A man I deeply admired, a man I loved, and a man whose
              memory I carry with me every day.
            </p>

            <p>
              I am so proud to be his son.
            </p>
          </div>

          {/* His legacy */}

          <div className="relative mt-16 overflow-hidden rounded-[28px] border border-[#c9a962]/20 bg-[#c9a962]/[0.035] px-7 py-12 md:mt-20 md:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-20 select-none font-serif text-[280px] leading-none text-[#c9a962]/[0.035] md:text-[360px]"
            >
              E
            </div>

            <div className="relative">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
                His legacy
              </div>

              <div className="mt-7 max-w-[650px] space-y-5 text-xl font-light leading-relaxed text-white/80 md:text-2xl">
                <p>
                  His signature lives on in the golden E on this website.
                </p>

                <p>
                  His legacy lives on in me.
                </p>
              </div>

              <div className="mt-10 h-px w-12 bg-[#c9a962]/50" />

              <p className="mt-8 font-serif text-3xl italic text-[#c9a962] md:text-4xl">
                I love you, Dad.
              </p>
            </div>
          </div>
        </div>

        {/* Their shared legacy */}

        <div className="mt-20 border-t border-white/10 pt-16 md:mt-28 md:pt-24">
          <div className="text-center text-xs font-medium uppercase tracking-[0.22em] text-[#c9a962]">
            Their shared legacy
          </div>

          <h2 className="mt-6 text-center text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white md:text-5xl">
            Two people.
            <br />
            <span className="text-white/48">
              Two remarkable lives.
            </span>
          </h2>

          <div className="mx-auto mt-12 max-w-[700px] space-y-8 text-center text-xl font-light leading-relaxed text-white/75 md:text-2xl">
            <p>
              From my father, I inherited the curiosity to explore
              and the determination to build.
            </p>

            <p>
              From my mother, the courage to embrace the unknown.
            </p>

            <p>
              From both, the meaning of love.
            </p>

            <p className="pt-4 text-white/90">
              I am proud to be their son.
            </p>
          </div>

          <div className="mx-auto mt-14 h-px w-16 bg-[#c9a962]/50" />

          <div className="mt-12 text-center">
            <p className="font-serif text-3xl italic leading-relaxed text-[#c9a962] md:text-4xl">
              Everything begins with them.
            </p>

            <p className="mt-9 text-xs font-medium uppercase tracking-[0.22em] text-white/45">
              In loving memory of my parents
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}