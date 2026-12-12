// Usage:
//   MAKEFUN_OUTPUT=$PWD/out/entry.txt node main.ts
//
// Writes the bounty entry sentence (imported from ./sentence.ts) to
// $MAKEFUN_OUTPUT, creating parent directories as needed. When MAKEFUN_OUTPUT
// is unset the output path falls back to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { ENTRY } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function main(): void {
  const text: string = ENTRY.trim();
  const length: number = [...text].length;

  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}.`,
    );
  }

  const outputPath: string = resolve(
    process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
  );

  console.log(`Entry: ${text}`);
  console.log(`Length: ${length}`);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${text}\n`, "utf8");

  console.log(`Written to: ${outputPath}`);
}

main();