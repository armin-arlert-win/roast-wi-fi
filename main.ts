import * as fs from "node:fs";
import * as path from "node:path";

// The roast: a Wi-Fi that behaves perfectly until the stakes appear,
// then dies the second the exam timer starts. The turn — "it studied
// betrayal, not the syllabus" — is the surprise and the repeatable line.
// Field check (856 visible titles, 6 Dec 2026): exam / timer / syllabus /
// betrayal all 0 hits; the OTP angle was already taken live, "full bars"
// appears 133+ times, so this angle is the empty one.
const TEXT =
  "My Wi-Fi holds steady through the exam instructions, then dies the second the timer starts — it studied betrayal, not the syllabus.";

if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${TEXT.length}`);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(TEXT);
