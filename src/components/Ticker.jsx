import { MOCK_DATA } from '../utils/newsApi';

const ALL_HEADLINES = [
  ...MOCK_DATA.world.slice(0, 3),
  ...MOCK_DATA.national.slice(0, 3),
  ...MOCK_DATA.tech.slice(0, 2),
  ...MOCK_DATA.science.slice(0, 2),
].map(a => a.title);

export default function Ticker() {
  return (
    <div style={{ background: '#cc0000', padding: '7px 0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{
          background: '#8a0000',
          padding: '0 14px',
          fontWeight: 800,
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'white',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          borderRight: '1px solid rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
        }}>
          Breaking
        </div>
        <div className="ticker-wrap" style={{ flex: 1, overflow: 'hidden' }}>
          <span className="ticker-content" style={{
            color: 'white',
            fontSize: '0.78rem',
            fontWeight: 500,
            paddingLeft: '20px',
          }}>
            {ALL_HEADLINES.map((h, i) => (
              <span key={i} style={{ marginRight: '64px' }}>
                {h}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
