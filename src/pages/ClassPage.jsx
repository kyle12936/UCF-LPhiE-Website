import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import roster from '../data/roster.json';
import {
  classSlug,
  getClassBySlug,
  greekLetters,
  classPhotoPath,
  nmePhotoPath,
  splitNme,
} from '../data/rosterUtils.js';
import BrotherCard, { PortraitPhoto } from '../components/BrotherCard.jsx';
import './ClassPage.css';

// One page per pledge class, at /#/roster/<slug> (e.g. /#/roster/charter-beta).
// Nothing to edit here when a new class is added; it reads roster.json.
// Photos are picked up automatically from public/photos/<slug>/ (see rosterUtils.js).
export default function ClassPage() {
  const { slug } = useParams();
  const pledgeClass = getClassBySlug(slug);

  // Unknown class in the URL → back to the roster.
  if (!pledgeClass) return <Navigate to="/roster" replace />;

  // `key` resets the header photo state when moving between classes.
  return <ClassPageContent key={slug} pledgeClass={pledgeClass} />;
}

function ClassPageContent({ pledgeClass }) {
  const { className, season, nme, brothers } = pledgeClass;
  const greek = greekLetters(className);

  // The class group photo (public/photos/<slug>/class.jpg) fills the header
  // once it loads; classes without one keep the plain blue header.
  // It's loaded off-screen first so a missing file never shows a broken image.
  const photoSrc = classPhotoPath(className);
  const [hasClassPhoto, setHasClassPhoto] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setHasClassPhoto(true);
    img.src = photoSrc;
    return () => {
      img.onload = null;
    };
  }, [photoSrc]);

  // Previous/next class links (roster.json is oldest → newest).
  const index = roster.indexOf(pledgeClass);
  const olderClass = roster[index - 1];
  const newerClass = roster[index + 1];

  return (
    <>
      <header className={hasClassPhoto ? 'page-header class-header-photo' : 'page-header'}>
        {hasClassPhoto && <img className="class-header-img" src={photoSrc} alt="" />}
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
            <span>
              {brothers.length} {brothers.length === 1 ? 'brother' : 'brothers'}
            </span>
          </p>
        </div>
      </header>

      <div className="container class-page-body">
        {nme && <NmeCard pledgeClass={pledgeClass} />}

        <div className="brother-grid">
          {brothers.map((b) => (
            <BrotherCard key={b.lineNumber} brother={b} className={className} />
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

// The class's New Member Educator, shown above the brothers.
// Photo: public/photos/<slug>/nme.jpg (shows initials until it exists).
// Optional fields on the class in roster.json:
//   "nmeLineNumber": 51     -> shows a "#51" badge on the photo
//   "nmeChapter": "FSU"     -> for an NME from another chapter: "#51 (FSU)"
function NmeCard({ pledgeClass }) {
  const { className, nme, nmeLineNumber, nmeChapter } = pledgeClass;
  const { name, aka } = splitNme(nme);
  const badge = [nmeLineNumber && `#${nmeLineNumber}`, nmeChapter && `(${nmeChapter})`]
    .filter(Boolean)
    .join(' ');
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('');

  return (
    <section className="nme-section" aria-label="New Member Educator">
      <article className="brother-card nme-card">
        <PortraitPhoto src={nmePhotoPath(className)} alt={name} initials={initials}>
          {badge && <span className="brother-number">{badge}</span>}
        </PortraitPhoto>
        <div className="brother-info">
          <p className="nme-label">New Member Educator</p>
          {aka && <h2 className="brother-linename">{aka}</h2>}
          <p className="brother-name">{name}</p>
        </div>
      </article>
    </section>
  );
}
