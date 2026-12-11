import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/jelovnik", "/privatnost"];
  return paths.flatMap((p) =>
    (["sr", "en"] as const).map((l) => ({
      url: `${siteUrl}/${l}${p}`,
      changeFrequency: p === "/jelovnik" ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : p === "/jelovnik" ? 0.9 : 0.3,
      alternates: { languages: { sr: `${siteUrl}/sr${p}`, en: `${siteUrl}/en${p}` } },
    })),
  );
}
