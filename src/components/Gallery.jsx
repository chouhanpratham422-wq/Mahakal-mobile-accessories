import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { gallery } from '../data/images.js';
import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';

const filters = ['All', 'Accessories', 'Repairing'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const shown = filter === 'All' ? gallery : gallery.filter(item => item.category === filter);
  const current = index === null ? null : shown[index];
  const step = delta => setIndex(i => (i + delta + shown.length) % shown.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (current && !el.open) el.showModal();
    document.body.style.overflow = current ? 'hidden' : '';
  }, [current]);

  const close = () => dialog.current?.close();

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading eyebrow="Take a look" title="Gallery" id="gallery-title">
          Representative images of accessories and repair work.
        </SectionHeading>
        <div className="filters" role="group" aria-label="Filter gallery">
          {filters.map(name => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <ul className="gallery" data-reveal>
          {shown.map((item, i) => (
            <li key={item.src}>
              <button type="button" className="gallery-item" onClick={() => setIndex(i)} aria-label={`View larger: ${item.alt}`}>
                <SmartImage src={item.src} alt={item.alt} sizes="(max-width: 700px) 46vw, 300px" />
                <span className="gallery-caption">
                  <ZoomIn size={16} aria-hidden="true" /> {item.alt}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Image viewer"
        onClose={() => setIndex(null)}
        onClick={e => e.target === dialog.current && close()}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {current && (
          <figure>
            <SmartImage key={current.src} src={current.src} alt={current.alt} sizes="92vw" />
            <figcaption>{current.alt}</figcaption>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft aria-hidden="true" /></button>
              <button type="button" onClick={close} aria-label="Close viewer"><X aria-hidden="true" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next image"><ChevronRight aria-hidden="true" /></button>
            </div>
          </figure>
        )}
      </dialog>
    </section>
  );
}
