import type { Metadata } from "next";
import { getPublishedNominees } from "@/lib/data/public-nominees";

export const metadata: Metadata = {
  title: "TSELA Nominees",
  description: "Meet the nominees for the TSELA Awards, with their background, achievements and vision.",
};

export default async function NomineesPage() {
  const nominees = await getPublishedNominees();

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />
        <div className="relative mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">TSELA Awards</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">Meet the nominees.</h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Outstanding students and young leaders recognised for excellence, service and potential.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          {nominees.length === 0 && (
            <p className="text-center text-slate">Nominee profiles will be published here soon. Please check back.</p>
          )}

          {nominees.length > 0 && (
            <div className="flex flex-wrap justify-center gap-6">
              {nominees.map((n) => (
                <a
                  key={n.id}
                  href={"/tsela/nominees/" + n.slug}
                  className="group flex w-full max-w-sm flex-col overflow-hidden rounded-sm border border-charcoal/10 bg-ivory-dim text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  {n.photo_url ? (
                    <img src={n.photo_url} alt={n.name} className="aspect-[3/4] w-full object-cover object-top" />
                  ) : (
                    <div className="flex aspect-[3/4] w-full items-center justify-center bg-charcoal/5 font-display text-5xl text-gold-deep">
                      {n.name.charAt(0)}
                    </div>
                  )}
                  <div className="p-6">
                    <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">
                      TSELA {n.edition_label}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-medium">{n.name}</h2>
                    {n.institution && <p className="mt-2 text-sm text-slate">{n.institution}</p>}
                    <span className="mt-4 inline-block text-sm font-semibold underline">View Profile</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}