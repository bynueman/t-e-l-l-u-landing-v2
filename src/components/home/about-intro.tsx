import Image from "next/image";
import Link from "next/link";
import { home as copy } from "@/i18n/dictionaries/id";
import { IconBadge, type IconName, type IconTone } from "@/components/ui/public-icon";
import { TelluFloatingAccent } from "@/components/layout/tellu-floating-accent";

export function AboutIntro({ id = "tentang" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby="about-heading" className="home-intro">
      <div aria-hidden="true" className="about-bridge">
        <div className="about-crest">
          <svg
            className="about-crest-svg"
            viewBox="0 0 320 64"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 66 L0 63.5 C66 63.5 98 4.5 160 4.5 C222 4.5 254 63.5 320 63.5 L320 66 Z"
              fill="var(--background)"
            />
            <path
              d="M0 63.5 C66 63.5 98 4.5 160 4.5 C222 4.5 254 63.5 320 63.5"
              stroke="var(--line)"
              strokeWidth="1"
            />
          </svg>
          <div className="about-emblem-seat">
            <Image
              src="/brand/tellu-logo.png"
              alt=""
              width={629}
              height={589}
              sizes="52px"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="page-container about-inner">
        <TelluFloatingAccent
          tone="subtle"
          rotation={-22}
          scale={0.94}
          idleOpacity={0.14}
          className="about-ornament-left"
        />
        <TelluFloatingAccent
          tone="muted"
          rotation={36}
          scale={1.06}
          idleOpacity={0.12}
          className="about-ornament-right"
        />

        <div className="about-header">
          <h2 id="about-heading" className="display">
            {copy.aboutTitle}
          </h2>
          <p className="intro-copy">
            <strong className="font-semibold text-foreground">{copy.aboutEntityPrefix}</strong>{" "}
            {copy.aboutText}
          </p>
        </div>

        <div className="about-highlights">
          {copy.aboutHighlights.map(([title, subtitle, icon, tone]) => {
            const href =
              tone === "technology"
                ? "/technology"
                : tone === "creative"
                ? "/creative"
                : tone === "business"
                ? "/business"
                : undefined;
            const content = (
              <>
                <IconBadge name={icon as IconName} tone={tone as IconTone} />
                <span className="about-highlight-text">
                  <span className="about-highlight-title">{title}</span>
                  <span className="about-highlight-sub">{subtitle}</span>
                </span>
              </>
            );

            return href ? (
              <Link
                key={title}
                href={href}
                className="about-highlight-item is-link"
                data-ecosystem={tone}
              >
                {content}
              </Link>
            ) : (
              <div key={title} className="about-highlight-item">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
