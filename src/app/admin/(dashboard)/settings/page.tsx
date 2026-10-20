import { createClient } from "@/lib/supabase/server";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase.from("site_settings").select("*").limit(1).single();

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Website Settings</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Organisation info, contact details, social links, and TSELA configuration.
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}