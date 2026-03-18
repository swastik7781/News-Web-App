import NewsCard from '../components/NewsCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import useNews from '../hooks/useNews';

export default function CategoryPage({
  category,
  title,
  description,
  color,
  queryOverride,
  toggleBookmark,
  isBookmarked,
}) {
  const { articles, loading, error, retry, page, setPage, totalPages } = useNews(category, queryOverride);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingTop: '28px' }}>

      {/* Page header */}
      <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '18px' }}>
        <div style={{ width: '36px', height: '3px', background: color || 'var(--primary)', marginBottom: '12px' }} />
        <h1 style={{
          fontFamily: 'Merriweather, Georgia, serif',
          fontSize: 'clamp(1.5rem, 4vw, 2.3rem)',
          fontWeight: 900,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
          marginBottom: '8px',
        }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.65, maxWidth: '680px' }}>
          {description}
        </p>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          marginTop: '14px',
          padding: '4px 12px',
          border: `1px solid ${color || 'var(--primary)'}`,
          background: 'transparent',
        }}>
          <div style={{
            width: '7px', height: '7px',
            background: color || 'var(--primary)',
            borderRadius: '50%',
          }} />
          <span style={{
            fontSize: '0.65rem', fontWeight: 700,
            color: color || 'var(--primary)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>
            Live Updates
          </span>
        </div>
      </div>

      {/* Content */}
      {loading && <Loader message={`Loading ${title}...`} />}
      {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && articles.length === 0 && (
        <ErrorMessage message="No articles found for this category." onRetry={retry} />
      )}
      {!loading && !error && articles.length > 0 && (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
            gap: '1px',
            background: 'var(--border)',
            border: '1px solid var(--border)',
          }}>
            {articles.map((article, i) => (
              <div key={article.url + i} className="animate-fade-in-up" style={{ animationDelay: `${i * 55}ms` }}>
                <NewsCard
                  {...article}
                  category={category}
                  toggleBookmark={toggleBookmark}
                  isBookmarked={isBookmarked}
                />
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </>
      )}
    </div>
  );
}
