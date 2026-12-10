import type { MetadataRoute } from "next";
import { site } from "@/lib/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bobi Gunardi · Shiplog",
    short_name: "Shiplog",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#0a0c0b",
    theme_color: "#0a0c0b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
