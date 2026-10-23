import { createClient } from "@/lib/supabase/server";

type EventRow = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  location: string | null;
  category: string | null;
  event_date: string;
};

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function EventCard({ e }: { e: EventRow }) {
  return (
    <div className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
      <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
      <div className="font-display text-xl text-gold-deep">{formatDate(e.event_date)}</div>
      {e.category && <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate">{e.category}</span>}
      <h3 className="mt-3 font-display text-2xl font-medium">{e.title}</h3>
      {e.location && <p className="mt-2 text-sm text-slate">{e.location}</p>}
      {e.description && <p className="mt-3 line-clamp-3 flex-1 text-sm text-slate">{e.description}</p>}
      <a href={"/events/" + e.slug} className="mt-5 text-sm font-semibold underline">View Event</a>
    </div>
  );
}

export default async function EventsPage() {
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const [upcomingRes, pastRes] = await Promise.all([
    supabase.from("events").select("*").eq("published", true).gte("event_date", today).order("event_date", { ascending: true }),
    supabase.from("events").select("*").eq("published", true).lt("event_date", today).order("event_date", { ascending: false }).limit(9),
  ]);

  const upcoming = (upcomingRes.data ?? []) as EventRow[];
  const past = (pastRes.data ?? []) as EventRow[];

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Events</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Where to find us.
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            TSELA ceremonies, summits, workshops, conferences and community activities.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Upcoming Events</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">What is coming up.</h2>
          </div>

          {upcoming.length === 0 && (
            <p className="mt-10 text-center text-slate">No upcoming events at the moment. Please check back soon.</p>
          )}

          {upcoming.length > 0 && (
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {upcoming.map((e) => (
                <EventCard key={e.id} e={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-[#DAD3C7] py-20 lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate">Past Events</span>
              <h2 className="mt-4 font-display text-3xl font-medium text-charcoal lg:text-4xl">Where we have been.</h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {past.map((e) => (
                <EventCard key={e.id} e={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}