"use client";

import { useState, useTransition } from "react";
import { updateSiteSettings } from "@/lib/data/settings";

interface SiteSettings {
  id: string;
  organisation_name: string | null;
  tagline: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  address: string | null;
  instagram_url: string | null;
  x_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  nomination_url: string | null;
  voting_url: string | null;
  voting_active: boolean;
  sponsorship_prospectus_url: string | null;
}

const inputStyle = {
  width: "100%",
  padding: "0.65rem",
  border: "1px solid rgba(28,28,28,0.15)",
  background: "#fff",
  fontSize: "0.9rem",
};

const labelStyle = {
  display: "block",
  fontSize: "0.8rem",
  fontWeight: 600,
  marginBottom: "0.35rem",
  color: "#1C1C1C",
};

const fieldWrap = { marginBottom: "1.25rem" };

export default function SettingsForm({ settings }: { settings: SiteSettings | null }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (!settings) {
    return <p>Couldn&apos;t load settings. Check your Supabase connection.</p>;
  }

  const handleSubmit = (formData: FormData) => {
    setMessage(null);
    startTransition(async () => {
      const result = await updateSiteSettings(settings.id, formData);
      setMessage({ type: result.success ? "success" : "error", text: result.message });
    });
  };

  return (
    <form action={handleSubmit} style={{ maxWidth: "560px" }}>
      <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Organisation</h2>

      <div style={fieldWrap}>
        <label style={labelStyle}>Organisation Name</label>
        <input name="organisation_name" defaultValue={settings.organisation_name ?? ""} style={inputStyle} />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Tagline</label>
        <input name="tagline" defaultValue={settings.tagline ?? ""} style={inputStyle} />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Primary Phone</label>
        <input name="phone_primary" defaultValue={settings.phone_primary ?? ""} style={inputStyle} />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Secondary Phone</label>
        <input name="phone_secondary" defaultValue={settings.phone_secondary ?? ""} style={inputStyle} />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Email</label>
        <input name="email" defaultValue={settings.email ?? ""} style={inputStyle} />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Address</label>
        <input name="address" defaultValue={settings.address ?? ""} style={inputStyle} />
      </div>

      <h2 style={{ fontSize: "1rem", fontWeight: 600, margin: "1.75rem 0 1rem" }}>Social Media</h2>

      <div style={fieldWrap}>
        <label style={labelStyle}>Instagram URL</label>
        <input name="instagram_url" defaultValue={settings.instagram_url ?? ""} style={inputStyle} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>X (Twitter) URL</label>
        <input name="x_url" defaultValue={settings.x_url ?? ""} style={inputStyle} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Facebook URL</label>
        <input name="facebook_url" defaultValue={settings.facebook_url ?? ""} style={inputStyle} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>LinkedIn URL</label>
        <input name="linkedin_url" defaultValue={settings.linkedin_url ?? ""} style={inputStyle} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>YouTube URL</label>
        <input name="youtube_url" defaultValue={settings.youtube_url ?? ""} style={inputStyle} />
      </div>

      <h2 style={{ fontSize: "1rem", fontWeight: 600, margin: "1.75rem 0 1rem" }}>TSELA</h2>

      <div style={fieldWrap}>
        <label style={labelStyle}>Nomination URL (external)</label>
        <input name="nomination_url" defaultValue={settings.nomination_url ?? ""} style={inputStyle} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Voting URL (external)</label>
        <input name="voting_url" defaultValue={settings.voting_url ?? ""} style={inputStyle} />
      </div>
      <div style={{ ...fieldWrap, display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          id="voting_active"
          name="voting_active"
          defaultChecked={settings.voting_active}
          style={{ width: "auto" }}
        />
        <label htmlFor="voting_active" style={{ fontSize: "0.875rem" }}>
          Voting is currently active
        </label>
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Sponsorship Prospectus URL</label>
        <input
          name="sponsorship_prospectus_url"
          defaultValue={settings.sponsorship_prospectus_url ?? ""}
          style={inputStyle}
        />
      </div>

      {message && (
        <p style={{ color: message.type === "success" ? "#15803d" : "#b91c1c", marginBottom: "1rem" }}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        style={{
          padding: "0.75rem 1.75rem",
          background: "#C8A96B",
          color: "#1C1C1C",
          fontWeight: 600,
          border: "none",
          cursor: "pointer",
        }}
      >
        {isPending ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}