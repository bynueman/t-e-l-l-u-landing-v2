"use client";

import { useState, type KeyboardEvent } from "react";
import { Icon, type IconName } from "@/components/ui/public-icon";
import {
  websiteBaruPackages,
  revampPackages,
  packageComparisonRows,
  PRICING_DISCLAIMER,
  technologyServices,
  type PricingFeature,
} from "@/lib/technology-pricing";

const maintenance = technologyServices.find((service) => service.id === "maintenance");
const categories = ([
  { id: "baru", label: "Website Baru" },
  { id: "revamp", label: "Revamp Website" },
  { id: "maintenance", label: "Maintenance" },
] as const).filter(({ id }) => id !== "maintenance" || maintenance);
const packageIcons = ["browser", "layers", "code"] as const;

function PackageMark({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="tech-card-mark">
      <span className="tech-card-glyph"><Icon name={icon} size={20} /></span>
      <span className="tech-card-kind">{label}</span>
    </div>
  );
}

function PackagePrice({ label }: { label: string }) {
  const startsAt = label.startsWith("Mulai ");
  const [amount, interval] = (startsAt ? label.slice("Mulai ".length) : label).split("/");
  return (
    <div className="tech-card-price">
      {startsAt && <span className="tech-card-price-prefix">Mulai</span>}
      <span className="tech-card-amount">{amount}<sup>*</sup></span>
      {interval && <span className="tech-card-price-prefix">/{interval}</span>}
    </div>
  );
}

function PackageFeatures({ features }: { features: readonly PricingFeature[] }) {
  return (
    <ul className="features-list">
      {features.map((feature) => (
        <li key={feature.text} className={feature.included ? "included" : "excluded"}>
          <span className="feat-icon" aria-hidden="true">
            <Icon name={feature.included ? "check" : "x"} size={16} />
          </span>
          {!feature.included && <span className="sr-only">Tidak termasuk</span>}
          <span className={feature.highlight ? "font-semibold text-foreground" : ""}>{feature.text}</span>
        </li>
      ))}
    </ul>
  );
}

const PACKAGE_TO_ESTIMATOR: Record<string, { category: "baru" | "revamp"; tierId: string }> = {
  starter: { category: "baru", tierId: "baru-1" },
  business: { category: "baru", tierId: "baru-5-7" },
  enterprise: { category: "baru", tierId: "baru-custom" },
  "revamp-lite": { category: "revamp", tierId: "revamp-refresh" },
  "revamp-pro": { category: "revamp", tierId: "revamp-rebuild" },
  "revamp-enterprise": { category: "revamp", tierId: "revamp-transform" },
};

