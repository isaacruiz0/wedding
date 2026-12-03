import { couple } from '../data/content';

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__names">
        {couple.first} <span>&amp;</span> {couple.second}
      </p>
      <p className="eyebrow">{couple.date}</p>
    </footer>
  );
}
