import { createClient } from "@/lib/supabase/server";
import PhotoGallery from "@/components/PhotoGallery";

const PAGE_SIZE = 9;

type Photo = { id: string; title: string | null; file_url: string; category: string | null };
type Video = { id: string; title: string | null; file_url: string; thumbnail_url: string | null };

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const current = Math.max(1, parseInt(page ?? "1", 10) || 1);
  const from = (current - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();

  const [newsRes, photosRes, videosRes] = await Promise.all([
    supabase
      .from("news")
      .select("*", { count: "exact" })
      .eq("published", true)
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .range(from, to),
    supabase
      .from("media")
      .select("id, title, file_url, category")
      .eq("published", true)
      .in("media_type", ["photo", "gallery"])
      .order("created_at", { ascending: false })
      .limit(24),
    supabase
      .from("media")
      .select("id, title, file_url, thumbnail_url")
      .eq("published", true)
      .eq("media_type", "video")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const articles = newsRes.data ?? [];
  const totalPages = Math.max(1, Math.ceil((newsRes.count ?? 0) / PAGE_SIZE));
  const photos = (photosRes.data ?? []) as Photo[];
  const videos = (videosRes.data ?? []) as Video[];
  const hasGallery = photos.length > 0 || videos.length > 0;

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">News &amp; Media</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Latest from NovaRise Africa.
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            News, press releases, announcements, interviews, photos and videos.
          </p>

          {hasGallery && (
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs font-semibold uppercase tracking-widest">
              <a href="#news" className="rounded-full border border-gold/40 px-4 py-2 text-gold">News</a>
              {photos.length > 0 && <a href="#photos" className="rounded-full border border-gold/40 px-4 py-2 text-gold">Photos</a>}
              {videos.length > 0 && <a href="#videos" className="rounded-full border border-gold/40 px-4 py-2 text-gold">Videos</a>}
            </div>
          )}
        </div>
      </section>

      <section id="news" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-wrap px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Latest News</span>
            <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">Stories and updates.</h2>
          </div>

          {articles.length === 0 && (
            <p className="mt-10 text-center text-slate">No news has been published yet. Please check back soon.</p>
          )}

          {articles.length > 0 && (
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {articles.map((a) => (
                <div key={a.id} className="flex w-full max-w-sm flex-col rounded-sm border border-charcoal/10 bg-ivory-dim p-8 text-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  {a.featured_image && (
                    <img src={a.featured_image} alt={a.title} className="mb-5 h-44 w-full rounded-sm object-cover" />
                  )}
                  <div className="mx-auto mb-4 h-0.5 w-10 bg-gold-deep" />
                  {a.category && (
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">{a.category}</span>
                  )}
                  <h3 className="mt-3 font-display text-2xl font-medium">{a.title}</h3>
                  {a.excerpt && <p className="mt-3 flex-1 text-sm text-slate">{a.excerpt}</p>}
                  <p className="mt-4 text-xs text-slate">{formatDate(a.published_at ?? a.created_at)}</p>
                  <a href={"/media/" + a.slug} className="mt-4 text-sm font-semibold underline">Read More</a>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-6 text-sm font-semibold">
              {current > 1 ? (
                <a href={"/media?page=" + (current - 1) + "#news"} className="underline">Previous</a>
              ) : (
                <span className="text-slate/50">Previous</span>
              )}
              <span className="text-slate">Page {current} of {totalPages}</span>
              {current < totalPages ? (
                <a href={"/media?page=" + (current + 1) + "#news"} className="underline">Next</a>
              ) : (
                <span className="text-slate/50">Next</span>
              )}
            </div>
          )}
        </div>
      </section>

      {photos.length > 0 && (
        <section id="photos" className="scroll-mt-24 bg-[#DAD3C7] py-20 lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate">Photo Gallery</span>
              <h2 className="mt-4 font-display text-3xl font-medium text-charcoal lg:text-4xl">Moments from our events.</h2>
            </div>
            <div className="mt-12">
              <PhotoGallery photos={photos} />
            </div>
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section id="videos" className="scroll-mt-24 bg-charcoal py-20 text-ivory lg:py-28">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">Video Gallery</span>
              <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">Watch our story.</h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {videos.map((v) => (
                <div key={v.id} className="w-full max-w-md sm:w-[calc(50%-0.75rem)]">
                  <video controls preload="metadata" poster={v.thumbnail_url ?? undefined} className="aspect-video w-full rounded-sm bg-black">
                    <source src={v.file_url} />
                  </video>
                  {v.title && <p className="mt-3 text-center text-sm text-[#C9C4B7]">{v.title}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}