import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("news")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!article) {
    notFound();
  }

  const meta = [formatDate(article.published_at ?? article.created_at), article.author ? "By " + article.author : ""]
    .filter(Boolean)
    .join("  |  ");

  return (
    <main>
      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">{article.category || "News"}</span>
          <h1 className="mt-5 font-display text-4xl font-medium lg:text-5xl">{article.title}</h1>
          {meta && <p className="mt-6 text-sm text-[#C9C4B7]">{meta}</p>}
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          {article.featured_image && (
            <img src={article.featured_image} alt={article.title} className="mb-10 w-full rounded-sm object-cover" />
          )}
          {article.excerpt && <p className="text-lg text-slate">{article.excerpt}</p>}
          {article.content && <div className="mt-8 whitespace-pre-wrap text-slate">{article.content}</div>}
          {!article.content && !article.excerpt && <p className="text-slate">The full article will be available soon.</p>}

          <a href="/media" className="mt-10 inline-block rounded-sm border border-charcoal/30 px-6 py-3 text-sm font-semibold">Back to News &amp; Media</a>
        </div>
      </section>
    </main>
  );
}