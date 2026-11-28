import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext.jsx';
import { speakRouteInstructions, stopSpeaking } from '../../utils/i18n.js';

/**
 * Step-by-Step Route Itinerary Details Component
 * Designed specifically for non-technical & elderly riders:
 * 1. Simple numbered Step 1 -> Step 2 -> Step 3 guide with Read Aloud ("Listen") + Print Trip Slip.
 * 2. Numbered Stop-by-Stop Timetable (1st, 2nd, 3rd, 4th, 5th, 6th... stop) showing
 *    Arrive Time, Leave Time, Stand / Platform / Bay, and Bus Number.
 */
export function RouteDetails({ routeOption }) {
  const { formatTime, language, t } = useSettings();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, [routeOption]);

  if (!routeOption) return null;

  const stopTimeline = Array.isArray(routeOption.stopTimeline) ? routeOption.stopTimeline : [];
  const steps = Array.isArray(routeOption.steps) ? routeOption.steps : [];

  const handleToggleSpeech = (e) => {
    e.stopPropagation();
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

  const handlePrint = (e) => {
    e.stopPropagation();
    window.print();
  };

  return (
    <>
      <div
        className="itinerary-details itinerary-screen-only ui-card"
        style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-line)',
        borderRadius: 'var(--card-radius, 12px)',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-subtle)',
        transition: 'all 180ms ease'
      }}
    >
      {/* 1. Collapsed Shutter Header (Default Closed, Whole Header Clickable) */}
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        aria-expanded={isOpen}
        aria-label={t('step_by_step_title')}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          userSelect: 'none',
          gap: '12px'
        }}
      >
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '14.5px', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            {t('step_by_step_title')}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.35 }}>
            {routeOption.title} · {formatTime(routeOption.depTime)} &rarr; {formatTime(routeOption.arrTime)} ({routeOption.totalTime})
          </div>
        </div>

        {/* Sleek Arrow-Only Circular Toggle Button (36x36px) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen((prev) => !prev);
          }}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Collapse step-by-step guide' : 'Expand step-by-step guide'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-line)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            transition: 'transform 200ms ease, background-color 150ms ease',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* 2. One-Tap Full Shutter Open (grid-template-rows smooth animation) */}
      <div
        style={{
          display: 'grid',
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          transition: 'grid-template-rows 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            minHeight: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            paddingTop: isOpen ? '14px' : '0px',
            borderTop: isOpen ? '1px solid var(--border-line)' : 'none',
            marginTop: isOpen ? '12px' : '0px'
          }}
        >
          {/* Action Controls: Audio Read-Aloud & Print */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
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
              onClick={handlePrint}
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

          {/* Fare & Frequency Summary Strip */}
          {(routeOption.fareSummary || routeOption.frequency) && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-subtle)',
                fontSize: '12px',
                color: 'var(--text-primary)'
              }}
            >
              {routeOption.fareSummary && (
                <div>
                  <strong style={{ color: 'var(--text-muted)' }}>{t('fare_label')}:</strong> {routeOption.fareSummary}
                </div>
              )}
              {routeOption.frequency && (
                <div>
                  <strong style={{ color: 'var(--text-muted)' }}>{t('frequency_label')}:</strong> {routeOption.frequency}
                </div>
              )}
            </div>
          )}

          {/* Simple 1-2-3 Step Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {steps.map((step, index) => {
              const isTransfer = step.type === 'transfer';
              const isBoard = step.type === 'board' || index === 0;
              const isAlight = step.type === 'alight' || index === steps.length - 1;
              const badgeColor = isTransfer ? '#D97706' : isBoard ? '#16A34A' : isAlight ? '#DC2626' : '#2563EB';

              return (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    backgroundColor: isTransfer ? 'rgba(217, 119, 6, 0.08)' : 'var(--bg-subtle)',
                    border: isTransfer ? '1px solid rgba(217, 119, 6, 0.35)' : '1px solid var(--border-line)'
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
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
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.45 }}>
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
            <div style={{ marginTop: '4px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                {t('stop_timetable_title')}
              </div>
              <div style={{ border: '1px solid var(--border-line)', borderRadius: '10px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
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
        </div>
      </div>
    </div>

      {/* 3. Dedicated Structured Print Itinerary Slip (Hidden on Screen, Printed Cleanly via @media print) */}
      <section
        id="printable-itinerary-slip"
        className="print-only-slip"
        aria-label="Printable Transit Itinerary Slip"
      >
        <div style={{ borderBottom: '2px solid #111827', paddingBottom: '12px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4B5563' }}>
              MetroTransit · Delhi DTC &amp; Cluster Bus Guide
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#111827', margin: '4px 0 0 0' }}>
              {routeOption.title}
            </h2>
          </div>
          <div style={{ textAlign: 'right', fontSize: '12px', color: '#111827' }}>
            <div style={{ fontWeight: 700 }}>
              {formatTime(routeOption.depTime)} &rarr; {formatTime(routeOption.arrTime)}
            </div>
            <div style={{ color: '#4B5563' }}>
              Total: {routeOption.totalTime}
            </div>
          </div>
        </div>

        {/* Summary Metadata Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', padding: '10px 12px', border: '1px solid #D1D5DB', borderRadius: '6px', marginBottom: '16px', fontSize: '12px' }}>
          <div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#6B7280', fontWeight: 700 }}>{t('fare_label') || 'Fare'}</div>
            <div style={{ fontWeight: 700, color: '#111827', marginTop: '2px' }}>{routeOption.fareSummary || 'Rs. 10 - Rs. 25'}</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#6B7280', fontWeight: 700 }}>{t('frequency_label') || 'Frequency'}</div>
            <div style={{ fontWeight: 700, color: '#111827', marginTop: '2px' }}>{routeOption.frequency || 'Every 10 min'}</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#6B7280', fontWeight: 700 }}>Crowding</div>
            <div style={{ fontWeight: 700, color: '#111827', marginTop: '2px' }}>{routeOption.crowding || 'Seats Available'}</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', color: '#6B7280', fontWeight: 700 }}>Stops</div>
            <div style={{ fontWeight: 700, color: '#111827', marginTop: '2px' }}>{stopTimeline.length} Stages</div>
          </div>
        </div>

        {/* Structured Boarding Steps */}
        {steps.length > 0 && (
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {t('step_by_step_title') || 'Step-by-Step Boarding Guide'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {steps.map((step, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '12.5px', color: '#111827' }}>
                      {step.stepNumber || index + 1}. {step.label}
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#374151', marginTop: '2px' }}>
                      {step.detail}
                    </div>
                  </div>
                  {step.time && (
                    <div style={{ fontWeight: 700, fontSize: '12px', color: '#111827', whiteSpace: 'nowrap', marginLeft: '12px' }}>
                      {String(step.time).includes(':') ? formatTime(step.time) : step.time}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full Stop-by-Stop Timetable */}
        {stopTimeline.length > 0 && (
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {t('stop_timetable_title') || 'Complete Stop-by-Stop Timetable'}
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', border: '1px solid #111827' }}>
              <thead>
                <tr style={{ backgroundColor: '#F3F4F6', borderBottom: '1px solid #111827' }}>
                  <th style={{ padding: '6px 8px', textAlign: 'center', width: '32px' }}>#</th>
                  <th style={{ padding: '6px 8px', textAlign: 'left' }}>{t('stop_col') || 'Stop'}</th>
                  <th style={{ padding: '6px 8px', textAlign: 'left' }}>{t('platform_col') || 'Bay / Stand'}</th>
                  <th style={{ padding: '6px 8px', textAlign: 'left' }}>{t('bus_col') || 'Bus'}</th>
                  <th style={{ padding: '6px 8px', textAlign: 'right' }}>{t('time_col') || 'Time'}</th>
                </tr>
              </thead>
              <tbody>
                {stopTimeline.map((st) => (
                  <tr key={st.stopNumber} style={{ borderBottom: '1px solid #D1D5DB' }}>
                    <td style={{ padding: '6px 8px', textAlign: 'center', fontWeight: 700 }}>{st.stopNumber}</td>
                    <td style={{ padding: '6px 8px' }}>
                      <div style={{ fontWeight: 600 }}>{st.stopName}</div>
                      {st.landmark && <div style={{ fontSize: '10px', color: '#4B5563' }}>{st.landmark}</div>}
                    </td>
                    <td style={{ padding: '6px 8px', color: '#374151' }}>{st.platform}</td>
                    <td style={{ padding: '6px 8px', fontWeight: 700 }}>{st.busRoute}</td>
                    <td style={{ padding: '6px 8px', textAlign: 'right', fontWeight: 600 }}>
                      {st.action === 'transfer' && st.arriveTime && st.departTime
                        ? `Arr ${formatTime(st.arriveTime)} / Dep ${formatTime(st.departTime)}`
                        : (st.displayTime ? formatTime(st.displayTime) : '')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default RouteDetails;
