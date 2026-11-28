import React, { useState, useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/common/Button.jsx';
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

  const [showModelDrawer, setShowModelDrawer] = useState(false);
  const [selectedStretch, setSelectedStretch] = useState(null);

  const handlePrintItinerary = () => {
    window.print();
  };

  return (
    <PageLayout
      title={t('journey_planner_title')}
      subtitle={t('journey_planner_subtitle')}
      actions={
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowModelDrawer(!showModelDrawer)}
            title="Configure operator crowding multiplier and bus capacity assumptions"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {t('model_parameters')} ({passMultiplier}x, {busSize})
          </Button>
          <Button variant="secondary" size="sm" onClick={handlePrintItinerary}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect width="12" height="8" x="6" y="14" />
            </svg>
            {t('print_card_btn')}
          </Button>
        </div>
      }
    >
      {/* Model Assumptions Panel (Operator Drawer) */}
      {showModelDrawer && (
        <div className="ui-card" style={{ padding: '16px', background: 'var(--bg-subtle)', border: '1px solid var(--border-line)', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {t('model_assumptions')}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '8px' }}>
                Live parameters forwarded to backend inference engine
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowModelDrawer(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: 'var(--text-muted)' }}
            >
              &times;
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {t('pass_multiplier')}: {passMultiplier}x
              </label>
              <input
                type="range"
                min="1.0"
                max="1.4"
                step="0.05"
                value={passMultiplier}
                onChange={(e) => setPassMultiplier(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                {t('pass_multiplier_desc')}
              </span>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {t('bus_capacity')}
              </label>
              <select
                className="form-select"
                value={busSize}
                onChange={(e) => setBusSize(e.target.value)}
                style={{ width: '100%', fontSize: '12px' }}
              >
                <option value="auto">Auto (GTFS Route Capacity Default)</option>
                <option value="12m">12m Standard Floor Bus (65 max capacity)</option>
                <option value="9m">9m Midi Feeder Bus (42 max capacity)</option>
              </select>
              <span style={{ fontSize: '11px', color: '#64748B' }}>
                Controls crowding denominator load ratio
              </span>
            </div>
          </div>
        </div>
      )}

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
