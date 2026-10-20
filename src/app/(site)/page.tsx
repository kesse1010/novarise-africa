import ImpactStats from "@/components/home/ImpactStats";
import { getPublishedImpactStats } from "@/lib/data/public-impact";

export default async function HomePage() {
  const stats = await getPublishedImpactStats();

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0 flex">
          <div className="relative h-full w-1/2 overflow-hidden">
            <img
              src="/images/hero/hero-bg-1.jpg"
              alt=""
              aria-hidden="true"
              className="hero-image-reveal h-full w-full object-cover object-top"
            />
          </div>
          <div className="relative h-full w-1/2 overflow-hidden">
            <img
              src="/images/hero/hero-bg-2.jpg"
              alt=""
              aria-hidden="true"
              className="hero-image-reveal hero-delay-2 h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />

        <div className="relative mx-auto max-w-wrap px-6 py-24 lg:py-36">
          <div className="max-w-xl">
            <span className="hero-rise hero-delay-1 inline-block text-xs font-semibold uppercase tracking-widest text-gold">
              NovaRise Africa
            </span>
            <h1 className="mt-5 font-display text-4xl font-medium leading-tight lg:text-5xl">
              <span className="hero-rise hero-delay-2 block">Empowering Excellence.</span>
              <span className="hero-rise hero-delay-3 block text-gold">Inspiring Africa.</span>
            </h1>
            <p className="hero-rise hero-delay-4 mt-6 max-w-[46ch] text-[#C9C4B7]">
              We discover, celebrate and develop Africa's next generation of leaders,
              innovators, researchers and changemakers.
            </p>
            <div className="hero-rise hero-delay-5 mt-9 flex flex-wrap gap-4">
              <a href="#" className="rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-deep">
                Explore Our Work
              </a>
              <a href="/partners" className="rounded-sm border border-ivory/30 px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory/10">
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">What We Do</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
              Six commitments guide every programme we run.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Excellence & Recognition", description: "Identifying and honouring outstanding tertiary students through the TSELA Awards and related platforms." },
              { title: "Leadership Development", description: "Structured programmes that build the judgement and character young leaders need to serve institutions well." },
              { title: "Innovation", description: "Supporting research and technology-driven ideas from students solving real African problems." },
              { title: "Youth Empowerment", description: "Practical skills, exposure and opportunity for young people entering professional life." },
              { title: "Mentorship", description: "Pairing rising talent with established professionals and institutions for sustained guidance." },
              { title: "Community Impact", description: "Turning recognised excellence into projects that give back to the communities students come from." },
            ].map((area) => (
              <div key={area.title} className="border-b border-r border-charcoal/10 p-8 transition-colors hover:bg-white">
                <h3 className="text-lg font-semibold">{area.title}</h3>
                <p className="mt-3 text-sm text-slate">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImpactStats stats={stats} />
    </main>
  );
}