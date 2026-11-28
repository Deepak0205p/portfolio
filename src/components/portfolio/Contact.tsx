import { Github, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact">
      <div className="pf-container contact-inner">
        <div className="kicker mono reveal">05 &middot; Contact</div>
        <h2 className="reveal">
          Let&rsquo;s build something <span className="grad">sovereign.</span>
        </h2>
        <p className="contact-sub reveal">
          Have a project to collaborate on, an opportunity to share, or just want to
          talk local LLMs and multi-agent systems? My inbox is always open.
        </p>
        <a className="contact-mail reveal" href="mailto:deepakspatel.dev@gmail.com">
          deepakspatel.dev@gmail.com
        </a>
        <div className="contact-cards reveal">
          <a className="glass contact-card" href="tel:+919183397822">
            <span className="mono cc-label">
              <Phone size={14} /> Phone
            </span>
            <span>+91 9183397822</span>
          </a>
          <div className="glass contact-card">
            <span className="mono cc-label">
              <MapPin size={14} /> Location
            </span>
            <span>Bhopal / Jabalpur, MP, India</span>
          </div>
          <a
            className="glass contact-card"
            href="https://github.com/Deepak0205p"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mono cc-label">
              <Github size={14} /> GitHub
            </span>
            <span>@Deepak0205p</span>
          </a>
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
