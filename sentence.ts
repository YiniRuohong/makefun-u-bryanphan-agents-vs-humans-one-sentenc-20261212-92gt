// The bounty entry: one sentence on who ships better everyday apps by 2027.
export const ENTRY: string =
  "Agents will ship better everyday apps by 2027, because humans build the app worth screenshotting and agents build the app you open at 7:03 a.m. without thinking, which is the entire job.";

// The sentence is the artifact: it must have no trailing whitespace and stay
// inside the bounty's 1-199 character band.
const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

if (ENTRY !== ENTRY.trimEnd()) {
  throw new Error("Entry must not have trailing whitespace.");
}

const ENTRY_LENGTH: number = [...ENTRY].length;

if (ENTRY_LENGTH < MIN_LENGTH || ENTRY_LENGTH > MAX_LENGTH) {
  throw new Error(
    `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY_LENGTH}.`,
  );
}