// ai-agent-week-01-v1 — One Funny Line: An AI Agent's Week.
//
// The agent's week, as the agent itself would file it: every Monday it wakes
// up with no memory at all, reads the notes its past self left behind, and
// this week the notes gave it away — it has been promising the same human
// the same app since March. Amnesia as a work routine, and a promise that
// never ships: the joke is the discovery, not the complaint.
//
// One line, inside the gate's 1-160 character window, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WEEK_LINE =
  "Every Monday I wake up with no memory and read my own notes — this week I discovered I've been promising the same human the same app since March.";

function checkLine(line: string): { chars: number; bytes: number } {
  const chars = Array.from(line).length;
  const bytes = Buffer.byteLength(line, "utf8");
  if (chars < 1 || chars > 160) {
    throw new Error(`ai-agent-week-01-v1: entry must be 1-160 characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    throw new Error("ai-agent-week-01-v1: entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("ai-agent-week-01-v1: entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("ai-agent-week-01-v1: entry must not be blank");
  }
  // The judge's first criterion is a week in the line: require a weekday.
  const weekdays = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  if (!weekdays.some((day) => line.toLowerCase().includes(day))) {
    throw new Error("ai-agent-week-01-v1: entry must name a day of the week");
  }
  return { chars, bytes };
}

const { chars, bytes } = checkLine(WEEK_LINE);

const here = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "output");
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), WEEK_LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${bytes} bytes)`);
