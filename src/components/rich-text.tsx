/**
 * Renders the simple text format used by the content editor:
 * "## Heading", "- bullet", blank line = new paragraph.
 * Builds React elements (never raw HTML), so pasted text can't inject markup.
 */
export function RichText({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  const out: React.ReactNode[] = [];
  blocks.forEach((block, i) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    let para: string[] = [];
    let list: string[] = [];
    const flush = (k: string) => {
      if (para.length) out.push(<p key={`p${k}`}>{para.join(" ")}</p>);
      if (list.length) out.push(<ul key={`u${k}`}>{list.map((li, j) => <li key={j}>{li}</li>)}</ul>);
      para = [];
      list = [];
    };
    lines.forEach((line, j) => {
      if (line.startsWith("## ")) {
        flush(`${i}-${j}`);
        out.push(<h2 key={`h${i}-${j}`}>{line.slice(3)}</h2>);
      } else if (/^[-•*]\s+/.test(line)) {
        if (para.length) flush(`${i}-${j}a`);
        list.push(line.replace(/^[-•*]\s+/, ""));
      } else {
        if (list.length) flush(`${i}-${j}b`);
        para.push(line);
      }
    });
    flush(`${i}-end`);
  });
  return <>{out}</>;
}

/** Split plain text into paragraphs on blank lines. */
export const paragraphs = (text: string) =>
  text
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
