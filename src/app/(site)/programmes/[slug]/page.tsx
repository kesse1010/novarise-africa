import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: programme } = await supabase
    .from("programmes")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!programme) {
    notFound();
  }

  return (
    <main>
      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            {programme.status === "coming_soon" ? "Coming Soon" : "Active Programme"}
          </span>
          <h1 className="mt-5 max-w-[24ch] font-display text-4xl font-medium lg:text-5xl">
            {programme.title}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          {programme.short_description && (
            <p className="text-lg text-slate">{programme.short_description}</p>
          )}
          {programme.full_description && (
            <div className="mt-8 whitespace-pre-wrap text-slate">
              {programme.full_description}
            </div>
          )}
          {!programme.full_description && (
            <p className="mt-8 text-slate">
              More details about this programme are coming soon.
            </p>
          )}

          <a href="/programmes" className="mt-10 inline-block rounded-sm border border-charcoal/30 px-6 py-3 text-sm font-semibold">
            Back to Programmes
          </a>
        </div>
      </section>
    </main>
  );
}