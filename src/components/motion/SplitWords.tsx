// Splits a heading into words so they can rise in one after another (see Motion and .split in globals.css).
export default function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="split">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="w-wrap">
            <span className="w" style={{ ["--i" as string]: i }}>
              {w}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}
