import { getChallengeBySlug } from "@/lib/challenges";
import { buildShareImage, buildYearShareImage } from "@/lib/share-card";
import { isShareFormat, type ShareFormat } from "@/lib/share-formats";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const formatParam = new URL(request.url).searchParams.get("format");
  const format: ShareFormat = isShareFormat(formatParam) ? formatParam : "landscape";

  if (slug === "2027") {
    return buildYearShareImage(format);
  }

  const challenge = getChallengeBySlug(slug);
  if (!challenge) {
    return new Response("Unknown challenge week", { status: 404 });
  }
  return buildShareImage(challenge, format);
}
