// Shop logo: a sprout icon inside a ring, plus the shop name.
// The icon is an inline SVG (drawn with code), so it stays sharp at any size
// and takes its colour from CSS ("currentColor").
export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
        {/* outer ring */}
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {/* stem */}
        <path d="M20 30V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        {/* left leaf */}
        <path d="M20 23C13.5 23 10.5 18.5 11 13.5C16 13.5 19.5 16.5 20 23Z" fill="currentColor" />
        {/* right leaf */}
        <path d="M20 18.5C20.3 12.5 24 9 29 9C29.3 14.5 25.5 18.5 20 18.5Z" fill="currentColor" />
        {/* soil line */}
        <path d="M14 30.5H26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>

      {/* Shop name with a small tagline underneath */}
      <span className="logo-text">
        <span className="logo-name">Plant Shop</span>
        <span className="logo-tagline">Plants &amp; Garden</span>
      </span>
    </span>
  );
}
