import { features } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

export default function WhyUs() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading eyebrow="Our promise of service" title="Why Choose Us" id="why-title" />
        <ul className="grid grid-4">
          {features.map(({ title, text, icon: Icon }, i) => (
            <li key={title} data-reveal style={{ '--delay': `${i * 100}ms` }}>
              <article className="card feature">
                <span className="icon-box icon-gold" aria-hidden="true"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
