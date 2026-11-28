import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { CitizenServicesModal } from '../components/common/CitizenServicesModal.jsx';

/**
 * Home Hero Page
 * Welcoming, animated, senior-friendly entry screen for Delhi Bus Transit:
 * - Animated Delhi bus route flow visual
 * - Instant 1-step Quick Trip Finder (jumps straight to Journey Planner)
 * - 3 concise citizen/operator gateway cards
 * - Direct links to Helplines, Policies, Settings & Help
 */
export function HomePage({ onNavigate, onSelectProfile, onPlanTrip }) {
  const { t } = useSettings();
  const [quickOrigin, setQuickOrigin] = useState('Anand Vihar ISBT');
  const [quickDest, setQuickDest] = useState('Mandi House Roundabout');
  const [isHelplineOpen, setIsHelplineOpen] = useState(false);

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (onPlanTrip) {
      onPlanTrip(quickOrigin, quickDest);
    } else if (onNavigate) {
      onNavigate('journey');
    }
  };

  return (
    <div className="page-container page-view-animated" style={{ gap: '20px' }}>
      {/* Hero Banner Card */}
      <section
        className="ui-card card-rise-in"
        style={{
          padding: '28px 26px',
          borderRadius: '14px',
          border: '1px solid var(--border-line)',
          backgroundColor: 'var(--bg-card)',
          boxShadow: 'var(--shadow-card)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }}
      >
        {/* Left: Editorial Copy, Quick Search & CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              alignSelf: 'flex-start',
              padding: '4px 12px',
              borderRadius: '999px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-line)',
              fontSize: '11.5px',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <span
              className="live-pulse-dot"
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#16A34A',
                display: 'inline-block'
              }}
            />
            <span>{t('hero_badge')}</span>
          </div>

          <h1
            style={{
              fontSize: '26px',
              lineHeight: 1.2,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
              margin: 0
            }}
          >
            {t('hero_title')}
          </h1>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.55,
              color: 'var(--text-muted)',
              margin: 0
            }}
          >
            {t('hero_subtitle')}
          </p>

          {/* Compact Hero Trip Finder */}
          <form
            onSubmit={handleQuickSubmit}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              padding: '10px',
              borderRadius: '10px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-line)'
            }}
          >
            <input
              type="text"
              value={quickOrigin}
              onChange={(e) => setQuickOrigin(e.target.value)}
              placeholder={t('from_placeholder')}
              aria-label={t('origin')}
              style={{
                flex: '1 1 150px',
                height: '38px',
                padding: '0 10px',
                fontSize: '13px'
              }}
            />
            <input
              type="text"
              value={quickDest}
              onChange={(e) => setQuickDest(e.target.value)}
              placeholder={t('to_placeholder')}
              aria-label={t('destination')}
              style={{
                flex: '1 1 150px',
                height: '38px',
                padding: '0 10px',
                fontSize: '13px'
              }}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ height: '38px', padding: '0 16px', fontWeight: 700, flex: '0 0 auto' }}
            >
              {t('find_routes')}
            </button>
          </form>

          {/* Primary Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '2px' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate && onNavigate('journey')}
              style={{ padding: '9px 18px', fontSize: '13px', fontWeight: 700 }}
            >
              {t('hero_cta_plan')}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onSelectProfile && onSelectProfile('operator')}
              style={{ padding: '9px 16px', fontSize: '13px', fontWeight: 600 }}
            >
              {t('hero_cta_operator')}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsHelplineOpen(true)}
              style={{ padding: '9px 14px', fontSize: '13px', fontWeight: 600 }}
            >
              {t('helpline_btn')}
            </button>
          </div>
        </div>

        {/* Right: Animated Route Flow Visual Card */}
        <div
          className="hero-float-visual"
          style={{
            padding: '18px',
            borderRadius: '12px',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Sample Direct Flow · Bus 740UP
            </span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#16A34A',
                backgroundColor: 'rgba(22, 163, 74, 0.12)',
                padding: '2px 8px',
                borderRadius: '999px'
              }}
            >
              {t('seats_available')}
            </span>
          </div>

          <svg viewBox="0 0 360 130" width="100%" height="130" aria-hidden="true" style={{ overflow: 'visible' }}>
            {/* Road Base Line */}
            <path
              d="M 28 75 C 95 25, 165 110, 240 55 S 300 45, 332 65"
              fill="none"
              stroke="var(--border-line)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Animated Bus Route Flow */}
            <path
              d="M 28 75 C 95 25, 165 110, 240 55 S 300 45, 332 65"
              fill="none"
              stroke="#16A34A"
              strokeWidth="4"
              strokeLinecap="round"
              className="hero-flow-path"
            />

            {/* Stop 1 */}
            <circle cx="28" cy="75" r="12" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="28" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1</text>
            <text x="28" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontWeight="700">Anand Vihar</text>

            {/* Stop 2 */}
            <circle cx="130" cy="64" r="10" fill="var(--bg-card)" stroke="#16A34A" strokeWidth="2.5" />
            <text x="130" y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontWeight="800">2</text>
            <text x="130" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontWeight="600">Nirman Vihar</text>

            {/* Stop 3 */}
            <circle cx="240" cy="55" r="10" fill="var(--bg-card)" stroke="#16A34A" strokeWidth="2.5" />
            <text x="240" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontWeight="800">3</text>
            <text x="240" y="34" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontWeight="600">ITO Gate</text>

            {/* Stop 4 */}
            <circle cx="332" cy="65" r="12" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="332" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4</text>
            <text x="332" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontWeight="700">Mandi House</text>
          </svg>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: 'var(--text-muted)' }}>
            <span>Bay 3 · 08:00 AM</span>
            <span>Direct (No Change)</span>
            <span>Arrive 08:22 AM</span>
          </div>
        </div>
      </section>

      {/* 3 Gateway Cards */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '14px'
        }}
      >
        <div
          className="ui-card hero-feature-card card-rise-in"
          onClick={() => onNavigate && onNavigate('journey')}
          style={{ padding: '18px', cursor: 'pointer', animationDelay: '60ms' }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            01 · Commuters &amp; Seniors
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
            Numbered Stops &amp; Audio Guide
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: '6px 0 0', lineHeight: 1.5 }}>
            See exact 1st, 2nd, 3rd stops, stand/bay numbers, Read Aloud audio instructions, and print clean boarding slips.
          </p>
        </div>

        <div
          className="ui-card hero-feature-card card-rise-in"
          onClick={() => onNavigate && onNavigate('routes')}
          style={{ padding: '18px', cursor: 'pointer', animationDelay: '120ms' }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            02 · Verified DTC Network
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
            Full Bus Routes &amp; Fares
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: '6px 0 0', lineHeight: 1.5 }}>
            Browse every DTC bus route with ordered stops, operating hours, frequencies, and AC/Non-AC fare slabs.
          </p>
        </div>

        <div
          className="ui-card hero-feature-card card-rise-in"
          onClick={() => onSelectProfile && onSelectProfile('operator')}
          style={{ padding: '18px', cursor: 'pointer', animationDelay: '180ms' }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            03 · Dispatch &amp; Planners
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
            Bottleneck &amp; Route Inspector
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: '6px 0 0', lineHeight: 1.5 }}>
            Inspect road-snapped corridor bottlenecks, route-by-route stop load, and fleet dispatch needs.
          </p>
        </div>
      </section>

      {/* Bottom Production Footer Strip */}
      <footer
        className="ui-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '12px'
        }}
      >
        <div style={{ color: 'var(--text-muted)' }}>
          MetroTransit Delhi · Open Public Bus Intelligence (English / हिन्दी / اردو)
        </div>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => onNavigate('policies')} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
            {t('policies_nav')}
          </button>
          <button type="button" onClick={() => onNavigate('settings')} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
            {t('settings')}
          </button>
          <button type="button" onClick={() => onNavigate('help')} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
            {t('help_guide')}
          </button>
        </div>
      </footer>

      <CitizenServicesModal isOpen={isHelplineOpen} onClose={() => setIsHelplineOpen(false)} />
    </div>
  );
}

export default HomePage;
