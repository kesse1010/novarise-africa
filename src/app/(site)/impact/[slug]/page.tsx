import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function ImpactStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: story } = await supabase
    .from("impact_stories")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!story) {
    notFound();
  }

  return (
    <main>
      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            {story.category || "Impact Story"}
          </span>
          <h1 className="mt-5 font-display text-4xl font-medium lg:text-5xl">{story.title}</h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          {story.image_url && (
            <img src={story.image_url} alt={story.title} className="mb-10 w-full rounded-sm object-cover" />
          )}
          {story.description && <p className="text-lg text-slate">{story.description}</p>}
          {story.content && <div className="mt-8 whitespace-pre-wrap text-slate">{story.content}</div>}
          {!story.content && !story.description && (
            <p className="text-slate">The full story will be shared soon.</p>
          )}

          <a href="/impact" className="mt-10 inline-block rounded-sm border border-charcoal/30 px-6 py-3 text-sm font-semibold">Back to Impact</a>
        </div>
      </section>
    </main>
  );
}