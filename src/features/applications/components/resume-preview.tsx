/**
 * The CV as it will read: accepted edits swapped in and highlighted, so the
 * person sees exactly which lines changed.
 */
export function ResumePreview({
  text,
  accepted,
}: {
  text: string;
  accepted: { before: string; after: string }[];
}) {
  type Part = { text: string; changed: boolean };
  let parts: Part[] = [{ text, changed: false }];
  for (const edit of accepted) {
    parts = parts.flatMap((part) => {
      if (part.changed) return [part];
      const at = part.text.indexOf(edit.before);
      if (at === -1) return [part];
      return [
        { text: part.text.slice(0, at), changed: false },
        { text: edit.after, changed: true },
        { text: part.text.slice(at + edit.before.length), changed: false },
      ];
    });
  }
  return (
    <>
      {parts.map((part, i) =>
        part.changed ? (
          <mark key={i} className="added">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}
