"use client";

import Link from "next/link";
import { search as copy, searchLabels } from "@/i18n/dictionaries/id";
import { useRouter } from "next/navigation";
import { type FormEvent, type RefObject, useEffect, useRef, useState } from "react";
import {
  classifyIntentEcosystem,
  fallbackDestinations,
  matchSearch,
  shouldSubmitPrompt,
} from "@/lib/search-intents";
import { useSearchQuery } from "./search-provider";
import { Icon } from "@/components/ui/public-icon";
import { useHeroShowcaseSnapshot, useOptionalHeroShowcase } from "@/components/home/hero-showcase";

function HeroAnimatedPlaceholder({ active }: { active: boolean }) {
  const snapshot = useHeroShowcaseSnapshot();
  if (!active || !snapshot?.animatePlaceholder) return null;

  const isTypingQuery =
    snapshot.queryPhase === "query-type" || snapshot.queryPhase === "query-delete";
  const showText = snapshot.queryPreview.length > 0;
  const showCaret = isTypingQuery || snapshot.queryPhase === "query-gap";

  return (
    <span
      aria-hidden="true"
      className="prompt-placeholder-overlay"
      data-phase={snapshot.queryPhase}
      data-ecosystem={snapshot.ecosystem}
    >
      <span className="prompt-placeholder-prefix">{copy.placeholderPrefix} </span>
      {showText && <span className="prompt-placeholder-text">{snapshot.queryPreview}</span>}
      {showCaret && <i className="prompt-placeholder-caret" />}
    </span>
  );
}

export function SmartSearch({
  compact = false,
  inputRef,
  onNavigate,
}: {
  compact?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
  onNavigate?: () => void;
}) {
  const { query, setQuery } = useSearchQuery();
  const showcase = useOptionalHeroShowcase();
  const snapshot = useHeroShowcaseSnapshot();
  const router = useRouter();
  const composing = useRef(false);
  const heroInput = useRef<HTMLTextAreaElement>(null);
  const [focused, setFocused] = useState(false);
  const [choices, setChoices] = useState<{ label: string; href: string }[] | null>(null);
  const [message, setMessage] = useState("");
  const [accent, setAccent] = useState("");

  useEffect(() => {
    const field = heroInput.current;
    if (!field) return;
    field.style.height = "0px";
    field.style.height = `${Math.min(field.scrollHeight, 144)}px`;
  }, [query]);

  const detectedIntent = query ? classifyIntentEcosystem(query) : null;
  const currentAccent = accent || (detectedIntent ?? "");
  const showAnimatedPlaceholder =
    !compact && !focused && query.length === 0 && Boolean(snapshot?.animatePlaceholder);

  function changeQuery(value: string) {
    setQuery(value);
    setChoices(null);
    setMessage("");
    setAccent("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = matchSearch(query);
    if (result.kind === "empty") {
      setMessage(copy.empty);
      setChoices(null);
      return;
    }
    if (result.kind === "direct") {
      const href = result.choices[0].href;
      setMessage(copy.matched);
      setChoices(null);
      const matched = href.startsWith("/technology")
        ? "technology"
        : href.startsWith("/creative")
        ? "creative"
        : href.startsWith("/business")
        ? "business"
        : "";
      setAccent(matched);
      onNavigate?.();
      router.push(href);
      return;
    }
    setAccent("");
    setMessage(result.kind === "choices" ? copy.choices : copy.unknown);
    setChoices([...result.choices]);
  }

  return (
    <div
      className={compact ? "" : "prompt-wrap"}
      data-match={currentAccent || undefined}
      data-ecosystem-cue={!compact && !currentAccent ? snapshot?.ecosystem : undefined}
      data-expanded={(!compact && (query.includes("\n") || query.length > 90)) || undefined}
    >
      <form
        onSubmit={submit}
        role="search"
        data-animated-placeholder={showAnimatedPlaceholder ? "true" : undefined}
        className={
          compact
            ? "flex items-center gap-2 rounded-full border border-line bg-white p-1.5"
            : "prompt-panel"
        }
      >
        {compact ? (
          <>
            <label htmlFor="floating-search" className="sr-only">
              {copy.label}
            </label>
            <input
              ref={inputRef}
              id="floating-search"
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder={copy.placeholder}
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="button-primary shrink-0 !min-h-11 !px-4"
              aria-label={copy.submit}
            >
              <Icon name="search" />
            </button>
          </>
        ) : (
          <>
            <label htmlFor="hero-search" className="sr-only">
              {copy.label}
            </label>
            <div className="prompt-input-wrap">
              <textarea
                ref={heroInput}
                id="hero-search"
                rows={2}
                value={query}
                onFocus={() => {
                  setFocused(true);
                  showcase?.setSearchFocused(true);
                }}
                onBlur={() => {
                  setFocused(false);
                  showcase?.setSearchFocused(false);
                }}
                onChange={(event) => changeQuery(event.target.value)}
                onCompositionStart={() => {
                  composing.current = true;
                }}
                onCompositionEnd={() => {
                  composing.current = false;
                }}
                onKeyDown={(event) => {
                  if (
                    shouldSubmitPrompt({
                      key: event.key,
                      shiftKey: event.shiftKey,
                      isComposing: composing.current || event.nativeEvent.isComposing,
                      keyCode: event.nativeEvent.keyCode,
                    })
                  ) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder={copy.placeholder}
                className="prompt-input"
              />
              <HeroAnimatedPlaceholder active={!focused && query.length === 0} />
            </div>
            <span className="prompt-hint">
              <Icon name="enter" size={16} />
              {copy.hint}
            </span>
            <button type="submit" className="prompt-submit">
              <span>{copy.submit}</span>
              <Icon name="search" />
            </button>
          </>
        )}
      </form>
      {message && (
        <p role="status" className="mt-4 text-sm text-muted">
          {message}
        </p>
      )}
      {choices && (
        <div className="mt-3 flex flex-wrap gap-2">
          {choices.map((choice) => (
            <Link
              key={choice.href}
              href={choice.href}
              onClick={onNavigate}
              className={
                compact
                  ? "rounded-full border border-line bg-white px-3 py-2 text-sm font-semibold hover:border-foreground"
                  : "prompt-choice"
              }
            >
              {searchLabels[choice.href as keyof typeof searchLabels] ?? choice.label}
              <Icon name="arrow-right" />
            </Link>
          ))}
        </div>
      )}
      {compact && !choices && (
        <div className="mt-3 flex flex-wrap gap-2">
          {fallbackDestinations.map((destination) => (
            <Link
              key={destination.href}
              href={destination.href}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-background-subtle px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-white"
            >
              {destination.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
