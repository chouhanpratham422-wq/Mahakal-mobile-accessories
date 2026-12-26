import { useEffect, useRef, useState } from 'react';
import LineSpiral from './LineSpiral/LineSpiral.jsx';

const COLORS = ['#6bd9aa', '#eb670a', '#c2d719', '#8193ac', '#d76f6f', '#cbe4dc', '#0ecdee', '#2314f3'];

function hasWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

// Phones and modest hardware render at 1x resolution to save GPU and battery.
function renderScale() {
  const low =
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory || 8) <= 4 ||
    window.matchMedia('(max-width: 767px)').matches;
  return low ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
}

// A single fixed LineSpiral serves the whole site (one WebGL context).
// It is strong behind the hero and dimmed by a shade behind other sections.
export default function Background() {
  const [supported] = useState(hasWebGL2);
  const [dpr] = useState(renderScale);
  const shade = useRef(null);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => shade.current?.classList.toggle('is-subtle', entry.intersectionRatio < 0.45),
      { threshold: [0, 0.45, 1] }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-layer" aria-hidden="true">
      {supported ? (
        <LineSpiral
          colors={COLORS}
          lines={3}
          layers={3}
          twist={0.55}
          speed={0.45}
          spin={0.08}
          streaks={0.6}
          glow={0.9}
          mouseInteraction={true}
          clickBurst={true}
          colorSpread={1}
          colorSpeed={0.15}
          direction="clockwise"
          thickness={1.8}
          warp={1}
          depth={1}
          blur={0.9}
          brightness={1}
          grain={0}
          fade={0}
          variation={0}
          opacity={1}
          intro={true}
          mouseStrength={1}
          lightMode={false}
          dpr={dpr}
        />
      ) : (
        <div className="bg-fallback" />
      )}
      <div ref={shade} className="bg-shade" />
    </div>
  );
}
