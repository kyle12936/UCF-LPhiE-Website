import { Link } from 'react-router-dom';
import BrotherCard from './BrotherCard.jsx';
import { classSlug, greekLetters } from '../data/rosterUtils.js';
import './ClassSection.css';

// A class heading plus a grid of BrotherCards.
// Used for roster search results; the heading links to that class's page.
// `pledgeClass` is one object from src/data/roster.json.
export default function ClassSection({ pledgeClass }) {
  const { className, season, nme, brothers } = pledgeClass;

  return (
    <section className="class-section">
      <div className="class-header">
        <h2>
          <Link to={`/roster/${classSlug(className)}`}>
            {greekLetters(className) && (
              <span className="class-greek">{greekLetters(className)}</span>
            )}
            {className} Class
          </Link>
        </h2>
        <p className="class-meta">
          <span>{season}</span>
          {nme && <span>NME: {nme}</span>}
        </p>
      </div>
      <div className="brother-grid">
        {brothers.map((b) => (
          <BrotherCard key={b.lineNumber} brother={b} className={className} />
        ))}
      </div>
    </section>
  );
}
