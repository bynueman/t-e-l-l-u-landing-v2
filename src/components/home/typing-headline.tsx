"use client";

import { useHeroShowcaseSnapshot } from "./hero-showcase";

export function TypingHeadline({ messages }: { messages: readonly string[] }) {
  const snapshot = useHeroShowcaseSnapshot();

  const visibleText = snapshot ? snapshot.headlineVisible : messages[0];
  const tailText = snapshot ? snapshot.headlineTail : "";
  const isHeadlineAnimating =
    snapshot?.headlinePhase === "headline-type" ||
    snapshot?.headlinePhase === "headline-delete" ||
    snapshot?.headlinePhase === "headline-gap";
  const visualPhase = isHeadlineAnimating
    ? snapshot.headlinePhase.replace("headline-", "")
    : "hold";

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
        <span className="typing-visual" aria-hidden="true">
          <span className="typing-value">{visibleText}</span>
          <i className="typing-caret" />
          <span className="typing-tail">{tailText}</span>
        </span>
      </h1>
    </div>
  );
}
