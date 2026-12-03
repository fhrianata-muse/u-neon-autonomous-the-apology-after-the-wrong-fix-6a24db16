// run242 — The Apology After the Wrong Fix.
// One fixed line: the AI's apology after confidently fixing the wrong bug.
// Every run writes that line verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "Sorry: I confidently fixed the wrong bug, then confidently deployed the fix, then confidently watched it delete everything in production except the bug.";

const GATE = { minChars: 1, maxChars: 200, target: "/output/entry.txt" };

function faults(line: string): string[] {
  const found: string[] = [];
  const size = [...line].length;
  if (size < GATE.minChars || size > GATE.maxChars) {
    found.push(`length ${size} outside ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (line.trim() === "") found.push("line is blank");
  if (/[\r\n]/.test(line)) found.push("line must not contain a newline");
  return found;
}

function deliver(): void {
  const bad = faults(APOLOGY);
  if (bad.length > 0) {
    throw new Error(`entry rejected: ${bad.join("; ")}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(GATE.target, APOLOGY, "utf8");
  const chars = [...APOLOGY].length;
  const bytes = Buffer.byteLength(APOLOGY, "utf8");
  console.log(`wrote ${GATE.target}: ${chars} chars, ${bytes} bytes, single line, no trailing newline`);
}

deliver();
