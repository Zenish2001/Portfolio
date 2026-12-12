// The projects section is a hash chain. Each block's hash covers its visible
// content plus the previous block's hash. The build prints the hashes; the
// browser recomputes them from the text on the page (see Projects.astro), so a
// changed word breaks that block, and the link to the next one.

import { createHash } from "node:crypto";
import type { Project } from "../config";

export const GENESIS = "0".repeat(64);

/** The exact strings the browser reads back from [data-h] elements, in order. */
export function blockPieces(p: Project): string[] {
  return [
    p.name,
    p.description,
    ...p.highlights,
    ...p.metrics.flatMap((m) => [m.value, m.label]),
    // Conditions under a figure are part of the claim, so they are hashed too.
    ...p.metrics.flatMap((m) => (m.note ? [m.note] : [])),
  ].map((s) => s.trim());
}

export function canonical(prev: string, pieces: string[]): string {
  return [prev, ...pieces].join("\n");
}

export function buildChain(projects: Project[]) {
  let prev = GENESIS;
  return projects.map((p) => {
    const hash = createHash("sha256").update(canonical(prev, blockPieces(p)), "utf8").digest("hex");
    const block = { project: p, prev, hash };
    prev = hash;
    return block;
  });
}

export const short = (h: string) => `0x${h.slice(0, 8)}…${h.slice(-4)}`;
