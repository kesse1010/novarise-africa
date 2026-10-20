export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <img
          src="/images/about/about-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/75 to-charcoal/90" />

        <div className="relative mx-auto max-w-wrap px-6 py-24 text-center lg:py-32">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            About NovaRise Africa
          </span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Our story. Our purpose. Our Africa.
          </h1>

          <div className="mx-auto mt-20 max-w-xl lg:mt-32">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">Who We Are</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
              Building a generation capable of shaping Africa's future.
            </h2>
            <p className="mt-6 text-[#C9C4B7]">
              NovaRise Africa is a pan-African organisation dedicated to discovering,
              celebrating and developing the next generation of leaders, innovators,
              researchers and changemakers. We work with universities, corporate
              partners and government institutions to make excellence visible and give
              it room to grow.
            </p>
            <a href="#our-story" className="mt-8 inline-block rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal">
              Learn More
            </a>
          </div>
        </div>
      </section>

      <section id="our-story" className="relative overflow-hidden bg-charcoal py-28 text-ivory lg:py-36">
        <img
          src="/images/logo/logo.png"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 w-[560px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
          style={{ mixBlendMode: "screen" }}
        />

        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Our Story</span>
          <h2 className="mt-4 font-display text-3xl font-medium lg:text-5xl">
            Why NovaRise Africa exists.
          </h2>
          <p className="mx-auto mt-8 max-w-[60ch] text-[#C9C4B7]">
            Too many exceptional tertiary students across Africa were doing
            outstanding work with no platform to be seen, mentored, or connected to
            opportunity. TSELA the Tertiary Students Excellence &amp; Leadership
            Awards became our answer: a rigorously judged platform recognising real
            achievement across nearly fifty categories. It has since grown into a
            broader movement, connecting outstanding students with mentorship and
            opportunity, and connecting institutions and sponsors with the
            continent's most driven emerging talent.
          </p>
        </div>
      </section>

      <section className="bg-ivory-dim py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="grid grid-cols-1 gap-px bg-charcoal/10 sm:grid-cols-3">
            <div className="bg-ivory p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Our Vision</span>
              <p className="mt-4 text-sm text-slate">
                A thriving Africa powered by exceptional leaders and innovators.
              </p>
            </div>
            <div className="bg-ivory p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Our Mission</span>
              <p className="mt-4 text-sm text-slate">
                To discover, celebrate and develop Africa's next generation of
                changemakers.
              </p>
            </div>
            <div className="bg-ivory p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Our Values</span>
              <p className="mt-4 text-sm text-slate">
                Excellence, integrity, innovation, inclusion, impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}