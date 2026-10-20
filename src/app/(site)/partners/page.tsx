import { createClient } from "@/lib/supabase/server";

function fullUrl(value: string | null) {
  const v = (value ?? "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  return "https://" + v.replace(/^\/+/, "");
}

const BENEFITS = [
  { title: "Brand Visibility", text: "Place your organisation in front of students, institutions and the wider public through TSELA and our programmes." },
  { title: "Access to Talent", text: "Connect directly with outstanding tertiary students and emerging leaders across the continent." },
  { title: "Social Responsibility", text: "Back a credible platform that turns recognised excellence into mentorship and opportunity." },
  { title: "Networking Opportunities", text: "Meet universities, corporate partners and development organisations at our events." },
];

export default async function PartnersPage() {
  const supabase = await createClient();

  const [settingsRes, partnersRes] = await Promise.all([
    supabase.from("site_settings").select("*").limit(1).single(),
    supabase.from("partners").select("*").eq("published", true).order("sort_order", { ascending: true }),
  ]);

  const prospectusUrl = fullUrl(settingsRes.data?.sponsorship_prospectus_url ?? null);
  const partners = partnersRes.data ?? [];

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory lg:py-32">
        <img src="/images/partners/partners-hero-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-charcoal/80" />

        <div className="relative mx-auto max-w-wrap px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Sponsors &amp; Partners</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Together for greater impact.
          </h1>
          <p className="mx-auto mt-6 max-w-[54ch] text-[#C9C4B7]">
            Partner with NovaRise Africa to recognise excellence, develop young leaders
            and create measurable change across the continent.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {prospectusUrl ? (
              <a href={prospectusUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal">Download Sponsorship Prospectus</a>
            ) : (
              <a href="/contact?reason=Sponsorship" className="rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-charcoal">Request the Prospectus</a>
            )}
            <a href="/contact?reason=Partnership" className="rounded-sm border border-ivory/40 px-6 py-3.5 text-sm font-semibold">Contact Our Partnership Team</a>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Why Partner With Us</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
              Credible access to Africa's emerging talent.
            </h2>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <div className="w-full max-w-lg rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)]">
              <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
              <h3 className="font-display text-2xl font-medium">Why NovaRise Africa?</h3>
              <p className="mt-3 text-sm text-slate">
                A pan-African organisation connecting outstanding students with
                mentorship, leadership development and opportunity, with results
                partners can report to their own stakeholders.
              </p>
            </div>
            <div className="w-full max-w-lg rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)]">
              <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
              <h3 className="font-display text-2xl font-medium">Why TSELA?</h3>
              <p className="mt-3 text-sm text-slate">
                A rigorously judged awards platform with high visibility across
                campuses, giving sponsors a meaningful association with real
                achievement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DAD3C7] py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate">Partnership Benefits</span>
            <h2 className="mt-4 font-display text-3xl font-medium text-charcoal lg:text-4xl">
              What partners gain.
            </h2>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/15 bg-[#E8E2D6] p-8 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                <h3 className="font-display text-xl font-medium text-charcoal">{b.title}</h3>
                <p className="mt-3 text-sm text-slate">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {partners.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Our Partners</span>
              <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
                Organisations standing with us.
              </h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {partners.map((p) => (
                <div key={p.id} className="flex w-full max-w-xs flex-col items-center rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                  {p.logo_url ? (
                    <img src={p.logo_url} alt={p.name} className="mb-4 h-16 w-auto max-w-full object-contain" />
                  ) : (
                    <h3 className="font-display text-xl font-medium">{p.name}</h3>
                  )}
                  {p.logo_url && <h3 className="text-sm font-semibold">{p.name}</h3>}
                  {p.category && <p className="mt-1 text-xs uppercase tracking-widest text-gold-deep">{p.category}</p>}
                  {p.description && <p className="mt-3 text-sm text-slate">{p.description}</p>}
                  {fullUrl(p.website_url) && (
                    <a href={fullUrl(p.website_url)} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold underline">Visit website</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl font-medium lg:text-5xl">Let's build a stronger Africa together.</h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Speak with our partnership team about sponsorship and collaboration
            opportunities.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {prospectusUrl ? (
              <a href={prospectusUrl} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal">Download Sponsorship Prospectus</a>
            ) : (
              <a href="/contact?reason=Sponsorship" className="rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal">Request the Prospectus</a>
            )}
            <a href="/contact?reason=Partnership" className="rounded-sm border border-ivory/40 px-7 py-3.5 text-sm font-semibold">Contact Our Partnership Team</a>
          </div>
        </div>
      </section>
    </main>
  );
}