import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";

// Required for `output: "export"` — tells Next this metadata route has no
// per-request behavior and can be emitted as a plain static file.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
