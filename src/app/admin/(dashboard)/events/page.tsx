import { createClient } from "@/lib/supabase/server";
import EventsManager from "@/components/admin/EventsManager";

export default async function EventsPage() {
  const supabase = await createClient();
  const { data: events } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Events</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        TSELA Awards ceremonies, summits, workshops, and community activities.
      </p>
      <EventsManager events={events ?? []} />
    </div>
  );
}