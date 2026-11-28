import React, { useState, useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/common/Button.jsx';
import { StatusIndicator } from '../components/common/StatusIndicator.jsx';
import { getBusRoutes } from '../services/busService.js';
import { useSettings } from '../context/SettingsContext.jsx';

/**
 * Bus Routes Directory Page Component
 * Clean, commuter-accessible directory with corridor filtering, real-time search,
 * mobile-first responsive card views, and detailed chronological stop progression.
 */
export function BusRoutesPage({ onNavigate }) {
  const { t } = useSettings();
  const [routes, setRoutes] = useState([]);
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [corridorFilter, setCorridorFilter] = useState('all');
  const [sortBy, setSortBy] = useState('number');
  const [loading, setLoading] = useState(false);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getBusRoutes()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setRoutes(data);
          setSelectedRouteId(data[0].id);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredRoutes = routes
    .filter((r) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (r.number && r.number.toLowerCase().includes(q)) ||
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.origin && r.origin.toLowerCase().includes(q)) ||
        (r.destination && r.destination.toLowerCase().includes(q)) ||
        (r.corridor && r.corridor.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (corridorFilter === 'all') return true;
      if (corridorFilter === 'radial') {
        return (r.corridor || '').toLowerCase().includes('radial');
      }
      if (corridorFilter === 'crosstown') {
        return (r.corridor || '').toLowerCase().includes('crosstown') || (r.corridor || '').toLowerCase().includes('ring');
      }
      if (corridorFilter === 'feeder') {
        return (r.corridor || '').toLowerCase().includes('feeder') || (r.corridor || '').toLowerCase().includes('express');
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'duration') {
        return parseInt(a.duration || 0, 10) - parseInt(b.duration || 0, 10);
      }
      if (sortBy === 'frequency') {
        return parseInt(a.frequency || 0, 10) - parseInt(b.frequency || 0, 10);
      }
      return (a.number || '').localeCompare(b.number || '', undefined, { numeric: true });
    });

  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || filteredRoutes[0] || routes[0];

  const handleSelectRoute = (routeId) => {
    setSelectedRouteId(routeId);
    setIsMobileDetailOpen(true);
  };

  return (
    <PageLayout
      title={t('bus_routes_title')}
      subtitle={t('bus_routes_subtitle')}
    >
      {/* 1. Filter & Search Controls */}
      <div
        className="ui-card"
        style={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-line)',
          borderRadius: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {/* Search Input with Clear Button */}
          <div
            style={{
              position: 'relative',
              flex: '1 1 280px',
              maxWidth: '420px',
              minWidth: '240px'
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
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none'
              }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search_route_placeholder')}
              style={{
                width: '100%',
                height: '38px',
                paddingLeft: '36px',
                paddingRight: searchQuery ? '32px' : '12px',
                borderRadius: '8px',
                border: '1px solid var(--border-line)',
                backgroundColor: 'var(--bg-page)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                outline: 'none',
                transition: 'border-color 150ms ease'
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '16px',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0
                }}
              >
                &times;
              </button>
            )}
          </div>

          {/* Sort Dropdown & Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t('sort_label')}:</span>
              <select
                id="sort-routes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  height: '38px',
                  padding: '0 10px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-line)',
                  backgroundColor: 'var(--bg-page)',
                  color: 'var(--text-primary)',
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                <option value="number">{t('route_number_opt')}</option>
                <option value="duration">{t('travel_time_opt')}</option>
                <option value="frequency">{t('operating_frequency')}</option>
              </select>
            </div>

            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--text-muted)',
                backgroundColor: 'var(--bg-subtle)',
                padding: '8px 12px',
                borderRadius: '8px'
              }}
            >
              {filteredRoutes.length} {t('active_routes_count')}
            </div>
          </div>
        </div>

        {/* Corridor Quick Filter Chips */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
          {[
            { id: 'all', label: t('all_corridors') },
            { id: 'radial', label: t('radial_corridor') },
            { id: 'crosstown', label: t('crosstown_corridor') },
            { id: 'feeder', label: t('feeder_corridor') }
          ].map((chip) => {
            const isActive = corridorFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setCorridorFilter(chip.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: isActive ? 700 : 500,
                  backgroundColor: isActive ? 'var(--text-primary)' : 'var(--bg-subtle)',
                  color: isActive ? 'var(--bg-card)' : 'var(--text-primary)',
                  border: '1px solid var(--border-line)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 120ms ease'
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Responsive Dual View: Route List + Route Details Inspector */}
      <div
        className="routes-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '16px',
          alignItems: 'start'
        }}
      >
        {/* Left Column: Route Cards */}
        <div
          style={{
            display: (isMobileDetailOpen && selectedRoute) ? 'none' : 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
          className="routes-list-column"
        >
          {loading ? (
            <div className="ui-card" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              {t('querying_routes')}
            </div>
          ) : filteredRoutes.length > 0 ? (
            filteredRoutes.map((route) => {
              const isSelected = route.id === selectedRouteId;
              return (
                <div
                  key={route.id}
                  onClick={() => handleSelectRoute(route.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectRoute(route.id);
                    }
                  }}
                  className="ui-card route-list-card"
                  style={{
                    padding: '14px 16px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: isSelected ? '2px solid var(--text-primary)' : '1px solid var(--border-line)',
                    backgroundColor: isSelected ? 'var(--bg-subtle)' : 'var(--bg-card)',
                    transition: 'all 150ms ease',
                    boxShadow: isSelected ? '0 2px 8px rgba(0,0,0,0.06)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          backgroundColor: '#2563EB',
                          color: '#FFFFFF',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 700,
                          letterSpacing: '0.02em'
                        }}
                      >
                        {route.number}
                      </span>
                      <StatusIndicator
                        status={route.status}
                        type={route.status === 'Active' ? 'success' : 'warning'}
                      />
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#16A34A' }}>
                      {route.frequency}
                    </span>
                  </div>

                  <div style={{ marginTop: '8px' }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)' }}>
                      {route.origin} &rarr; {route.destination}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {route.name} · {route.corridor}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '10px',
                      paddingTop: '8px',
                      borderTop: '1px solid var(--border-line)',
                      fontSize: '11.5px',
                      color: 'var(--text-muted)'
                    }}
                  >
                    <span>{route.stopsCount || (route.stops ? route.stops.length : 0)} Stops ({route.duration})</span>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{route.fareSummary || 'Rs. 10 - Rs. 25'}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="ui-card" style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)' }}>
              {t('no_routes_backend')}
            </div>
          )}
        </div>

        {/* Right Column: Route Details Inspector */}
        {selectedRoute && (
          <div
            className="ui-card route-inspector-panel"
            style={{
              padding: '18px 20px',
              borderRadius: '12px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-line)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              position: 'sticky',
              top: '80px'
            }}
          >
            {/* Mobile Back Button */}
            <div className="mobile-only-back" style={{ display: 'none' }}>
              <button
                type="button"
                onClick={() => setIsMobileDetailOpen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-line)',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  cursor: 'pointer'
                }}
              >
                &larr; {t('back_to_routes')}
              </button>
            </div>

            {/* Inspector Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      backgroundColor: '#2563EB',
                      color: '#FFFFFF',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 800
                    }}
                  >
                    {selectedRoute.number}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-muted)',
                      padding: '3px 8px',
                      borderRadius: '9999px'
                    }}
                  >
                    {selectedRoute.busType || 'DTC Electric AC'}
                  </span>
                  <StatusIndicator
                    status={selectedRoute.status}
                    type={selectedRoute.status === 'Active' ? 'success' : 'warning'}
                  />
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
                  {selectedRoute.origin} &rarr; {selectedRoute.destination}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {selectedRoute.name} · {selectedRoute.corridor}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('operating_frequency')}</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#16A34A' }}>{selectedRoute.frequency}</div>
              </div>
            </div>

            {/* Specs Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                gap: '8px',
                padding: '12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-subtle)',
                fontSize: '12px'
              }}
            >
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{t('operating_hours')}</div>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>{selectedRoute.operatingHours || '05:30 - 23:00'}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{t('travel_time_opt')}</div>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>{selectedRoute.duration}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{t('fare_range')}</div>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>{selectedRoute.fareSummary || 'Rs. 10 - Rs. 25'}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{t('on_time_rate')}</div>
                <div style={{ fontWeight: 700, color: '#16A34A', marginTop: '2px' }}>{selectedRoute.onTimeRate || '95.2%'}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                onClick={() => {
                  if (onNavigate) onNavigate('journey');
                }}
                style={{ flex: 1, minWidth: '160px' }}
              >
                {t('plan_journey_btn')}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  if (onNavigate) onNavigate('live-map');
                }}
                style={{ flex: 1, minWidth: '140px' }}
              >
                {t('view_live_map_btn')}
              </Button>
            </div>

            {/* Stop Sequence Timeline */}
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{t('stop_sequence')} ({selectedRoute.stops ? selectedRoute.stops.length : 0} Stops)</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Order: 1st &rarr; Last
                </span>
              </div>

              <div
                className="route-stops-timeline"
                style={{
                  maxHeight: '380px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  paddingRight: '4px'
                }}
              >
                {selectedRoute.stops && selectedRoute.stops.length > 0 ? (
                  selectedRoute.stops.map((stop, idx) => {
                    const isFirst = idx === 0;
                    const isLast = idx === selectedRoute.stops.length - 1;
                    const pillBg = isFirst ? '#16A34A' : isLast ? '#DC2626' : 'var(--bg-subtle)';
                    const pillColor = (isFirst || isLast) ? '#FFFFFF' : 'var(--text-primary)';

                    return (
                      <div
                        key={stop.name || idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-page)',
                          border: '1px solid var(--border-line)',
                          gap: '10px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                          <span
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              backgroundColor: pillBg,
                              color: pillColor,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '11px',
                              fontWeight: 800,
                              flexShrink: 0
                            }}
                          >
                            {stop.stopNumber || idx + 1}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {stop.name}
                            </div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                              {stop.platform ? `${stop.platform}` : (stop.transfer || 'Bus Stand')}
                              {stop.landmark ? ` · ${stop.landmark}` : ''}
                            </div>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div className="tabular-nums" style={{ fontSize: '11.5px', fontWeight: 700, color: '#2563EB' }}>
                            {stop.time}
                          </div>
                          <div
                            style={{
                              fontSize: '10px',
                              color: stop.accessible ? '#16A34A' : 'var(--text-muted)'
                            }}
                          >
                            {stop.accessible ? 'Accessible' : 'Standard'}
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '12px 0' }}>
                    Direct corridor link between {selectedRoute.origin} and {selectedRoute.destination}.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default BusRoutesPage;
