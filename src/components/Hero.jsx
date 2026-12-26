import { ArrowRight, Cable, ChevronDown, Headphones, MapPin, Smartphone, Speaker } from 'lucide-react';

const words = ['Accessories', 'That', 'Define', 'Your', 'Style.'];
const floaters = [Smartphone, Headphones, Cable, Speaker];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      {floaters.map((Icon, i) => (
        <span key={i} className={`floater floater-${i + 1}`} aria-hidden="true">
          <Icon />
        </span>
      ))}
      <div className="container hero-content">
        <p className="hero-badge">
          <MapPin size={14} aria-hidden="true" /> Nalcha Darwaja, Dhar (M.P.)
        </p>
        <h1 id="hero-title" aria-label={words.join(' ')}>
          {words.map((word, i) => (
            <span key={word} aria-hidden="true">
              <span className={`word${i >= 3 ? ' word-accent' : ''}`} style={{ '--i': i }}>{word}</span>{' '}
            </span>
          ))}
        </h1>
        <p className="hero-sub">
          Discover quality mobile accessories and reliable mobile repair services at Mahakal Mobile Accessories.
        </p>
        <div className="actions hero-actions">
          <a href="#products" className="btn btn-primary">
            Explore Products <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-ghost">Contact Us</a>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
