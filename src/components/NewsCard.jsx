const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80';

const CATEGORY_META = {
  world:    { bg: 'rgba(204,0,0,0.15)',     text: '#ff4444', label: 'World' },
  national: { bg: 'rgba(26,110,181,0.18)',  text: '#4da3ff', label: 'National' },
  odisha:   { bg: 'rgba(180,130,0,0.18)',   text: '#e0a800', label: 'Odisha' },
  tech:     { bg: 'rgba(0,170,130,0.15)',   text: '#00c8a0', label: 'Technology' },
  science:  { bg: 'rgba(140,80,200,0.15)',  text: '#c084fc', label: 'Science' },
};

export default function NewsCard({ title, image, description, url, category = 'world', publishedAt, source, toggleBookmark, isBookmarked }) {
  const meta = CATEGORY_META[category] || CATEGORY_META.world;
  const bookmarked = isBookmarked ? isBookmarked(url) : false;
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  return (
    <div className="news-card">
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        <img
          src={image || FALLBACK_IMAGE}
          alt={title}
          onError={e => { e.target.src = FALLBACK_IMAGE; }}
          style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
        />
        <span className="category-badge" style={{
          position: 'absolute', top: '0', left: '0',
          background: meta.bg, color: meta.text,
        }}>
          {meta.label}
        </span>
        {toggleBookmark && (
          <button
            className={`bookmark-btn${bookmarked ? ' bookmarked' : ''}`}
            onClick={() => toggleBookmark({ title, image, description, url, category, publishedAt, source })}
            style={{ position: 'absolute', top: '0', right: '0', padding: '4px 8px', fontSize: '0.8rem' }}
            title={bookmarked ? 'Remove bookmark' : 'Save article'}
          >
            {bookmarked ? 'Saved' : 'Save'}
          </button>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Meta row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          {source && (
            <span style={{
              fontSize: '0.68rem', color: 'var(--primary)',
              fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
            }}>
              {source}
            </span>
          )}
          {formattedDate && (
            <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
              {formattedDate}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'Merriweather, Georgia, serif',
          fontSize: '0.92rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {title || 'No title available'}
        </h3>

        {/* Divider */}
        <hr className="rule" />

        {/* Description */}
        {description && (
          <p style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {description}
          </p>
        )}

        {/* Read more */}
        <a
          href={url || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="read-more-btn"
          style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
        >
          Read More
        </a>
      </div>
    </div>
  );
}
