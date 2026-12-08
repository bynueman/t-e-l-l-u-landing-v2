"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  createInitialHeroShowcaseState,
  heroShowcaseTiming,
  nextHeroShowcaseState,
  type HeroEcosystem,
  type HeroShowcaseItem,
  type HeroShowcasePhase,
  type HeroShowcaseState,
} from "@/lib/hero-typing";
import { useSearchQuery } from "@/components/search/search-provider";
import { useMotionPaused } from "./home-motion";

export type HeroShowcaseSnapshot = {
  index: number;
  headlineVisible: string;
  headlineTail: string;
  headlinePhase: HeroShowcasePhase;
  queryPreview: string;
  queryPhase: HeroShowcasePhase;
  ecosystem: HeroEcosystem;
  animatePlaceholder: boolean;
  ready: boolean;
  paused: boolean;
};

type HeroShowcaseContextValue = {
  items: readonly HeroShowcaseItem[];
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => HeroShowcaseSnapshot;
  getServerSnapshot: () => HeroShowcaseSnapshot;
  setSearchFocused: (focused: boolean) => void;
};

const HeroShowcaseContext = createContext<HeroShowcaseContextValue | null>(null);

function makeInitialSnapshot(items: readonly HeroShowcaseItem[]): HeroShowcaseSnapshot {
  const first = items[0] ?? { headline: "", query: "", ecosystem: "neutral" as const };
  return {
    index: 0,
    headlineVisible: first.headline,
    headlineTail: "",
    headlinePhase: "hold",
    queryPreview: "",
    queryPhase: "hold",
    ecosystem: first.ecosystem,
    animatePlaceholder: false,
    ready: false,
    paused: false,
  };
}

function buildSnapshot(
  state: HeroShowcaseState,
  items: readonly HeroShowcaseItem[],
  options: { animatePlaceholder: boolean; ready: boolean; paused: boolean }
): HeroShowcaseSnapshot {
  const item = items[state.index] ?? items[0] ?? { headline: "", query: "", ecosystem: "neutral" as const };
  return {
    index: state.index,
    headlineVisible: item.headline.slice(0, state.headlineLength),
    headlineTail: item.headline.slice(state.headlineLength),
    headlinePhase: state.phase,
    queryPreview: options.animatePlaceholder ? item.query.slice(0, state.queryLength) : "",
    queryPhase: state.phase,
    ecosystem: item.ecosystem,
    animatePlaceholder: options.animatePlaceholder,
    ready: options.ready,
    paused: options.paused,
  };
}