export function TechnologyPricingSection({
  title = "Pilih paket website untuk bisnismu.",
  description = "Bandingkan paket pembuatan, pembaruan, dan perawatan website sebelum konsultasi.",
}: {
  title?: string;
  description?: string;
}) {
  const [activeCategory, setActiveCategory] = useState<"baru" | "revamp" | "maintenance">("baru");
  const [showComparison, setShowComparison] = useState(false);

  function navigateTabs(event: KeyboardEvent<HTMLDivElement>) {
    const index = categories.findIndex(({ id }) => id === activeCategory);
    const count = categories.length;
    let target: number;
    switch (event.key) {
      case "ArrowLeft": target = (index - 1 + count) % count; break;
      case "ArrowRight": target = (index + 1) % count; break;
      case "Home": target = 0; break;
      case "End": target = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActiveCategory(categories[target].id);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[target]?.focus();
  }

  function selectPackageInEstimator(packageId: string) {
    const preset = PACKAGE_TO_ESTIMATOR[packageId];
    if (!preset) return;
    window.dispatchEvent(new CustomEvent("tellu:select-estimator", { detail: preset }));
  }

  return (
    <section id="packages" className="tech-pricing-section page-container section-space" aria-labelledby="tech-pricing-heading">
      <span id="pricing" className="scroll-mt-28" aria-hidden="true" />

      <div data-reveal className="tech-pricing-intro">
        <h2 id="tech-pricing-heading" className="display">{title}</h2>
        <p>{description}</p>
      </div>

      <div className="tech-pricing-toggle" role="tablist" aria-label="Pilihan kategori paket" onKeyDown={navigateTabs}>
        {categories.map(({ id, label }) => (
          <button
            key={id}
            id={`${id}-package-tab`}
            type="button"
            role="tab"
            aria-controls="tech-pricing-panel"
            aria-selected={activeCategory === id}
            tabIndex={activeCategory === id ? 0 : -1}
            className="tech-toggle-btn"
            onClick={() => setActiveCategory(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="tech-pricing-panel" role="tabpanel" aria-labelledby={`${activeCategory}-package-tab`}>
        {activeCategory === "maintenance" ? (
          maintenance && (
            <article className="tech-pricing-card tech-maintenance-card">
              <header className="tech-pricing-card-top">
                <PackageMark icon="wrench" label="Bulanan" />
                <h3 className="tech-card-name">{maintenance.title}</h3>
                <PackagePrice label={maintenance.priceDisplay} />
                <p className="tech-card-tagline">{maintenance.tagline}</p>
              </header>
              <div className="tech-pricing-card-body">
                <PackageFeatures features={maintenance.deliverables.map((text) => ({ text, included: true }))} />
                <div className="tech-card-action">
                  <a href="#tech-contact" className="button-primary text-sm">
                    Konsultasi Perawatan Website
                    <Icon name="arrow-right" size={16} />
                  </a>
                </div>
              </div>
            </article>
          )
        ) : (
          <div className="tech-pricing-grid" key={activeCategory}>
            {(activeCategory === "baru" ? websiteBaruPackages : revampPackages).map((pkg, index) => (
              <article key={pkg.id} className={`tech-pricing-card${pkg.popular ? " featured" : ""}`}>
                <header className="tech-pricing-card-top">
                  <PackageMark
                    icon={pkg.category === "revamp" && index === 0 ? "refresh" : packageIcons[index] ?? "browser"}
                    label={pkg.popular ? "Rekomendasi" : "Sekali bayar"}
                  />
                  <h3 className="tech-card-name">{pkg.name}</h3>
                  <PackagePrice label={pkg.priceLabel} />
                  <p className="tech-card-note">
                    {pkg.popular && "Sekali bayar · "}
                    {pkg.category === "baru" ? pkg.note : "Cakupan mengikuti audit"}
                  </p>
                  <p className="tech-card-tagline">{pkg.tagline}</p>
                </header>

                <div className="tech-pricing-card-body">
                  <PackageFeatures features={pkg.features.slice(0, 3)} />
                  <details className="tech-package-details">
                    <summary>{pkg.category === "baru" ? "Rincian fitur, revisi, dan waktu" : "Rincian fitur"}</summary>
                    {pkg.category === "baru" && (
                      <dl className="tech-card-meta">
                        <div><dt>Batas revisi</dt><dd>{pkg.revisions}</dd></div>
                        <div><dt>Estimasi pengerjaan</dt><dd>{pkg.deliveryTimeEstimate}</dd></div>
                      </dl>
                    )}
                    <PackageFeatures features={pkg.features.slice(3)} />
                  </details>

                  <div className="tech-card-action">
                    <a
                      href="#estimator"
                      onClick={() => selectPackageInEstimator(pkg.id)}
                      className={`${pkg.popular ? "button-primary" : "button-outline"} text-sm`}
                    >
                      <span>Estimasi {pkg.name}</span>
                      <Icon name="arrow-right" size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Feature Comparison Accordion / Toggle */}
      {activeCategory === "baru" && (
        <div className="tech-comparison-container" data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h3 className="text-xl font-semibold">Tabel Perbandingan Fitur Paket</h3>
              <p className="text-muted text-sm mt-1">
                Lihat rincian spesifikasi teknis dan perbedaan antar paket Website Baru.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              className="button-outline text-sm inline-flex items-center gap-2"
              aria-expanded={showComparison}
            >
              <span>{showComparison ? "Sembunyikan Perbandingan" : "Buka Perbandingan Lengkap"}</span>
              <Icon
                name="chevron-down"
                size={16}
                className={`transition-transform duration-200 ${showComparison ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {showComparison && (
            <div className="tech-comparison-table-wrapper" tabIndex={0} aria-label="Tabel perbandingan fitur paket website">
              <table className="tech-comparison-table">
                <thead>
                  <tr>
                    <th scope="col" className="text-left w-1/3">Spesifikasi & Fitur</th>
                    <th scope="col" className="text-center w-1/5">Starter</th>
                    <th scope="col" className="text-center w-1/5 bg-warm-surface font-semibold">Business</th>
                    <th scope="col" className="text-center w-1/4">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {packageComparisonRows.map((row, idx) => (
                    <tr key={`${row.name}-${idx}`}>
                      <td className="font-medium text-foreground">
                        <span className="text-xs text-muted block">{row.category}</span>
                        {row.name}
                      </td>
                      <td className="text-center">
                        {typeof row.starter === "boolean" ? (
                          row.starter ? (
                            <span className="inline-flex justify-center text-[#a44a00]" aria-label="Termasuk">
                              <Icon name="check" size={16} />
                            </span>
                          ) : (
                            <span className="text-muted" aria-label="Tidak termasuk">
                          <Icon name="x" size={16} className="inline-block text-muted/60" />
                        </span>
                          )
                        ) : (
                          <span className="text-xs">{row.starter}</span>
                        )}
                      </td>
                      <td className="text-center bg-warm-surface font-medium">
                        {typeof row.business === "boolean" ? (
                          row.business ? (
                            <span className="inline-flex justify-center text-[#a44a00]" aria-label="Termasuk">
                              <Icon name="check" size={16} />
                            </span>
                          ) : (
                            <span className="text-muted" aria-label="Tidak termasuk">
                          <Icon name="x" size={16} className="inline-block text-muted/60" />
                        </span>
                          )
                        ) : (
                          <span className="text-xs font-semibold">{row.business}</span>
                        )}
                      </td>
                      <td className="text-center">
                        {typeof row.enterprise === "boolean" ? (
                          row.enterprise ? (
                            <span className="inline-flex justify-center text-[#a44a00]" aria-label="Termasuk">
                              <Icon name="check" size={16} />
                            </span>
                          ) : (
                            <span className="text-muted" aria-label="Tidak termasuk">
                          <Icon name="x" size={16} className="inline-block text-muted/60" />
                        </span>
                          )
                        ) : (
                          <span className="text-xs">{row.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Draft Disclaimer Notice */}
      <div className="tech-pricing-disclaimer-box" role="note">
        <p className="text-xs text-muted leading-relaxed">
          <strong>Catatan:</strong> {PRICING_DISCLAIMER} Syarat dan ketentuan definitif dituangkan dalam proposal kerja sama resmi TELLU.
        </p>
      </div>
    </section>
  );
}
