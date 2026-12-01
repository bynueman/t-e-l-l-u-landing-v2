import { Icon } from "@/components/ui/public-icon";
import { SocialGlyph } from "@/components/ui/social-glyph";
import { contactConfig } from "@/config/site";

interface TechnologyCtaProps {
  title: string;
  description: string;
  whatsappLabel: string;
  estimatorLabel: string;
}

export function TechnologyCta({
  title,
  description,
  whatsappLabel,
  estimatorLabel,
}: TechnologyCtaProps) {
  const whatsappUrl = contactConfig.whatsapp.getDirectUrl(
    "Halo tim TELLU Technology, saya ingin berkonsultasi mengenai kebutuhan website bisnis saya."
  );

  return (
    <section id="tech-contact" className="tech-contact-section" aria-labelledby="tech-cta-heading">
      <div className="page-container" data-reveal>
        <h2 id="tech-cta-heading" className="display tech-contact-title">
          {title}
        </h2>

        <p className="tech-contact-copy">
          {description}
        </p>

        <div className="tech-contact-buttons">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary"
          >
            <SocialGlyph name="whatsapp-white" />
            <span>{whatsappLabel}</span>
          </a>

          <a href="#estimator" className="button-outline">
            <span>{estimatorLabel}</span>
            <Icon name="calculator" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
