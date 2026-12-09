import "server-only";

export const MAX_FILE_BYTES = 5 * 1024 * 1024;

const tidy = (text: string) =>
  text
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/** Plain text from an uploaded CV: PDF, Word (.docx) or a text file. */
export async function extractResumeText(file: File): Promise<string> {
  if (file.size > MAX_FILE_BYTES) throw new Error("That file is over 5 MB.");
  const name = file.name.toLowerCase();
  const bytes = new Uint8Array(await file.arrayBuffer());
  let text: string;
  try {
    if (name.endsWith(".pdf")) {
      const { extractText } = await import("unpdf");
      const pages = await extractText(bytes, { mergePages: false });
      text = pages.text.join("\n\n");
    } else if (name.endsWith(".docx")) {
      const mammoth = await import("mammoth");
      text = (await mammoth.extractRawText({ buffer: Buffer.from(bytes) }))
        .value;
    } else if (name.endsWith(".txt") || name.endsWith(".md")) {
      text = new TextDecoder().decode(bytes);
    } else {
      throw new Error("Use a PDF, Word (.docx) or text file.");
    }
  } catch (e) {
    if (e instanceof Error && e.message.startsWith("Use a PDF")) throw e;
    throw new Error(
      "That file couldn't be read. Try another, or paste the text.",
    );
  }
  text = tidy(text);
  if (text.length < 80) {
    throw new Error(
      "No text found in that file. If it is a scan, paste the text instead.",
    );
  }
  return text.slice(0, 40_000);
}
