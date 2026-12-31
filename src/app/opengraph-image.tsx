import { SITE_TITLE } from "@/lib/site";
import { buildYearShareImage } from "@/lib/share-card";

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return buildYearShareImage("landscape");
}
