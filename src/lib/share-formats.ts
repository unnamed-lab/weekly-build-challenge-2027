export type ShareFormat = "landscape" | "square" | "story";

export interface ShareFormatMeta {
  id: ShareFormat;
  label: string;
  size: string;
  width: number;
  height: number;
}

export const SHARE_FORMATS: ShareFormatMeta[] = [
  { id: "landscape", label: "Link preview · 1200×630", size: "1200×630", width: 1200, height: 630 },
  { id: "square", label: "Square post · 1080×1080", size: "1080×1080", width: 1080, height: 1080 },
  { id: "story", label: "Story / reel cover · 1080×1920", size: "1080×1920", width: 1080, height: 1920 },
];

export function isShareFormat(value: string | null): value is ShareFormat {
  return value === "landscape" || value === "square" || value === "story";
}
