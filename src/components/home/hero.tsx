import { hero as copy } from "@/i18n/dictionaries/id";
import { SmartSearch } from "@/components/search/smart-search";
import { TelluFloatingAccent, type OrnamentTone } from "@/components/layout/tellu-floating-accent";
import { HeroPixelGrid } from "./hero-pixel-grid";
import { TypingHeadline } from "./typing-headline";
import { HeroShowcaseProvider } from "./hero-showcase";
import type { HeroShowcaseItem } from "@/lib/hero-typing";

const heroHeadlines = [copy.title, ...copy.typingTitles] as const;

const heroShowcaseItems: readonly HeroShowcaseItem[] = heroHeadlines.map((headline, index) => {
  const [query, ecosystem] = copy.typingShowcase[index] ?? ["", "neutral"];
  return { headline, query, ecosystem };
});

const heroOrnaments: readonly {
  className: string;
  tone: OrnamentTone;
  rotation: number;
  scale: number;
  idleOpacity: number;
}[] = [
  { className: "hero-ornament ornament-one", tone: "charcoal", rotation: -24, scale: 1, idleOpacity: 0.2 },
  { className: "hero-ornament ornament-two", tone: "muted", rotation: 38, scale: 1.06, idleOpacity: 0.17 },
  { className: "hero-ornament ornament-three", tone: "subtle", rotation: 114, scale: 0.92, idleOpacity: 0.16 },
  { className: "hero-ornament ornament-four", tone: "charcoal", rotation: -52, scale: 0.96, idleOpacity: 0.18 },
  { className: "hero-ornament ornament-five", tone: "subtle", rotation: 156, scale: 0.88, idleOpacity: 0.14 },
];

export function Hero() {
  return (
    <section id="hero" aria-label={copy.label} className="hero-section">
      <HeroPixelGrid />
      <div aria-hidden="true" className="hero-ornaments">
        {heroOrnaments.map((ornament) => (
          <TelluFloatingAccent
            key={ornament.className}
            tone={ornament.tone}
            rotation={ornament.rotation}
            scale={ornament.scale}
            idleOpacity={ornament.idleOpacity}
            className={ornament.className}
          />
        ))}
      </div>
      <div className="page-container hero-content">
        <HeroShowcaseProvider items={heroShowcaseItems}>
          <TypingHeadline messages={heroHeadlines} />
          <p className="hero-copy">{copy.description}</p>
          <div className="hero-search-zone">
            <SmartSearch />
          </div>
        </HeroShowcaseProvider>
      </div>
    </section>
  );
}
