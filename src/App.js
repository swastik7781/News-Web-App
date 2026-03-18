import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Dashboard from './pages/Dashboard';
import WorldNews from './pages/WorldNews';
import NationalNews from './pages/NationalNews';
import OdishaNews from './pages/OdishaNews';
import TechNews from './pages/TechNews';
import ScienceNews from './pages/ScienceNews';
import Bookmarks from './pages/Bookmarks';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('newsBookmarks') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('newsBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (article) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.url === article.url);
      return exists ? prev.filter(b => b.url !== article.url) : [...prev, article];
    });
  };

  const isBookmarked = (url) => bookmarks.some(b => b.url === url);

  const sharedProps = { toggleBookmark, isBookmarked };

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Ticker />
        <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 20px 60px' }}>
          <Routes>
            <Route path="/" element={<Dashboard {...sharedProps} />} />
            <Route path="/world" element={<WorldNews {...sharedProps} />} />
            <Route path="/national" element={<NationalNews {...sharedProps} />} />
            <Route path="/odisha" element={<OdishaNews {...sharedProps} />} />
            <Route path="/tech" element={<TechNews {...sharedProps} />} />
            <Route path="/science" element={<ScienceNews {...sharedProps} />} />
            <Route path="/bookmarks" element={<Bookmarks bookmarks={bookmarks} {...sharedProps} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