export function HeroShowcaseProvider({
  items,
  children,
}: {
  items: readonly HeroShowcaseItem[];
  children: React.ReactNode;
}) {
  const { query } = useSearchQuery();
  const motionPaused = useMotionPaused();
  const [searchFocused, setSearchFocused] = useState(false);

  const serverSnapshot = useMemo(() => makeInitialSnapshot(items), [items]);
  const snapshotRef = useRef<HeroShowcaseSnapshot>(serverSnapshot);
  const listenersRef = useRef<Set<() => void>>(new Set());
  const stateRef = useRef<HeroShowcaseState>(createInitialHeroShowcaseState(items));
  const flagsRef = useRef({
    searchInteracting: false,
    motionPaused: false,
  });

  const syncFnRef = useRef<(() => void) | null>(null);

  const emit = useCallback((next: HeroShowcaseSnapshot) => {
    const prev = snapshotRef.current;
    if (
      prev.index === next.index &&
      prev.headlineVisible === next.headlineVisible &&
      prev.headlineTail === next.headlineTail &&
      prev.headlinePhase === next.headlinePhase &&
      prev.queryPreview === next.queryPreview &&
      prev.queryPhase === next.queryPhase &&
      prev.ecosystem === next.ecosystem &&
      prev.animatePlaceholder === next.animatePlaceholder &&
      prev.ready === next.ready &&
      prev.paused === next.paused
    ) {
      return;
    }
    snapshotRef.current = next;
    listenersRef.current.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    let active = true;
    const hero = document.getElementById("hero");
    if (!hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    stateRef.current = createInitialHeroShowcaseState(items);
    let timer: number | undefined;
    let deadline = 0;
    let remaining = heroShowcaseTiming[stateRef.current.phase];
    let visible = true;

    function stop() {
      if (timer !== undefined) {
        remaining = Math.max(0, deadline - performance.now());
        window.clearTimeout(timer);
        timer = undefined;
      }
    }

    function sync() {
      if (!active) return;
      if (document.documentElement.dataset.telluIntro) return;
      const { searchInteracting, motionPaused: pausedGlobally } = flagsRef.current;

      if (reduced.matches) {
        stop();
        const base: HeroShowcaseState = {
          index: 0,
          headlineLength: items[0]?.headline.length ?? 0,
          queryLength: 0,
          phase: "hold",
        };
        stateRef.current = base;
        remaining = heroShowcaseTiming.hold;
        emit(buildSnapshot(base, items, { animatePlaceholder: false, ready: false, paused: false }));
        return;
      }

      if (searchInteracting) {
        stop();
        const currentItem = items[stateRef.current.index] ?? items[0];
        stateRef.current = {
          index: stateRef.current.index,
          headlineLength: currentItem?.headline.length ?? 0,
          queryLength: 0,
          phase: "query-gap",
        };
        remaining = heroShowcaseTiming["query-gap"];
        emit(buildSnapshot(stateRef.current, items, { animatePlaceholder: false, ready: true, paused: true }));
        return;
      }

      if (!visible || document.hidden || pausedGlobally) {
        stop();
        emit(buildSnapshot(stateRef.current, items, { animatePlaceholder: true, ready: true, paused: true }));
        return;
      }

      emit(buildSnapshot(stateRef.current, items, { animatePlaceholder: true, ready: true, paused: false }));

      if (timer === undefined) {
        deadline = performance.now() + remaining;
        timer = window.setTimeout(() => {
          timer = undefined;
          if (!active) return;
          const nextState = nextHeroShowcaseState(stateRef.current, items);
          stateRef.current = nextState;
          remaining = heroShowcaseTiming[nextState.phase];
          sync();
        }, remaining);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(hero);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("tellu:intro-finished", sync, { once: true });
    syncFnRef.current = sync;
    sync();

    return () => {
      active = false;
      stop();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("tellu:intro-finished", sync);
      syncFnRef.current = null;
    };
  }, [items, emit]);

  useEffect(() => {
    flagsRef.current = {
      searchInteracting: searchFocused || query.length > 0,
      motionPaused,
    };
    syncFnRef.current?.();
  }, [searchFocused, query, motionPaused]);

  const subscribe = useCallback((listener: () => void) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const getSnapshot = useCallback(() => snapshotRef.current, []);
  const getServerSnapshot = useCallback(() => serverSnapshot, [serverSnapshot]);

  const value = useMemo<HeroShowcaseContextValue>(
    () => ({
      items,
      subscribe,
      getSnapshot,
      getServerSnapshot,
      setSearchFocused,
    }),
    [items, subscribe, getSnapshot, getServerSnapshot]
  );

  return <HeroShowcaseContext.Provider value={value}>{children}</HeroShowcaseContext.Provider>;
}

export function useOptionalHeroShowcase() {
  return useContext(HeroShowcaseContext);
}

export function useHeroShowcaseSnapshot(): HeroShowcaseSnapshot | null {
  const ctx = useContext(HeroShowcaseContext);
  const emptySubscribe = useCallback(() => () => {}, []);
  const emptySnapshot = useCallback(() => null, []);
  return useSyncExternalStore(
    ctx ? ctx.subscribe : emptySubscribe,
    ctx ? ctx.getSnapshot : emptySnapshot,
    ctx ? ctx.getServerSnapshot : emptySnapshot
  );
}
