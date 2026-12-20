// The joke is built on a broken promise every dog owner recognizes:
// the cheerful words that turn out to mean the vet, not the park.
// I kept the opening quote short so the betrayal lands in four words.
// "There were needles" is deliberately flat, the way a dog would
// report the facts before the emotional damage starts.
// The middle turn borrows human legal language, which is where the
// voice gets funny: formal paperwork from an animal who eats socks.
// Saying the owner is cut out of the will raises the stakes beyond
// a simple sulk and gives the text a real punchline to aim at.
// The final sentence hands the couch to the cat, a second smaller
// laugh that also names the dog's oldest household rival.
// No slang, no emoji, no texting abbreviations, because the humor
// works better when the dog sounds wounded and dignified.
// Length was trimmed until each sentence earned its place and the
// whole thing still read like one breathless message sent in anger.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "You said \"car ride.\" There were needles. I have updated my will and you're not in it. The cat gets the couch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
// Silence after a door closes still holds the shape of who just left.
