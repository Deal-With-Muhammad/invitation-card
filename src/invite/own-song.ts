import type { OwnSong } from "./types";

// A host's own song is kept as a YouTube video id (plus where to start), never as an
// address, so an invitation can't be made to load anything else.

const ID = /^[A-Za-z0-9_-]{11}$/;

const seconds = (t: string | null) => {
  if (!t) return 0;
  if (/^\d+$/.test(t)) return Number(t);
  const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  return m ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) : 0;
};

/** Reads a YouTube link (watch, youtu.be, shorts, embed, music.youtube.com) or a bare video id. */
export function parseSong(input: string): OwnSong | null {
  const raw = input.trim();
  if (ID.test(raw)) return { video: raw };
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  let video = "";
  if (host === "youtu.be") video = u.pathname.slice(1).split("/")[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const parts = u.pathname.split("/").filter(Boolean);
    video = parts[0] === "watch" ? (u.searchParams.get("v") ?? "") : ["shorts", "embed", "live", "v"].includes(parts[0]) ? (parts[1] ?? "") : "";
  }
  if (!ID.test(video)) return null;
  const start = seconds(u.searchParams.get("t") ?? u.searchParams.get("start"));
  return start > 0 ? { video, start: Math.min(start, 43200) } : { video };
}

export const songLink = (song: OwnSong) => `https://www.youtube.com/watch?v=${song.video}${song.start ? `&t=${song.start}` : ""}`;
