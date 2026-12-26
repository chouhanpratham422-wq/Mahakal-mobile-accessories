import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/business.js';
import { products } from '../data/content.js';
import { images } from '../data/images.js';
import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';

export default function Products() {
  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="container">
        <SectionHeading eyebrow="What we offer" title="Our Products" id="products-title">
          Message us with your phone model to check what is available.
        </SectionHeading>
        <ul className="grid grid-3">
          {products.map(({ key, title, text, icon: Icon }, i) => (
            <li key={key} data-reveal style={{ '--delay': `${(i % 3) * 110}ms` }}>
              <article className="card product">
                <div className="product-img">
                  <SmartImage {...images[key]} />
                  <span className="product-icon" aria-hidden="true"><Icon size={20} /></span>
                </div>
                <div className="product-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a
                    className="btn btn-outline"
                    href={whatsappLink(`Hello, I would like to enquire about ${title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${title} on WhatsApp`}
                  >
                    <MessageCircle size={17} aria-hidden="true" /> Enquire
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
