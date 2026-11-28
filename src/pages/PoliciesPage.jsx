import React from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

/**
 * Production Policies, Accessibility & Citizen Charter Page
 * Consolidates Terms of Use, Privacy Policy, WCAG 2.2 AA / GIGW Accessibility Statement,
 * Citizen Rights / DTC Fare Charter, and Open Data Provenance.
 */
export function PoliciesPage({ onNavigate }) {
  const { t } = useSettings();

  const sections = [
    {
      badge: '01 · PRIVACY POLICY',
      title: 'Zero Accounts, Zero Trackers, Local-Only Preferences',
      body: 'MetroTransit operates without user logins, tracking cookies, or third-party ad scripts. Preferences such as theme, language (English, Hindi, Urdu), text size, and notification settings stay strictly on your browser localStorage and are never transmitted to any external analytics server.'
    },
    {
      badge: '02 · TERMS OF USE',
      title: 'Public Transit Decision Support & Crowding Disclaimer',
      body: 'Crowding indicators (Seats Available, Standing Room, Crowded) and travel-time predictions are grounded in 2.56 million anonymized October 2026 Delhi ETM ticketing records and verified DTC schedules. Indicators represent historical and live model estimates and do not guarantee exact physical seat counts at boarding.'
    },
    {
      badge: '03 · ACCESSIBILITY (WCAG 2.2 AA / GIGW)',
      title: 'Designed for Seniors, Screen Readers & Multilingual Access',
      body: 'Supports A- / A+ text resizing across all screens, High Contrast mode, Reduce Motion preference, full keyboard navigation (Tab, Esc, / search shortcut), Voice Readout ("Listen") in English, Hindi, and Urdu, and full RTL layout support for Urdu.'
    },
    {
      badge: '04 · CITIZEN CHARTER & FARES',
      title: 'Official DTC Passenger Facilities & Helplines',
      body: 'Women passengers are entitled to Free Pink Tickets on all DTC and Cluster buses. Concessional passes are available for Senior Citizens, Students, and Divyangjan at ISBT Anand Vihar, Kashmere Gate, and DTC Pass Counters. 24x7 DTC Helpline: 1800-11-8181 | Police: 112 | Women Helpline: 1091.'
    },
    {
      badge: '05 · OPEN MAPS & DATA',
      title: 'Map Tiles & Routing Attribution',
      body: 'Basemap tiles are provided by OpenStreetMap contributors and Esri World Street Map. Road-snapped corridor alignments use the open OSRM routing service with instant local coordinate fallback.'
    }
  ];

  return (
    <PageLayout
      title={t('policies_title')}
      subtitle={t('policies_subtitle')}
      actions={
        onNavigate && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate('settings')}
            style={{ padding: '7px 14px', fontSize: '12px', fontWeight: 600 }}
          >
            Open Accessibility Settings
          </button>
        )
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {sections.map((sec, idx) => (
          <section
            key={idx}
            className="ui-card card-rise-in"
            style={{
              padding: '18px 20px',
              animationDelay: `${idx * 50}ms`,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#2563EB', letterSpacing: '0.07em' }}>
              {sec.badge}
            </div>
            <h2 style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              {sec.title}
            </h2>
            <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </PageLayout>
  );
}

export default PoliciesPage;
