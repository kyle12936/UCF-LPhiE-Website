import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

// Add a page to the menu by adding an entry here (and a <Route> in App.jsx).
const links = [
  { to: '/', label: 'About' },
  { to: '/roster', label: 'Roster' },
  { to: '/recruitment', label: 'Recruitment' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      {/* Layout: page links on the left, crest on the right.
          On phones: hamburger button on the left, crest on the right. */}
      <div className="container navbar-inner">
        <button
          className="navbar-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map((link) => (
            // `end` only on "/" so About isn't highlighted everywhere, while
            // Roster stays highlighted on class pages like /roster/xi.
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="navbar-brand" onClick={closeMenu} aria-label="Lambda Phi Epsilon UCF home">
          <img src="./crest.png" alt="" className="navbar-crest" />
        </Link>
      </div>
    </header>
  );
}
