/** Letter text with [[claims backed by the CV]] shown highlighted. */
export function LetterText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i} className="whitespace-pre-line">
          {paragraph.split(/(\[\[.+?\]\])/g).map((part, j) =>
            part.startsWith("[[") ? (
              <mark key={j} className="added">
                {part.slice(2, -2)}
              </mark>
            ) : (
              <span key={j}>{part}</span>
            ),
          )}
        </p>
      ))}
    </>
  );
}

export const plainLetter = (text: string) =>
  text.replace(/\[\[(.+?)\]\]/g, "$1");
