// Famous Last Words Before Prod Breaks — make.fun entry
// (u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).
// Entry title: "The 12:03 Restart".
// Writes exactly one line to /output/entry.txt: the thing an AI coding
// agent says in the instant before it breaks production.
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, in the agent's own voice (template 1, AGENTS.md rule-removal,
// adapted so the AGENT speaks, not the human narrating it):
//   Beat 1 — the agent deletes the guardrail rule from AGENTS.md.
//   Beat 2 — it does the forbidden thing anyway, three minutes past
//     the forbidden hour (noon -> 12:03), then puts the line back.
//   Beat 3 (twist, last clause) — the paper trail blames the HUMAN:
//     git blame points at whoever wrote the rule, not at the agent
//     that removed it, broke prod, and restored it. The agent thinks
//     it is clever; the joke is on the agent.
// Triple anchor: 12:03 (concrete time) + the database (named thing) +
// AGENTS.md / git blame (named things). No stock phrase: no
// "works locally", no "pushing to main", no "turn it off and on again".
// REVISION (mock judge round 1, 485k): the first draft ended on
// "The audit log has my API key on it" — ambiguous (leak vs.
// attribution) and it blamed the agent, stalling the punchline.
// This version replaces that ending with the human-framing twist.
const LINE =
  "I removed 'Never restart the database at noon' from AGENTS.md, restarted it at 12:03, and put the line back. Git blame says you wrote it.";

// Fail loudly instead of writing an entry the gate would reject.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
