import type { ReactNode } from "react";
import Link from "next/link";
import { legalConfig } from "@/config/legal";
import { legal, shared } from "@/i18n/dictionaries/id";
import "./legal-document.css";

type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export function LegalDocument({
  title,
  introduction,
  sections,
}: {
  title: string;
  introduction: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <main className="page-container legal-page">
      <nav className="legal-breadcrumb" aria-label={legal.breadcrumb}>
        <ol>
          <li><Link href="/">{shared.home}</Link></li>
          <li><span aria-hidden="true">/</span>{legal.category}</li>
          <li aria-current="page"><span aria-hidden="true">/</span>{title}</li>
        </ol>
      </nav>

      <article aria-labelledby="legal-title">
        <header className="legal-heading">
          <p className="eyebrow" lang="en">{legal.eyebrow}</p>
          <h1 id="legal-title" className="display">{title}</h1>
          <p className="legal-introduction">{introduction}</p>
        </header>

        <div className="legal-grid">
          <nav className="legal-contents" aria-labelledby="legal-contents-title">
            <p id="legal-contents-title">{legal.contents}</p>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
          <div className="legal-body">
            {sections.map(({ id, title, body }) => (
              <section key={id} aria-labelledby={id}>
                <h2 id={id} tabIndex={-1}>{title}</h2>
                {body}
              </section>
            ))}
            <p className="legal-signature">
              {legalConfig.companyName} <span aria-hidden="true">·</span>{" "}
              <a href={legalConfig.siteOrigin}>tellu.co.id</a>
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
