import { Link } from 'react-router-dom';
import { chapter, aboutNational, aboutChapter, whoWeAre, executiveBoard } from '../data/chapter.js';
import { findBrotherByLineNumber, photoPath } from '../data/rosterUtils.js';
import { PortraitPhoto } from '../components/BrotherCard.jsx';
import './About.css';

// Groups the board into pyramid rows by each officer's `row` (missing = last row).
function eboardRows() {
  const rows = new Map();
  for (const officer of executiveBoard) {
    const row = officer.row ?? Infinity;
    if (!rows.has(row)) rows.set(row, []);
    rows.get(row).push(officer);
  }
  return [...rows.entries()].sort((a, b) => a[0] - b[0]).map(([, officers]) => officers);
}

// One officer card. Name and photo come from the roster when `lineNumber` is set;
// `name` / `photo` in chapter.js override them.
function OfficerCard({ officer }) {
  const match = officer.lineNumber != null ? findBrotherByLineNumber(officer.lineNumber) : undefined;
  const name =
    officer.name || (match ? `${match.brother.firstName} ${match.brother.lastName}` : 'TBD');
  const photo = officer.photo || (match ? photoPath(match.brother, match.className) : '');
  const initials = name
    .split(/\s+/)
    .map((w) => w[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="brother-card">
      <PortraitPhoto src={photo} alt={name} initials={initials}>
        {match && <span className="brother-number">#{match.brother.lineNumber}</span>}
      </PortraitPhoto>
      <div className="brother-info">
        <h3 className="brother-linename">{officer.position}</h3>
        <p className="brother-name eboard-name">{name}</p>
        {officer.email && (
          <a className="eboard-email" href={`mailto:${officer.email}`}>
            {officer.email}
          </a>
        )}
      </div>
    </article>
  );
}

export default function About() {
  return (
    <div className="about-page">
      {/* Hero: the group photo is the background (set in src/data/chapter.js).
          A dark overlay (in About.css) keeps the white text readable. */}
      <section
        className="hero"
        style={chapter.groupPhoto ? { backgroundImage: `url(./${chapter.groupPhoto})` } : undefined}
      >
        <div className="container hero-inner">
          <div className="hero-text">
            {/* Page title for screen readers and search engines; not shown on screen. */}
            <h1 className="visually-hidden">
              {chapter.fraternityName} at {chapter.school}
            </h1>
            <p className="hero-school">{chapter.school}</p>
            <p className="hero-status">{chapter.chapterStatus}</p>
            <hr className="hero-divider" />
            <p className="hero-motto">{chapter.motto}</p>
            <p className="hero-translation">“{chapter.mottoTranslation}”</p>
            <div className="hero-actions">
              <Link to="/recruitment" className="btn btn-primary">
                Join Us
              </Link>
              <Link to="/roster" className="btn btn-outline-light">
                Meet the Brothers
              </Link>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="scroll-hint"
          aria-label="Scroll down"
          onClick={() => document.getElementById('about-content')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </section>

      {/* National */}
      <section id="about-content" className="section section-alt">
        <div className="container about-block">
          <span className="eyebrow">The Fraternity</span>
          <h2>About {chapter.fraternityName}</h2>
          {aboutNational.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <a
            href={chapter.nationalWebsite}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Visit the National Website ↗
          </a>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Who We Are</span>
          <h2 className="who-heading">Mission, Vision &amp; Values</h2>

          <div className="mv-grid">
            <article className="mv-card">
              <h3>✦ Mission</h3>
              <p>{whoWeAre.mission}</p>
            </article>
            <article className="mv-card">
              <h3>✦ Vision</h3>
              <p>{whoWeAre.vision}</p>
            </article>
          </div>

          <h3 className="who-subheading">Core Values</h3>
          <ul className="values-list">
            {whoWeAre.coreValues.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>

          <h3 className="who-subheading">Quick Facts</h3>
          <dl className="facts-grid">
            {whoWeAre.quickFacts.map((fact) => (
              <div key={fact.label} className="fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Chapter */}
      <section className="section section-alt">
        <div className="container about-block">
          <span className="eyebrow">Our Chapter</span>
          <h2>Lambda Phi Epsilon at UCF</h2>
          <p className="about-status">{chapter.chapterStatus}</p>
          {aboutChapter.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Executive Board (edit the list in src/data/chapter.js) */}
      {executiveBoard.length > 0 && (
        <section className="section">
          <div className="container">
            <span className="eyebrow">Leadership</span>
            <h2 className="who-heading">Executive Board</h2>
            <div className="eboard-pyramid">
              {eboardRows().map((row, i) => (
                <div key={i} className="eboard-row">
                  {row.map((officer) => (
                    <OfficerCard key={officer.position} officer={officer} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
