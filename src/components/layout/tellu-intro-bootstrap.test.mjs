import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { telluIntroBootstrap } from "./tellu-intro-bootstrap.ts";

function runIntro({ path = "/", motion = false, type = "navigate", seen, blocked = false, blockedWrite = false } = {}) {
  const root = { dataset: {} };
  const document = Object.assign(new EventTarget(), {
    documentElement: root,
    getElementById: () => content,
  });
  const window = new EventTarget();
  const timers = new Map();
  let nextId = 0;
  let content;
  let observer;
  let now = 0;
  let stored = seen ?? null;

  runInNewContext(telluIntroBootstrap, {
    document, window, Event,
    location: { pathname: path },
    matchMedia: () => ({ matches: motion }),
    performance: { getEntriesByType: () => [{ type }], mark: () => ({ startTime: 0 }), now: () => now },
    sessionStorage: {
      getItem: () => {
        if (blocked) throw new Error("Storage unavailable");
        return stored;
      },
      setItem: (_key, value) => {
        if (blockedWrite) throw new Error("Storage unavailable");
        stored = value;
      },
    },
    MutationObserver: class {
      constructor(callback) { observer = callback; }
      observe() {}
      disconnect() { observer = undefined; }
    },
    setTimeout: (callback, delay) => {
      timers.set(++nextId, { callback, delay, scheduled: now + delay });
      return nextId;
    },
    clearTimeout: id => timers.delete(id),
  });

  return {
    root, window, document, timers,
    get stored() { return stored; },
    advanceTo(time) { now = time; },
    parseContent() {
      content = { inert: false };
      observer?.();
      return content;
    },
    fire(delay) {
      const entry = [...timers].find(([, timer]) => timer.delay === delay);
      assert.ok(entry, `Expected timer at ${delay}ms`);
      timers.delete(entry[0]);
      now = Math.max(now, entry[1].scheduled);
      entry[1].callback();
    },
  };
}

test("opens once per tab session on a direct marketing visit and unlocks at readiness", () => {
  const intro = runIntro({ path: "/technology" });
  assert.equal(intro.root.dataset.telluIntro, "loading");
  const content = intro.parseContent();
  assert.equal(content.inert, true);
  intro.document.dispatchEvent(new Event("tellu:intro-ready"));
  assert.equal(intro.root.dataset.telluIntro, "loading");
  intro.fire(1040);
  assert.equal(intro.root.dataset.telluIntro, "leaving");
  intro.fire(400);
  assert.equal(content.inert, false);
  assert.equal(intro.root.dataset.telluIntro, undefined);
  assert.equal(intro.timers.size, 0);

  const refresh = runIntro({ seen: intro.stored, type: "reload" });
  assert.equal(refresh.root.dataset.telluIntro, undefined);
  assert.equal(refresh.parseContent().inert, false);
});

test("skips legal and private paths, history traversals, reduced motion, and blocked storage", () => {
  for (const options of [
    { path: "/privacy-policy/" }, { path: "/data-deletion" }, { path: "/admin" },
    { path: "/admin/login" }, { path: "/api/example" }, { type: "back_forward" },
    { motion: true }, { blocked: true }, { blockedWrite: true },
  ]) {
    const intro = runIntro(options);
    assert.equal(intro.root.dataset.telluIntro, undefined, JSON.stringify(options));
    assert.equal(intro.stored, null, JSON.stringify(options));
    assert.equal(intro.parseContent().inert, false, JSON.stringify(options));
    assert.equal(intro.timers.size, 0, JSON.stringify(options));
  }
});

test("fails open at the deadline without hydration or GSAP", () => {
  const intro = runIntro();
  const content = intro.parseContent();
  intro.fire(2500);
  assert.equal(intro.root.dataset.telluIntro, undefined);
  assert.equal(content.inert, false);
  intro.document.dispatchEvent(new Event("tellu:intro-ready"));
  assert.equal(intro.root.dataset.telluIntro, undefined);
  assert.equal(intro.timers.size, 0);
});

test("late readiness leaves the original deadline intact and cleanup runs once", () => {
  const intro = runIntro();
  const content = intro.parseContent();
  let releases = 0;
  intro.document.addEventListener("tellu:intro-finished", () => { releases++; });
  intro.advanceTo(2300);
  intro.document.dispatchEvent(new Event("tellu:intro-ready"));
  assert.equal(intro.root.dataset.telluIntro, "loading");
  intro.fire(2500);
  intro.window.dispatchEvent(new Event("pagehide"));
  assert.equal(content.inert, false);
  assert.equal(releases, 1);
});

test("clears an interrupted intro before a back-forward cache restore", () => {
  const intro = runIntro();
  intro.window.dispatchEvent(new Event("pagehide"));
  assert.equal(intro.root.dataset.telluIntro, undefined);
  assert.equal(intro.parseContent().inert, false);
  assert.equal(intro.timers.size, 0);
});
