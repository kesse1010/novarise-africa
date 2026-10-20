import { createClient } from "@/lib/supabase/server";
import ContactForm from "@/components/ContactForm";
import { CONTACT_REASONS } from "@/lib/contact-reasons";

function fullUrl(value: string | null) {
  const v = (value ?? "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  return "https://" + v.replace(/^\/+/, "");
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const defaultReason = CONTACT_REASONS.includes(reason ?? "") ? (reason as string) : "";

  const supabase = await createClient();
  const { data: settings } = await supabase.from("site_settings").select("*").limit(1).single();

  const socials = [
    { label: "Instagram", url: fullUrl(settings?.instagram_url ?? null) },
    { label: "X", url: fullUrl(settings?.x_url ?? null) },
    { label: "Facebook", url: fullUrl(settings?.facebook_url ?? null) },
    { label: "LinkedIn", url: fullUrl(settings?.linkedin_url ?? null) },
    { label: "YouTube", url: fullUrl(settings?.youtube_url ?? null) },
  ].filter((s) => s.url);

  const hasDetails = settings?.phone_primary || settings?.phone_secondary || settings?.email || settings?.address || socials.length > 0;

  return (
    <main>
      <section className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory lg:py-28">
        <img src="/images/logo/logo.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-[520px] max-w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" style={{ mixBlendMode: "screen" }} />

        <div className="relative mx-auto max-w-wrap px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Contact Us</span>
          <h1 className="mx-auto mt-5 max-w-[20ch] font-display text-4xl font-medium lg:text-5xl">
            Get in touch with NovaRise Africa.
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[#C9C4B7]">
            Whether you are a sponsor, an institution, a student or a member of the
            media, we would like to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-wrap grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Reach Us</span>
            <h2 className="mt-4 font-display text-3xl font-medium">Contact details</h2>

            {!hasDetails && (
              <p className="mt-6 text-slate">Send us a message using the form and our team will get back to you.</p>
            )}

            <div className="mt-6 space-y-6 text-sm">
              {(settings?.phone_primary || settings?.phone_secondary) && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Phone</div>
                  {settings?.phone_primary && <a href={"tel:" + settings.phone_primary} className="mt-1 block text-slate hover:text-charcoal">{settings.phone_primary}</a>}
                  {settings?.phone_secondary && <a href={"tel:" + settings.phone_secondary} className="mt-1 block text-slate hover:text-charcoal">{settings.phone_secondary}</a>}
                </div>
              )}
              {settings?.email && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Email</div>
                  <a href={"mailto:" + settings.email} className="mt-1 block text-slate hover:text-charcoal">{settings.email}</a>
                </div>
              )}
              {settings?.address && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Address</div>
                  <p className="mt-1 text-slate">{settings.address}</p>
                </div>
              )}
              {socials.length > 0 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Follow Us</div>
                  <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                    {socials.map((s) => (
                      <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-charcoal">{s.label}</a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-sm border border-charcoal/10 bg-ivory-dim p-8 lg:p-10">
            <h2 className="font-display text-2xl font-medium">Send us a message</h2>
            <div className="mt-6">
              <ContactForm defaultReason={defaultReason} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}