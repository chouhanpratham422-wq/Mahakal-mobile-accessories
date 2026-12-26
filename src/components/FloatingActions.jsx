import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/business.js';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating">
      {showTop && (
        <a className="fab fab-top" href="#home" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a>
      )}
      <a className="fab fab-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle aria-hidden="true" />
      </a>
    </div>
  );
}
