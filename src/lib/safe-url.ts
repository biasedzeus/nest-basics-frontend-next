import "server-only";
import { lookup } from "node:dns/promises";

export function isPrivateAddress(ip: string) {
  const v4 = ip.replace(/^::ffff:/, "");
  if (/^\d+\.\d+\.\d+\.\d+$/.test(v4)) {
    const [a, b] = v4.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  return (
    v6 === "::1" ||
    v6 === "::" ||
    v6.startsWith("fc") ||
    v6.startsWith("fd") ||
    v6.startsWith("fe80")
  );
}

/**
 * Every address a person types is fetched by our server, so it must be a
 * public http(s) address: no localhost, private ranges or credentials.
 */
export async function assertSafeTarget(raw: string) {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("That isn't a web address.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Use an http:// or https:// address.");
  }
  if (url.username || url.password) {
    throw new Error("Leave passwords out of the address.");
  }
  let addresses: { address: string }[];
  try {
    addresses = await lookup(url.hostname, { all: true });
  } catch {
    throw new Error(`Couldn't find ${url.hostname}.`);
  }
  if (addresses.some((a) => isPrivateAddress(a.address))) {
    throw new Error("Private and local addresses can't be read.");
  }
  return url;
}
