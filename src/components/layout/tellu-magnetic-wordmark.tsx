"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIntroAwareGSAP } from "./use-intro-aware-gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const letters = [
  ["T", "footer-technology"],
  ["E", "footer-technology"],
  ["L", "footer-creative"],
  ["L", "footer-creative"],
  ["U", "footer-business"],
] as const;

export function TelluMagneticWordmark() {
  const container = useRef<HTMLDivElement>(null);

  useIntroAwareGSAP(() => {
    const root = container.current;
    if (!root) return;

    const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-letter-slot]"));
    const glyphs = Array.from(root.querySelectorAll<HTMLElement>("[data-letter-glyph]"));
    const tints = Array.from(root.querySelectorAll<HTMLElement>("[data-letter-tint]"));
    const media = gsap.matchMedia();

    // Animate the outer slots so the entrance and pointer can move independently.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(slots, {
        yPercent: (index) => [5, 7, 9, 7, 5][index],
        rotation: (index) => [-2, -1, 0, 1, 2][index],
        opacity: 0.2,
        ease: "power3.out",
        duration: 0.7,
        stagger: 0.065,
        scrollTrigger: { trigger: root, start: "clamp(top 97%)", once: true },
      });
    });

    media.add("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const easing = { duration: 0.42, ease: "power3.out" };
      const setters = glyphs.map((glyph, index) => ({
        x: gsap.quickTo(glyph, "x", easing),
        y: gsap.quickTo(glyph, "y", easing),
        rotation: gsap.quickTo(glyph, "rotation", easing),
        tint: gsap.quickTo(tints[index], "opacity", easing),
      }));
      let drag: { index: number; pointerId: number; x: number; y: number } | null = null;

      const reset = () => {
        setters.forEach(({ x, y, rotation, tint }) => {
          x(0);
          y(0);
          rotation(0);
          tint(0);
        });
      };

      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;

        const activeDrag = drag;
        if (activeDrag && event.pointerId === activeDrag.pointerId) {
          const dx = gsap.utils.clamp(-24, 24, (event.clientX - activeDrag.x) * 0.38);
          const dy = gsap.utils.clamp(-24, 24, (event.clientY - activeDrag.y) * 0.38);
          setters.forEach(({ x, y, rotation, tint }, index) => {
            const distance = Math.abs(index - activeDrag.index);
            const pull = [1, 0.25, 0.08][distance] ?? 0;
            x(dx * pull);
            y(dy * pull);
            rotation(dx * 0.14 * pull);
            tint(pull);
          });
          return;
        }

        slots.forEach((slot, index) => {
          const rect = slot.getBoundingClientRect();
          const dx = event.clientX - rect.left - rect.width / 2;
          const dy = event.clientY - rect.top - rect.height / 2;
          const radius = Math.max(70, rect.width * 0.94);
          const distance = Math.min(1, Math.hypot(dx, dy) / radius);
          const pull = (1 - distance) ** 1.5;
          const { x, y, rotation, tint } = setters[index];
          x(dx * 0.23 * pull);
          y((dy * 0.14 - 14) * pull);
          rotation(4 * dx / radius * pull);
          tint(pull);
        });
      };

      const startDrag = (event: PointerEvent) => {
        if (event.pointerType === "touch" || event.button !== 0 || drag) return;
        const index = glyphs.findIndex((glyph) => glyph.contains(event.target as Node));
        if (index === -1) return;
        drag = { index, pointerId: event.pointerId, x: event.clientX, y: event.clientY };
        root.setPointerCapture(event.pointerId);
      };

      const endDrag = (event: PointerEvent) => {
        if (drag?.pointerId !== event.pointerId) return;
        drag = null;
        reset();
      };
      const leave = () => { if (!drag) reset(); };

      root.addEventListener("pointerdown", startDrag);
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", leave);
      root.addEventListener("lostpointercapture", endDrag);
      return () => {
        root.removeEventListener("pointerdown", startDrag);
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", leave);
        root.removeEventListener("lostpointercapture", endDrag);
        if (drag && root.hasPointerCapture(drag.pointerId)) root.releasePointerCapture(drag.pointerId);
      };
    });

    return () => media.revert();
  }, container);

  return (
    <div ref={container} className="footer-wordmark" aria-hidden="true">
      <div className="footer-letters">
        {letters.map(([letter, color], index) => (
          <span key={index} data-letter-slot className="footer-letter-slot">
            <span data-letter-glyph className={`footer-letter ${color}`}>
              {letter}
              <span data-letter-tint className="footer-letter-tint">{letter}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
