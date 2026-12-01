import { Icon } from "@/components/ui/public-icon";
import type { technology } from "@/i18n/dictionaries/id";
import { technologyProjects } from "@/lib/technology-portfolio";
import { TechnologyHeroGallery } from "./technology-hero-gallery";

const capabilityIcons = ["palette", "code", "refresh", "search", "globe", "wrench"] as const;
const previews = technologyProjects.map(({ id, name, image }) => ({ id, name, image }));

type HeroCopy = { [Key in keyof typeof technology.hero]: Key extends "capabilities" ? readonly string[] : string };

export function TechnologyHero({ copy }: { copy: HeroCopy }) {
  return (
    <section className="tech-hero" aria-labelledby="tech-hero-heading">
      <div className="tech-hero-content page-container">
        <h1 id="tech-hero-heading" className="display tech-hero-title">{copy.title}</h1>
        <p className="tech-hero-description">{copy.description}</p>

        <ul className="tech-hero-capabilities" role="list">
          {capabilityIcons.map((icon, index) => (
            <li key={icon}>
              <Icon name={icon} size={16} />
              {copy.capabilities[index]}
            </li>
          ))}
        </ul>

        <div className="tech-hero-actions">
          <a href="#tech-contact" className="button-primary">
            {copy.consultation}
            <Icon name="arrow-right" size={16} />
          </a>
          <a href="#estimator" className="tech-hero-text-link">
            {copy.estimator}
            <Icon name="calculator" size={16} />
          </a>
        </div>
      </div>

      <TechnologyHeroGallery projects={previews} copy={copy} />
    </section>
  );
}
