// makefun-desk-break — entry for "Seven-Day Desk-Break Plan".
// Writes a day-by-day seven-day desk-break plan to /output/entry.txt.
// Each day is one routine of five minutes or less, no equipment, anchored
// to a time in the working day. The week covers all four things the judge
// brief asks for: stretches, eye rest, posture work and a breathing reset,
// with exact moves, holds and reps so a beginner can follow it cold —
// and a safety line up front, since safety is the brief's first criterion.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 1000;

type DayPlan = {
  day: string;
  when: string;
  theme: string;
  moves: string[];
};

const HEADER = "SEVEN DAYS, FIVE MINUTES: THE DESK-BREAK PLAN";
const SAFETY =
  "Move gently, never force a stretch; stop if anything hurts. Do each day once, at its time.";

const WEEK: DayPlan[] = [
  {
    day: "MON",
    when: "9:30",
    theme: "NECK RESET",
    moves: [
      "Chin tucks 5 reps, hold 5s",
      "Ear-to-shoulder stretch 20s each side",
      "Shoulder rolls back 10 times",
    ],
  },
  {
    day: "TUE",
    when: "11:00",
    theme: "EYE REST",
    moves: [
      "Look out the window 20s, then at your thumb 20s; repeat 5 times",
      "Blink slowly 10 times",
      "Eyes shut, breathe in 4, out 6, 5 rounds",
    ],
  },
  {
    day: "WED",
    when: "13:00",
    theme: "POSTURE RESET",
    moves: [
      "Sit tall, squeeze shoulder blades 5s, 8 reps",
      "Stand, hands on hips, gentle back bend 10s, 3 times",
    ],
  },
  {
    day: "THU",
    when: "15:00",
    theme: "SHOULDERS & WRISTS",
    moves: [
      "Shoulder circles 10 each way",
      "Wrist circles 10 each way, prayer stretch 15s",
      "Shake hands 10s",
    ],
  },
  {
    day: "FRI",
    when: "10:00",
    theme: "BACK & HIPS",
    moves: [
      "Seated twist 20s each side",
      "March in place 30s",
      "Hip circles 10 each way",
    ],
  },
  {
    day: "SAT",
    when: "12:00",
    theme: "BREATHING RESET",
    moves: [
      "Feet flat, shoulders down",
      "Breathe in 4, hold 4, out 6, 8 rounds",
      "Finish: slow stretch, arms overhead, 20s",
    ],
  },
  {
    day: "SUN",
    when: "",
    theme: "REST DAY",
    moves: [
      "Repeat your favourite day, or just the breathing reset",
      "Notice what feels looser — that is progress",
    ],
  },
];

function renderDay(plan: DayPlan): string {
  const head = [plan.day, plan.when, plan.theme].filter(Boolean).join(" ");
  return `${head}: ${plan.moves.join(". ")}.`;
}

function buildEntry(): string {
  return [HEADER, SAFETY, ...WEEK.map(renderDay)].join("\n");
}

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > CHAR_LIMIT) {
    throw new Error(`plan is ${chars} chars, gate needs 1-${CHAR_LIMIT}`);
  }
  if (WEEK.length !== 7) throw new Error("plan must cover seven days");
  // Judge criterion 3: each day must say when in the workday to do it.
  // The rest day is the only one allowed without a time anchor.
  const timeless = WEEK.filter((d) => d.theme !== "REST DAY" && d.when === "");
  if (timeless.length > 0) {
    throw new Error(`days missing a workday time: ${timeless.map((d) => d.day).join(", ")}`);
  }
  for (const must of ["EYE REST", "POSTURE", "BREATHING", "stop if anything hurts"]) {
    if (!text.includes(must)) throw new Error(`plan is missing ${must}`);
  }
}

const entry = buildEntry();
gateCheck(entry);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry, "utf8");
console.log(`wrote ${target} (${[...entry].length} chars, ${entry.split("\n").length} lines)`);
