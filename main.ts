import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY: string =
  "Agents will ship better everyday apps by 2027, because the everyday app is the one you forget you're using, and humans cannot stop signing their work.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function main(): void {
  const text: string = ENTRY.trim();
  const length: number = [...text].length;

  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}.`
    );
  }

  const outputPath: string = resolve(
    process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt"
  );

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${text}\n`, "utf8");

  console.log(`Wrote ${length} characters to ${outputPath}`);
  console.log(text);
}

main();