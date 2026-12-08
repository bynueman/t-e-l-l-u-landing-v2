"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useIntroAwareGSAP } from "@/components/layout/use-intro-aware-gsap";
import { home as copy } from "@/i18n/dictionaries/id";
import { ecosystemIcons, Icon } from "@/components/ui/public-icon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ECOSYSTEM_BG = ["#f8a14c", "#b3dd2a", "#6956dc"] as const;
const ECOSYSTEM_GLOW = ["#ffbe73", "#cef056", "#8474ef"] as const;

export function ServicesScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const backdropMarkRef = useRef<HTMLSpanElement>(null);

  useIntroAwareGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const slides = gsap.utils.toArray<HTMLElement>(".services-slide", section);
      const markers = gsap.utils.toArray<HTMLElement>(".services-step-marker", section);
      const leftPills = gsap.utils.toArray<HTMLElement>(".services-left-pill", section);
      const bar = progressBarRef.current;
      const backdropMark = backdropMarkRef.current;
      if (slides.length < 3) return;

      const applyActiveMeta = (index: number, inkMode: "light" | "dark") => {
        section.dataset.activeIndex = String(index);
        section.dataset.inkMode = inkMode;
        markers.forEach((marker, idx) => {
          marker.dataset.active = idx === index ? "true" : "false";
        });
        leftPills.forEach((pill, idx) => {
          pill.dataset.active = idx === index ? "true" : "false";
        });
      };

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          applyActiveMeta(0, "light");
          gsap.set(section, {
            "--showcase-bg": ECOSYSTEM_BG[0],
            "--showcase-glow": ECOSYSTEM_GLOW[0],
          });
          gsap.set(slides[0], {
            yPercent: 0,
            autoAlpha: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            pointerEvents: "auto",
          });
          gsap.set([slides[1], slides[2]], {
            yPercent: 34,
            autoAlpha: 0,
            clipPath: "inset(14% 0% 0% 0%)",
            pointerEvents: "none",
          });

          const medallions = slides.map((s) => s.querySelector<HTMLElement>(".services-step-icon"));
          const ctaWraps = slides.map((s) => s.querySelector<HTMLElement>(".services-cta-wrap"));
          if (medallions[0]) gsap.set(medallions[0], { scale: 1, rotation: 0 });
          if (medallions[1]) gsap.set(medallions[1], { scale: 0.82, rotation: -16 });
          if (medallions[2]) gsap.set(medallions[2], { scale: 0.82, rotation: -16 });
          if (ctaWraps[0]) gsap.set(ctaWraps[0], { y: 0, opacity: 1 });
          if (ctaWraps[1]) gsap.set(ctaWraps[1], { y: 14, opacity: 0.2 });
          if (ctaWraps[2]) gsap.set(ctaWraps[2], { y: 14, opacity: 0.2 });

          if (backdropMark) {
            gsap.set(backdropMark, { rotation: 0, scale: 0.96, y: 12 });
          }
          if (bar) {
            gsap.set(bar, { scaleY: 1 / 3, transformOrigin: "top center" });
          }

          const syncScrollMeta = (progress: number) => {
            const activeIndex = progress < 0.3 ? 0 : progress < 0.72 ? 1 : 2;
            const inkMode = progress >= 0.72 ? "dark" : "light";
            applyActiveMeta(activeIndex, inkMode);
            slides.forEach((slide, idx) => {
              slide.setAttribute("aria-hidden", idx === activeIndex ? "false" : "true");
              const link = slide.querySelector<HTMLAnchorElement>(".services-cta-link");
              if (link) {
                link.tabIndex = idx === activeIndex ? 0 : -1;
              }
            });
          };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => syncScrollMeta(self.progress),
              onRefresh: (self) => syncScrollMeta(self.progress),
            },
          });

          // 0.00 -> 0.16: hold Technology (01)
          tl.to({}, { duration: 0.16 }, 0);

          // 0.16 -> 0.42: Technology (01) -> Creative (02)
          tl.to(
            section,
            {
              "--showcase-bg": ECOSYSTEM_BG[1],
              "--showcase-glow": ECOSYSTEM_GLOW[1],
              duration: 0.26,
              ease: "none",
            },
            0.16
          )
            .to(
              slides[0],
              {
                yPercent: -30,
                autoAlpha: 0,
                clipPath: "inset(0% 0% 16% 0%)",
                pointerEvents: "none",
                duration: 0.15,
                ease: "power2.in",
              },
              0.16
            )
            .fromTo(
              slides[1],
              { yPercent: 34, autoAlpha: 0, clipPath: "inset(14% 0% 0% 0%)", pointerEvents: "none" },
              {
                yPercent: 0,
                autoAlpha: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                pointerEvents: "auto",
                duration: 0.16,
                ease: "power2.out",
              },
              0.26
            );

          if (medallions[1]) {
            tl.to(medallions[1], { scale: 1, rotation: 0, duration: 0.16, ease: "power2.out" }, 0.27);
          }
          if (ctaWraps[1]) {
            tl.to(ctaWraps[1], { y: 0, opacity: 1, duration: 0.14, ease: "power2.out" }, 0.29);
          }
          if (backdropMark) {
            tl.to(backdropMark, { rotation: 120, scale: 1.04, y: 0, duration: 0.26, ease: "power1.inOut" }, 0.16);
          }
          if (bar) {
            tl.to(bar, { scaleY: 2 / 3, duration: 0.26, ease: "none" }, 0.16);
          }

          // 0.42 -> 0.60: hold Creative (02)
          tl.to({}, { duration: 0.18 }, 0.42);

          // 0.60 -> 0.86: Creative (02) -> Business (03)
          tl.to(
            section,
            {
              "--showcase-bg": ECOSYSTEM_BG[2],
              "--showcase-glow": ECOSYSTEM_GLOW[2],
              duration: 0.26,
              ease: "none",
            },
            0.6
          )
            .to(
              slides[1],
              {
                yPercent: -30,
                autoAlpha: 0,
                clipPath: "inset(0% 0% 16% 0%)",
                pointerEvents: "none",
                duration: 0.15,
                ease: "power2.in",
              },
              0.6
            )
            .fromTo(
              slides[2],
              { yPercent: 34, autoAlpha: 0, clipPath: "inset(14% 0% 0% 0%)", pointerEvents: "none" },
              {
                yPercent: 0,
                autoAlpha: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                pointerEvents: "auto",
                duration: 0.16,
                ease: "power2.out",
              },
              0.7
            );

          if (medallions[2]) {
            tl.to(medallions[2], { scale: 1, rotation: 0, duration: 0.16, ease: "power2.out" }, 0.71);
          }
          if (ctaWraps[2]) {
            tl.to(ctaWraps[2], { y: 0, opacity: 1, duration: 0.14, ease: "power2.out" }, 0.73);
          }
          if (backdropMark) {
            tl.to(backdropMark, { rotation: 240, scale: 0.98, y: -12, duration: 0.26, ease: "power1.inOut" }, 0.6);
          }
          if (bar) {
            tl.to(bar, { scaleY: 1, duration: 0.26, ease: "none" }, 0.6);
          }

          // 0.86 -> 1.00: hold Business (03) before unpin
          tl.to({}, { duration: 0.14 }, 0.86);

          return () => {
            slides.forEach((slide) => {
              slide.removeAttribute("aria-hidden");
              const link = slide.querySelector<HTMLAnchorElement>(".services-cta-link");
              if (link) link.removeAttribute("tabindex");
            });
          };
        }
      );

      media.add(
        "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
        () => {
          applyActiveMeta(0, "light");
          gsap.set(section, {
            "--showcase-bg": ECOSYSTEM_BG[0],
            "--showcase-glow": ECOSYSTEM_GLOW[0],
          });

          const activateMobileState = (index: number) => {
            applyActiveMeta(index, index === 2 ? "dark" : "light");
            gsap.to(section, {
              "--showcase-bg": ECOSYSTEM_BG[index],
              "--showcase-glow": ECOSYSTEM_GLOW[index],
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
            });
            if (backdropMark) {
              gsap.to(backdropMark, {
                rotation: index * 120,
                duration: 0.6,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          };

          slides.forEach((slide, index) => {
            gsap.fromTo(
              slide,
              { y: 18, opacity: 0.25 },
              {
                y: 0,
                opacity: 1,
                clearProps: "transform,opacity",
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 88%",
                  once: true,
                },
              }
            );

            ScrollTrigger.create({
              trigger: slide,
              start: "top 60%",
              end: "bottom 42%",
              onEnter: () => activateMobileState(index),
              onEnterBack: () => activateMobileState(index),
            });
          });
        }
      );

      media.add("(prefers-reduced-motion: reduce)", () => {
        section.dataset.reducedMotion = "true";
        applyActiveMeta(0, "light");
        return () => {
          delete section.dataset.reducedMotion;
        };
      });

      return () => media.revert();
    },
    sectionRef
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="services-showcase"
      data-active-index="0"
      data-ink-mode="light"
    >
      <div aria-hidden="true" className="services-backdrop">
        <span className="services-backdrop-glow" />
        <span ref={backdropMarkRef} className="services-backdrop-mark" />
      </div>

      <div className="page-container services-layout">
        <div className="services-left">
          <h2 id="services-heading" className="display services-headline">
            {copy.servicesTitle}
          </h2>
          <div aria-hidden="true" className="services-left-steps">
            {copy.servicesShowcase.map(([number, title, , , , key], idx) => (
              <span
                key={key}
                className="services-left-pill"
                data-active={idx === 0 ? "true" : "false"}
              >
                <span className="services-left-pill-num">{number}</span>
                <span>{title}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="services-right">
          <div className="services-stage">
            {copy.servicesShowcase.map(([number, title, description, cta, href, key]) => (
              <article key={key} className="services-slide" data-service={key}>
                <div className="services-slide-top">
                  <span className="services-step-number">{number}</span>
                  <span className="services-step-rule" aria-hidden="true" />
                  <span className="services-step-icon" aria-hidden="true">
                    <Icon name={ecosystemIcons[key]} size={32} weight="duotone" />
                  </span>
                </div>

                <h3 className="display services-item-title">{title}</h3>
                <p className="services-item-desc">{description}</p>

                <div className="services-cta-wrap">
                  <Link href={href} className="services-cta-link" aria-label={cta}>
                    <span className="services-circle-cta" aria-hidden="true">
                      <Icon name="arrow-up-right" size={24} />
                    </span>
                    <span className="services-cta-label">{cta}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div aria-hidden="true" className="services-progress">
            <div className="services-progress-track">
              <span ref={progressBarRef} className="services-progress-fill" />
            </div>
            <div className="services-progress-steps">
              {copy.servicesShowcase.map(([number, , , , , key], idx) => (
                <span
                  key={key}
                  className="services-step-marker"
                  data-active={idx === 0 ? "true" : "false"}
                >
                  {number}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
