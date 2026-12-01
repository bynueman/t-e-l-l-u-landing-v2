export type TypingState = { index: number; length: number; phase: "hold" | "delete" | "gap" | "type" };
export const typingTiming = { hold: 3000, delete: 20, gap: 80, type: 55 } as const;

export function nextTypingState(state: TypingState, messages: readonly string[]): TypingState {
  if (state.phase === "hold") return { ...state, phase: "delete" };
  if (state.phase === "delete") {
    const length = Math.max(0, state.length - 1);
    return { ...state, length, phase: length ? "delete" : "gap" };
  }
  if (state.phase === "gap") return { index: (state.index + 1) % messages.length, length: 0, phase: "type" };
  const length = Math.min(messages[state.index].length, state.length + 1);
  return { ...state, length, phase: length === messages[state.index].length ? "hold" : "type" };
}

export type HeroEcosystem = "neutral" | "technology" | "creative" | "business";

export type HeroShowcaseItem = {
  headline: string;
  query: string;
  ecosystem: HeroEcosystem;
};

export type HeroShowcasePhase =
  | "headline-delete"
  | "headline-gap"
  | "headline-type"
  | "query-gap"
  | "query-type"
  | "hold"
  | "query-delete";

export type HeroShowcaseState = {
  index: number;
  headlineLength: number;
  queryLength: number;
  phase: HeroShowcasePhase;
};

export const heroShowcaseTiming: Record<HeroShowcasePhase, number> = {
  "headline-delete": 18,
  "headline-gap": 80,
  "headline-type": 44,
  "query-gap": 240,
  "query-type": 32,
  hold: 2400,
  "query-delete": 12,
};

export function createInitialHeroShowcaseState(items: readonly HeroShowcaseItem[]): HeroShowcaseState {
  return {
    index: 0,
    headlineLength: items[0]?.headline.length ?? 0,
    queryLength: 0,
    phase: "query-gap",
  };
}

export function nextHeroShowcaseState(
  state: HeroShowcaseState,
  items: readonly HeroShowcaseItem[]
): HeroShowcaseState {
  if (!items.length) return state;
  const current = items[state.index] ?? items[0];

  switch (state.phase) {
    case "query-gap":
      return {
        ...state,
        queryLength: 0,
        phase: current.query.length > 0 ? "query-type" : "hold",
      };
    case "query-type": {
      const queryLength = Math.min(current.query.length, state.queryLength + 1);
      return {
        ...state,
        queryLength,
        phase: queryLength === current.query.length ? "hold" : "query-type",
      };
    }
    case "hold":
      return {
        ...state,
        phase: state.queryLength > 0 ? "query-delete" : "headline-delete",
      };
    case "query-delete": {
      const queryLength = Math.max(0, state.queryLength - 1);
      return {
        ...state,
        queryLength,
        phase: queryLength > 0 ? "query-delete" : "headline-delete",
      };
    }
    case "headline-delete": {
      const headlineLength = Math.max(0, state.headlineLength - 1);
      return {
        ...state,
        headlineLength,
        phase: headlineLength > 0 ? "headline-delete" : "headline-gap",
      };
    }
    case "headline-gap": {
      const nextIndex = (state.index + 1) % items.length;
      return {
        index: nextIndex,
        headlineLength: 0,
        queryLength: 0,
        phase: "headline-type",
      };
    }
    case "headline-type": {
      const headlineLength = Math.min(current.headline.length, state.headlineLength + 1);
      return {
        ...state,
        headlineLength,
        phase: headlineLength === current.headline.length ? "query-gap" : "headline-type",
      };
    }
  }
}
