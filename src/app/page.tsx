import type { Metadata } from "next";
import Link from "next/link";
import { metadata as pageMetadata, home as copy } from "@/i18n/dictionaries/id";
import { Hero } from "@/components/home/hero";
import { AboutIntro } from "@/components/home/about-intro";
import { EcosystemOverview } from "@/components/home/ecosystem-overview";
import { HomeMotion } from "@/components/home/home-motion";
import { FeaturedWork } from "@/components/home/featured-work";
import { ServicesScrollShowcase } from "@/components/home/services-scroll-showcase";
import { BlogHighlight } from "@/components/home/blog-highlight";
import { Icon } from "@/components/ui/public-icon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: pageMetadata.title },
  description: pageMetadata.description,
  openGraph: {
    title: pageMetadata.title,
    description: pageMetadata.description,
    type: "website",
  },
};

export default function Home() {
  return (
    <main id="top">
      <HomeMotion>
        <Hero />
        <AboutIntro id="tentang" />
        <EcosystemOverview />
        <section id="work" className="home-work">
          <div className="page-container section-space">
            <div className="work-heading" data-reveal><h2 className="display">{copy.workTitle}</h2><Link href="/technology#selected-work" className="text-link inline-flex items-center gap-1.5">{copy.workCta}<Icon name="arrow-right" size={16} /></Link></div>
            <p className="work-intro">{copy.workText}</p>
            <FeaturedWork />
            <p className="work-provenance">{copy.workProvenance}</p>
          </div>
        </section>
        <ServicesScrollShowcase />
        <BlogHighlight />
        <section id="faq" className="home-faq page-container section-space">
          <div data-reveal><h2 className="display">{copy.faqTitle}</h2></div>
          <div data-stagger className="faq-list">{copy.faqs.map(([question, answer], index) => <details key={question}><summary><span className="faq-number">0{index + 1}</span>{question}<Icon name="plus" className="faq-toggle" /></summary><p>{answer}</p></details>)}</div>
        </section>
      </HomeMotion>
    </main>
  );
}
