export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      marginTop: '40px',
      flexWrap: 'wrap',
    }}>
      <button
        className="page-btn"
        disabled={page === 1}
        onClick={() => setPage(p => p - 1)}
      >
        ← Prev
      </button>

      {pages.map(p => (
        <button
          key={p}
          className={`page-btn${p === page ? ' active' : ''}`}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}

      <button
        className="page-btn"
        disabled={page === totalPages}
        onClick={() => setPage(p => p + 1)}
      >
        Next →
      </button>
    </div>
  );
}
