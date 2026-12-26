import { business } from '../data/business.js';

export default function Logo({ textOnly = false }) {
  if (business.logo && !textOnly) return <img className="logo-img" src={business.logo} alt={business.name} />;return (
    <span className="wordmark">
      <span className="wordmark-main">MAHAKAL</span>
      <span className="wordmark-sub">MOBILE ACCESSORIES</span>
    </span>
  );
}
