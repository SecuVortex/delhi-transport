import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';

/**
 * RouteResult Component
 * Senior-friendly, non-technical Journey Option Card:
 * 1. Clear Badge: Direct Bus (No Change) vs 1 Bus Change
 * 2. Big readable Duration + Arrive/Leave Times + Seat Availability Pill
 * 3. 1-line Boarding Summary (Bus No + Stand/Bay)
 * 4. Expandable 1st, 2nd, 3rd... Stop Sequence & Timings
 */
export function RouteResult({ routeOption, isSelected, onSelect, onSelectStretch }) {
  if (!routeOption) return null;

  const { formatTime, t } = useSettings();
  const [isExpanded, setIsExpanded] = useState(false);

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

  const stretches = routeOption.stretches || [];
  const stopTimeline = Array.isArray(routeOption.stopTimeline) ? routeOption.stopTimeline : [];
  const busBadge = routeOption.busBadge || routeOption.route || 'DTC Bus';
  const distanceText = routeOption.distanceKm ? `${routeOption.distanceKm} km` : '';
  const stopCount = routeOption.stopCount || stopTimeline.length || (stretches.length + 1);
  const transfers = routeOption.transfers || 0;

  const formattedDepTime = formatTime(routeOption.depTime);
  const formattedArrTime = formatTime(routeOption.arrTime);

  const transferSummaryText = transfers === 0
    ? t('direct_no_change')
    : `${t('one_bus_change')} (${t('bus_change_at')} ${routeOption.transferStopName || 'Interchange'})`;

  const handleStretchClick = (e, st) => {
    e.stopPropagation();
    if (onSelectStretch) {
      onSelectStretch(st);
    }
  };

  return (
    <div
      className={`route-option-card ${isSelected ? 'selected' : ''}`}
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
        padding: '16px 18px',
        marginBottom: '12px',
        boxShadow: isSelected ? 'var(--shadow-card)' : 'var(--shadow-subtle)',
        transition: 'all 180ms cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* 1. Header: Tag + Bus Number + Direct/Transfer Clarity */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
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
            style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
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

      {/* 3. Plain-Language Boarding Summary */}
      <div
        style={{
          fontSize: '12px',
          color: 'var(--text-primary)',
          backgroundColor: 'var(--bg-subtle)',
          borderRadius: '8px',
          padding: '7px 10px',
          marginBottom: '8px',
          lineHeight: 1.4
        }}
      >
        <div><strong>{transferSummaryText}</strong></div>
        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
          {stopCount} {t('stops_unit')}{distanceText ? ` · ${distanceText}` : ''}
          {routeOption.boardingPlatform ? ` · ${t('board_at')} ${routeOption.boardingPlatform}` : ''}
          {routeOption.frequency ? ` · ${routeOption.frequency}` : ''}
        </div>
      </div>

      {/* 4. Expandable 1st, 2nd, 3rd Stop Sequence */}
      {(stopTimeline.length > 0 || stretches.length > 0) && (
        <div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
              padding: '2px 0',
              textDecoration: 'underline',
              textUnderlineOffset: '2px'
            }}
          >
            {isExpanded ? `${t('hide_stops_btn')} ▲` : `${t('show_stops_btn')} ▼`}
          </button>

          {isExpanded && (
            <div
              style={{
                marginTop: '8px',
                padding: '10px 12px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: '10px',
                border: '1px solid var(--border-line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {stopTimeline.length > 0
                ? stopTimeline.map((st, idx) => {
                    const isTransfer = st.action === 'transfer';
                    const isBoard = st.action === 'board';
                    const isAlight = st.action === 'alight';
                    const badgeBg = isBoard ? '#16A34A' : isAlight ? '#DC2626' : isTransfer ? '#D97706' : 'var(--bg-card)';
                    const badgeFg = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : 'var(--text-primary)';
                    return (
                      <div
                        key={idx}
                        onClick={(e) => {
                          const matchingStretch = stretches.find(
                            (s) => s.from_stop_name === st.stopName || s.to_stop_name === st.stopName
                          );
                          if (matchingStretch) handleStretchClick(e, matchingStretch);
                        }}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '6px 9px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-card)',
                          border: isTransfer ? '1px solid #D97706' : '1px solid var(--border-line)',
                          fontSize: '12px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                          <span
                            style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              backgroundColor: badgeBg,
                              color: badgeFg,
                              border: '1px solid var(--border-line)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '10.5px',
                              fontWeight: 800,
                              flexShrink: 0
                            }}
                          >
                            {isTransfer ? '⇄' : st.stopNumber}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                              {st.stopName}
                            </div>
                            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                              {st.platform} · {st.busRoute}
                              {isTransfer ? ` (Wait ~${st.waitMin || 4} min)` : ''}
                            </div>
                          </div>
                        </div>
                        <div className="tabular-nums" style={{ textAlign: 'right', flexShrink: 0, fontWeight: 700, fontSize: '11.5px', color: 'var(--text-primary)' }}>
                          {st.displayTime ? formatTime(st.displayTime) : ''}
                        </div>
                      </div>
                    );
                  })
                : stretches.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      onClick={(e) => handleStretchClick(e, st)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '11.5px',
                        padding: '7px 10px',
                        backgroundColor: 'var(--bg-card)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-line)',
                        cursor: 'pointer'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {sIdx + 1}. {st.from_stop_name} &rarr; {st.to_stop_name} ({st.route})
                      </span>
                      <span style={{ fontWeight: 600, color: st.crowding_color || '#16A34A' }}>
                        {st.duration_min} min
                      </span>
                    </div>
                  ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default RouteResult;
