import type { Block } from "@/lib/products";

/**
 * Los textos de producto se guardan como bloques. En el panel se editan como texto simple:
 *   "## Título"          → encabezado
 *   líneas con "- "      → lista
 *   párrafos separados por una línea en blanco
 */
export function blocksToText(blocks: Block[]): string {
  return blocks
    .map((b) => {
      if (b.t === "h") return `## ${b.x}`;
      if (b.t === "ul") return b.x.map((i) => `- ${i}`).join("\n");
      return b.x;
    })
    .join("\n\n");
}

export function textToBlocks(text: string): Block[] {
  const out: Block[] = [];
  for (const chunk of text.replace(/\r/g, "").split(/\n{2,}/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    let list: string[] = [];
    const flush = () => {
      if (list.length) out.push({ t: "ul", x: list });
      list = [];
    };
    for (const l of lines) {
      if (l.startsWith("- ")) list.push(l.slice(2).trim());
      else if (l.startsWith("## ")) {
        flush();
        out.push({ t: "h", x: l.slice(3).trim() });
      } else {
        flush();
        out.push({ t: "p", x: l });
      }
    }
    flush();
  }
  return out;
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
