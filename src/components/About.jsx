import { Clock, MapPin } from 'lucide-react';
import { business } from '../data/business.js';
import { images } from '../data/images.js';
import SmartImage from './SmartImage.jsx';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container split">
        <div data-reveal>
          <p className="eyebrow">About Us</p>
          <h2 id="about-title">About Mahakal Mobile Accessories</h2>
          <p className="lead">
            Mahakal Mobile Accessories is a local mobile accessories and repairing business on Subhash Marg,
            near Nalcha Darwaja in Dhar.
          </p>
          <p>
            Our focus is simple: quality products, helpful customer service and dependable solutions when your
            phone gives you trouble. Whether you need a cover for a new handset, a charger that suits it, or
            advice about a repair, walk in or message us and tell us what you need.
          </p>
          <ul className="chips">
            <li><Clock size={16} aria-hidden="true" /> {business.hours}</li>
            <li><MapPin size={16} aria-hidden="true" /> Subhash Marg, Dhar</li>
          </ul>
        </div>
        <figure className="media glass" data-reveal style={{ '--delay': '120ms' }}>
          <SmartImage {...images.about} sizes="(max-width: 860px) 92vw, 560px" />
        </figure>
      </div>
    </section>
  );
}
