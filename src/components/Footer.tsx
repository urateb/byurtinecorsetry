export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a href="#hero" className="nav-wordmark" aria-label="BYURTINE, back to top">
          <svg className="footer-monogram" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
            <circle cx="60" cy="60" r="59" fill="#262420" />
            <g fontFamily="Georgia, serif" fontSize="78" textAnchor="middle" fill="#EEEAE1">
              <text x="42" y="85">B</text>
              <text x="73" y="85" fontStyle="italic">U</text>
            </g>
          </svg>
          BYURTINE
        </a>
        <div className="footer-links editorial-label">
          <a href="mailto:hello@byurtine.com" className="footer-email">hello@byurtine.com</a>
          <a href="https://instagram.com/byurtine" target="_blank" rel="noopener noreferrer" aria-label="BYURTINE on Instagram (opens in new tab)">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
