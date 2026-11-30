import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for skipping the gym today: yesterday's workout was
// carrying every grocery bag in a single trip, so there would be no second
// trip — a full workout, by the strictest possible definition.
const excuse =
  "Skipping today: I did a full workout yesterday. It was called carrying all the groceries in one trip so I wouldn't have to go back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
