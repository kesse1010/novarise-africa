import { createClient } from "@/lib/supabase/server";
import ImpactStats from "@/components/home/ImpactStats";
import { getPublishedImpactStats } from "@/lib/data/public-impact";

export default async function ImpactPage() {
  const supabase = await createClient();
  const stats = await getPublishedImpactStats();

  const { data: stories } = await supabase
    .from("impact_stories")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  const list = stories ?? [];

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory lg:py-32">
        <img src="/images/impact/impact-hero-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-charcoal/80" />

        <div className="relative mx-auto max-w-wrap px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Our Impact</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Real people. Measurable change.
          </h1>
        </div>
      </section>

      <ImpactStats stats={stats} />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Stories of Change</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
              The people behind the numbers.
            </h2>
          </div>

          {list.length === 0 && (
            <p className="mt-10 text-center text-slate">Impact stories will be shared here soon.</p>
          )}

          {list.length > 0 && (
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {list.map((story) => (
                <div key={story.id} className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                  {story.category && (
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">{story.category}</span>
                  )}
                  <h3 className="mt-3 font-display text-2xl font-medium">{story.title}</h3>
                  {story.description && <p className="mt-3 flex-1 text-sm text-slate">{story.description}</p>}
                  {story.slug && (
                    <a href={"/impact/" + story.slug} className="mt-6 inline-block text-sm font-semibold underline">Read Story</a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl font-medium lg:text-5xl">Be part of the impact.</h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Partner with NovaRise Africa to help recognise and develop the continent's
            next generation of leaders.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href="/partners" className="rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal">Partner With Us</a>
            <a href="/contact" className="rounded-sm border border-ivory/40 px-7 py-3.5 text-sm font-semibold">Contact Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}