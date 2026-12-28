import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header({ onCtaClick }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleCtaClick = (e) => {
    if (onCtaClick) {
      e.preventDefault();
      onCtaClick();
    }
  };

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header>
      
        <div className="nav-container">
            <Link to="/" className="logo" onClick={handleLogoClick}>
                <img src="https://res.cloudinary.com/dvikl5pda/image/upload/c_scale,w_280,f_auto,q_auto/v1784148593/logo-without-bg-white_rhu62f.png" alt="Salerev AI Logo" width="140" height="40" fetchPriority="high" decoding="sync" />
            </Link>
 
            {/* Navigation Links (Centered) */}
            <div className={`nav-menu ${isMenuOpen ? 'open' : ''}`} id="nav-menu">
                <nav className="nav-links" aria-label="Main" onClick={(e) => e.target.closest('a') && closeMenu()}>
                    <Link to="/#how-it-works">The Problem</Link>
                    <Link to="/#product">The Solution</Link>
                    <Link to="/#results">Impact</Link>
                    <Link to="/#why-us">Why Us</Link>
                    <Link to="/#faq">FAQ</Link>
                    <a href="https://app.salerevai.com/" target="_blank" rel="noopener noreferrer" className="mobile-login-link">Login</a>
                    <Link to="/book-demo" className="mobile-cta-link" onClick={handleCtaClick}>Book a Demo</Link>
                </nav>
            </div>
 
            {/* Actions (Right) */}
            <div className="nav-actions">
                <a href="https://app.salerevai.com/" target="_blank" rel="noopener noreferrer" className="btn-nav-login">Login</a>
                <Link to="/book-demo" className="btn-nav-cta" onClick={(e) => { closeMenu(); handleCtaClick(e); }}>Book a Demo</Link>
                {/* Mobile Menu Toggle */}
                <button
                  type="button"
                  className="hamburger"
                  aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMenuOpen}
                  aria-controls="nav-menu"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
    
    </header>
  );
}
