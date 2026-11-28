import React, { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { Button } from '../components/common/Button.jsx';

/**
 * Help and Documentation Page Component
 * Upgraded with multi-category tabs: Handbook, Helplines, Fares, FAQs, and Shortcuts.
 */
export function HelpPage({ onNavigate }) {
  const { t, language } = useSettings();
  const [activeTab, setActiveTab] = useState('handbook');
  const [openFaq, setOpenFaq] = useState({ 0: true, 1: false });

  const toggleFaq = (index) => {
    setOpenFaq((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const isHindi = language === 'hi';

  const faqs = isHindi
    ? [
        {
          q: 'बस की स्थिति और भीड़ का डेटा कितनी बार ताज़ा होता है?',
          a: 'यह प्लेटफ़ॉर्म स्वचालित वाहन स्थान (AVL) और दिल्ली ओपन डेटा स्टैक से हर 4 सेकंड में रीयल-टाइम बस स्थिति अपडेट करता है। भीड़ का पूर्वानुमान अक्टूबर 2026 के 25.5 लाख टिकट लेनदेन डेटा पर आधारित है।'
        },
        {
          q: 'देरी संकेतक (+3 मिनट) का क्या अर्थ है?',
          a: 'देरी संकेतक अनुसूचित समय सारिणी और वास्तविक जीपीएस आगमन समय की तुलना करता है। सकारात्मक मान सड़क भीड़ या सिग्नल रुकावट के कारण देरी दर्शाते हैं।'
        },
        {
          q: 'क्या महिलाएं सभी डीटीसी और क्लस्टर बसों में मुफ्त यात्रा कर सकती हैं?',
          a: 'हाँ, दिल्ली सरकार की पिंक टिकट योजना के तहत सभी डीटीसी और क्लस्टर (नारंगी/नीली) बसों में महिला यात्रियों को एकल यात्रा के लिए मुफ्त पिंक टिकट जारी किया जाता है।'
        },
        {
          q: 'कम भीड़ वाली बस चुनने का क्या तरीका है?',
          a: 'यात्रा योजनाकार (Journey Planner) में रूट खोजें और "कम भीड़" (Least Crowded) सॉर्ट चुनें। आप "20 मिनट बाद निकलें" विकल्प देखकर भीड़ से बच सकते हैं।'
        },
        {
          q: 'बस में सामान छूट जाने पर क्या करें?',
          a: 'सिंधिया हाउस, कनॉट प्लेस स्थित डीटीसी खोया-पाया सामान कार्यालय (LPO) से 011-23737180 पर संपर्क करें या बस नंबर और टिकट विवरण के साथ रिपोर्ट दर्ज करें।'
        },
        {
          q: 'क्या यात्रा मार्ग को प्रिंट या सुना जा सकता है?',
          a: 'हाँ, यात्रा विवरण कार्ड में "प्रिंट करें" बटन से पूर्ण यात्रा पर्ची प्रिंट की जा सकती है, और "सुनें" (Read Aloud) बटन से हिंदी या अंग्रेजी में वॉयस मार्गदर्शन प्राप्त किया जा सकता है।'
        }
      ]
    : [
        {
          q: 'How frequently is the bus position and crowding data refreshed?',
          a: 'Vehicle telemetry updates every 4 seconds connecting to Automated Vehicle Location (AVL) and Delhi Open Transit GTFS feeds. Crowding occupancy estimates are calibrated using 2.55 million ticket transaction records.'
        },
        {
          q: 'What does the delay indicator (+3 min) represent?',
          a: 'The delay indicator compares estimated real-time arrival against published timetable schedules. Positive numbers represent delay caused by corridor bottlenecks, intersection queues, or detours.'
        },
        {
          q: 'Can female commuters travel free on all DTC and Cluster buses?',
          a: 'Yes. Under the Delhi Government Pink Ticket Scheme, women commuters are provided single-journey travel passes completely free of cost across all regular, electric, and cluster buses.'
        },
        {
          q: 'How do I choose the least crowded bus option?',
          a: 'In the Journey Planner, sort search results by "Least Crowded". You will also see smart "Leave 20 min Later" suggestions that shift you into lower-occupancy off-peak trips.'
        },
        {
          q: 'What should I do if I forget personal property inside a bus?',
          a: 'Contact the DTC Central Lost Property Office (LPO) at Scindia House, Connaught Place at 011-23737180, quoting your bus route number, ticket ID, and travel time.'
        },
        {
          q: 'Can I print or listen to step-by-step route directions?',
          a: 'Yes. Every route result has an instant "Listen (Read Aloud)" button for Web Speech audio instructions and a dedicated "Print Itinerary" button for printable journey slips.'
        }
      ];

  const helplines = [
    {
      title: t('helpline_dtc_title'),
      number: '1800-11-8181',
      tel: '1800118181',
      desc: isHindi ? 'डीटीसी 24x7 बस परिचालन, समय सारिणी और शिकायत नियंत्रण कक्ष।' : 'DTC 24x7 toll-free helpline for fleet schedules, delays, and grievance redressal.',
      badge: '24x7 Toll-Free'
    },
    {
      title: t('helpline_women_title'),
      number: '1091 / 112',
      tel: '1091',
      desc: isHindi ? 'महिला सुरक्षा हेल्पलाइन और बस मार्शल आपातकालीन सहायता।' : 'Immediate emergency dispatch for women passenger safety and on-board bus marshals.',
      badge: 'Emergency'
    },
    {
      title: t('helpline_metro_title'),
      number: '155370',
      tel: '155370',
      desc: isHindi ? 'दिल्ली मेट्रो और मल्टी-मोडल बस इंटरचेंज समन्वय हेल्पलाइन।' : 'Integrated Delhi Metro and feeder transit multimodal interchange assistance.',
      badge: 'Transit Info'
    },
    {
      title: t('helpline_lpo_title'),
      number: '011-23737180',
      tel: '01123737180',
      desc: isHindi ? 'सिंधिया हाउस, कनॉट प्लेस स्थित खोया-पाया सामान कार्यालय।' : 'DTC Central Lost Property Office at Scindia House, Connaught Place, New Delhi.',
      badge: 'Lost & Found'
    }
  ];

  const fareTable = [
    { distance: isHindi ? '0 से 4 किमी' : '0 to 4 km', nonAc: 'Rs. 5', ac: 'Rs. 10' },
    { distance: isHindi ? '4 से 10 किमी' : '4 to 10 km', nonAc: 'Rs. 10', ac: 'Rs. 15' },
    { distance: isHindi ? '10 से 15 किमी' : '10 to 15 km', nonAc: 'Rs. 15', ac: 'Rs. 20' },
    { distance: isHindi ? '15 किमी से अधिक' : 'Above 15 km', nonAc: 'Rs. 15', ac: 'Rs. 25' }
  ];

  return (
    <PageLayout
      title={t('help_title')}
      subtitle={t('help_subtitle')}
    >
      {/* Category Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          borderBottom: '1px solid var(--border-line)',
          marginBottom: '16px'
        }}
      >
        {[
          { id: 'handbook', label: t('tab_handbook') },
          { id: 'helplines', label: t('tab_helplines') },
          { id: 'fares', label: t('tab_fares') },
          { id: 'faqs', label: t('tab_faqs') },
          { id: 'shortcuts', label: t('tab_shortcuts') }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px 8px 0 0',
                fontSize: '13px',
                fontWeight: isActive ? 700 : 500,
                backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                borderBottom: isActive ? '2px solid var(--text-primary)' : '2px solid transparent',
                borderTop: 'none',
                borderLeft: 'none',
                borderRight: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 120ms ease'
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Commuter Handbook */}
      {activeTab === 'handbook' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '14px'
            }}
          >
            <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#2563EB', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700 }}>
                  1
                </span>
                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                  {isHindi ? 'यात्रा योजना बनाना' : 'Planning a Journey'}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {isHindi
                  ? 'प्रस्थान और गंतव्य स्टॉप दर्ज करें। सिस्टम न्यूनतम ट्रांसफर, कम पैदल दूरी और लाइव भीड़ को ध्यान में रखकर 3 सर्वश्रेष्ठ विकल्प प्रस्तुत करता है।'
                  : 'Enter origin and destination stops. The algorithm calculates ranked options factoring in transfer wait times, walking distances, and real-time bus crowding.'}
              </p>
            </div>

            <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#16A34A', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700 }}>
                  2
                </span>
                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                  {isHindi ? 'भीड़ की पहचान' : 'Crowding Awareness'}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {isHindi
                  ? 'हर रूट कार्ड में सीट उपलब्धता (हरा), खड़े होने की जगह (पीला) या अधिक भीड़ (लाल) रंगीन बैज से दर्शाई जाती है, ताकि आप आरामदायक विकल्प चुन सकें।'
                  : 'Every route option displays real-time occupancy badges: Seats Available (green), Standing Room (amber), or Crowded (red) with smart off-peak suggestions.'}
              </p>
            </div>

            <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#D97706', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700 }}>
                  3
                </span>
                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                  {isHindi ? 'वॉयस और प्रिंट गाइड' : 'Voice & Print Guide'}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {isHindi
                  ? 'यात्रा विवरण शटर खोलकर "सुनें" बटन से ऑडियो वॉयस निर्देश प्राप्त करें या यात्रा पर्ची को सीधे प्रिंट करके साथ रखें।'
                  : 'Expand the Simple Step-by-Step Bus Guide to listen to speech instructions in Hindi/English or click Print to generate a pocket-sized itinerary slip.'}
              </p>
            </div>

            <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#7C3AED', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700 }}>
                  4
                </span>
                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                  {isHindi ? 'लाइव मैप ट्रैकिंग' : 'Live Fleet Tracking'}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {isHindi
                  ? 'लाइव मैप पर बस मार्कर और वास्तविक सड़क रूट देखें। किसी भी बस पर क्लिक करके उसकी गति, अगला स्टॉप और यात्री संख्या जांचें।'
                  : 'Observe buses moving in real time on vector maps. Click any bus icon to inspect vehicle telemetry including speed, next stop, and occupancy.'}
              </p>
            </div>
          </div>

          <div className="ui-card" style={{ padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>
                {isHindi ? 'अभी यात्रा योजना शुरू करें' : 'Ready to Plan Your Bus Trip?'}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {isHindi ? 'दिल्ली के 200+ बस स्टॉप और 25+ प्रमुख कॉरिडोर में रूट खोजें।' : 'Search across 200+ Delhi transit stops and 25+ verified bus corridors.'}
              </div>
            </div>
            <Button variant="primary" onClick={() => onNavigate && onNavigate('journey')}>
              {isHindi ? 'यात्रा योजनाकार पर जाएं' : 'Go to Journey Planner'}
            </Button>
          </div>
        </div>
      )}

      {/* Tab 2: Emergency & Helplines */}
      {activeTab === 'helplines' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          {helplines.map((item, idx) => (
            <div key={idx} className="ui-card" style={{ padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '15px' }}>{item.title}</span>
                  <span style={{ fontSize: '10.5px', fontWeight: 700, backgroundColor: 'var(--bg-subtle)', padding: '3px 8px', borderRadius: '9999px', color: 'var(--text-primary)' }}>
                    {item.badge}
                  </span>
                </div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#2563EB', marginBottom: '6px' }} className="tabular-nums">
                  {item.number}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  {item.desc}
                </div>
              </div>

              <a
                href={`tel:${item.tel}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg-card)',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  textAlign: 'center'
                }}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{t('call_now_btn')}: {item.number}</span>
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Fares & Concessions */}
      {activeTab === 'fares' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Pink Ticket Highlight */}
          <div
            className="ui-card"
            style={{
              padding: '16px',
              borderRadius: '12px',
              border: '1px solid #EC4899',
              backgroundColor: 'rgba(236, 72, 153, 0.05)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#DB2777', fontWeight: 800, fontSize: '15px' }}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{t('pink_ticket_title')}</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-primary)', marginTop: '6px', lineHeight: 1.5 }}>
              {t('pink_ticket_desc')}
            </p>
          </div>

          {/* Standard Fare Matrix */}
          <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 700, fontSize: '14.5px', marginBottom: '12px' }}>
              {isHindi ? 'डीटीसी मानक किराया तालिका' : 'DTC Standard Distance Fare Matrix'}
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-line)', textAlign: 'left' }}>
                    <th style={{ padding: '8px' }}>{isHindi ? 'दूरी स्लैब' : 'Distance Slab'}</th>
                    <th style={{ padding: '8px' }}>{isHindi ? 'साधारण बस (Non-AC)' : 'Ordinary (Non-AC)'}</th>
                    <th style={{ padding: '8px' }}>{isHindi ? 'वातानुकूलित बस (AC)' : 'Air-Conditioned (AC)'}</th>
                  </tr>
                </thead>
                <tbody>
                  {fareTable.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-line)' }}>
                      <td style={{ padding: '8px', fontWeight: 600 }}>{row.distance}</td>
                      <td style={{ padding: '8px', color: '#16A34A', fontWeight: 700 }}>{row.nonAc}</td>
                      <td style={{ padding: '8px', color: '#2563EB', fontWeight: 700 }}>{row.ac}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Frequently Asked Questions */}
      {activeTab === 'faqs' && (
        <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
          <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '12px' }}>
            {t('faq_heading')}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = Boolean(openFaq[idx]);
              return (
                <div
                  key={idx}
                  style={{
                    border: '1px solid var(--border-line)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: 'var(--bg-page)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 14px',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      gap: '10px'
                    }}
                  >
                    <span>{faq.q}</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms ease',
                        flexShrink: 0
                      }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '10px 14px 14px 14px',
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        lineHeight: 1.55,
                        borderTop: '1px solid var(--border-line)'
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 5: Keyboard Shortcuts & Accessibility */}
      {activeTab === 'shortcuts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="ui-card" style={{ padding: '16px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '12px' }}>
              {t('keyboard_shortcuts')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
              {[
                { label: isHindi ? 'ग्लोबल सर्च खोलें' : 'Open Global Search', key: '/' },
                { label: isHindi ? 'खोज या शॉर्टकट' : 'Search Quick Key', key: 'Ctrl + K' },
                { label: isHindi ? 'मॉडल या पॉपओवर बंद करें' : 'Close Modal or Drawer', key: 'Esc' },
                { label: isHindi ? 'मुख्य सामग्री पर जाएं' : 'Skip to Content', key: 'Tab (Top)' },
                { label: isHindi ? 'डेटा रीफ्रेश अंतराल' : 'Telemetry Update Interval', key: '4.0s' }
              ].map((sc, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: idx < 4 ? '1px solid var(--border-line)' : 'none'
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>{sc.label}</span>
                  <kbd
                    style={{
                      padding: '3px 8px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--border-line)',
                      fontWeight: 700,
                      fontSize: '12px',
                      color: 'var(--text-primary)'
                    }}
                  >
                    {sc.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}

export default HelpPage;
