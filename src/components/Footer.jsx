import { chapter, socials } from '../data/chapter.js';
import './Footer.css';

export default function Footer() {
  const activeSocials = socials.filter((s) => s.url);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">
            {chapter.fraternityName} · {chapter.chapterName} {chapter.chapterStatus}
          </p>
          <p className="footer-motto">“{chapter.mottoTranslation}”</p>
        </div>

        <nav className="footer-links">
          {activeSocials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
          <a href={chapter.nationalWebsite} target="_blank" rel="noreferrer">
            National Website
          </a>
        </nav>
      </div>
      <div className="container footer-copy">
        <span>© {new Date().getFullYear()} {chapter.fraternityName}, {chapter.school}</span>
        <span>Created by Kyle Miranda</span>
      </div>
    </footer>
  );
}
