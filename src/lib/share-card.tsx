import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { formatDateRange, type ChallengeWithSlug } from "./challenges";
import { SHARE_FORMATS, type ShareFormat } from "./share-formats";
import { SITE_TAGLINE } from "./site";

export type { ShareFormat } from "./share-formats";
export { SHARE_FORMATS, isShareFormat } from "./share-formats";

const INK = "#131310";
const PAPER = "#FBFBF6";
const ORANGE = "#FF6A00";
const BLUE = "#2B4BFF";
const LIME = "#B8F169";
const PINK = "#F06BD8";
const MUTED = "#47473F";

const mascotCache = new Map<string, string | null>();

/** Mascot PNG (public/mascot.png or mascot-head.png) as a data URI for Satori. */
function mascotDataUri(
  file: "mascot.png" | "mascot-head.png" | "mascot-avatar.png",
): string | null {
  if (mascotCache.has(file)) return mascotCache.get(file) ?? null;
  let uri: string | null = null;
  try {
    const buffer = readFileSync(path.join(process.cwd(), "public", file));
    uri = `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    uri = null;
  }
  mascotCache.set(file, uri);
  return uri;
}

function mascotAvatar(size: number): ReactNode {
  const uri = mascotDataUri("mascot-avatar.png");
  if (!uri) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- data-URI mascot for Satori rendering
    <img
      src={uri}
      alt=""
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        border: `5px solid ${INK}`,
        background: ORANGE,
        marginLeft: 16,
        flexShrink: 0,
      }}
    />
  );
}

/** Word-wrap into at most maxLines explicit lines (Satori under-budgets wrapped text height). */
function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.length > 0) {
    const joined = lines.join(" ");
    if (joined.length < text.length) {
      lines[maxLines - 1] = `${lines[maxLines - 1].trimEnd()}…`;
    }
  }
  return lines.slice(0, maxLines);
}

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

function pill(
  text: string,
  background: string,
  color: string,
  fontSize: number,
): ReactNode {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        border: `4px solid ${INK}`,
        borderRadius: 999,
        background,
        color,
        fontFamily: "monospace",
        fontSize,
        fontWeight: 700,
        letterSpacing: 2,
        padding: `${fontSize * 0.45}px ${fontSize * 0.9}px`,
        textTransform: "uppercase",
      }}
    >
      {text}
    </div>
  );
}

function challengeCard(challenge: ChallengeWithSlug, format: ShareFormat) {
  const isStory = format === "story";
  const isSquare = format === "square";
  const pad = isStory ? 72 : 48;
  const titleSize = isStory ? 92 : isSquare ? 76 : 52;
  const briefSize = isStory ? 32 : isSquare ? 30 : 26;
  const weekNo = String(challenge.weekNumber).padStart(2, "0");

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: PAPER,
        padding: pad * 0.75,
        fontFamily: "Arial, sans-serif",
        color: INK,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#FFFFFF",
          border: `6px solid ${INK}`,
          borderRadius: 36,
          padding: pad,
          boxShadow: `12px 12px 0 ${INK}`,
        }}
      >
        {/* Header row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: isStory ? 92 : 72,
                height: isStory ? 92 : 72,
                background: ORANGE,
                border: `5px solid ${INK}`,
                borderRadius: 18,
                fontFamily: "monospace",
                fontSize: isStory ? 36 : 28,
                fontWeight: 700,
                color: INK,
                marginRight: 20,
              }}
            >
              UC
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: isStory ? 30 : 24, fontWeight: 800, letterSpacing: 1 }}>
                UNNAMED CODES
              </div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: isStory ? 22 : 18,
                  color: MUTED,
                  letterSpacing: 2,
                  marginTop: 4,
                }}
              >
                WEEKLY BUILD CHALLENGE 2027
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {pill(`${challenge.quarter} · ${challenge.platform}`, BLUE, "#FFFFFF", isStory ? 24 : 20)}
            {mascotAvatar(88)}
          </div>
        </div>

        <div style={{ display: "flex", height: 28 }} />

        {/* Week + title */}
        <div style={{ display: "flex", alignItems: "flex-start" }}>
          <div
            style={{
              fontSize: isStory ? 180 : 132,
              lineHeight: 0.9,
              fontWeight: 900,
              color: ORANGE,
              marginRight: 28,
            }}
          >
            {weekNo}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: isStory ? 26 : 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: MUTED,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              {`Week ${challenge.weekNumber} · ${challenge.quarter}`}
            </div>
            <div style={{ fontSize: titleSize, lineHeight: 1.05, fontWeight: 900 }}>
              {challenge.title}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: isStory ? 36 : 26,
            marginBottom: isStory ? 28 : format === "square" ? 14 : 0,
          }}
        >
          {wrapText(
            challenge.brief,
            isStory ? 46 : format === "square" ? 52 : 68,
            isStory ? 2 : format === "square" ? 3 : 2,
          ).map((line, index) => (
            <div
              key={index}
              style={{ fontSize: briefSize, lineHeight: 1.35, color: MUTED }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Must-haves (square/story only) */}
        {format !== "landscape" ? (
          <div style={{ display: "flex", flexDirection: "column", marginTop: isStory ? 40 : 30 }}>
            {challenge.mustHave.slice(0, isStory ? 4 : 5).map((item, index) => (
              <div key={index} style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: LIME,
                    border: `4px solid ${INK}`,
                    fontSize: 15,
                    fontWeight: 900,
                    color: INK,
                    marginRight: 16,
                  }}
                >
                  OK
                </div>
                <div style={{ fontSize: isStory ? 30 : 26, fontWeight: 700, lineHeight: 1.25 }}>
                  {truncate(item, 62)}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {isStory && mascotDataUri("mascot.png") ? (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- data-URI mascot for Satori rendering */}
            <img
              src={mascotDataUri("mascot.png") ?? ""}
              alt=""
              width={172}
              height={460}
              style={{ height: 460 }}
            />
          </div>
        ) : null}

        <div style={{ display: "flex", flex: 1 }} />

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `5px solid ${INK}`,
            paddingTop: 24,
          }}
        >
          {pill(formatDateRange(challenge.startDate, challenge.endDate), LIME, INK, isStory ? 24 : 20)}
          <div
            style={{
              fontFamily: "monospace",
              fontSize: isStory ? 24 : 19,
              color: MUTED,
              letterSpacing: 1,
              textAlign: "right",
            }}
          >
            {SITE_TAGLINE}
          </div>
        </div>
      </div>
    </div>
  );
}

const QUARTER_THEMES: Record<string, { name: string; color: string; blurb: string }> = {
  Q1: { name: "Foundations", color: PINK, blurb: "Booking, scheduling, marketplaces, billing" },
  Q2: { name: "Depth & integrity", color: LIME, blurb: "Escrow ledgers, realtime, offline-first mobile" },
  Q3: { name: "Platform engineering", color: BLUE, blurb: "Webhooks, flags, monitoring, media, workflows" },
  Q4: { name: "Advanced systems", color: ORANGE, blurb: "AI infra, automation — and the capstone PaaS" },
};

function yearCard(format: ShareFormat) {
  const isStory = format === "story";
  const pad = isStory ? 72 : 52;
  const quarters = (["Q1", "Q2", "Q3", "Q4"] as const).map((q) => ({
    q,
    ...QUARTER_THEMES[q],
  }));

  if (format === "landscape") {
    return (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: PAPER,
          padding: 36,
          fontFamily: "Arial, sans-serif",
          color: INK,
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            background: "#FFFFFF",
            border: `6px solid ${INK}`,
            borderRadius: 36,
            padding: 44,
            boxShadow: `12px 12px 0 ${INK}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", width: 470, marginRight: 44 }}>
            <div style={{ fontFamily: "monospace", fontSize: 21, fontWeight: 700, letterSpacing: 3, color: ORANGE }}>
              UNNAMED CODES · 2027
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 50,
                lineHeight: 1.08,
                fontWeight: 900,
                marginTop: 20,
              }}
            >
              <div>One real app.</div>
              <div>Six days.</div>
              <div>Ship by Saturday.</div>
            </div>
            <div style={{ fontSize: 21, lineHeight: 1.35, color: MUTED, marginTop: 16 }}>
              52 weekly production-minded challenges. Briefs Monday, showcase Saturday.
            </div>
            <div style={{ display: "flex", flex: 1 }} />
            <div style={{ display: "flex", alignItems: "center" }}>
              {pill("39 Web · 13 Mobile", BLUE, "#FFFFFF", 19)}
              {mascotAvatar(88)}
            </div>
            <div style={{ fontFamily: "monospace", fontSize: 18, color: MUTED, marginTop: 14 }}>
              challenge.unnamedcodes.space
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            {[0, 1].map((row) => (
              <div key={row} style={{ display: "flex", marginBottom: row === 0 ? 18 : 0, flex: 1 }}>
                {quarters.slice(row * 2, row * 2 + 2).map((item, i) => (
                  <div
                    key={item.q}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      border: `4px solid ${INK}`,
                      borderRadius: 20,
                      background: "#FFFFFF",
                      padding: "18px 20px",
                      marginRight: i === 0 ? 18 : 0,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 54,
                          height: 54,
                          borderRadius: 14,
                          background: item.color,
                          border: `4px solid ${INK}`,
                          fontSize: 22,
                          fontWeight: 900,
                          color: item.q === "Q3" ? "#FFFFFF" : INK,
                          marginRight: 14,
                        }}
                      >
                        {item.q}
                      </div>
                      <div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.15 }}>{item.name}</div>
                    </div>
                    <div style={{ fontSize: 19, lineHeight: 1.3, color: MUTED, marginTop: 12 }}>
                      {item.blurb}
                    </div>
                    <div style={{ fontFamily: "monospace", fontSize: 16, color: MUTED, marginTop: 10 }}>
                      13 weeks
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: PAPER,
        padding: pad * 0.75,
        fontFamily: "Arial, sans-serif",
        color: INK,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#FFFFFF",
          border: `6px solid ${INK}`,
          borderRadius: 36,
          padding: pad,
          boxShadow: `12px 12px 0 ${INK}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "monospace", fontSize: isStory ? 28 : 22, fontWeight: 700, letterSpacing: 3, color: ORANGE }}>
            UNNAMED CODES · 2027
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {pill("52 weeks", LIME, INK, isStory ? 24 : 20)}
            {mascotAvatar(88)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: isStory ? 96 : format === "square" ? 80 : 62,
            lineHeight: 1.05,
            fontWeight: 900,
            marginTop: isStory ? 48 : 30,
          }}
        >
          <div>One real app.</div>
          <div>Six days.</div>
          <div>Ship by Saturday.</div>
        </div>
        <div style={{ fontSize: isStory ? 34 : 27, lineHeight: 1.35, color: MUTED, marginTop: 22 }}>
          52 weekly production-minded challenges. Briefs Monday, showcase
          Saturday — Jan 4, 2027 to Jan 1, 2028.
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: isStory ? 44 : 30 }}>
          {quarters.map((item) => (
            <div
              key={item.q}
              style={{
                display: "flex",
                alignItems: "center",
                border: `4px solid ${INK}`,
                borderRadius: 20,
                background: "#FFFFFF",
                padding: isStory ? "20px 26px" : "14px 22px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: isStory ? 76 : 60,
                  height: isStory ? 76 : 60,
                  borderRadius: 16,
                  background: item.color,
                  border: `4px solid ${INK}`,
                  fontSize: isStory ? 30 : 24,
                  fontWeight: 900,
                  color: item.q === "Q3" ? "#FFFFFF" : INK,
                  marginRight: 20,
                }}
              >
                {item.q}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: isStory ? 34 : 27, fontWeight: 800 }}>{item.name}</div>
                <div style={{ fontSize: isStory ? 26 : 21, color: MUTED, marginTop: 2 }}>
                  {item.blurb}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flex: 1 }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `5px solid ${INK}`,
            paddingTop: 24,
          }}
        >
          {pill("39 Web · 13 Mobile", BLUE, "#FFFFFF", isStory ? 24 : 20)}
          <div style={{ fontFamily: "monospace", fontSize: isStory ? 24 : 19, color: MUTED }}>
            challenge.unnamedcodes.space
          </div>
        </div>
      </div>
    </div>
  );
}

export function buildShareImage(
  challenge: ChallengeWithSlug,
  format: ShareFormat,
): ImageResponse {
  const meta = SHARE_FORMATS.find((f) => f.id === format)!;
  return new ImageResponse(challengeCard(challenge, format), {
    width: meta.width,
    height: meta.height,
  });
}

export function buildYearShareImage(format: ShareFormat): ImageResponse {
  const meta = SHARE_FORMATS.find((f) => f.id === format)!;
  return new ImageResponse(yearCard(format), {
    width: meta.width,
    height: meta.height,
  });
}
