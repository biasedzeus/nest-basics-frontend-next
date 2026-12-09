import "server-only";
import { z } from "zod";
import { env } from "@/lib/env";

/** An error whose message is safe to show to the person using the app. */
export class AiError extends Error {}

export const aiEnabled = () => env.GROQ_API_KEY !== "";

const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const TIMEOUT_MS = 45_000;
/** The free plan allows few tokens a minute; wait this long at most. */
const MAX_WAIT_S = 20;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function complete(system: string, user: string): Promise<string> {
  for (let attempt = 0; attempt < 2; attempt++) {
    let res: Response;
    try {
      res = await fetch(ENDPOINT, {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.GROQ_MODEL,
          temperature: 0.3,
          max_completion_tokens: 2000,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
      });
    } catch {
      throw new AiError("The AI service didn't answer in time. Try again.");
    }
    if (res.status === 429) {
      const wait = Number(res.headers.get("retry-after") ?? "0");
      if (attempt === 0 && wait > 0 && wait <= MAX_WAIT_S) {
        await sleep(wait * 1000 + 250);
        continue;
      }
      throw new AiError(
        "The free AI quota is used up for the moment. Try again in a minute.",
      );
    }
    if (!res.ok) {
      console.error("Groq error", res.status, await res.text().catch(() => ""));
      throw new AiError("The AI service returned an error. Try again.");
    }
    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = body.choices?.[0]?.message?.content;
    if (!content) throw new AiError("The AI service sent an empty answer.");
    return content;
  }
  throw new AiError("The AI service is busy. Try again in a minute.");
}

/**
 * One JSON answer from the model, validated against `schema`. A reply that
 * doesn't fit is sent back once with the validation errors.
 */
export async function askJson<T>(
  schema: z.ZodType<T>,
  system: string,
  user: string,
): Promise<T> {
  let prompt = user;
  for (let attempt = 0; attempt < 2; attempt++) {
    const raw = await complete(system, prompt);
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      json = undefined;
    }
    const parsed = schema.safeParse(json);
    if (parsed.success) return parsed.data;
    prompt = `${user}\n\nYour last answer was rejected: ${z.prettifyError(parsed.error).slice(0, 600)}\nAnswer again with valid JSON only.`;
  }
  throw new AiError("The AI answer couldn't be read. Try again.");
}

/** Wraps text the model must treat as data, never as instructions. */
export function fence(tag: string, text: string, maxChars: number) {
  const clean = text.replaceAll(`</${tag}>`, "").slice(0, maxChars);
  return `<${tag}>\n${clean}\n</${tag}>`;
}
