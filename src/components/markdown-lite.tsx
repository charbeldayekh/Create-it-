// Minimal, dependency-free renderer for the light markdown subset our
// prompts are instructed to produce: #/##/### headings, "- " bullet lists,
// **bold**, and blank-line-separated paragraphs. Not a general markdown parser.

function inline(text: string, key: number) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span key={key}>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
    </span>
  );
}

export function MarkdownLite({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];

  const flushList = (key: string) => {
    if (list.length) {
      blocks.push(
        <ul key={key} className="my-2 list-disc space-y-1 pl-5 text-sm text-muted">
          {list.map((item, i) => (
            <li key={i}>{inline(item, i)}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("### ")) {
      flushList(`l${i}`);
      blocks.push(
        <h4 key={i} className="mt-4 font-display text-base font-semibold">
          {inline(trimmed.slice(4), i)}
        </h4>
      );
    } else if (trimmed.startsWith("## ")) {
      flushList(`l${i}`);
      blocks.push(
        <h3 key={i} className="mt-6 font-display text-lg font-semibold text-accent">
          {inline(trimmed.slice(3), i)}
        </h3>
      );
    } else if (trimmed.startsWith("# ")) {
      flushList(`l${i}`);
      blocks.push(
        <h2 key={i} className="mt-6 font-display text-xl font-bold">
          {inline(trimmed.slice(2), i)}
        </h2>
      );
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      list.push(trimmed.slice(2));
    } else if (trimmed === "") {
      flushList(`l${i}`);
    } else {
      flushList(`l${i}`);
      blocks.push(
        <p key={i} className="mt-2 text-sm leading-relaxed text-foreground/90">
          {inline(trimmed, i)}
        </p>
      );
    }
  });
  flushList("last");

  return <div>{blocks}</div>;
}
