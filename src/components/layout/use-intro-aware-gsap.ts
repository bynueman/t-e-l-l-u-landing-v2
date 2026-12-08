"use client";

import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

export function useIntroAwareGSAP(setup: () => void | (() => void), scope: RefObject<HTMLElement | null>) {
  useGSAP((context) => {
    if (!document.documentElement.dataset.telluIntro) return setup();

    const initialize = context.add("telluAfterIntro", setup);
    let frame = 0;
    let timer = 0;
    const afterReveal = () => {
      frame = requestAnimationFrame(() => {
        timer = window.setTimeout(() => initialize(), 0);
      });
    };
    document.addEventListener("tellu:intro-finished", afterReveal, { once: true });
    return () => {
      document.removeEventListener("tellu:intro-finished", afterReveal);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, { scope });
}
