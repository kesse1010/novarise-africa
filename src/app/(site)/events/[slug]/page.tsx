import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: event } = await supabase
    .from("events")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!event) {
    notFound();
  }

  const time = event.start_time
    ? String(event.start_time).slice(0, 5) + (event.end_time ? " - " + String(event.end_time).slice(0, 5) : "")
    : "";

  return (
    <main>
      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">{event.category || "Event"}</span>
          <h1 className="mt-5 font-display text-4xl font-medium lg:text-5xl">{event.title}</h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 grid grid-cols-1 gap-6 rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Date</div>
              <p className="mt-2 text-sm text-slate">{formatDate(event.event_date)}</p>
            </div>
            {time && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Time</div>
                <p className="mt-2 text-sm text-slate">{time}</p>
              </div>
            )}
            {event.location && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Location</div>
                <p className="mt-2 text-sm text-slate">{event.location}</p>
              </div>
            )}
          </div>

          {event.image_url && (
            <img src={event.image_url} alt={event.title} className="mb-10 w-full rounded-sm object-cover" />
          )}
          {event.description && <p className="whitespace-pre-wrap text-lg text-slate">{event.description}</p>}
          {event.content && <div className="mt-8 whitespace-pre-wrap text-slate">{event.content}</div>}

          <a href="/events" className="mt-10 inline-block rounded-sm border border-charcoal/30 px-6 py-3 text-sm font-semibold">Back to Events</a>
        </div>
      </section>
    </main>
  );
}