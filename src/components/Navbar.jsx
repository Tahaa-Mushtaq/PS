import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Terminal, Send } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

export default function Navbar({ theme, toggleTheme, personalInfo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleThemeClick = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    retroSound.playThemeToggle(nextTheme === 'dark');
    toggleTheme();
  };

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`retro-navbar ${isScrolled ? 'retro-navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a
          href="#hero"
          className="navbar-brand"
          onClick={() => retroSound.playClick()}
          onMouseEnter={() => retroSound.playHover()}
        >
          <div className="brand-icon-box">
            <Terminal size={18} />
          </div>
          <span className="brand-name">
            {personalInfo.name.split(' ')[0]}<span className="retro-brand-accent">.EXE</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => retroSound.playClick()}
                  onMouseEnter={() => retroSound.playHover()}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="navbar-actions">
          <button
            onClick={handleThemeClick}
            className="retro-icon-btn"
            aria-label="Toggle Theme"
            title={`Switch to ${theme === 'dark' ? 'Retro Light' : 'Retro Dark'} Mode`}
            onMouseEnter={() => retroSound.playHover()}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#contact"
            className="retro-btn retro-btn-yellow btn-sm desktop-only"
            onClick={() => retroSound.playClick()}
            onMouseEnter={() => retroSound.playHover()}
          >
            <span>CONNECT</span>
            <Send size={14} />
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => {
              retroSound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer retro-window">
          <div className="retro-window-header">
            <div className="retro-window-dots">
              <span className="retro-dot dot-red"></span>
              <span className="retro-dot dot-yellow"></span>
              <span className="retro-dot dot-green"></span>
            </div>
            <span className="retro-window-title">MENU.SYS</span>
          </div>
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mobile-drawer-cta">
              <a
                href="#contact"
                className="retro-btn retro-btn-yellow w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                GET IN TOUCH
              </a>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        .retro-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--header-height);
          z-index: 1000;
          transition: all var(--transition-normal);
          padding: 0.5rem 0;
        }

        .retro-navbar-scrolled {
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: var(--border-width) solid var(--border-color);
          box-shadow: 0 4px 0px var(--border-color);
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          padding: 0 0.5rem;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.2rem;
          color: var(--text-primary);
          text-transform: uppercase;
          flex-shrink: 0;
          margin-left: -0.75rem;
        }

        .brand-icon-box {
          width: 36px;
          height: 36px;
          border-radius: 0px;
          background: var(--accent-magenta);
          color: #E8E4D4;
          border: var(--border-width) solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .retro-brand-accent {
          font-family: var(--font-pixel);
          background: var(--accent-yellow);
          color: #171717;
          padding: 0.1rem 0.35rem;
          border-radius: 0px;
          border: 1.5px solid var(--border-color);
          margin-left: 0.45rem;
          font-size: 0.65em;
        }

        .desktop-nav {
          margin-left: 1.5rem;
          margin-right: auto;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 1rem;
          list-style: none;
        }

        .nav-link {
          font-family: var(--font-pixel);
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.02em;
          color: var(--text-secondary);
          padding: 0.4rem 0.65rem;
          border-radius: 0px;
          border: 2px solid transparent;
          transition: all var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-card-secondary);
          border-color: var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .nav-link.active {
          color: #E8E4D4;
          background: var(--accent-magenta);
          border-color: var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .retro-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 0px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }

        .retro-icon-btn:hover {
          transform: translate(1px, 1px);
          box-shadow: 1px 1px 0px var(--border-color);
          background: var(--accent-yellow);
        }

        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
        }

        .mobile-menu-btn {
          display: none;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          color: var(--text-primary);
        }

        .mobile-nav-drawer {
          position: absolute;
          top: calc(var(--header-height) + 8px);
          left: 1rem;
          right: 1rem;
          background: var(--bg-card);
          padding: 0;
          z-index: 1001;
        }

        .mobile-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.25rem;
        }

        .mobile-nav-link {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-primary);
          display: block;
          padding: 0.6rem 1rem;
          border-radius: 8px;
          border: 2px solid var(--border-color);
          background: var(--bg-card-secondary);
        }

        .mobile-nav-link.active {
          background: var(--accent-yellow);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .mobile-drawer-cta {
          margin-top: 0.5rem;
        }

        .w-full {
          width: 100%;
        }

        @media (max-width: 850px) {
          .desktop-nav, .desktop-only {
            display: none;
          }
          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
