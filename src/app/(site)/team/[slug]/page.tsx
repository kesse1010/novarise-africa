import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

function fullUrl(value: string | null) {
  const v = (value ?? "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  return "https://" + v.replace(/^\/+/, "");
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: member } = await supabase
    .from("team_members")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!member) {
    notFound();
  }

  const linkedin = fullUrl(member.linkedin_url);

  return (
    <main>
      <section className="bg-charcoal py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          {member.photo_url ? (
            <img src={member.photo_url} alt={member.name} className="mx-auto mb-6 h-36 w-36 rounded-full object-cover object-top" />
          ) : (
            <div className="mx-auto mb-6 flex h-36 w-36 items-center justify-center rounded-full border border-gold/40 font-display text-5xl text-gold">
              {member.name.trim().charAt(0).toUpperCase()}
            </div>
          )}
          {member.position && (
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">{member.position}</span>
          )}
          <h1 className="mt-4 font-display text-4xl font-medium lg:text-5xl">{member.name}</h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          {member.biography && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Biography</span>
              <div className="mt-4 whitespace-pre-wrap text-slate">{member.biography}</div>
            </div>
          )}

          {member.professional_background && (
            <div className="mt-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Professional Background</span>
              <div className="mt-4 whitespace-pre-wrap text-slate">{member.professional_background}</div>
            </div>
          )}

          {!member.biography && !member.professional_background && (
            <p className="text-slate">More about {member.name} will be shared soon.</p>
          )}

          <div className="mt-12 flex flex-wrap gap-4">
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-charcoal px-6 py-3 text-sm font-semibold text-ivory">LinkedIn</a>
            )}
            <a href="/team" className="rounded-sm border border-charcoal/30 px-6 py-3 text-sm font-semibold">Back to Team</a>
          </div>
        </div>
      </section>
    </main>
  );
}