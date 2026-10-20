import { createClient } from "@/lib/supabase/server";

export default async function ProgrammesPage() {
  const supabase = await createClient();
  const { data: programmes } = await supabase
    .from("programmes")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  const list = programmes ?? [];

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory lg:py-32">
        <img
          src="/images/programmes/programmes-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-charcoal/80" />

        <div className="relative mx-auto max-w-wrap px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Our Programmes &amp; Initiatives
          </span>
          <h1 className="mx-auto mt-5 max-w-[24ch] font-display text-4xl font-medium lg:text-5xl">
            More than one programme. A movement.
          </h1>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <h2 className="text-center font-display text-3xl font-medium lg:text-4xl">
            Programmes
          </h2>

          {list.length === 0 && (
            <p className="mt-8 text-center text-[#C9C4B7]">
              No programmes published yet - add some in the admin dashboard.
            </p>
          )}

          {list.length > 0 && (
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {list.map((programme) => (
                <div key={programme.id} className="flex w-full max-w-sm flex-col rounded-sm border border-ivory/10 bg-[#232320] p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <h3 className="font-display text-2xl font-medium text-gold">{programme.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-[#C9C4B7]">{programme.short_description}</p>
                  <span
                    className={
                      programme.status === "coming_soon"
                        ? "mt-4 text-xs font-semibold uppercase tracking-wide text-gold"
                        : "mt-4 text-xs font-semibold uppercase tracking-wide text-green-400"
                    }
                  >
                    {programme.status === "coming_soon" ? "Coming Soon" : "Active"}
                  </span>
                  {programme.status === "active" && programme.slug && (
                    <a href={"/programmes/" + programme.slug} className="mt-5 inline-block rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal">
                      Learn More
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}