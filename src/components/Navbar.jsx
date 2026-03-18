import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/' },
  { label: 'World', path: '/world' },
  { label: 'National', path: '/national' },
  { label: 'Odisha', path: '/odisha' },
  { label: 'Tech', path: '/tech' },
  { label: 'Science', path: '/science' },
  { label: 'Bookmarks', path: '/bookmarks' },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      window.open(`https://news.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
      setQuery('');
    }
  };

  return (
    <nav style={{
      background: 'var(--bg-dark)',
      borderBottom: '3px solid var(--primary)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      {/* Top identity bar */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        {/* Masthead */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{
            fontFamily: 'Merriweather, Georgia, serif',
            fontSize: '1.6rem',
            fontWeight: 900,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}>
            NewsFlow
          </span>
          <span style={{
            fontSize: '0.62rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}>
            Independent · Accurate · Timely
          </span>
        </div>

        {/* Center date */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          className="hide-on-mobile">
          <span style={{
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <form onSubmit={handleSearch} className="hide-on-mobile">
            <div className="search-box" style={{ minWidth: '190px' }}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--text-secondary)" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="text" placeholder="Search articles..." value={query} onChange={e => setQuery(e.target.value)} />
            </div>
          </form>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Light' : 'Dark'}
          </button>
          <button
            className="show-on-mobile dark-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Nav links bar */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }} className="hide-on-mobile">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0', overflowX: 'auto' }}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: '10px 20px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              style={{ display: 'block', paddingLeft: '0' }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <form onSubmit={handleSearch} style={{ marginTop: '10px' }}>
            <div className="search-box">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--text-secondary)" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="text" placeholder="Search articles..." value={query} onChange={e => setQuery(e.target.value)} />
            </div>
          </form>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .hide-on-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-on-mobile { display: none !important; } }
      `}</style>
    </nav>
  );
}
