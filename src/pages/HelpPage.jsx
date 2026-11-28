import React, { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { CitizenServicesModal } from '../components/common/CitizenServicesModal.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

/**
 * Citizen Help, Accessibility & Documentation Page
 */
export function HelpPage({ onNavigate }) {
  const { t } = useSettings();
  const [openFaq, setOpenFaq] = useState({ 0: true });
  const [isHelplineOpen, setIsHelplineOpen] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqs = [
    {
      q: 'How do I read the numbered stops (1, 2, 3...) on the map?',
      a: 'Green pin "1" is your starting bus stand. Numbered white circles (2, 3, 4...) show each stop along your bus route in exact travel order. If a bus change is needed, an amber "⇄" pin marks the exact interchange stop where you switch buses. Red pin marks your destination.'
    },
    {
      q: 'How do I print a simple boarding slip or listen to voice directions?',
      a: 'After selecting any bus option in the Journey Planner, click "Listen (Read Aloud)" to hear step-by-step voice instructions in English, Hindi, or Urdu. Click "Print Trip Slip" to print a clean black-on-white boarding card with stand numbers and stop timings.'
    },
    {
      q: 'How do I enlarge text or switch to Hindi / Urdu?',
      a: 'Use the "A- / A+" buttons and the "EN | हिं | اردو" selector in the top bar, or open Settings to select Normal, Large, or Extra Large text and High Contrast mode.'
    },
    {
      q: 'How are seat availability and fares calculated?',
      a: 'Seat pills (Seats Available, Standing Room, Crowded) are grounded in 2.56 million anonymized October 2026 Delhi ETM ticketing records. Standard DTC Non-AC fares range Rs. 5 to Rs. 15, AC buses Rs. 10 to Rs. 25, and Pink Tickets are free for women passengers.'
    }
  ];

  return (
    <PageLayout
      title={t('help_guide')}
      subtitle="Simple instructions for first-time riders, accessibility tools, and 24x7 Delhi helplines."
      actions={
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setIsHelplineOpen(true)}
            style={{ padding: '7px 14px', fontSize: '12px', fontWeight: 600 }}
          >
            {t('helpline_btn')}
          </button>
          {onNavigate && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('policies')}
              style={{ padding: '7px 14px', fontSize: '12px', fontWeight: 600 }}
            >
              {t('policies_nav')}
            </button>
          )}
        </div>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        <div className="ui-card card-rise-in">
          <div className="ui-card-title">Quick Start for Everyday Riders</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>1. Find Direct Buses First:</strong> Enter your From and To stops in the Journey Planner. Direct buses with zero bus changes are shown first when available.
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>2. Check Stand &amp; Timings:</strong> The Step-by-Step Guide shows your exact Stand / Bay, Boarding Time, and numbered stop timetable (1st, 2nd, 3rd... stop).
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>3. Listen or Print:</strong> Tap "Listen (Read Aloud)" for spoken guidance in English, Hindi, or Urdu, or "Print Trip Slip" for a clean paper copy.
            </div>
          </div>
        </div>

        <div className="ui-card card-rise-in" style={{ animationDelay: '70ms' }}>
          <div className="ui-card-title">Accessibility &amp; Keyboard Shortcuts</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-line)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Focus Global Search</span>
              <kbd style={{ padding: '2px 6px', border: '1px solid var(--border-line)', borderRadius: '4px', fontWeight: 600 }}>/</kbd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-line)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Close Dialogs</span>
              <kbd style={{ padding: '2px 6px', border: '1px solid var(--border-line)', borderRadius: '4px', fontWeight: 600 }}>Esc</kbd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-line)' }}>
              <span style={{ color: 'var(--text-muted)' }}>DTC Bus Helpline</span>
              <span style={{ fontWeight: 700, color: '#2563EB' }}>1800-11-8181</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span style={{ color: 'var(--text-muted)' }}>Emergency / Women Helpline</span>
              <span style={{ fontWeight: 700, color: '#DC2626' }}>112 / 1091</span>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="ui-card card-rise-in" style={{ animationDelay: '120ms' }}>
        <div className="ui-card-title">Frequently Asked Questions</div>

        <div className="help-faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = Boolean(openFaq[idx]);
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 160ms ease' }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && <div className="faq-content">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </div>

      <CitizenServicesModal isOpen={isHelplineOpen} onClose={() => setIsHelplineOpen(false)} />
    </PageLayout>
  );
}
