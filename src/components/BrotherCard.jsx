import { useState } from 'react';
import { photoPath } from '../data/rosterUtils.js';
import './BrotherCard.css';

// A portrait photo that falls back to initials if the file doesn't exist yet.
export function PortraitPhoto({ src, alt, initials, children }) {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <div className="brother-photo">
      {photoMissing || !src ? (
        <span className="brother-initials">{initials}</span>
      ) : (
        <img src={src} alt={alt} loading="lazy" onError={() => setPhotoMissing(true)} />
      )}
      {children}
    </div>
  );
}

// One brother on the roster.
// `brother` is one object from src/data/roster.json; `className` is their class.
export default function BrotherCard({ brother, className }) {
  const { lineNumber, lineName, firstName, lastName, famline } = brother;
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`;

  return (
    <article className="brother-card">
      <PortraitPhoto
        src={photoPath(brother, className)}
        alt={`${firstName} ${lastName}`}
        initials={initials}
      >
        <span className="brother-number">#{lineNumber}</span>
      </PortraitPhoto>

      <div className="brother-info">
        <h3 className="brother-linename">{lineName}</h3>
        <p className="brother-name">
          {firstName} {lastName}
        </p>
        <p className="brother-famline">
          <span>Famline</span> {famline || '—'}
        </p>
      </div>
    </article>
  );
}
