"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import { useMotionPaused } from "@/components/home/home-motion";
import type { TechnologyProject } from "@/lib/technology-portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ProjectPreview = Pick<TechnologyProject, "id" | "name" | "image">;
type GalleryCopy = Record<"gallery" | "galleryKeyboard" | "galleryPause" | "galleryPlay", string>;

const previewSizes = "(max-width: 640px) min(72vw, 312px), (max-width: 1024px) clamp(240px, 31vw, 312px), min(30vw, 480px)";

export function TechnologyHeroGallery({
  projects,
  copy,
}: {
  projects: readonly ProjectPreview[];
  copy: GalleryCopy;
}) {
  const gallery = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const playhead = useRef({ value: 0 });
  const userPaused = useRef(false);
  const togglePlayback = useRef<() => void>(null);
  const [paused, setPaused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const globalMotionPaused = useMotionPaused();
  const count = projects.length;
  const slots = [...projects, ...projects, ...projects];
  const angleStep = 360 / slots.length;

  useGSAP(() => {
    const root = gallery.current!;
    const frame = viewport.current!;
    const track = stage.current!;
    const rotor = ring.current!;
    const panel = rotor.firstElementChild as HTMLElement;
    const indexFor = gsap.utils.wrap(0, count);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const position = playhead.current;
    let destination = 0;
    let visible = false;
    let playing = false;
    let tween: gsap.core.Tween | null = null;
    let drag: {
      id: number; x: number; y: number; start: number; step: number; moved: boolean;
      lastX: number; lastTime: number; velocity: number;
    } | null = null;

    function paint() {
      rotor.style.transform = `rotateY(${-position.value * angleStep}deg)`;
    }

    function tick(_time: number, milliseconds: number) {
      position.value += Math.min(50, milliseconds) / 4900;
      paint();
    }

    function syncPlayback() {
      const keyboardFocus = document.activeElement === root && root.matches(":focus-visible");
      const next = visible && !document.hidden && !reduced.matches && !globalMotionPaused &&
        !userPaused.current && !keyboardFocus && !drag && !tween;
      if (next === playing) return;
      playing = next;
      if (next) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    }

    togglePlayback.current = () => {
      userPaused.current = !userPaused.current;
      setPaused(userPaused.current);
      syncPlayback();
    };

    function go(target: number, announce: boolean) {
      tween?.kill();
      destination = target;
      if (announce) {
        setAnnouncement(projects[indexFor(target)].name);
      }
      if (reduced.matches || globalMotionPaused || Math.abs(target - position.value) < 0.001) {
        tween = null;
        position.value = target;
        paint();
      } else {
        tween = gsap.to(position, {
          value: target,
          duration: 0.45,
          ease: "power2.out",
          onUpdate: paint,
          onComplete() {
            tween = null;
            syncPlayback();
          },
        });
      }
      syncPlayback();
    }

    function keydown(event: KeyboardEvent) {
      if (event.target !== root || event.altKey || event.ctrlKey || event.metaKey ||
        (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      go((tween ? destination : Math.round(position.value)) + direction, true);
    }

    function pointerDown(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      if (event.pointerType === "mouse") event.preventDefault();
      tween?.kill();
      tween = null;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        start: position.value,
        step: panel.offsetWidth,
        moved: false,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
      };
      syncPlayback();
    }

    function pointerMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const distance = event.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(distance) < 7 || Math.abs(distance) <= Math.abs(event.clientY - drag.y)) return;
        drag.moved = true;
        frame.setPointerCapture(event.pointerId);
        frame.dataset.dragging = "true";
      }
      if (!reduced.matches) {
        const elapsed = event.timeStamp - drag.lastTime;
        if (elapsed > 0) drag.velocity = (event.clientX - drag.lastX) / elapsed;
        drag.lastX = event.clientX;
        drag.lastTime = event.timeStamp;
        position.value = drag.start - distance / drag.step;
        paint();
      }
    }

    function pointerEnd(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const { start, x, y, moved, lastTime, step, velocity } = drag;
      drag = null;
      delete frame.dataset.dragging;
      const distance = event.clientX - x;
      if (!moved && !reduced.matches && !globalMotionPaused && event.type === "pointerup" &&
        Math.hypot(distance, event.clientY - y) < 7) {
        togglePlayback.current?.();
        return;
      }
      let target = Math.round(position.value);
      if (moved && Math.abs(distance) >= 26 && event.type === "pointerup") {
        if (event.timeStamp - lastTime < 90 && !reduced.matches) {
          const momentum = gsap.utils.clamp(-0.5, 0.5, -velocity * 120 / step);
          target = Math.round(position.value + momentum);
        }
        const direction = -Math.sign(distance);
        const crossed = (target - Math.round(start)) * direction > 0;
        if (!crossed) target = Math.round(start) + direction;
      }
      go(target, moved);
    }

    function preferenceChange() {
      if (reduced.matches) go(tween ? destination : Math.round(position.value), false);
      syncPlayback();
    }

    function settleOffscreen() {
      if (tween) {
        tween.kill();
        tween = null;
        position.value = destination;
        paint();
      }
    }

    function visibilityChange() {
      if (document.hidden) settleOffscreen();
      syncPlayback();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) settleOffscreen();
      syncPlayback();
    });
    observer.observe(frame);
    const events = new AbortController();
    const options = { signal: events.signal };
    document.addEventListener("visibilitychange", visibilityChange, options);
    reduced.addEventListener("change", preferenceChange, options);
    root.addEventListener("keydown", keydown, options);
    root.addEventListener("focusin", syncPlayback, options);
    root.addEventListener("focusout", () => queueMicrotask(() => {
      if (!events.signal.aborted) syncPlayback();
    }), options);
    frame.addEventListener("pointerdown", pointerDown, options);
    frame.addEventListener("pointermove", pointerMove, options);
    window.addEventListener("pointerup", pointerEnd, options);
    window.addEventListener("pointercancel", pointerEnd, options);

    const media = gsap.matchMedia();
    if (!globalMotionPaused) {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(track, {
          y: -18,
          scale: 0.98,
          ease: "none",
          scrollTrigger: { trigger: root, start: "clamp(bottom 92%)", end: "bottom 34%", scrub: 0.6 },
        });
      });
    }

    paint();
    return () => {
      delete frame.dataset.dragging;
      gsap.ticker.remove(tick);
      togglePlayback.current = null;
      tween?.kill();
      media.revert();
      events.abort();
      observer.disconnect();
    };
  }, { scope: gallery, dependencies: [angleStep, count, globalMotionPaused, projects], revertOnUpdate: true });

  return (
    <div
      ref={gallery}
      className="tech-hero-gallery"
      role="region"
      tabIndex={0}
      aria-label={copy.gallery}
      aria-describedby="tech-hero-gallery-keyboard"
      aria-keyshortcuts="ArrowLeft ArrowRight"
    >
      <div
        ref={viewport}
        className="tech-hero-viewport"
        style={{ "--ring-step": `${angleStep}deg` } as CSSProperties}
        aria-hidden="true"
      >
        <div ref={stage} className="tech-hero-track">
          <div className="tech-hero-orbit">
            <div ref={ring} className="tech-hero-ring">
              {slots.map((preview, index) => (
                <div
                  key={`${preview.id}-${index}`}
                  className="tech-hero-preview"
                  style={{ "--panel-angle": `${index * angleStep}deg` } as CSSProperties}
                >
                  {(["front", "back"] as const).map((face) => (
                    <div key={face} className={`tech-hero-panel-face tech-hero-panel-${face}`}>
                      <Image
                        src={preview.image}
                        alt=""
                        fill
                        sizes={previewSizes}
                        loading={index === 0 && face === "front" ? "eager" : "lazy"}
                        fetchPriority={index === 0 && face === "front" ? "high" : undefined}
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <span id="tech-hero-gallery-keyboard" className="sr-only">{copy.galleryKeyboard}</span>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</span>
      <button className="tech-hero-motion" type="button" onClick={() => togglePlayback.current?.()}>
        {paused ? copy.galleryPlay : copy.galleryPause}
      </button>
    </div>
  );
}
