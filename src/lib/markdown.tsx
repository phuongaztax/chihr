import type { ReactNode } from "react";

const inline = (text: string, keyPrefix: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-i${i++}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-paper-deep px-1.5 py-0.5 text-[0.85em] text-forest"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const m = /\[([^\]]+)\]\(([^)]+)\)/.exec(token)!;
      const external = /^https?:/.test(m[2]);
      nodes.push(
        <a key={key} href={m[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[1]}
        </a>,
      );
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

const headingId = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Bộ render markdown tối giản cho bài viết nhân sự (heading, list, bảng, quote, inline). */
export function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let idx = 0;

  while (idx < lines.length) {
    const line = lines[idx];

    if (!line.trim()) {
      idx += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push(
        <h2 key={`h${idx}`} id={headingId(text)}>
          {inline(text, `h${idx}`)}
        </h2>,
      );
      idx += 1;
      continue;
    }
    if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      blocks.push(
        <h3 key={`h${idx}`} id={headingId(text)}>
          {inline(text, `h${idx}`)}
        </h3>,
      );
      idx += 1;
      continue;
    }
    if (line.trim() === "---") {
      blocks.push(<hr key={`hr${idx}`} />);
      idx += 1;
      continue;
    }
    if (line.startsWith("> ")) {
      const buffer: string[] = [];
      while (idx < lines.length && lines[idx].startsWith("> ")) {
        buffer.push(lines[idx].slice(2).trim());
        idx += 1;
      }
      blocks.push(
        <blockquote key={`q${idx}`}>{inline(buffer.join(" "), `q${idx}`)}</blockquote>,
      );
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (idx < lines.length && lines[idx].trim().startsWith("|")) {
        const cells = lines[idx]
          .split("|")
          .map((c) => c.trim())
          .filter((c, i, arr) => !(i === 0 && c === "") && !(i === arr.length - 1 && c === ""));
        if (!cells.every((c) => /^-{2,}$/.test(c.replace(/\s/g, "")))) rows.push(cells);
        idx += 1;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={`t${idx}`} className="overflow-x-auto">
          <table>
            {head ? (
              <thead>
                <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
            ) : null}
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci}>{inline(c, `td${idx}-${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (idx < lines.length && /^\d+\.\s/.test(lines[idx].trim())) {
        items.push(lines[idx].trim().replace(/^\d+\.\s/, ""));
        idx += 1;
      }
      blocks.push(
        <ol key={`o${idx}`}>
          {items.map((it, i) => (
            <li key={i}>{inline(it, `o${idx}-${i}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }
    if (line.trim().startsWith("- ")) {
      const items: string[] = [];
      while (idx < lines.length && lines[idx].trim().startsWith("- ")) {
        // ô đánh dấu "- [ ]" hiện như gạch đầu dòng thường
        items.push(lines[idx].trim().slice(2).replace(/^\[[ xX]\]\s+/, ""));
        idx += 1;
      }
      blocks.push(
        <ul key={`u${idx}`}>
          {items.map((it, i) => (
            <li key={i}>{inline(it, `u${idx}-${i}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      idx < lines.length &&
      lines[idx].trim() &&
      !lines[idx].startsWith("#") &&
      !lines[idx].startsWith(">") &&
      !lines[idx].trim().startsWith("|") &&
      !lines[idx].trim().startsWith("- ") &&
      !/^\d+\.\s/.test(lines[idx].trim())
    ) {
      paragraph.push(lines[idx].trim());
      idx += 1;
    }
    blocks.push(
      <p key={`p${idx}`}>{inline(paragraph.join(" "), `p${idx}`)}</p>,
    );
  }

  return <div className="prose-hr">{blocks}</div>;
}

export const extractToc = (content: string) =>
  content
    .split("\n")
    .filter((l) => l.startsWith("## ") || l.startsWith("### "))
    .map((l) => {
      const level = l.startsWith("## ") ? 2 : 3;
      const text = l.replace(/^#{2,3}\s/, "").trim();
      return {
        level,
        text,
        id: text
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      };
    });
