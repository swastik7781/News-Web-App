import NewsCard from '../components/NewsCard';

export default function Bookmarks({ bookmarks, toggleBookmark, isBookmarked }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingTop: '28px' }}>

      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '18px' }}>
        <div style={{ width: '36px', height: '3px', background: 'var(--primary)', marginBottom: '12px' }} />
        <h1 style={{
          fontFamily: 'Merriweather, Georgia, serif',
          fontSize: 'clamp(1.5rem, 4vw, 2.3rem)',
          fontWeight: 900,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
          marginBottom: '8px',
        }}>
          Saved Articles
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.65 }}>
          {bookmarks.length === 0
            ? 'Your saved articles will appear here. Click "Save" on any article to bookmark it.'
            : `${bookmarks.length} saved article${bookmarks.length !== 1 ? 's' : ''}. Click "Saved" again on an article to remove it.`}
        </p>
      </div>

      {/* Empty state */}
      {bookmarks.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          border: '1px solid var(--border)',
          background: 'var(--bg-card)',
        }}>
          <div style={{
            width: '48px', height: '48px',
            border: '2px solid var(--border-light)',
            margin: '0 auto 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="var(--text-secondary)" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h3 style={{
            fontFamily: 'Merriweather, Georgia, serif',
            fontSize: '1.1rem', fontWeight: 700,
            color: 'var(--text-primary)', marginBottom: '10px',
          }}>
            No saved articles
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '340px', margin: '0 auto', lineHeight: 1.7, fontSize: '0.85rem' }}>
            Browse any news category and click "Save" on articles you want to read later.
          </p>
        </div>
      )}

      {/* Articles grid */}
      {bookmarks.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
          gap: '1px',
          background: 'var(--border)',
          border: '1px solid var(--border)',
        }}>
          {bookmarks.map((article, i) => (
            <div key={article.url + i} className="animate-fade-in-up" style={{ animationDelay: `${i * 55}ms` }}>
              <NewsCard
                {...article}
                toggleBookmark={toggleBookmark}
                isBookmarked={isBookmarked}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
