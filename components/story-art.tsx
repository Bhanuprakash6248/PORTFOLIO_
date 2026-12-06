type ArtProps = {
  kind: 'wires' | 'ship' | 'pronix' | 'regions' | 'agents' | 'build' | 'next';
  active?: boolean;
};

export function StoryArt({ kind, active = true }: ArtProps) {
  const pulse = active ? 'h-44 w-full text-ink' : 'h-44 w-full text-ink opacity-40';

  if (kind === 'wires') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        <path d="M20 140 H90 V70 H150" fill="none" stroke="#5ED6C4" strokeWidth="2" />
        <path d="M20 40 H70 V110 H130" fill="none" stroke="#F2B544" strokeWidth="2" />
        <circle cx="20" cy="140" r="4" fill="#5ED6C4" />
        <circle cx="20" cy="40" r="4" fill="#F2B544" />
        <rect x="150" y="48" width="100" height="64" rx="18" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M168 80 H232" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      </svg>
    );
  }

  if (kind === 'ship') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        <rect x="40" y="110" width="200" height="22" rx="6" fill="#5ED6C4" opacity="0.85" />
        <rect x="70" y="78" width="150" height="22" rx="6" fill="#F2B544" />
        <rect x="100" y="46" width="90" height="22" rx="6" fill="currentColor" />
      </svg>
    );
  }

  if (kind === 'pronix') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        <circle cx="70" cy="90" r="28" fill="none" stroke="#F2B544" strokeWidth="2" />
        <circle cx="190" cy="90" r="36" fill="none" stroke="#5ED6C4" strokeWidth="2" />
        <path d="M98 90 H154" stroke="currentColor" strokeWidth="2" />
        <text x="70" y="94" textAnchor="middle" fontSize="12" fill="currentColor">
          you
        </text>
        <text x="190" y="94" textAnchor="middle" fontSize="12" fill="currentColor">
          XO
        </text>
      </svg>
    );
  }

  if (kind === 'regions') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        {[
          ['US', 50],
          ['CA', 110],
          ['LATAM', 185],
        ].map(([label, x], i) => (
          <g key={label}>
            <circle cx={x} cy={70} r={18 + i * 2} fill="none" stroke={i === 2 ? '#F2B544' : '#5ED6C4'} strokeWidth="2" />
            <text x={x} y={120} textAnchor="middle" fontSize="12" fill="currentColor">
              {label}
            </text>
          </g>
        ))}
        <text x="140" y="160" textAnchor="middle" fontSize="12" fill="#5ED6C4">
          EN · ES · FR · PT
        </text>
      </svg>
    );
  }

  if (kind === 'agents') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        <rect x="24" y="60" width="70" height="48" rx="10" fill="none" stroke="#5ED6C4" strokeWidth="2" />
        <text x="59" y="88" textAnchor="middle" fontSize="12" fill="currentColor">
          bot
        </text>
        <path d="M100 84 H150" stroke="#F2B544" strokeWidth="2" />
        <circle cx="196" cy="84" r="32" fill="none" stroke="#F2B544" strokeWidth="2" />
        <text x="196" y="88" textAnchor="middle" fontSize="12" fill="currentColor">
          agent
        </text>
      </svg>
    );
  }

  if (kind === 'build') {
    return (
      <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
        <rect x="108" y="24" width="64" height="132" rx="12" fill="none" stroke="#5ED6C4" strokeWidth="2" />
        <rect x="120" y="44" width="40" height="8" rx="2" fill="#F2B544" />
        <rect x="120" y="62" width="40" height="8" rx="2" fill="currentColor" opacity="0.8" />
        <rect x="120" y="80" width="28" height="8" rx="2" fill="currentColor" opacity="0.45" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 180" className={pulse} aria-hidden>
      <text x="20" y="78" fontSize="22" fill="#F2B544">
        AI engineer
      </text>
      <text x="20" y="112" fontSize="22" fill="#5ED6C4">
        Full-stack
      </text>
      <text x="20" y="146" fontSize="22" fill="currentColor">
        Builder
      </text>
    </svg>
  );
}
