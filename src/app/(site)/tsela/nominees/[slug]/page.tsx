import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNomineeBySlug } from "@/lib/data/public-nominees";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const nominee = await getNomineeBySlug(slug);
  if (!nominee) return { title: "Nominee Not Found" };

  const description = (nominee.background ?? "").slice(0, 155) || `TSELA ${nominee.edition_label} nominee profile.`;
  return {
    title: `${nominee.name} | TSELA Nominee Profile`,
    description,
    openGraph: nominee.photo_url ? { images: [{ url: nominee.photo_url }] } : undefined,
  };
}

export default async function NomineeProfilePage({ params }: Props) {
  const { slug } = await params;
  const nominee = await getNomineeBySlug(slug);
  if (!nominee) notFound();

  const sections = [
    { number: 1, title: "Background", body: nominee.background },
    { number: 2, title: "Achievement", body: nominee.achievement },
    { number: 3, title: "Experience and Relevant Skills", body: nominee.experience_skills },
    { number: 4, title: "Professional Interest", body: nominee.professional_interest },
    { number: 5, title: "Future Impact", body: nominee.future_impact },
  ].filter((s) => s.body);

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-20 text-center text-ivory lg:py-24">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />
        <div className="relative mx-auto max-w-wrap px-6">
          <h1 className="mx-auto max-w-[28ch] font-display text-3xl font-medium uppercase tracking-wide text-gold lg:text-4xl">
            TSELA ({nominee.edition_label}) Nominee Profile
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <article className="overflow-hidden rounded-sm border border-charcoal/10 bg-white">
            <header className="border-b border-charcoal/10 bg-ivory px-6 py-6 text-center">
              <h2 className="font-display text-3xl font-semibold">{nominee.name}</h2>
              {(nominee.institution || nominee.category) && (
                <p className="mt-2 text-sm text-slate">
                  {[nominee.institution, nominee.category].filter(Boolean).join(" \u00B7 ")}
                </p>
              )}
            </header>

            <div className="px-6 pt-8">
              {nominee.photo_url ? (
                <img
                  src={nominee.photo_url}
                  alt={nominee.name}
                  className="mx-auto aspect-[3/4] w-full max-w-sm rounded-sm object-cover object-top"
                />
              ) : (
                <div className="mx-auto flex aspect-[3/4] w-full max-w-sm items-center justify-center rounded-sm bg-charcoal/5 font-display text-7xl text-gold-deep">
                  {nominee.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="px-6 pb-10 pt-8 sm:px-10">
              {sections.length === 0 && (
                <p className="text-center text-slate">This profile is being completed. Please check back soon.</p>
              )}

              {sections.map((section) => (
                <section key={section.number} className="border-t border-charcoal/10 py-7 first:border-t-0">
                  <h3 className="flex items-baseline gap-3 font-display text-xl font-semibold">
                    <span className="text-gold-deep">{section.number}.</span>
                    {section.title}
                  </h3>
                  <p className="mt-3 whitespace-pre-line leading-relaxed text-slate">{section.body}</p>
                </section>
              ))}
            </div>
          </article>

          <div className="mt-10 text-center">
            <a href="/tsela/nominees" className="text-sm font-semibold underline">
              &larr; Back to all nominees
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}