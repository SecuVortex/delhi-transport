import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';
import { GlobalSearchModal } from '../common/GlobalSearchModal.jsx';
import { CitizenServicesModal } from '../common/CitizenServicesModal.jsx';
import { RunningBusLogo } from '../common/RunningBusLogo.jsx';

/**
 * Modern Centered Navigation Bar (Header)
 * - Left: Clean borderless 3-line hamburger button (h-10 w-10 rounded-full)
 * - Center: True centered brand on mobile and desktop (<RunningBusLogo /> + bold MetroTransit wordmark)
 * - Right: Clean borderless controls (Search icon, Theme toggle, IRCTC-style Language toggle)
 * - Monochrome Light (#ffffff) & Dark (#141417) with soft bottom shadow
 */
export function Header({
  onOpenMobile,
  isSidebarCollapsed = false,
  onNavigate,
  onSelectStop,
  onSelectRoute
}) {
  const {
    resolvedTheme,
    toggleTheme,
    language,
    setLanguage,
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

  const isDark = resolvedTheme === 'dark';

  return (
    <header
      className="top-header sticky top-0 z-30 h-16 w-full px-4 md:px-6 transition-colors duration-200"
      role="banner"
      style={{
        height: '64px',
        backgroundColor: isDark ? '#141417' : '#ffffff',
        boxShadow: isDark ? 'none' : '0 2px 12px rgba(0, 0, 0, 0.06)',
        borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        width: '100%',
        paddingLeft: '16px',
        paddingRight: '16px'
      }}
    >
      {/* Left: Desktop Hamburger Toggle + Left-Aligned Brand Lockup */}
      <div
        className="header-left"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          gap: '8px',
          minWidth: 0
        }}
      >
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="header-menu-toggle h-10 w-10 rounded-full items-center justify-center transition-colors cursor-pointer"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            padding: 0,
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'background-color 150ms ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>

        <div
          className="header-brand-lockup"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            userSelect: 'none',
            minWidth: 0
          }}
          onClick={() => onNavigate && onNavigate('journey')}
        >
          <span className="header-brand-bus-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <RunningBusLogo size={24} animated={false} />
          </span>
          <span
            className="brand-wordmark font-bold tracking-tight text-lg"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '18px',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap'
            }}
          >
            MetroTransit
          </span>
        </div>
      </div>

      {/* Right: Clean, borderless minimal controls */}
      <div
        className="header-right"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '6px'
        }}
      >
        {/* Search Icon */}
        <button
          type="button"
          onClick={() => setIsSearchModalOpen(true)}
          title="Search Delhi transit stops & routes (/)"
          aria-label="Open Global Search"
          className="h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background-color 150ms ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          className="h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background-color 150ms ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          {isDark ? (
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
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
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        {/* IRCTC-style Language Toggle */}
        <button
          type="button"
          onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
          title={language === 'hi' ? 'Switch to English' : 'Switch to Hindi'}
          aria-label={language === 'hi' ? 'Switch to English' : 'Switch to Hindi'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            padding: '6px 10px',
            borderRadius: '9999px',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            transition: 'transform 120ms ease, background-color 150ms ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          <span style={{ fontSize: '12px', fontWeight: 600, lineHeight: 1 }}>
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

      {/* Government Portal Helplines & Fares Modal */}
      <CitizenServicesModal
        isOpen={isHelplineOpen}
        onClose={() => setIsHelplineOpen(false)}
      />
    </header>
  );
}

export default Header;
