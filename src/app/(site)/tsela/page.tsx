import { createClient } from "@/lib/supabase/server";

type Category = { id: string; name: string; group: string; description: string | null };

export default async function TselaPage() {
  const supabase = await createClient();

  const [settingsRes, categoriesRes, winnersRes, editionsRes] = await Promise.all([
    supabase.from("site_settings").select("*").limit(1).single(),
    supabase.from("tsela_categories").select("*").eq("published", true).order("group", { ascending: true }),
    supabase.from("winners").select("*, tsela_categories(name), tsela_editions(title)").order("year", { ascending: false }).limit(9),
    supabase.from("tsela_editions").select("*").order("year", { ascending: false }),
  ]);

  const settings = settingsRes.data;
  const categories = (categoriesRes.data ?? []) as Category[];
  const winners = winnersRes.data ?? [];
  const editions = editionsRes.data ?? [];

  const nominationUrl = settings?.nomination_url || "";
  const votingUrl = settings?.voting_url || "";
  const votingActive = settings?.voting_active === true && votingUrl !== "";

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory lg:py-32">
        <img src="/images/tsela/tsela-hero-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-charcoal/80" />

        <div className="relative mx-auto max-w-wrap px-6 text-center">
          <div className="font-display text-6xl text-gold lg:text-8xl">TSELA</div>
          <p className="mt-4 text-sm uppercase tracking-widest text-[#C9C4B7]">
            Tertiary Students Excellence &amp; Leadership Awards
          </p>
          <p className="mx-auto mt-6 max-w-[56ch] text-[#C9C4B7]">
            Recognising outstanding tertiary students across academic excellence,
            leadership, innovation, entrepreneurship, sports, creative arts and service.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {nominationUrl ? (
              <a href={nominationUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal">Nominate for TSELA</a>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold">
                <span className="h-2 w-2 rounded-full bg-gold" />
                Nominations opening soon
              </div>
            )}
            {votingActive && (
              <a href={votingUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-ivory/40 px-6 py-3.5 text-sm font-semibold">Vote for Your Favourite</a>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-wrap grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <img src="/images/tsela/tsela-award.jpg" alt="TSELA award recipient" className="h-full w-full object-cover object-top" />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">About TSELA</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
              Excellence, recognised and rewarded.
            </h2>
            <p className="mt-6 text-slate">
              TSELA is a rigorously judged awards platform celebrating the continent's
              most outstanding tertiary students, with every category assessed on real,
              verifiable achievement.
            </p>

            <div className="mt-8 space-y-6 border-t border-charcoal/10 pt-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Purpose</span>
                <p className="mt-2 text-sm text-slate">
                  To give excellence visibility, connect students to mentorship and
                  opportunity, and inspire the next generation of leaders.
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Eligibility</span>
                <p className="mt-2 text-sm text-slate">
                  Open to enrolled tertiary students. Full eligibility criteria are
                  confirmed with each new edition.
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Selection and Recognition</span>
                <p className="mt-2 text-sm text-slate">
                  Nominations are reviewed by an independent panel, shortlisted, and
                  celebrated at the annual awards ceremony.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DAD3C7] py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate">Award Categories</span>
            <h2 className="mt-4 font-display text-3xl font-medium text-charcoal lg:text-4xl">
              Recognising excellence in every field.
            </h2>
          </div>

          {categories.length === 0 && (
            <p className="mt-10 text-center text-slate">Award categories will be announced soon.</p>
          )}

          {categories.length > 0 && (
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {categories.map((cat) => (
                <div key={cat.id} className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/15 bg-[#E8E2D6] p-8 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">{cat.group}</span>
                  <h4 className="mt-3 font-display text-2xl font-medium text-charcoal">{cat.name}</h4>
                  {cat.description && <p className="mt-3 flex-1 text-sm text-slate">{cat.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {winners.length > 0 && (
        <section className="bg-charcoal py-20 text-ivory lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">Winners</span>
              <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
                Celebrating our recipients.
              </h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {winners.map((winner) => (
                <div key={winner.id} className="flex w-full max-w-sm flex-col rounded-sm border border-ivory/10 bg-[#232320] p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  {winner.image_url && (
                    <img src={winner.image_url} alt={winner.name} className="mx-auto mb-5 h-28 w-28 rounded-full object-cover" />
                  )}
                  <h3 className="font-display text-xl text-gold">{winner.name}</h3>
                  {winner.tsela_categories?.name && (
                    <p className="mt-2 text-sm text-[#C9C4B7]">{winner.tsela_categories.name}</p>
                  )}
                  {winner.institution && (
                    <p className="mt-1 text-xs uppercase tracking-wide text-[#8F8A7C]">{winner.institution}</p>
                  )}
                  <p className="mt-3 text-xs font-semibold text-gold">
                    {winner.tsela_editions?.title ?? winner.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {editions.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Editions</span>
              <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
                Every edition of TSELA.
              </h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {editions.map((edition) => (
                <div key={edition.id} className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <div className="font-display text-3xl text-gold-deep">{edition.year}</div>
                  <h3 className="mt-2 font-semibold">{edition.title}</h3>
                  {edition.location && <p className="mt-1 text-sm text-slate">{edition.location}</p>}
                  {edition.description && <p className="mt-3 text-sm text-slate">{edition.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-2xl px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Nominate a Student</span>
          <h2 className="mt-4 font-display text-3xl font-medium lg:text-5xl">
            Know a student who deserves recognition?
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Every TSELA recipient begins with a nomination. Put forward a tertiary
            student whose achievement, leadership or service deserves to be seen.
          </p>

          {nominationUrl ? (
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href={nominationUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal">Nominate a Student</a>
              <a href="/contact" className="rounded-sm border border-ivory/40 px-7 py-3.5 text-sm font-semibold">Contact Us</a>
            </div>
          ) : (
            <div className="mt-9">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <span className="h-2 w-2 rounded-full bg-gold" />
                Nominations opening soon
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a href="/contact" className="rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal">Contact Us</a>
                <a href="/programmes" className="rounded-sm border border-ivory/40 px-7 py-3.5 text-sm font-semibold">Explore Our Programmes</a>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}