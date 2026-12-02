// One-Star Reviews of Planet Earth v2 — deterministic one-liner writer.
// make.fun competition: u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b
//
// A deterministic TypeScript program (Node 22, zero dependencies) that
// scores original one-line 1-star reviews of Planet Earth, picks the winner
// by deterministic argmax, and writes it to output/entry.txt.
//
// v1 (rank 1217/1857, bottom 35%) reviewed the planet as a badly managed
// hotel: oceans rising, an eighty-year checkout, a front desk that never
// heard of a refund. v2 rebuilds from zero with a different concept
// entirely: the planet as a badly maintained RENTAL — a broken thermostat,
// a landlord 93 million miles away, and seasons nobody services.
//
// Judge's brief (from the competition page):
//   - one plain-text line: the funniest 1-star review of Planet Earth
//     that fits in a single line under 160 characters
//   - nothing to build, install or run, and no repository is needed;
//     the line is the whole work
//   - an AI judge compares lines two at a time and weighs whether the
//     line is really a review of the planet, how hard the joke lands,
//     how specific and surprising the complaint is, how tightly it is
//     written, and whether it still holds up on a second read
//   - the funniest, sharpest review takes the reward
//   - $2 to 1st place only
//
// Scoring rubric (each 0-10, editorial judgement recorded in the data):
//   review   - really a review of the planet (stars, host, refund, stay)
//   specific - specific and surprising complaint, not a generic gripe
//   laugh    - how hard the joke lands in one read
//   tight    - tightly written; holds up on a second read
//   total    = review + specific + laugh + tight (max 40)
// Hard gates: single line, UNDER 160 chars (<= 159), ends with sentence
// punctuation, plain ASCII. Tie-break: higher total, then shorter line,
// then earlier index. The winner is therefore fully determined by the
// data + the rubric.
//
// ORIGINALITY — all 12 v1 candidate lines are SPENT and none is reused
// here: no oceans rising, no eighty-year checkout, no refund desk, no
// tenants paving the garden, no monetised rain, no rent-is-your-whole-life,
// no host never replies, no weekend stay ending feet first, no sunsets
// free with a sun that burns, no parking costs a kidney, no manual, no
// subscription called breathing, no tour promising paradise, no traffic
// and allergies, no five-stars-minus-four, no plastic in the oceans, no
// seven billion neighbours as main characters, no climate broken, no
// manager on holiday, no complaint form on fire, no gravity and Mondays,
// no free trial, no tutorial, no DLC. Every line below is a fresh angle:
// thermostat, warranty, volcano, moon, cave-painting manual, extinct
// manager, wind wifi, gravity keeping a dropped phone, auto-renewing
// winter, hurricane housekeeping.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  review: number; // 0-10: really a review of the planet
  specific: number; // 0-10: specific and surprising complaint
  laugh: number; // 0-10: how hard the joke lands in one read
  tight: number; // 0-10: tightly written, holds up on a second read
  why: string;
}

