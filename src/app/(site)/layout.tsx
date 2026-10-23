import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { createClient } from "@/lib/supabase/server";

function bannerLink(value: string | null) {
  const v = (value ?? "").trim();
  if (!v) return "";
  if (v.startsWith("/") || /^https?:\/\//i.test(v)) return v;
  return "https://" + v;
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("announcements")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false })
    .limit(10);

  const now = Date.now();
  const current = (data ?? []).find(
    (a) =>
      (!a.start_date || new Date(a.start_date).getTime() <= now) &&
      (!a.end_date || new Date(a.end_date).getTime() >= now)
  );

  const link = current ? bannerLink(current.link) : "";
  const external = link.startsWith("http");

  return (
    <>
      {current && (
        <div className="bg-gold px-4 py-2.5 text-center text-sm text-charcoal">
          <span className="font-semibold">{current.title}</span>
          {current.message ? <span>{" - " + current.message}</span> : null}
          {link ? (
            <a href={link} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="ml-3 font-semibold underline">Learn more</a>
          ) : null}
        </div>
      )}
      <Navbar />
      <ScrollReveal />
      {children}
      <Footer />
    </>
  );
}