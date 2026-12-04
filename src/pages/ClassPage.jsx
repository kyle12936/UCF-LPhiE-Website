import { Link, Navigate, useParams } from 'react-router-dom';
import roster from '../data/roster.json';
import { classSlug, getClassBySlug, greekLetters } from '../data/rosterUtils.js';
import BrotherCard from '../components/BrotherCard.jsx';
import './ClassPage.css';

// One page per pledge class, at /#/roster/<slug> (e.g. /#/roster/charter-beta).
// Nothing to edit here when a new class is added; it reads roster.json.
export default function ClassPage() {
  const { slug } = useParams();
  const pledgeClass = getClassBySlug(slug);

  // Unknown class in the URL → back to the roster.
  if (!pledgeClass) return <Navigate to="/roster" replace />;

  const { className, season, nme, brothers } = pledgeClass;
  const greek = greekLetters(className);

  // Previous/next class links (roster.json is oldest → newest).
  const index = roster.indexOf(pledgeClass);
  const olderClass = roster[index - 1];
  const newerClass = roster[index + 1];

  return (
    <>
      <header className="page-header">
        <div className="container">
          <Link to="/roster" className="class-back">
            ← All Classes
          </Link>
          {greek && (
            <p className="class-page-greek" aria-hidden="true">
              {greek}
            </p>
          )}
          <h1>{className} Class</h1>
          <p className="class-page-meta">
            <span>{season}</span>
            {nme && <span>NME: {nme}</span>}
            <span>
              {brothers.length} {brothers.length === 1 ? 'brother' : 'brothers'}
            </span>
          </p>
        </div>
      </header>

      <div className="container class-page-body">
        <div className="brother-grid">
          {brothers.map((b) => (
            <BrotherCard key={b.lineNumber} brother={b} />
          ))}
        </div>

        <nav className="class-pager">
          {olderClass ? (
            <Link to={`/roster/${classSlug(olderClass.className)}`} className="btn btn-outline">
              ← {olderClass.className}
            </Link>
          ) : (
            <span />
          )}
          {newerClass && (
            <Link to={`/roster/${classSlug(newerClass.className)}`} className="btn btn-outline">
              {newerClass.className} →
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
