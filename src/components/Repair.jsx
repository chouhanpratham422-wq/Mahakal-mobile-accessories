import { MessageCircle, Phone } from 'lucide-react';
import { business, whatsappLink } from '../data/business.js';
import { repairServices } from '../data/content.js';
import { images } from '../data/images.js';
import SmartImage from './SmartImage.jsx';

export default function Repair() {
  return (
    <section id="repair" className="section section-navy" aria-labelledby="repair-title">
      <div className="container split split-top">
        <div className="repair-media" data-reveal>
          <figure className="media glass">
            <SmartImage {...images.repairMain} sizes="(max-width: 860px) 92vw, 540px" />
          </figure>
          <figure className="media glass repair-inset">
            <SmartImage {...images.repairTools} sizes="260px" />
          </figure>
        </div>
        <div data-reveal style={{ '--delay': '120ms' }}>
          <p className="eyebrow">Service</p>
          <h2 id="repair-title">Mobile Repairing</h2>
          <p className="lead">
            Phone not behaving? Tell us the model and the problem. We will let you know how we can help.
          </p>
          <ul className="service-list">
            {repairServices.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <span className="icon-box" aria-hidden="true"><Icon size={20} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="actions">
            <a
              className="btn btn-whatsapp"
              href={whatsappLink('Hello, I have a mobile repair enquiry.\nPhone model: \nProblem: ')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> Repair enquiry on WhatsApp
            </a>
            <a className="btn btn-ghost" href={business.phoneHref}>
              <Phone size={18} aria-hidden="true" /> Call us
            </a>
          </div>
          <p className="note">Please confirm repair feasibility, charges and time with the shop before handing over your phone.</p>
        </div>
      </div>
    </section>
  );
}
