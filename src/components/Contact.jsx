import { AtSign, Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { business, whatsappLink } from '../data/business.js';
import SectionHeading from './SectionHeading.jsx';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function Contact() {
  const cards = [
    { title: 'Address', icon: MapPin, text: `${business.address}.`, href: business.mapsUrl, cta: 'Open in Google Maps', ctaIcon: Navigation, ...external },
    { title: 'Phone', icon: Phone, text: business.phoneDisplay, href: business.phoneHref, cta: 'Call now', ctaIcon: Phone },
    { title: 'WhatsApp', icon: MessageCircle, text: business.phoneDisplay, href: whatsappLink(), cta: 'Chat on WhatsApp', ctaIcon: MessageCircle, ...external },
    { title: 'Instagram', icon: AtSign, text: 'mahakalmobileaccessories123', href: business.instagram, cta: 'Visit profile', ctaIcon: AtSign, ...external }
  ];

  return (
    <section id="contact" className="section section-navy" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading eyebrow="Visit or message" title="Contact Us" id="contact-title">
          Drop by the shop, give us a call or send a WhatsApp message.
        </SectionHeading>
        <p className="hours" data-reveal>
          <Clock size={18} aria-hidden="true" /> Business Hours: <strong>{business.hours}</strong>
        </p>
        <ul className="grid grid-4">
          {cards.map(({ title, icon: Icon, text, href, cta, ctaIcon: CtaIcon, target, rel }, i) => (
            <li key={title} data-reveal style={{ '--delay': `${i * 90}ms` }}>
              <article className="card contact-card">
                <span className="icon-box" aria-hidden="true"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <a className="btn btn-outline" href={href} target={target} rel={rel}>
                  <CtaIcon size={16} aria-hidden="true" /> {cta}
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
