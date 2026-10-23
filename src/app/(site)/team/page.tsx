import { createClient } from "@/lib/supabase/server";

type Member = {
  id: string;
  name: string;
  slug: string;
  position: string | null;
  biography: string | null;
  photo_url: string | null;
};

export default async function TeamPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("team_members")
    .select("id, name, slug, position, biography, photo_url")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  const members = (data ?? []) as Member[];

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Our Team</span>
          <h1 className="mx-auto mt-5 max-w-[22ch] font-display text-4xl font-medium lg:text-5xl">
            The people behind NovaRise Africa.
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Meet the leaders and team members driving our mission.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          {members.length === 0 && (
            <p className="text-center text-slate">Our team profiles will be published soon.</p>
          )}

          {members.length > 0 && (
            <div className="flex flex-wrap justify-center gap-6">
              {members.map((m) => (
                <div key={m.id} className="flex w-full max-w-sm flex-col items-center rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  {m.photo_url ? (
                    <img src={m.photo_url} alt={m.name} className="mb-5 h-32 w-32 rounded-full object-cover object-top" />
                  ) : (
                    <div className="mb-5 flex h-32 w-32 items-center justify-center rounded-full bg-charcoal font-display text-4xl text-gold">
                      {m.name.trim().charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                  <h3 className="font-display text-2xl font-medium">{m.name}</h3>
                  {m.position && (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-gold-deep">{m.position}</p>
                  )}
                  {m.biography && <p className="mt-3 line-clamp-3 flex-1 text-sm text-slate">{m.biography}</p>}
                  <a href={"/team/" + m.slug} className="mt-5 text-sm font-semibold underline">View Profile</a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}