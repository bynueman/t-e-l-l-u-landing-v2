"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ecosystemIcons, Icon, type IconName } from "@/components/ui/public-icon";
import { portfolio } from "@/i18n/dictionaries/id";
import { technologyProjects } from "@/lib/technology-portfolio";
import "./nav-work-menu.css";

const copy = portfolio.navigation;
const explorerHref = "/technology#selected-work";

type PortfolioEcosystem = {
  id: keyof typeof ecosystemIcons;
  name: string;
  href: string;
  link: string;
  categories: readonly { title: string; description: string; icon: IconName; href: string }[];
  featured: readonly { name: string; category: string; image: string; href: string }[];
} & (
  | { status: "available" }
  | { status: "coming-soon"; description: string }
);

const ecosystems: readonly PortfolioEcosystem[] = [
  {
    id: "technology",
    name: "Technology",
    status: "available",
    href: explorerHref,
    link: copy.all,
    categories: [
      { ...copy.categories.companyProfile, icon: "browser", href: explorerHref },
      { ...copy.categories.ecommerce, icon: "cart", href: "/technology#capabilities" },
      { ...copy.categories.webApp, icon: "app", href: "/technology#capabilities" },
      { ...copy.categories.revamp, icon: "refresh", href: "/technology#packages" },
    ],
    featured: ["uniprime", "yuk-education"].flatMap((id) => {
      const project = technologyProjects.find((item) => item.id === id);
      return project ? [{ ...project, href: `/technology?project=${project.id}#selected-work` }] : [];
    }),
  },
  {
    id: "creative",
    name: "Creative",
    status: "coming-soon",
    href: "/creative",
    ...copy.creative,
    categories: [],
    featured: [],
  },
  {
    id: "business",
    name: "Business",
    status: "coming-soon",
    href: "/business",
    ...copy.business,
    categories: [],
    featured: [],
  },
];

export function NavWorkMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      id="work-dropdown"
      className="portfolio-dropdown absolute left-1/2 top-full z-50 w-[440px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
      data-open={open}
      inert={!open}
    >
      <PortfolioMenu mobile={false} onClose={onClose} />
    </div>
  );
}

export function PortfolioMenu({ mobile, onClose }: { mobile: boolean; onClose: () => void }) {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = ecosystems[activeIndex];

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex;
    switch (event.key) {
      case "ArrowLeft": nextIndex = (index - 1 + ecosystems.length) % ecosystems.length; break;
      case "ArrowRight": nextIndex = (index + 1) % ecosystems.length; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = ecosystems.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div
      className={`portfolio-menu ${mobile ? "portfolio-menu--mobile" : "portfolio-menu--desktop"}`}
    >
      <p id={`${id}-label`} className="text-sm font-semibold text-foreground">{copy.title}</p>
      <div
        role="tablist"
        aria-labelledby={`${id}-label`}
        className={`portfolio-menu-tabs ecosystem-${active.id}`}
        style={{ "--portfolio-tab-offset": `${activeIndex * 100}%` } as CSSProperties}
      >
        {ecosystems.map((ecosystem, index) => (
          <button
            key={ecosystem.id}
            ref={(button) => { tabs.current[index] = button; }}
            type="button"
            role="tab"
            id={`${id}-tab-${ecosystem.id}`}
            aria-controls={`${id}-panel-${ecosystem.id}`}
            aria-selected={index === activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            className={`portfolio-menu-tab portfolio-menu-${ecosystem.id}`}
          >
            <Icon name={ecosystemIcons[ecosystem.id]} size={18} />
            <span>{ecosystem.name}</span>
          </button>
        ))}
      </div>
      <div className="portfolio-menu-panels" data-status={active.status}>
        {ecosystems.map((ecosystem, index) => (
          <div
            key={ecosystem.id}
            id={`${id}-panel-${ecosystem.id}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${ecosystem.id}`}
            hidden={index !== activeIndex}
            inert={index !== activeIndex}
            className={`portfolio-menu-panel portfolio-menu-${ecosystem.id}`}
          >
            {ecosystem.status === "coming-soon" ? (
              <div className="portfolio-menu-availability">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">{ecosystem.name}</h2>
                <p className="mt-1 text-sm font-semibold text-foreground">{copy.comingSoon}</p>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted">{ecosystem.description}</p>
                <Link href={ecosystem.href} onClick={onClose} className="portfolio-menu-link mt-3">
                  {ecosystem.link}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            ) : (
              <>
                <div className="portfolio-menu-categories">
                  {ecosystem.categories.map((category) => (
                    <Link key={category.title} href={category.href} onClick={onClose} className="portfolio-menu-category">
                      <Icon name={category.icon} size={16} className="mt-0.5 shrink-0" />
                      <span>
                        <span className="block text-xs font-semibold text-foreground">{category.title}</span>
                        <span className="mt-0.5 block text-[11px] text-muted">{category.description}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                {ecosystem.featured.length > 0 && (
                  <div className="mt-2.5 border-t border-line pt-2.5">
                    <p className="mb-2 text-xs font-semibold text-muted">{copy.featured}</p>
                    <div className="portfolio-menu-projects">
                      {ecosystem.featured.map((project) => (
                        <Link key={project.href} href={project.href} onClick={onClose} className="portfolio-menu-project">
                          <span className="portfolio-menu-preview">
                            <Image
                              src={project.image}
                              alt=""
                              fill
                              sizes={mobile ? "56px" : "200px"}
                              className="object-cover object-top"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-foreground">{project.name}</span>
                            <span className="block text-[11px] text-muted">{project.category}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                <Link href={ecosystem.href} onClick={onClose} className="portfolio-menu-link mt-2.5">
                  {ecosystem.link}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
