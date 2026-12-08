"use client";

import { useHeroShowcaseSnapshot } from "./hero-showcase";

export function TypingHeadline({ messages }: { messages: readonly string[] }) {
  const snapshot = useHeroShowcaseSnapshot();
  const message = messages[snapshot?.index ?? 0];
  const visibleLength = snapshot?.headlineVisible.length ?? message.length;
  const isHeadlineAnimating =
    snapshot?.headlinePhase === "headline-type" ||
    snapshot?.headlinePhase === "headline-delete" ||
    snapshot?.headlinePhase === "headline-gap";
  const visualPhase = isHeadlineAnimating
    ? snapshot.headlinePhase.replace("headline-", "")
    : "hold";
  const showCaret = isHeadlineAnimating && !snapshot?.paused;

  return (
    <div
      className="hero-heading"
      data-ready={snapshot?.ready ? "true" : "false"}
      data-paused={snapshot?.paused ? "true" : "false"}
      data-phase={visualPhase}
      data-ecosystem={snapshot?.ecosystem ?? "neutral"}
    >
      <h1 id="hero-heading" className="hero-title display typing-heading" aria-label={messages[0]}>
        {messages.map((message) => (
          <span key={message} className="typing-measure" aria-hidden="true">
            {message}
          </span>
        ))}
        <span key={message} className="typing-visual" aria-hidden="true">
          {message.split("").map((letter, index) => (
            <span
              key={index}
              className={index < visibleLength ? undefined : "typing-tail"}
              data-typing-caret={showCaret && index === Math.max(0, visibleLength - 1)
                ? visibleLength === 0 ? "before" : "after"
                : undefined}
            >
              {letter}
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}
