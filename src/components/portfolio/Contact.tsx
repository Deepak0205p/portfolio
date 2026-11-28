import { Github, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/ui-kit/SectionHeading";
import SpotlightCard from "@/components/ui-kit/SpotlightCard";

export default function Contact({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="contact">
      <div className="pf-container contact-inner">
        <SectionHeading
          as={headingAs}
          kicker="05 · Contact"
          title={
            <>
              Let&rsquo;s build something <span className="grad">sovereign.</span>
            </>
          }
          align="center"
        />
        <p className="contact-sub reveal">
          Have a project to collaborate on, an opportunity to share, or just want to
          talk local LLMs and multi-agent systems? My inbox is always open.
        </p>
        <a className="contact-mail reveal" href="mailto:deepakspatel.dev@gmail.com">
          deepakspatel.dev@gmail.com
        </a>
        <div className="contact-cards reveal">
          <SpotlightCard
            as="a"
            className="contact-card"
            href="tel:+919183397822"
            color="rgba(34, 211, 238, 0.12)"
          >
            <span className="mono cc-label">
              <Phone size={14} /> Phone
            </span>
            <span>+91 9183397822</span>
          </SpotlightCard>
          <SpotlightCard
            className="contact-card"
            color="rgba(139, 92, 246, 0.12)"
          >
            <span className="mono cc-label">
              <MapPin size={14} /> Location
            </span>
            <span>Bhopal, MP, India</span>
          </SpotlightCard>
          <SpotlightCard
            as="a"
            className="contact-card"
            href="https://github.com/Deepak0205p"
            target="_blank"
            rel="noopener noreferrer"
            color="rgba(217, 70, 239, 0.12)"
          >
            <span className="mono cc-label">
              <Github size={14} /> GitHub
            </span>
            <span>@Deepak0205p</span>
          </SpotlightCard>
        </div>
        <a
          className="contact-mail-alt reveal"
          href="mailto:deepakspatel.dev@gmail.com"
        >
          <Mail size={16} />
          deepakspatel.dev@gmail.com
        </a>
      </div>
    </section>
  );
}
