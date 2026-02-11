import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import waveLogo from '../../assets/Wave.svg';
import './Header.scss';

const NAV_ITEMS = ['DISCOVER', 'CREATORS', 'SELL', 'STATS'];
const SCROLL_THRESHOLD = 10;

function Header({ animDuration = 0.6 }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const headerClassName = [
    'header',
    scrolled && 'header--scrolled',
    menuOpen && 'header--menu-open',
  ].filter(Boolean).join(' ');

  return (
    <>
      <motion.header
        className={headerClassName}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: animDuration, ease: 'easeOut' }}
      >
        <div className="header__container">
          <div className="header__left">
            <a href="/" className="header__logo">
              <img className="header__logo-icon" src={waveLogo} alt="DiveSea" width="53" height="53" />
              <span className="header__logo-text">DiveSea</span>
            </a>
            <nav className="header__nav">
              {NAV_ITEMS.map((item) => (
                <a key={item} href="#" className="header__link" data-text={item}>
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <button
            className="header__burger"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <nav className="mobile-menu__nav">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="mobile-menu__link"
                  onClick={closeMenu}
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
