import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KUTAK Gastro Bar",
    short_name: "KUTAK",
    start_url: "/sr",
    display: "standalone",
    background_color: "#0A1A13",
    theme_color: "#0A1A13",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
