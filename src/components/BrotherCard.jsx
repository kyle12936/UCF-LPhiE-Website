import { useState } from 'react';
import { photoPath } from '../data/rosterUtils.js';
import './BrotherCard.css';

// One brother on the roster.
// `brother` is one object from src/data/roster.json.
export default function BrotherCard({ brother }) {
  const { lineNumber, lineName, firstName, lastName, famline } = brother;

  // If the photo file doesn't exist yet, show their initials instead.
  const [photoMissing, setPhotoMissing] = useState(false);
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`;

  return (
    <article className="brother-card">
      <div className="brother-photo">
        {photoMissing ? (
          <span className="brother-initials">{initials}</span>
        ) : (
          <img
            src={photoPath(brother)}
            alt={`${firstName} ${lastName}`}
            loading="lazy"
            onError={() => setPhotoMissing(true)}
          />
        )}
        <span className="brother-number">#{lineNumber}</span>
      </div>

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
