import React, { useState, useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { JourneySearch } from '../components/journey/JourneySearch.jsx';
import { RouteList } from '../components/journey/RouteList.jsx';
import { RouteDetails } from '../components/journey/RouteDetails.jsx';
import { CommuterMap } from '../components/commuter/CommuterMap.jsx';
import { useJourneyPlanner } from '../hooks/useJourneyPlanner.js';
import { useSettings } from '../context/SettingsContext.jsx';

/**
 * Journey Planner Page Component
 * Two-panel layout: route options and stop-by-stop guide on the left, numbered Leaflet map on the right.
 */
export function JourneyPlannerPage({ initialStop, onClearInitialStop }) {
  const { t } = useSettings();
  const {
    origin,
    setOrigin,
    destination,
    setDestination,
    date,
    setDate,
    time,
    setTime,
    dayType,
    setDayType,
    passMultiplier,
    setPassMultiplier,
    busSize,
    setBusSize,
    priority,
    setPriority,
    routes,
    selectedRoute,
    selectedIndex,
    setSelectedIndex,
    swapLocations,
    executeSearch,
    loading,
    error
  } = useJourneyPlanner();

  // If a stop was selected from Header Global Search, populate it
  useEffect(() => {
    if (initialStop) {
      if (!origin || origin === initialStop) {
        setOrigin(initialStop);
      } else {
        setDestination(initialStop);
      }
      if (onClearInitialStop) onClearInitialStop();
    }
  }, [initialStop, origin, setOrigin, setDestination, onClearInitialStop]);

  const [selectedStretch, setSelectedStretch] = useState(null);

  return (
    <PageLayout
      title={t('journey_planner_title')}
      subtitle={t('journey_planner_subtitle')}
      actions={
        <button
          type="button"
          onClick={() => window.print()}
          title={t('print_card_btn')}
          aria-label={t('print_card_btn')}
          className="h-10 w-10 rounded-full flex items-center justify-center shrink-0 border border-[var(--border-line)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] active:scale-95 transition-all"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            cursor: 'pointer'
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect width="12" height="8" x="6" y="14" />
          </svg>
        </button>
      }
    >
      {/* Main Search Bar with Integrated Sort Bar */}
      <JourneySearch
        origin={origin}
        onOriginChange={setOrigin}
        destination={destination}
        onDestinationChange={setDestination}
        date={date}
        onDateChange={setDate}
        time={time}
        onTimeChange={setTime}
        dayType={dayType}
        onDayTypeChange={setDayType}
        priority={priority}
        onPriorityChange={setPriority}
        onSwap={swapLocations}
        onSearch={executeSearch}
      />

      {/* Error / Offline Retry Banner */}
      {error && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', background: 'rgba(220, 38, 38, 0.12)', border: '1px solid rgba(220, 38, 38, 0.3)', borderRadius: 'var(--btn-radius, 8px)', color: '#DC2626', fontSize: '12.5px', marginBottom: '14px' }}>
          <div>
            <strong>Backend Connection:</strong> {error.includes('timeout') ? 'Backend is waking up from sleep. Please retry.' : error}
          </div>
          <button
            type="button"
            onClick={executeSearch}
            className="btn-primary"
            style={{ background: '#DC2626', color: '#FFFFFF', border: 'none', borderRadius: '6px', padding: '5px 12px', fontSize: '11.5px', cursor: 'pointer', fontWeight: 600 }}
          >
            Retry Connection
          </button>
        </div>
      )}

      <div className="planner-layout">
        {/* Left Panel: Alternatives & Itinerary */}
        <div className="planner-sidebar">
          <RouteList
            routes={routes}
            selectedIndex={selectedIndex}
            onSelectIndex={(idx) => {
              setSelectedIndex(idx);
              setSelectedStretch(null);
            }}
            onSelectStretch={(stretch) => setSelectedStretch(stretch)}
            loading={loading}
            priority={priority}
          />

          <RouteDetails routeOption={selectedRoute} />
        </div>

        {/* Right Panel: Synchronized Delhi Leaflet Map */}
        <div className="planner-map-container" style={{ minHeight: '460px', height: '100%', borderRadius: 'var(--card-radius, 12px)', overflow: 'hidden', border: '1px solid var(--border-line)' }}>
          <CommuterMap
            origin={origin}
            destination={destination}
            selectedRoute={selectedRoute}
            stretches={selectedRoute?.stretches || []}
            selectedStretch={selectedStretch}
            onSelectStretch={(stretch) => setSelectedStretch(stretch)}
            height="100%"
          />
        </div>
      </div>
    </PageLayout>
  );
}
