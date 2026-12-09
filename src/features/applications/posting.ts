import "server-only";
import { assertSafeTarget } from "@/lib/safe-url";

const MAX_BYTES = 1_500_000;
const PASTE_INSTEAD = "Paste the posting text instead.";

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
  "&ndash;": "–",
  "&mdash;": "—",
};

export function htmlToText(html: string) {
  return html
    .replace(
      /<(script|style|noscript|svg|head|nav|footer)\b[\s\S]*?<\/\1>/gi,
      " ",
    )
    .replace(/<\/(p|div|li|h[1-6]|tr|section|article)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e.toLowerCase()] ?? " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Reads a job posting from a public web page. Redirects are re-checked. */
export async function fetchPosting(rawUrl: string): Promise<string> {
  let url = await assertSafeTarget(rawUrl.trim());
  for (let hop = 0; hop < 4; hop++) {
    let res: Response;
    try {
      res = await fetch(url, {
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
        headers: { "User-Agent": "GetHiredBot/1.0", Accept: "text/html" },
      });
    } catch {
      throw new Error(`That page didn't load. ${PASTE_INSTEAD}`);
    }
    const next = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && next) {
      await res.body?.cancel().catch(() => {});
      url = await assertSafeTarget(new URL(next, url).toString());
      continue;
    }
    if (!res.ok) {
      throw new Error(`That page refused to load. ${PASTE_INSTEAD}`);
    }
    const bytes = await res.arrayBuffer();
    if (bytes.byteLength > MAX_BYTES) {
      throw new Error(`That page is too large to read. ${PASTE_INSTEAD}`);
    }
    const text = htmlToText(new TextDecoder().decode(bytes));
    if (text.length < 200) {
      throw new Error(`No posting text found on that page. ${PASTE_INSTEAD}`);
    }
    return text;
  }
  throw new Error(`That link redirects too many times. ${PASTE_INSTEAD}`);
}
