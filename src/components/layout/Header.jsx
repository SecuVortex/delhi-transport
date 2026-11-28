import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';
import { GlobalSearchModal } from '../common/GlobalSearchModal.jsx';
import { CitizenServicesModal } from '../common/CitizenServicesModal.jsx';
import { RunningBusLogo } from '../common/RunningBusLogo.jsx';

/**
 * Clean, Citizen-Accessible Top Navigation Bar
 * Includes Government Portal Accessibility & Citizen Controls:
 * - Search Toggle (/)
 * - Text Size Zoom (A- / A+) for seniors
 * - Helplines & Fares modal button
 * - Light / Dark Theme Toggle
 * - Tri-lingual Language Switcher (EN | हिं | اردو)
 */
export function Header({
  onOpenMobile,
  onNavigate,
  onSelectStop,
  onSelectRoute
}) {
  const {
    resolvedTheme,
    toggleTheme,
    language,
    setLanguage,
    textScale,
    stepTextScale,
    t
  } = useSettings();
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isHelplineOpen, setIsHelplineOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (
        (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') ||
        ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K'))
      ) {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleStopSelected = (stopName) => {
    setIsSearchModalOpen(false);
    if (onSelectStop) {
      onSelectStop(stopName);
    } else if (onNavigate) {
      onNavigate('journey');
    }
  };

  const handleRouteSelected = (routeName) => {
    setIsSearchModalOpen(false);
    if (onSelectRoute) {
      onSelectRoute(routeName);
    } else if (onNavigate) {
      onNavigate('live-map');
    }
  };

  return (
    <header
      className="top-header"
      role="banner"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: 'var(--header-height, 64px)',
        padding: '0 16px',
        backgroundColor: 'var(--bg-card)',
        borderBottom: '1px solid var(--border-line)',
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-header, 30)'
      }}
    >
      {/* Left: Mobile Menu Toggle + Brand */}
      <div
        className="header-left"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minWidth: 0
        }}
      >
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobile}
          aria-label="Open mobile navigation"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => onNavigate && onNavigate('journey')}>
          <RunningBusLogo size={22} />
          <span
            style={{
              fontWeight: 800,
              fontSize: '15px',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap'
            }}
          >
            MetroTransit
          </span>
        </div>
      </div>

      {/* Right: Citizen Accessibility, Helplines, Search, Theme, EN/HI/UR */}
      <div
        className="header-right"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          flexShrink: 0
        }}
      >
        {/* Text Size Controls (A- / A+) for Senior Citizens */}
        <div
          className="header-a11y-zoom"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            borderRadius: '8px',
            height: '32px',
            padding: '0 4px',
            gap: '2px'
          }}
          title={t('text_size_label') || 'Text Size'}
        >
          <button
            type="button"
            onClick={() => stepTextScale(-1)}
            disabled={textScale === 'normal'}
            aria-label="Decrease text size"
            style={{
              background: 'transparent',
              border: 'none',
              color: textScale === 'normal' ? 'var(--text-muted)' : 'var(--text-primary)',
              fontSize: '11px',
              fontWeight: 700,
              padding: '2px 5px',
              cursor: textScale === 'normal' ? 'default' : 'pointer'
            }}
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => stepTextScale(1)}
            disabled={textScale === 'xlarge'}
            aria-label="Increase text size"
            style={{
              background: 'transparent',
              border: 'none',
              color: textScale === 'xlarge' ? 'var(--text-muted)' : 'var(--text-primary)',
              fontSize: '12.5px',
              fontWeight: 800,
              padding: '2px 5px',
              cursor: textScale === 'xlarge' ? 'default' : 'pointer'
            }}
          >
            A+
          </button>
        </div>

        {/* Citizen Helplines & Fares Button */}
        <button
          type="button"
          className="helpline-toggle-btn"
          onClick={() => setIsHelplineOpen(true)}
          title={t('helpline_btn')}
          aria-label={t('helpline_btn')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            color: 'var(--text-primary)',
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '11.5px',
            fontWeight: 600,
            cursor: 'pointer',
            height: '32px'
          }}
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#16A34A" strokeWidth="2.2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span className="search-btn-label">{t('helpline_btn')}</span>
        </button>

        {/* Global Search Toggle */}
        <button
          type="button"
          className="search-toggle-btn"
          onClick={() => setIsSearchModalOpen(true)}
          title="Search Delhi transit stops & routes (/)"
          aria-label="Open Global Search"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            color: 'var(--text-muted)',
            padding: '4px 9px',
            borderRadius: 'var(--btn-radius, 8px)',
            fontSize: '12px',
            cursor: 'pointer',
            height: '32px'
          }}
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }} className="search-btn-label">
            {t('search_btn')}
          </span>
        </button>

        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={resolvedTheme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          title={resolvedTheme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            borderRadius: 'var(--btn-radius, 8px)',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            color: 'var(--text-primary)',
            cursor: 'pointer'
          }}
        >
          {resolvedTheme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#F59E0B" strokeWidth="2.2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        {/* IRCTC-Style Single-Click Globe Language Toggle (English <-> Hindi) */}
        <button
          type="button"
          className="lang-globe-toggle inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium"
          onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
          title={language === 'hi' ? 'Switch to English' : 'Switch to Hindi'}
          aria-label={language === 'hi' ? 'Switch to English' : 'Switch to Hindi'}
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            color: 'var(--text-primary)',
            height: '32px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            transition: 'transform 120ms ease, background-color 150ms ease'
          }}
          onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)'; }}
          onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          <span style={{ fontSize: '12.5px', fontWeight: 600, lineHeight: 1 }}>
            {language === 'hi' ? 'English' : 'हिन्दी'}
          </span>
        </button>
      </div>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectStop={handleStopSelected}
        onSelectRoute={handleRouteSelected}
      />

      {/* Government Portal Helplines, Fares & Quick Guide Modal */}
      <CitizenServicesModal
        isOpen={isHelplineOpen}
        onClose={() => setIsHelplineOpen(false)}
      />
    </header>
  );
}

export default Header;