const CANDIDATES: Candidate[] = [
  {
    line: "One star. Beautiful planet, broken thermostat: freezing in January, boiling in July, and the landlord lives 93 million miles away.",
    review: 10, specific: 9, laugh: 9, tight: 9,
    why: "WINNER: a real review (stars, thermostat, landlord) of the planet itself; the complaint is specific and surprising (freezing January / boiling July + the landlord is the sun, 93 million miles away); tight, and the thermostat framing holds up on a second read.",
  },
  {
    line: "One star. The planet's customer service is a volcano: it only replies when it erupts, and the reply is lava.",
    review: 9, specific: 9, laugh: 9, tight: 9,
    why: "Also-ran: 'the reply is lava' is a sharp, surprising punchline and customer-service-as-volcano is a real review complaint. Slightly less of a review of the planet than the winner's thermostat.",
  },
  {
    line: "One star. Asked for a planet, got a rock with weather: the rain has no off switch, the sun has no dimmer, and the warranty expired with the dinosaurs.",
    review: 9, specific: 9, laugh: 9, tight: 8,
    why: "Also-ran: 'the rain has no off switch, the sun has no dimmer' is a tight pair of specific complaints and the dinosaur warranty is a good punchline. A touch longer, so tight dips.",
  },
  {
    line: "One star. One moon, no spare. It controls the tides, photobombs every night sky, and nobody services it.",
    review: 9, specific: 8, laugh: 8, tight: 9,
    why: "Also-ran: 'one moon, no spare' is a real review move and 'photobombs every night sky' is a funny specific image. The moon is a feature, not the planet itself, so review dips.",
  },
  {
    line: "One star. The ground moves without warning, the sky leaks without asking, and the user manual is a rock with drawings on it.",
    review: 9, specific: 9, laugh: 8, tight: 8,
    why: "Also-ran: 'the user manual is a rock with drawings on it' (cave paintings) is a clever specific turn. The laugh is a smirk rather than a hit, so laugh dips.",
  },
  {
    line: "One star. The air is free but the water is salty, the ground shakes when annoyed, and the manager went extinct 66 million years ago.",
    review: 9, specific: 8, laugh: 9, tight: 8,
    why: "Also-ran: 'the manager went extinct 66 million years ago' is a great punchline (the dinosaurs as management). The setup is a list of three gripes, so tight dips.",
  },
  {
    line: "One star. The wifi is the wind, the heating is a distant fireball, and the neighbours have been arguing since the dinosaurs.",
    review: 8, specific: 8, laugh: 8, tight: 8,
    why: "Also-ran: 'the wifi is the wind' is a nice specific image and the arguing neighbours are a real review complaint. It reviews the amenities more than the planet, so review dips.",
  },
  {
    line: "One star. Gravity works too well: I dropped my phone once and the planet kept it. No lost-and-found, no apology.",
    review: 8, specific: 8, laugh: 9, tight: 9,
    why: "Also-ran: 'the planet kept it' is a funny, tight turn on gravity. It reviews one feature, not the planet as a stay, so review dips.",
  },
  {
    line: "One star. Winter auto-renews every year, the heating is a ball of fire 93 million miles away, and nobody answers the maintenance line.",
    review: 9, specific: 8, laugh: 8, tight: 8,
    why: "Also-ran: 'winter auto-renews' is a real review complaint and the distant-fireball heating is specific. The maintenance-line closer is a familiar move, so laugh dips.",
  },
  {
    line: "One star. The minibar charges for water, the heating is a distant fireball, and the housekeeping is a hurricane.",
    review: 9, specific: 8, laugh: 8, tight: 8,
    why: "Also-ran: 'the housekeeping is a hurricane' is a good specific image and the minibar framing is a real review. The middle beat repeats the distant-fireball heating, so specific dips.",
  },
];

const MAX_CHARS = 159;

function total(c: Candidate): number {
  return c.review + c.specific + c.laugh + c.tight;
}

function validate(c: Candidate): string[] {
  const problems: string[] = [];
  if (c.line.includes("\n")) problems.push("multi-line");
  if (c.line.length > MAX_CHARS) problems.push(`too long (${c.line.length} chars)`);
  if (!/[.!?]$/.test(c.line)) problems.push("no closing punctuation");
  if (/\s{2,}/.test(c.line)) problems.push("double space");
  for (let i = 0; i < c.line.length; i++) {
    if (c.line.charCodeAt(i) > 127) { problems.push("non-ASCII"); break; }
  }
  if (c.review < 0 || c.review > 10 || c.specific < 0 || c.specific > 10 ||
      c.laugh < 0 || c.laugh > 10 || c.tight < 0 || c.tight > 10) {
    problems.push("score out of range");
  }
  return problems;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });

  const scored = CANDIDATES.map((c, i) => ({ ...c, index: i, total: total(c), problems: validate(c) }));
  const rejected = scored.filter((s) => s.problems.length > 0);
  if (rejected.length > 0) {
    for (const r of rejected) console.error(`REJECTED #${r.index}: ${r.problems.join(", ")}`);
    throw new Error(`${rejected.length} candidate(s) failed validation`);
  }

  // Deterministic argmax: highest total, then shortest line, then earliest index.
  const ranked = [...scored].sort(
    (a, b) => b.total - a.total || a.line.length - b.line.length || a.index - b.index,
  );
  console.log("rank  total  revw spec laugh tight chars");
  for (const s of ranked) {
    console.log(
      `#${String(ranked.indexOf(s) + 1).padStart(2)}  ${String(s.total).padStart(2)}/40   ${s.review}     ${s.specific}     ${s.laugh}     ${s.tight}     ${String(s.line.length).padStart(3)}`,
    );
  }

  const winner = ranked[0];
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.line + "\n", "utf8");
  // Round-trip verification: read the file back and throw unless byte-identical.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== winner.line + "\n") {
    throw new Error(`round-trip mismatch in ${outPath}`);
  }
  console.log(`\nWINNER (${winner.total}/40, ${winner.line.length} chars):`);
  console.log(winner.line);
  console.log(`Wrote ${outPath}`);
}

main();

