import { useState } from 'react';

const sized = (src, w) => `${src}?auto=format&fit=crop&w=${w}&q=72`;

export default function SmartImage({ src, alt, sizes = '(max-width: 700px) 92vw, 400px' }) {
  const [failed, setFailed] = useState(false);
  const remote = src.startsWith('https://images.unsplash.com/');

  if (failed) {
    return (
      <span className="img-fallback" role="img" aria-label={alt}>
        {alt}
      </span>
    );
  }
  return (
    <img
      src={remote ? sized(src, 800) : src}
      srcSet={remote ? [480, 800, 1200].map(w => `${sized(src, w)} ${w}w`).join(', ') : undefined}
      sizes={remote ? sizes : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
