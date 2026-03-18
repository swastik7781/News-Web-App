export default function Loader({ message = 'Fetching latest news...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px',
      gap: '18px',
    }}>
      <div className="spinner" />
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.82rem',
        fontWeight: 500,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}>
        {message}
      </p>
    </div>
  );
}
