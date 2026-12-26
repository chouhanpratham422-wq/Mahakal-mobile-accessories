import { business, navLinks, whatsappLink } from '../data/business.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>{business.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Quick links</h2>
          <ul className="footer-links">
            {navLinks.map(link => (
              <li key={link.id}><a href={`#${link.id}`}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <address>
            <p>{business.address}.</p>
            <p><a href={business.phoneHref}>{business.phoneDisplay}</a></p>
            <p>{business.hours}</p>
            <p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
            <p><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></p>
          </address>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
    </footer>
  );
}
