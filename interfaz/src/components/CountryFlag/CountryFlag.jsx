export function CountryFlag({ code, size = 'md' }) {
  const dimensions =
    size === 'lg'
      ? { width: 40, height: 28 }
      : size === 'sm'
        ? { width: 24, height: 17 }
        : { width: 32, height: 22 };

  return (
    <span
      className="country-flag"
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        flexShrink: 0,
        borderRadius: '5px',
        overflow: 'hidden',
        boxShadow: '0 0 0 1px rgba(26, 36, 66, 0.1)',
      }}
    >
      {code === 'CO' && (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 32 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="11" fill="#FCD116" />
          <rect y="11" width="32" height="5.5" fill="#003893" />
          <rect y="16.5" width="32" height="5.5" fill="#CE1126" />
        </svg>
      )}

      {code === 'BR' && (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 32 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="22" fill="#009B3A" />
          <path d="M16 3L28 11L16 19L4 11L16 3Z" fill="#FEDF00" />
          <circle cx="16" cy="11" r="4.5" fill="#002776" />
          <path
            d="M11.8 10.3C14.6 9.5 17.7 10 20.3 11.7"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      )}

      {code === 'AR' && (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 32 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="7.33" fill="#74ACDF" />
          <rect y="7.33" width="32" height="7.34" fill="#FFFFFF" />
          <rect y="14.67" width="32" height="7.33" fill="#74ACDF" />
          <circle cx="16" cy="11" r="2.2" fill="#F6B40E" />
        </svg>
      )}
    </span>
  );
}
