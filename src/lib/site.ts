const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://novariseafrica.org";

export const SITE_URL = raw.replace(/\/+$/, "");