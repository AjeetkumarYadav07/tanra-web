'use client'

const MEDIA_CARDS = [
  {
    id: 'etv',
    label: 'ETV Rajasthan',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="ETV Rajasthan">
        <text x="14" y="34" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="24" fill="#0B72B9">
          e
        </text>
        <text x="29" y="34" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="21" fill="#E87722">
          tv
        </text>
        <rect x="64" y="18" width="96" height="22" rx="3" fill="#0B5394" />
        <text x="112" y="33" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="13" fill="#FFFFFF">
          राजस्थान
        </text>
      </svg>
    ),
  },
  {
    id: 'bhaskar',
    label: 'Dainik Bhaskar',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="Dainik Bhaskar">
        <circle cx="90" cy="17" r="9" fill="#F59E0B" />
        <text x="90" y="45" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="18" fill="#1F1916">
          दैनिक भास्कर
        </text>
      </svg>
    ),
  },
  {
    id: 'patrika',
    label: 'Rajasthan Patrika',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="Rajasthan Patrika">
        <text x="90" y="33" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="17" fill="#1F1916">
          राजस्थान पत्रिका
        </text>
        <rect x="20" y="40" width="140" height="3" rx="1.5" fill="#DC2626" />
      </svg>
    ),
  },
  {
    id: 'news18',
    label: 'News18',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="News18">
        <rect x="30" y="17" width="84" height="28" rx="2" fill="#0D2240" />
        <text x="72" y="36" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="15" fill="#FFFFFF">
          NEWS
        </text>
        <rect x="114" y="11" width="32" height="24" rx="2" fill="#E11D2E" />
        <text x="130" y="29" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="15" fill="#FFFFFF">
          18
        </text>
      </svg>
    ),
  },
  {
    id: 'bigfm',
    label: 'Big FM',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="Big FM">
        <circle cx="56" cy="30" r="20" fill="#FDE047" />
        <text x="56" y="36" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="18" fill="#111827">
          big
        </text>
        <rect x="80" y="15" width="60" height="30" rx="3" fill="#0284C7" />
        <text x="110" y="37" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="22" fill="#FFFFFF">
          fm
        </text>
      </svg>
    ),
  },
  {
    id: 'zeepunjabi',
    label: 'Zee Punjabi',
    svg: (
      <svg viewBox="0 0 180 60" width="142" height="46" role="img" aria-label="Zee Punjabi">
        <defs>
          <radialGradient id="zeeGold" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
        </defs>
        <circle cx="52" cy="30" r="19" fill="url(#zeeGold)" />
        <text x="52" y="35" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="14" fill="#FFFFFF">
          ZEE
        </text>
        <text x="113" y="35" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="15" fill="#D99B26">
          ਪੰਜਾਬੀ
        </text>
      </svg>
    ),
  },
]

/**
 * Media Spotlight ("Featured On") band with automatic right-to-left continuous marquee carousel.
 */
export default function MediaSpotlight() {
  const duplicated = [...MEDIA_CARDS, ...MEDIA_CARDS]

  return (
    <section className="spotlight-section" aria-label="Media spotlight">
      <div className="spotlight-eyebrow">MEDIA SPOTLIGHT</div>
      <h2 className="spotlight-title">
        <span className="featured-word">Featured</span>{' '}
        <span className="on-word">On</span>
      </h2>

      <div className="spotlight-marquee-wrap">
        <div className="spotlight-marquee-track">
          {duplicated.map((item, idx) => (
            <div
              className="spotlight-card"
              key={`${item.id}-${idx}`}
              aria-label={item.label}
              aria-hidden={idx >= MEDIA_CARDS.length}
            >
              {item.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
