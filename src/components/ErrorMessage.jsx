export default function ErrorMessage({ message = 'Failed to load news. Please try again.', onRetry }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px',
      gap: '14px',
      textAlign: 'center',
      border: '1px solid var(--border)',
      background: 'var(--bg-card)',
    }}>
      <div style={{
        width: '44px', height: '44px',
        border: '2px solid var(--primary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--primary)" strokeWidth="2.5">
          <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
        </svg>
      </div>
      <h3 style={{
        fontFamily: 'Merriweather, Georgia, serif',
        fontSize: '1rem', fontWeight: 700,
        color: 'var(--text-primary)',
      }}>
        Something went wrong
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '380px', lineHeight: 1.65 }}>
        {message}
      </p>
      {onRetry && (
        <button onClick={onRetry} className="read-more-btn" style={{ marginTop: '6px' }}>
          Try Again
        </button>
      )}
    </div>
  );
}
