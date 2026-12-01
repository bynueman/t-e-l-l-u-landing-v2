import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createInitialHeroShowcaseState,
  heroShowcaseTiming,
  nextHeroShowcaseState,
  nextTypingState,
  typingTiming,
} from "./hero-typing.ts";

test("typing deletes and types one character at a time, then loops to the original", () => {
  const messages = ["Apa?", "Website?", "Konten?"];
  let state = { index: 0, length: messages[0].length, phase: "hold" };
  const completed = [];
  for (let step = 0; step < 100; step++) {
    const next = nextTypingState(state, messages);
    if (state.phase === "delete") assert.equal(state.length - next.length, 1);
    if (state.phase === "type") assert.equal(next.length - state.length, 1);
    if (next.phase === "hold") completed.push(messages[next.index]);
    state = next;
    if (completed.length === 3) break;
  }
  assert.deepEqual(completed, ["Website?", "Konten?", "Apa?"]);
  assert.equal(typingTiming.hold, 3000);
  assert.ok(typingTiming.type > typingTiming.delete);
  assert.ok(typingTiming.gap <= 100, "avoid a long pause between deletion and incoming typing");
});

test("coordinated hero showcase types query after headline, holds, then advances to next ecosystem", () => {
  const items = [
    { headline: "Apa?", query: "Cari", ecosystem: "neutral" },
    { headline: "Web?", query: "Jasa", ecosystem: "technology" },
  ];
  let state = createInitialHeroShowcaseState(items);
  assert.equal(state.index, 0);
  assert.equal(state.headlineLength, items[0].headline.length);
  assert.equal(state.queryLength, 0);
  assert.equal(state.phase, "query-gap");

  const sequence = [];
  for (let step = 0; step < 60; step++) {
    state = nextHeroShowcaseState(state, items);
    sequence.push(`${state.index}:${state.phase}:${state.headlineLength}:${state.queryLength}`);
    if (state.index === 1 && state.phase === "hold") break;
  }

  assert.ok(sequence.includes("0:query-type:4:1"), "query starts typing after initial headline");
  assert.ok(sequence.includes("0:hold:4:4"), "holds once query finishes typing");
  assert.ok(sequence.includes("0:query-delete:4:1"), "deletes query before headline transitions");
  assert.ok(sequence.includes("0:headline-delete:4:0"), "begins deleting headline once query clears");
  assert.ok(sequence.includes("1:headline-type:3:0"), "types second headline before second query");
  assert.ok(sequence.includes("1:query-gap:4:0"), "pauses briefly after second headline completes");
  assert.ok(sequence.includes("1:hold:4:4"), "reaches hold for second ecosystem query");
  assert.ok(heroShowcaseTiming["query-type"] > heroShowcaseTiming["query-delete"]);
  assert.ok(heroShowcaseTiming.hold >= 2000);
});
