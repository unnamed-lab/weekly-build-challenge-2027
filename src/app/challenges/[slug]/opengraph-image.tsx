import { getChallengeBySlug } from "@/lib/challenges";
import { buildShareImage, buildYearShareImage } from "@/lib/share-card";

export const alt = "Weekly Build Challenge 2027 week share card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = getChallengeBySlug(slug);
  return challenge
    ? buildShareImage(challenge, "landscape")
    : buildYearShareImage("landscape");
}
