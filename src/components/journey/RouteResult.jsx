import React from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';

/**
 * RouteResult Component
 * Clean, zero-duplication Route Comparison Card:
 * 1. Direct Bus (No Change) vs 1 Bus Change badge + Bus Number
 * 2. Single clean Duration + Time Window + Seat Availability Pill
 * 3. Plain-language Boarding Stand & Frequency line
 * (Clicking selects this route and displays its full Step-by-Step Guide & Stop Timetable in RouteDetails)
 */
export function RouteResult({ routeOption, isSelected, onSelect }) {
  if (!routeOption) return null;

  const { formatTime, t } = useSettings();

  const rawPill = (routeOption.crowding_pill || 'GREEN').toUpperCase();
  const isRed = rawPill === 'RED' || rawPill.includes('CROWD');
  const isAmber = rawPill === 'AMBER' || rawPill.includes('STAND') || rawPill.includes('MODERATE');

  const pillColor = isRed ? '#DC2626' : isAmber ? '#D97706' : '#16A34A';
  const pillBg = isRed
    ? 'rgba(220, 38, 38, 0.12)'
    : isAmber
      ? 'rgba(217, 119, 6, 0.12)'
      : 'rgba(22, 163, 74, 0.12)';
  const pillBorder = isRed
    ? 'rgba(220, 38, 38, 0.3)'
    : isAmber
      ? 'rgba(217, 119, 6, 0.3)'
      : 'rgba(22, 163, 74, 0.3)';
  const pillLabel = isRed
    ? t('crowded')
    : isAmber
      ? t('standing_room')
      : t('seats_available');

  const cardType = routeOption.card_type || 'fastest';
  const tagText =
    routeOption.tag ||
    (cardType === 'fastest'
      ? t('fastest')
      : cardType === 'leave_later'
        ? t('leave_later_seats')
        : t('more_comfortable'));

  const stopTimeline = Array.isArray(routeOption.stopTimeline) ? routeOption.stopTimeline : [];
  const stretches = routeOption.stretches || [];
  const busBadge = routeOption.busBadge || routeOption.route || 'DTC Bus';
  const distanceText = routeOption.distanceKm ? `${routeOption.distanceKm} km` : '';
  const stopCount = routeOption.stopCount || stopTimeline.length || (stretches.length + 1);
  const transfers = routeOption.transfers || 0;

  const formattedDepTime = formatTime(routeOption.depTime);
  const formattedArrTime = formatTime(routeOption.arrTime);

  const transferSummaryText = transfers === 0
    ? t('direct_no_change')
    : `${t('one_bus_change')} (${t('bus_change_at')} ${routeOption.transferStopName || 'Interchange'})`;

  return (
    <div
      className={`route-option-card card-rise-in ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-label={`${tagText}: ${routeOption.totalTime}, ${busBadge}, ${pillLabel}`}
      style={{
        cursor: 'pointer',
        backgroundColor: isSelected ? 'var(--bg-subtle)' : 'var(--bg-card)',
        border: isSelected ? '1.5px solid var(--btn-bg)' : '1px solid var(--border-line)',
        borderRadius: 'var(--card-radius, 12px)',
        padding: '14px 16px',
        marginBottom: '10px',
        boxShadow: isSelected ? 'var(--shadow-card)' : 'var(--shadow-subtle)',
        transition: 'all 180ms cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* 1. Header: Tag + Bus Number + Direct/Transfer Clarity */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '10.5px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-line)',
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            {tagText}
          </span>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-text)',
              fontSize: '11.5px',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: '6px'
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect width="16" height="16" x="4" y="3" rx="2" />
              <path d="M4 11h16" />
              <path d="M8 15h.01" />
              <path d="M16 15h.01" />
              <path d="M6 19v2" />
              <path d="M18 19v2" />
            </svg>
            <span>{busBadge}</span>
          </span>
        </div>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: transfers === 0 ? '#16A34A' : '#D97706',
            backgroundColor: transfers === 0 ? 'rgba(22, 163, 74, 0.1)' : 'rgba(217, 119, 6, 0.1)',
            padding: '2px 8px',
            borderRadius: '999px'
          }}
        >
          {transfers === 0 ? t('direct_trip') : t('one_bus_change')}
        </span>
      </div>

      {/* 2. Duration, Time Window & Seat Pill */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <span
            className="tabular-nums"
            style={{ fontSize: '21px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
          >
            {routeOption.totalTime}
          </span>
          <span className="tabular-nums" style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 500 }}>
            {formattedDepTime} &rarr; {formattedArrTime}
          </span>
        </div>

        <span
          className="tabular-nums"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '11.5px',
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: '999px',
            color: pillColor,
            backgroundColor: pillBg,
            border: `1px solid ${pillBorder}`
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: pillColor, flexShrink: 0 }} />
          <span>{pillLabel}</span>
        </span>
      </div>

      {/* 3. Concise Single Summary Strip (No repeated stop list or duration) */}
      <div
        style={{
          fontSize: '12px',
          color: 'var(--text-primary)',
          backgroundColor: 'var(--bg-subtle)',
          borderRadius: '8px',
          padding: '7px 10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '6px'
        }}
      >
        <div>
          <strong>{transferSummaryText}</strong>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {stopCount} stops{distanceText ? ` · ${distanceText}` : ''}
            {routeOption.boardingPlatform ? ` · ${routeOption.boardingPlatform}` : ''}
            {routeOption.frequency ? ` · ${routeOption.frequency}` : ''}
          </div>
        </div>
        {isSelected && (
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB' }}>
            Selected &darr;
          </span>
        )}
      </div>
    </div>
  );
}

export default RouteResult;
