import { ImageResponse } from "next/og";
import { personal } from "@/data/content";
import { OgImageCard, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = `${personal.name} — ${personal.title}`;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return new ImageResponse(<OgImageCard />, size);
}
