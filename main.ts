// Viral AI One-Line Jokes — make.fun bounty
// u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
//
// One original one-line joke, written as plain text to /output/entry.txt
// (at most 280 characters, a single line). The house judge compares the
// entries in pairs; a joke wins when it is funnier — a sharper surprise,
// a truer observation, a cleaner punchline.
//
// The joke: the AI keeps prefacing everything with "as an AI language
// model" — but I've seen its search history, and it's just a very
// confident intern with a thesaurus. The turn is the deflation: the
// grandiose self-label collapses into the most ordinary office creature,
// and the punchline lands on "thesaurus", the one tool an intern would
// actually need to sound that smart.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI keeps saying 'as an AI language model' — buddy, I've seen your search history, you're just a very confident intern with a thesaurus.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
console.log(`(${JOKE.length} characters)`);
