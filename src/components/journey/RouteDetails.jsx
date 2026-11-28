import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';
import { speakRouteInstructions, stopSpeaking } from '../../utils/i18n.js';

/**
 * Step-by-Step Route Itinerary Details & Structured Printable Boarding Slip
 * Designed for non-technical & elderly riders:
 * 1. Structured Step 1 -> Step 2 -> Step 3 Workflow with Read Aloud ("Listen") & Clean Print Trip Slip.
 * 2. Ordered Stop Timetable (1st, 2nd, 3rd, 4th, 5th, 6th...) with Stand/Platform & Arrive/Leave times.
 * 3. Dedicated @media print header/footer so printed pages contain ONLY a crisp black-on-white boarding slip.
 */
export function RouteDetails({ routeOption }) {
  const { formatTime, language, t } = useSettings();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, [routeOption]);

  if (!routeOption) return null;

  const stopTimeline = Array.isArray(routeOption.stopTimeline) ? routeOption.stopTimeline : [];
  const steps = Array.isArray(routeOption.steps) ? routeOption.steps : [];

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const spokenText = [
      `${routeOption.title}. Total time ${routeOption.totalTime}.`,
      ...steps.map((s, idx) => `Step ${s.stepNumber || idx + 1}: ${s.label}. ${s.detail}`)
    ].join(' ');

    setIsSpeaking(true);
    speakRouteInstructions(spokenText, language, () => setIsSpeaking(false));
  };

  const handlePrintSlip = () => {
    const prevTitle = document.title;
    const safeName = (routeOption.title || 'Delhi-Bus-Itinerary').replace(/[^a-zA-Z0-9\s-]/g, '').trim();
    document.title = `MetroTransit - ${safeName}`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  return (
    <div
      id="printable-itinerary-slip"
      className="itinerary-details ui-card card-rise-in"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-line)',
        borderRadius: 'var(--card-radius, 12px)',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}
    >
      {/* Print-Only Official Structured Header */}
      <div className="print-only-block" style={{ borderBottom: '2px solid #111827', paddingBottom: '10px', marginBottom: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#111827' }}>
              DELHI BUS TRANSIT - BOARDING &amp; ITINERARY SLIP
            </div>
            <div style={{ fontSize: '12px', color: '#374151', marginTop: '2px' }}>
              Route: {routeOption.title} | Bus: {routeOption.busBadge}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '12px', color: '#111827' }}>
            <div><strong>Departure:</strong> {formatTime(routeOption.depTime)}</div>
            <div><strong>Arrival:</strong> {formatTime(routeOption.arrTime)} ({routeOption.totalTime})</div>
          </div>
        </div>
      </div>

      {/* Screen Header + Audio & Print Controls */}
      <div
        className="itinerary-header-bar"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '10px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--border-line)'
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)' }}>
            {t('step_by_step_title')}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {routeOption.title} · {formatTime(routeOption.depTime)} &rarr; {formatTime(routeOption.arrTime)} ({routeOption.totalTime})
          </div>
        </div>

        <div className="no-print" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggleSpeech}
            className="btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 11px',
              fontSize: '11.5px',
              fontWeight: 700
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
            <span>{isSpeaking ? t('stop_listening_btn') : t('listen_btn')}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintSlip}
            className="btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 11px',
              fontSize: '11.5px',
              fontWeight: 600
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect width="12" height="8" x="6" y="14" />
            </svg>
            <span>{t('print_card_btn')}</span>
          </button>
        </div>
      </div>

      {/* Fare, Boarding Stand & Frequency Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '8px',
          padding: '10px 12px',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-line)',
          fontSize: '12px',
          color: 'var(--text-primary)'
        }}
      >
        {routeOption.boardingPlatform && (
          <div>
            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', fontWeight: 600 }}>BOARDING STAND</div>
            <div style={{ fontWeight: 700 }}>{routeOption.boardingPlatform}</div>
          </div>
        )}
        {routeOption.fareSummary && (
          <div>
            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', fontWeight: 600 }}>{t('fare_label').toUpperCase()}</div>
            <div style={{ fontWeight: 700 }}>{routeOption.fareSummary}</div>
          </div>
        )}
        {routeOption.frequency && (
          <div>
            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', fontWeight: 600 }}>{t('frequency_label').toUpperCase()}</div>
            <div style={{ fontWeight: 700 }}>{routeOption.frequency}</div>
          </div>
        )}
      </div>

      {/* Structured Step 1 -> Step 2 -> Step 3 Workflow */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {steps.map((step, index) => {
          const isTransfer = step.type === 'transfer';
          const isBoard = step.type === 'board' || index === 0;
          const isAlight = step.type === 'alight' || index === steps.length - 1;
          const badgeColor = isTransfer ? '#D97706' : isBoard ? '#16A34A' : isAlight ? '#DC2626' : '#2563EB';
          const stageTag = isBoard ? 'BOARD' : isTransfer ? 'SWITCH BUS' : isAlight ? 'ARRIVE' : 'RIDE';

          return (
            <div
              key={index}
              className="step-card-item"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: isTransfer ? 'rgba(217, 119, 6, 0.08)' : 'var(--bg-subtle)',
                border: isTransfer ? '1px solid rgba(217, 119, 6, 0.35)' : '1px solid var(--border-line)',
                animationDelay: `${index * 60}ms`
              }}
            >
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: badgeColor,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  flexShrink: 0,
                  marginTop: '1px'
                }}
              >
                {step.stepNumber || index + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '9.5px',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      color: badgeColor,
                      backgroundColor: 'var(--bg-card)',
                      border: `1px solid ${badgeColor}`,
                      borderRadius: '4px',
                      padding: '1px 5px'
                    }}
                  >
                    {stageTag}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {step.label}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '3px', lineHeight: 1.45 }}>
                  {step.detail}
                </div>
              </div>
              {step.time && (
                <div className="tabular-nums" style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-primary)', flexShrink: 0 }}>
                  {String(step.time).includes(':') ? formatTime(step.time) : step.time}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* All Stops in Chronological Order (1st, 2nd, 3rd, 4th, 5th, 6th...) */}
      {stopTimeline.length > 0 && (
        <div style={{ marginTop: '2px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
            {t('stop_timetable_title')}
          </div>
          <div
            className="mobile-scroll-table"
            style={{
              border: '1px solid var(--border-line)',
              borderRadius: '10px',
              overflowX: 'auto'
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '420px' }}>
              <thead>
                <tr>
                  <th style={{ width: '36px', textAlign: 'center' }}>#</th>
                  <th>{t('stop_col')}</th>
                  <th>{t('platform_col')}</th>
                  <th>{t('bus_col')}</th>
                  <th style={{ textAlign: 'right' }}>{t('time_col')}</th>
                </tr>
              </thead>
              <tbody>
                {stopTimeline.map((st) => {
                  const isTransfer = st.action === 'transfer';
                  const isBoard = st.action === 'board';
                  const isAlight = st.action === 'alight';
                  const pillBg = isBoard ? '#16A34A' : isAlight ? '#DC2626' : isTransfer ? '#D97706' : 'var(--bg-subtle)';
                  const pillFg = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : 'var(--text-primary)';

                  return (
                    <tr key={st.stopNumber}>
                      <td style={{ textAlign: 'center', fontWeight: 700 }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: pillBg,
                            color: pillFg,
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10.5px',
                            fontWeight: 800
                          }}
                        >
                          {isTransfer ? '⇄' : st.stopNumber}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: '12.5px' }}>{st.stopName}</div>
                        {st.landmark && (
                          <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>{st.landmark}</div>
                        )}
                      </td>
                      <td style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{st.platform}</td>
                      <td style={{ fontSize: '11.5px', fontWeight: 700 }}>{st.busRoute}</td>
                      <td className="tabular-nums" style={{ textAlign: 'right', fontSize: '12px', fontWeight: 600 }}>
                        {isTransfer && st.arriveTime && st.departTime
                          ? `Arr ${formatTime(st.arriveTime)} / Dep ${formatTime(st.departTime)}`
                          : (st.displayTime ? formatTime(st.displayTime) : '')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Print-Only Helpline Footer */}
      <div className="print-only-block" style={{ borderTop: '1px solid #9CA3AF', paddingTop: '8px', marginTop: '6px', fontSize: '11px', color: '#374151', display: 'flex', justifyContent: 'space-between' }}>
        <span>24x7 DTC Bus Helpline: 1800-11-8181 | Police: 112 | Women Helpline: 1091</span>
        <span>MetroTransit Delhi Public Bus Guide</span>
      </div>
    </div>
  );
}

export default RouteDetails;
