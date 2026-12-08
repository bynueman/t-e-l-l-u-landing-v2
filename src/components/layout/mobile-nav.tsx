"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { shared as copy } from "@/i18n/dictionaries/id";
import { DropdownIcon, ecosystemIcons, Icon, IconBadge } from "@/components/ui/public-icon";
import { BlogLinkPending } from "./blog-link-pending";
import { PortfolioMenu } from "./nav-work-menu";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activePath?: string;
}

export function MobileNav({ open, onClose, activePath }: MobileNavProps) {
  const [servicesExpanded, setServicesExpanded] = useState(true);
  const [workExpanded, setWorkExpanded] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) drawerRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [open]);

  function keepFocusInDrawer(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab") return;
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button"));
    const tabbable = controls.filter((control) => control.tabIndex >= 0 && !control.closest("[inert], [hidden]"));
    const first = tabbable[0];
    const last = tabbable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  if (!open) return null;

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label={copy.mobile}
      className="fixed inset-x-0 top-[var(--header-offset)] z-50 px-4 lg:hidden"
    >
      {/* Background Backdrop click-catcher */}
      <div
        className="fixed inset-0 -z-10 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Drawer Shell */}
      <nav
        ref={drawerRef}
        onKeyDown={keepFocusInDrawer}
        className="max-h-[calc(100dvh-var(--header-offset)-1rem)] overflow-y-auto overscroll-contain rounded-3xl border border-line bg-white/98 p-4 shadow-2xl shadow-black/15 backdrop-blur-xl flex flex-col gap-2"
      >
        {/* 1. Beranda */}
        <Link
          href="/"
          onClick={onClose}
          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold transition-colors ${
            activePath === "/" ? "bg-black/[0.04] text-foreground" : "text-foreground hover:bg-black/[0.02]"
          }`}
        >
          <span>Beranda</span>
          <Icon name="arrow-right" size={16} className="text-muted/60" />
        </Link>

        {/* 2. Layanan (Accordion) */}
        <div className="rounded-2xl border border-line/70 bg-[#fbfbf8] p-2">
          <button
            type="button"
            aria-expanded={servicesExpanded}
            onClick={() => setServicesExpanded(!servicesExpanded)}
            className="flex w-full items-center justify-between px-3 py-2 text-left text-base font-bold text-foreground"
          >
            <span>Layanan</span>
            <DropdownIcon open={servicesExpanded} />
          </button>

          {servicesExpanded && (
            <div className="mt-2 flex flex-col gap-1.5 px-1 pb-1">
              {/* Technology */}
              <Link
                href="/technology"
                onClick={onClose}
                className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-line/60 transition-colors hover:bg-black/[0.02]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconBadge name={ecosystemIcons.technology} tone="technology" />
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">Technology</span>
                    <p className="text-[11px] text-muted truncate">Website, domain &amp; maintenance</p>
                  </div>
                </div>
                <Icon name="chevron-right" size={16} className="text-muted/50" />
              </Link>

              {/* Creative */}
              <Link
                href="/creative"
                onClick={onClose}
                className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-line/60 transition-colors hover:bg-black/[0.02]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconBadge name={ecosystemIcons.creative} tone="creative" />
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">Creative</span>
                    <p className="text-[11px] text-muted truncate">Branding, konten &amp; media sosial</p>
                  </div>
                </div>
                <Icon name="chevron-right" size={16} className="text-muted/50" />
              </Link>

              {/* Business */}
              <Link
                href="/business"
                onClick={onClose}
                className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-line/60 transition-colors hover:bg-black/[0.02]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconBadge name={ecosystemIcons.business} tone="business" />
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">Business</span>
                    <p className="text-[11px] text-muted truncate">Software &amp; SaaS bisnis</p>
                  </div>
                </div>
                <Icon name="chevron-right" size={16} className="text-muted/50" />
              </Link>
            </div>
          )}
        </div>

        {/* 3. Portfolio (Accordion) */}
        <div className="rounded-2xl border border-line/70 bg-[#fbfbf8] p-2">
          <button
            type="button"
            aria-expanded={workExpanded}
            aria-controls={workExpanded ? "mobile-work-portfolio" : undefined}
            onClick={() => setWorkExpanded(!workExpanded)}
            className="flex w-full items-center justify-between px-3 py-2 text-left text-base font-bold text-foreground"
          >
            <span>{copy.work}</span>
            <DropdownIcon open={workExpanded} />
          </button>

          {workExpanded && (
            <div id="mobile-work-portfolio">
              <PortfolioMenu mobile onClose={onClose} />
            </div>
          )}
        </div>

        {/* 4. Blog */}
        <Link
          href="/blog"
          onClick={activePath === "/blog" ? onClose : undefined}
          className={`relative flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold transition-colors ${
            activePath?.startsWith("/blog")
              ? "bg-black/[0.04] text-foreground font-semibold"
              : "text-foreground hover:bg-black/[0.02]"
          }`}
        >
          <span>Blog</span>
          <Icon name="arrow-right" size={16} className="text-muted/60" />
          <BlogLinkPending />
        </Link>

        {/* 5. Tentang */}
        <Link
          href="/#tentang"
          onClick={onClose}
          className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-foreground hover:bg-black/[0.02] transition-colors"
        >
          <span>Tentang</span>
          <Icon name="arrow-right" size={16} className="text-muted/60" />
        </Link>

        {/* 5. Smart Search Banner */}
        <Link
          href="/#hero-search"
          onClick={onClose}
          className="flex items-center justify-between rounded-2xl border border-line bg-[#f6f5ef] px-4 py-3 text-xs font-semibold text-muted hover:text-foreground transition-colors"
        >
          <span className="flex items-center gap-2">
            <Icon name="search" size={16} />
            <span>Cari Layanan</span>
          </span>
          <Icon name="arrow-right" size={16} className="text-muted/60" />
        </Link>

        {/* 6. Hubungi Kami Primary CTA */}
        <Link
          href="/#contact"
          onClick={onClose}
          className="button-primary mt-2 w-full justify-center !min-h-12 text-sm font-bold inline-flex items-center gap-2"
        >
          <span>Hubungi Kami</span>
          <Icon name="message" size={16} />
        </Link>
      </nav>
    </div>
  );
}
