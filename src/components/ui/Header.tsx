import React, { useState, useEffect, useRef, useCallback } from 'react';

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handleScroll = useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  }, []);

  const navLinks = (
    <>
      <a href="#home" style={styles.link} onClick={(e) => handleScroll(e, 'home')}>Home</a>
      <a href="#about-me" style={styles.link} onClick={(e) => handleScroll(e, 'about-me')}>About</a>
      <a href="#work" style={styles.link} onClick={(e) => handleScroll(e, 'work')}>Work</a>
      <a href="#contact" style={styles.link} onClick={(e) => handleScroll(e, 'contact')}>Contact</a>
    </>
  );

  return (
    <header style={styles.header}>
      <div style={styles.logo}>Remo Villarreal</div>

      {!isMobile ? (
        <nav aria-label="Main navigation" style={styles.navList}>{navLinks}</nav>
      ) : (
        <>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={styles.hamburger}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
          {menuOpen && (
            <div
              ref={menuRef}
              role="dialog"
              aria-label="Navigation menu"
              style={{
                ...styles.mobileMenu,
                transform: 'translateX(0)',
                transition: 'transform 0.3s ease-in-out',
              }}
            >
              <button
                onClick={() => setMenuOpen(false)}
                style={styles.closeButton}
                aria-label="Close navigation menu"
              >
                ✕
              </button>
              <nav aria-label="Main navigation" style={styles.mobileLinks}>{navLinks}</nav>
            </div>
          )}
        </>
      )}
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: 'rgba(0, 0, 0, 0)',
    position: 'absolute',
    width: '100%',
    maxWidth: '1000px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: 0,
    zIndex: 12,
    color: 'white',
    fontFamily: "'Poppins', sans-serif",
    boxSizing: 'border-box',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
  },
  navList: {
    display: 'flex',
    gap: '2rem',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '1rem',
    cursor: 'pointer',
    margin: '1rem 0',
    display: 'block',
  },
  hamburger: {
    fontSize: '1.5rem',
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    zIndex: 13,
  },
  mobileMenu: {
    position: 'fixed',
    top: 0,
    right: 0,
    height: '100vh',
    width: '75%',
    maxWidth: '300px',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    zIndex: 13,
  },
  mobileLinks: {
    marginTop: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  closeButton: {
    fontSize: '1.5rem',
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    alignSelf: 'flex-end',
  },
};

export default Header;
