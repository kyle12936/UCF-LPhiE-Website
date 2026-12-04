import { useState } from 'react';
import { Link } from 'react-router-dom';
import roster from '../data/roster.json';
import { classSlug, greekLetters } from '../data/rosterUtils.js';
import ClassSection from '../components/ClassSection.jsx';
import './Roster.css';

// roster.json is ordered oldest → newest (easy to append new classes).
// We reverse it so the newest class shows first.
const classesNewestFirst = [...roster].reverse();
const totalBrothers = roster.reduce((sum, c) => sum + c.brothers.length, 0);

// True if any of the brother's fields contain the search text.
function matches(brother, query) {
  const text = [
    brother.firstName,
    brother.lastName,
    brother.lineName,
    brother.famline,
    `#${brother.lineNumber}`,
  ]
    .join(' ')
    .toLowerCase();
  return text.includes(query);
}

// The /roster page.
// No search text → a grid of class tiles, each linking to that class's page.
// With search text → every matching brother, grouped by class.
export default function Roster() {
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();

  const searchResults = classesNewestFirst
    .map((c) => ({ ...c, brothers: c.brothers.filter((b) => matches(b, query)) }))
    .filter((c) => c.brothers.length > 0);

  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Roster</h1>
          <p>
            {totalBrothers} brothers across {roster.length} classes
          </p>
        </div>
      </header>

      <div className="container roster-body">
        <input
          type="search"
          className="roster-search"
          placeholder="Search all brothers by name, line name, famline, or #"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {query === '' ? (
          <div className="class-tile-grid">
            {classesNewestFirst.map((c) => (
              <Link key={c.className} to={`/roster/${classSlug(c.className)}`} className="class-tile">
                <span className="class-tile-greek" aria-hidden="true">
                  {greekLetters(c.className) || <img src="./crest.png" alt="" />}
                </span>
                <span className="class-tile-season">{c.season}</span>
                <h2>{c.className}</h2>
                <span className="class-tile-count">
                  {c.brothers.length} {c.brothers.length === 1 ? 'brother' : 'brothers'}
                </span>
                {c.nme && <span className="class-tile-nme">NME: {c.nme}</span>}
              </Link>
            ))}
          </div>
        ) : searchResults.length === 0 ? (
          <p className="roster-empty">No brothers match “{search}”.</p>
        ) : (
          searchResults.map((c) => <ClassSection key={c.className} pledgeClass={c} />)
        )}
      </div>
    </>
  );
}
