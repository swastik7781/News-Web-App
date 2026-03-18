import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NewsCard from '../components/NewsCard';
import Loader from '../components/Loader';
import { MOCK_DATA } from '../utils/newsApi';

const CATEGORIES = [
  { key: 'world',    label: 'World News',    path: '/world',    color: '#ff4444' },
  { key: 'national', label: 'National News', path: '/national', color: '#4da3ff' },
  { key: 'odisha',   label: 'Odisha News',   path: '/odisha',   color: '#e0a800' },
  { key: 'tech',     label: 'Tech News',     path: '/tech',     color: '#00c8a0' },
  { key: 'science',  label: 'Science News',  path: '/science',  color: '#c084fc' },
];

function HeroCard({ article, toggleBookmark, isBookmarked }) {
  if (!article) return null;
  const bookmarked = isBookmarked && isBookmarked(article.url);
  return (
    <div className="hero-card" style={{ minHeight: '440px' }}>
      <img
        src={article.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'}
        alt={article.title}
        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'; }}
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="category-badge" style={{
          background: 'var(--primary)',
          color: 'white',
          marginBottom: '10px',
          alignSelf: 'flex-start',
        }}>
          Top Story
        </span>
        <h2 style={{
          fontFamily: 'Merriweather, Georgia, serif',
          fontSize: 'clamp(1.25rem, 2.8vw, 1.85rem)',
          fontWeight: 900,
          color: 'white',
          lineHeight: 1.3,
          marginBottom: '10px',
        }}>
          {article.title}
        </h2>
        {article.description && (
          <p style={{
            fontSize: '0.85rem', color: 'rgba(255,255,255,0.68)',
            lineHeight: 1.65, marginBottom: '16px',
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {article.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more-btn">
            Read Full Story
          </a>
          {toggleBookmark && (
            <button
              className={`bookmark-btn${bookmarked ? ' bookmarked' : ''}`}
              onClick={() => toggleBookmark(article)}
            >
              {bookmarked ? 'Saved' : 'Save'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({ toggleBookmark, isBookmarked }) {
  const [allNews, setAllNews] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const combined = {};
    CATEGORIES.forEach(cat => { combined[cat.key] = MOCK_DATA[cat.key] || []; });
    setAllNews(combined);
    setLoading(false);
  }, []);

  const heroArticle = allNews.world?.[0];

  if (loading) return <Loader message="Loading Dashboard..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', paddingTop: '28px' }}>

      {/* Page masthead */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        paddingBottom: '18px',
      }}>
        <h1 style={{
          fontFamily: 'Merriweather, Georgia, serif',
          fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
          fontWeight: 900,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
        }}>
          Today's Headlines
        </h1>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          marginTop: '6px',
        }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          {' · '}All categories
        </p>
      </div>

      {/* Stats strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '1px',
        background: 'var(--border)',
        border: '1px solid var(--border)',
      }}>
        {CATEGORIES.map(cat => (
          <Link key={cat.key} to={cat.path} style={{
            background: 'var(--bg-card)',
            padding: '14px 16px',
            textDecoration: 'none',
            transition: 'background 0.2s',
            display: 'block',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card-hover)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; }}
          >
            <div style={{ width: '20px', height: '3px', background: cat.color, marginBottom: '10px' }} />
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Merriweather, serif' }}>
              {(allNews[cat.key] || []).length}+
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: '2px' }}>
              {cat.label}
            </div>
          </Link>
        ))}
      </div>

      {/* Hero + sidebar */}
      <section>
        <hr className="rule-accent" />
        <div className="section-title" style={{ marginBottom: '18px' }}>Top Story</div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: '1px',
          background: 'var(--border)',
          border: '1px solid var(--border)',
        }}>
          <HeroCard article={heroArticle} toggleBookmark={toggleBookmark} isBookmarked={isBookmarked} />
          <div style={{ background: 'var(--bg-card)', display: 'flex', flexDirection: 'column' }}>
            {(allNews.national || []).slice(0, 4).map((a, i) => (
              <div key={a.url + i} style={{
                padding: '14px 18px',
                borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
                transition: 'background 0.2s',
                cursor: 'pointer',
                flex: 1,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card-hover)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{
                  width: '28px', height: '28px', flexShrink: 0,
                  background: 'rgba(26,110,181,0.12)',
                  border: '1px solid rgba(77,163,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', fontWeight: 800, color: '#4da3ff',
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.62rem', color: '#4da3ff', fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '5px' }}>
                    National
                  </div>
                  <p style={{
                    fontFamily: 'Merriweather, Georgia, serif',
                    fontSize: '0.83rem', fontWeight: 700, color: 'var(--text-primary)',
                    lineHeight: 1.45,
                    display: '-webkit-box', WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical', overflow: 'hidden',
                  }}>
                    {a.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category sections */}
      {CATEGORIES.map(cat => {
        const items = (allNews[cat.key] || []).slice(0, 3);
        if (!items.length) return null;
        return (
          <section key={cat.key}>
            <hr className="rule-accent" style={{ borderTopColor: cat.color }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
              <div className="section-title">{cat.label}</div>
              <Link to={cat.path} style={{
                color: 'var(--text-secondary)',
                fontSize: '0.72rem',
                fontWeight: 700,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                transition: 'color 0.2s',
                borderBottom: '1px solid var(--border)',
                paddingBottom: '1px',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = cat.color; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                View All
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
              gap: '1px',
              background: 'var(--border)',
              border: '1px solid var(--border)',
            }}>
              {items.map((article, i) => (
                <div key={article.url + i} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <NewsCard {...article} toggleBookmark={toggleBookmark} isBookmarked={isBookmarked} />
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* Footer band */}
      <div style={{
        borderTop: '3px solid var(--primary)',
        borderBottom: '1px solid var(--border)',
        padding: '24px 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
      }}>
        <div>
          <div style={{ fontFamily: 'Merriweather, Georgia, serif', fontWeight: 900,
            fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
            NewsFlow — Independent Reporting
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
            All categories in one place. Updated continuously.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <Link key={cat.key} to={cat.path} className="read-more-btn"
              style={{ background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-secondary)', fontSize: '0.68rem' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.color = cat.color; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
