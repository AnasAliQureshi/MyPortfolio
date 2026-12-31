import { profile } from "@/data/profile";
import { ogSize, renderCard } from "@/lib/og";

export const alt = `${profile.name}, ${profile.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderCard("I build the systems businesses run on.", profile.title);
}
