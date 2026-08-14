import type { MetadataRoute } from "next";
import { personal } from "@/data/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personal.name} — ${personal.title}`,
    short_name: personal.name,
    description: personal.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#05070f",
    theme_color: "#05070f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
