"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/public-icon";
import { SocialGlyph } from "@/components/ui/social-glyph";
import { legalConfig } from "@/config/legal";
import { contactConfig } from "@/config/site";
import { footer as copy, shared } from "@/i18n/dictionaries/id";
import { TelluMagneticWordmark } from "./tellu-magnetic-wordmark";
import "./site-footer.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const consultationUrl = contactConfig.whatsapp.getDirectUrl(contactConfig.whatsapp.defaultMessage);
const navigation = [
  [shared.home, "/"],
  [shared.work, "/technology#selected-work"],
  [shared.blog, "/blog"],
  [shared.about, "/#tentang"],
] as const;

const divisions = [
  ["Technology", "/technology", "footer-technology"],
  ["Creative", "/creative", "footer-creative"],
  ["Business", "/business", "footer-business"],
] as const;

export function SiteFooter() {
  const pathname = usePathname();
  const footer = useRef<HTMLElement>(null);
  const background = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const ctaPill = useRef<HTMLSpanElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | null>(null);

  useGSAP(() => {
    const root = footer.current;
    const surface = background.current;
    const link = cta.current;
    const pill = ctaPill.current;
    if (!root || !surface || !link || !pill) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "clamp(top 84%)",
          end: "clamp(top 32%)",
          scrub: 0.55,
          // Measure after sections above the footer have restored their pin spacing.
          refreshPriority: -1,
          onRefresh: () => surface.toggleAttribute("data-no-scroll", ScrollTrigger.maxScroll(window) === 0),
        },
      });
      reveal.fromTo(surface, { "--footer-entry": 1 }, { "--footer-entry": 0 }, 0);
      return () => surface.removeAttribute("data-no-scroll");
    });

    media.add("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const x = gsap.quickTo(pill, "x", { duration: 0.3, ease: "power2.out" });
      const y = gsap.quickTo(pill, "y", { duration: 0.3, ease: "power2.out" });
      const moveCta = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = link.getBoundingClientRect();
        x(gsap.utils.clamp(-6, 6, (event.clientX - rect.left - rect.width / 2) * 0.12));
        y((event.clientY - rect.top - rect.height / 2) * 0.16);
      };
      const resetCta = () => {
        x(0);
        y(0);
      };
      const moveGrid = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        surface.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        surface.style.setProperty("--pointer-light", "1");
      };
      const clearGrid = () => surface.style.removeProperty("--pointer-light");

      link.addEventListener("pointermove", moveCta);
      link.addEventListener("pointerleave", resetCta);
      root.addEventListener("pointermove", moveGrid, { passive: true });
      root.addEventListener("pointerleave", clearGrid);
      return () => {
        link.removeEventListener("pointermove", moveCta);
        link.removeEventListener("pointerleave", resetCta);
        root.removeEventListener("pointermove", moveGrid);
        root.removeEventListener("pointerleave", clearGrid);
        clearGrid();
        surface.style.removeProperty("--pointer-x");
        surface.style.removeProperty("--pointer-y");
      };
    });

    return () => media.revert();
  }, { scope: footer, dependencies: [pathname], revertOnUpdate: true });

  useEffect(() => {
    // The shared footer stays mounted while navigation replaces the content above it.
    ScrollTrigger.refresh(true);
  }, [pathname]);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactConfig.email.address);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(null), 4500);
  }

  return (
    <footer id="contact" ref={footer} className="footer-shell">
      <div ref={background} className="footer-surface" aria-hidden="true">
        <div className="footer-grid-texture" />
      </div>
      <div className="site-footer footer-panel">
        <div className="footer-masthead">
          <Link href="/" className="footer-brand" aria-label={`TELLU · ${shared.home}`}>
            <Image src="/brand/tellu-logo.png" alt="" width={629} height={589} sizes="28px" />
            <span>TELLU</span>
          </Link>
        </div>

        <div className="footer-columns">
          <div className="footer-intro">
            <h2 className="footer-heading">{copy.title}{" "}<span>{copy.accent}</span></h2>
            <p>{copy.description}</p>
            <a ref={cta} className="footer-cta" href={consultationUrl} target="_blank" rel="noopener noreferrer">
              <span ref={ctaPill} className="footer-cta-pill">
                {copy.start}
                <span className="footer-cta-arrow"><Icon name="arrow-up-right" size={18} /></span>
              </span>
            </a>
          </div>

          <nav className="footer-link-column" aria-labelledby="footer-explore">
            <h3 id="footer-explore">{copy.explore}</h3>
            <ul>{navigation.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>

          <nav className="footer-link-column" aria-labelledby="footer-ecosystem">
            <h3 id="footer-ecosystem">{copy.ecosystem}</h3>
            <ul>
              {divisions.map(([label, href, color]) => (
                <li key={href}><Link href={href} className={`footer-division ${color}`}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer-link-column footer-contact">
            <h3>{copy.contact}</h3>
            <div className="footer-email-row">
              <a href={contactConfig.email.url}>{contactConfig.email.address}</a>
              <button type="button" className="footer-copy-button" onClick={copyEmail} aria-label={copy.copyEmail} title={copy.copyEmail}>
                <Icon name={copyStatus === "copied" ? "check" : "copy"} size={16} />
              </button>
            </div>
            <a className="footer-location" href={contactConfig.location.mapUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="map-pin" size={16} />
              {contactConfig.location.label}
            </a>
            <div className="footer-socials">
              <a href={consultationUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.whatsapp}>
                <SocialGlyph name="whatsapp-white" />
              </a>
              <a href={contactConfig.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={copy.instagram}>
                <SocialGlyph name="instagram-white" />
              </a>
            </div>
            <p role="status" className="footer-copy-status">
              {copyStatus === "copied" ? copy.emailCopied : copyStatus === "failed" ? copy.emailCopyFailed : ""}
            </p>
          </div>
        </div>

        <TelluMagneticWordmark />
        <div className="footer-utility">
          <small>© {new Date().getUTCFullYear()} TELLU</small>
          <nav className="footer-legal" aria-label={copy.legalNavigation}>
            <Link href={legalConfig.privacyPath} aria-current={pathname === legalConfig.privacyPath ? "page" : undefined}>
              {copy.privacyPolicy}
            </Link>
            <Link href={legalConfig.deletionPath} aria-current={pathname === legalConfig.deletionPath ? "page" : undefined}>
              {copy.dataDeletion}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
