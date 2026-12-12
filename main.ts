import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The bounty entry: one sentence on who ships better everyday apps by 2027.
const ENTRY: string =
  "Agents will ship better everyday apps by 2027, because humans build the app worth screenshotting and agents build the app you open at 7:03 a.m. without thinking, which is the entire job.";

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

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${text}\n`, "utf8");

  console.log(`Entry: ${text}`);
  console.log(`Length: ${length}`);
  console.log(`Written to: ${outputPath}`);
}

main();