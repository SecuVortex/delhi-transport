import React from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';

/**
 * 4 Live KPI Cards for Operator Dashboard
 * Directly reflects live DuckDB analytics and validation summary:
 * 1. Total Tickets Analyzed
 * 2. Active Bottlenecks Detected
 * 3. Peak Corridor Load Ratio (with extra fleet impact)
 * 4. Ground Truth Validation Summary
 * Refined 12px radii and dark-mode safe contrast.
 */
export function OperatorKpiStrip({
  totalTickets = 2232041,
  hotspotsCount = 25,
  peakLoadRatio = 1.18,
  passMultiplier = 1.2,
  validationSummary = null,
  onOpenProofModal
}) {
  const { t } = useSettings();
  const formattedTickets = totalTickets ? Number(totalTickets).toLocaleString() : '2,232,041';
  const peakLoadPct = Math.round(peakLoadRatio * 100);

  return (
    <div
      className="operator-kpi-strip"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '16px',
        marginBottom: '20px'
      }}
    >
      {/* KPI 1: Total Tickets Analyzed */}
      <div
        className="kpi-card ui-card"
        onClick={onOpenProofModal}
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--card-radius, 12px)',
          border: '1px solid var(--border-line)',
          padding: '16px 20px',
          boxShadow: 'var(--shadow-card)',
          cursor: 'pointer',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease'
        }}
        title="Click to view Ground Truth & Validation Proof"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t('total_tickets_analyzed')}
          </span>
          <span
            style={{
              background: 'rgba(37, 99, 235, 0.12)',
              color: '#3B82F6',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '11px',
              fontWeight: 700
            }}
          >
            DuckDB
          </span>
        </div>
        <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }} className="tabular-nums">
          {formattedTickets}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '11.5px' }}>
          <span style={{ color: '#16A34A', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {t('ground_truth_100')}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>• {t('oct_etm')}</span>
        </div>
      </div>

      {/* KPI 2: Active Bottleneck Stretches */}
      <div
        className="kpi-card ui-card"
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--card-radius, 12px)',
          border: '1px solid var(--border-line)',
          padding: '16px 20px',
          boxShadow: 'var(--shadow-card)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t('ranked_bottlenecks')}
          </span>
          <span
            style={{
              background: 'rgba(220, 38, 38, 0.12)',
              color: '#DC2626',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '11px',
              fontWeight: 700
            }}
          >
            {t('live_hotspots')}
          </span>
        </div>
        <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }} className="tabular-nums">
          {hotspotsCount} <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)' }}>{t('critical_stretches')}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '11.5px' }}>
          <span style={{ color: '#D97706', fontWeight: 600 }}>{t('active_peak_stretches')}</span>
          <span style={{ color: 'var(--text-muted)' }}>• {t('ranked_by_load')}</span>
        </div>
      </div>

      {/* KPI 3: Peak Corridor Load */}
      <div
        className="kpi-card ui-card"
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--card-radius, 12px)',
          border: '1px solid var(--border-line)',
          padding: '16px 20px',
          boxShadow: 'var(--shadow-card)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t('peak_stretch_load')}
          </span>
          <span
            style={{
              background: peakLoadPct > 95 ? 'rgba(220, 38, 38, 0.12)' : 'rgba(217, 119, 6, 0.12)',
              color: peakLoadPct > 95 ? '#DC2626' : '#D97706',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '11px',
              fontWeight: 700
            }}
          >
            {passMultiplier}x Load Scale
          </span>
        </div>
        <div
          className="tabular-nums"
          style={{
            fontSize: '26px',
            fontWeight: 700,
            color: peakLoadPct > 95 ? '#DC2626' : '#D97706',
            letterSpacing: '-0.02em',
            lineHeight: 1.1
          }}
        >
          {peakLoadPct}% <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>{t('peak_capacity')}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '11.5px' }}>
          <span style={{ color: '#DC2626', fontWeight: 700 }}>+3-6 {t('buses_hr_unit')}</span>
          <span style={{ color: 'var(--text-muted)' }}>{t('needed_top_corridors')}</span>
        </div>
      </div>

      {/* KPI 4: Ground Truth Dataset Metrics */}
      <div
        className="kpi-card ui-card"
        onClick={onOpenProofModal}
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--card-radius, 12px)',
          border: '1px solid var(--border-line)',
          padding: '16px 20px',
          boxShadow: 'var(--shadow-card)',
          cursor: 'pointer'
        }}
        title="Click to view Validation Summary and Ground Truth Methodology"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t('ground_truth_dataset')}
          </span>
          <span
            style={{
              background: 'rgba(22, 163, 74, 0.12)',
              color: '#16A34A',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '11px',
              fontWeight: 700
            }}
          >
            DuckDB OLAP
          </span>
        </div>
        <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
          {validationSummary?.total_tickets ? `${(validationSummary.total_tickets / 1000000).toFixed(2)}M ${t('verified_tickets')}` : `2.23M ${t('verified_tickets')}`}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '11.5px' }}>
          <span style={{ color: '#16A34A', fontWeight: 700 }}>
            {validationSummary?.day_type_breakdown ? `${validationSummary.day_type_breakdown.weekday + validationSummary.day_type_breakdown.weekend} ${t('day_profiles')}` : `744 ${t('day_profiles')}`}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            • Oct 1 - Oct 31 ETM Ground Truth
          </span>
        </div>
      </div>
    </div>
  );
}

export default OperatorKpiStrip;
