import React from 'react';
import { Modal } from './Modal.jsx';
import { useSettings } from '../../context/SettingsContext.jsx';

const CONTENT = {
  en: {
    helplinesTitle: '24x7 Delhi Emergency & Bus Helplines',
    helplines: [
      { label: 'DTC Bus Helpline (Toll-Free)', number: '1800-11-8181', desc: 'Route enquiry, missed bus, or pass support' },
      { label: 'DTC Central Control Room', number: '011-23370236', desc: 'Lost items & bus complaints' },
      { label: 'Delhi Emergency / Police', number: '112', desc: 'Immediate safety assistance' },
      { label: 'Women Helpline', number: '1091', desc: '24x7 women passenger safety support' },
      { label: 'Delhi Traffic Helpline', number: '1095', desc: 'Road closures & traffic jams' },
      { label: 'Medical Ambulance', number: '102', desc: 'Emergency medical aid' }
    ],
    faresTitle: 'Official DTC Bus Fares & Free Passes',
    fares: [
      { title: 'Non-AC Bus (Green / Cluster Orange)', value: 'Rs. 5 / Rs. 10 / Rs. 15', note: 'Based on distance stages' },
      { title: 'AC Low-Floor Bus (Red / Electric)', value: 'Rs. 10 / Rs. 15 / Rs. 20 / Rs. 25', note: 'Air-conditioned comfort' },
      { title: 'Women Free Travel (Pink Ticket)', value: 'FREE (Rs. 0)', note: 'Ask conductor for Pink Slip on any DTC / Cluster bus' },
      { title: 'Senior Citizen / Student / Divyang Pass', value: 'Concessional Monthly Pass', note: 'Available at ISBT Kashmere Gate, Anand Vihar & DTC Pass Sections' }
    ],
    guideTitle: 'First-Time Rider Quick Guide (3 Easy Steps)',
    steps: [
      '1. Check the green "1" stop on the map - go to that Stand / Bay 5 minutes before departure.',
      '2. Look for the bus number on the front LED board (e.g. 740UP or 433UP) and ask the conductor if unsure.',
      '3. Follow the numbered stops (1 -> 2 -> 3...) in order. If a bus change is needed, get off at the yellow "⇄" stop.'
    ]
  },
  hi: {
    helplinesTitle: '24x7 दिल्ली आपातकालीन और बस हेल्पलाइन नंबर',
    helplines: [
      { label: 'डीटीसी बस हेल्पलाइन (टोल-फ्री)', number: '1800-11-8181', desc: 'रूट जानकारी, बस शिकायत या पास सहायता' },
      { label: 'डीटीसी कंट्रोल रूम', number: '011-23370236', desc: 'खोया-पाया सामान और बस शिकायत' },
      { label: 'दिल्ली पुलिस / आपातकाल', number: '112', desc: 'तुरंत सुरक्षा सहायता' },
      { label: 'महिला हेल्पलाइन', number: '1091', desc: 'महिला यात्रियों की 24x7 सुरक्षा सहायता' },
      { label: 'ट्रैफिक पुलिस हेल्पलाइन', number: '1095', desc: 'सड़क बंद या जाम की जानकारी' },
      { label: 'एम्बुलेंस सहायता', number: '102', desc: 'आपातकालीन चिकित्सा मदद' }
    ],
    faresTitle: 'सरकारी डीटीसी किराया और मुफ्त पास जानकारी',
    fares: [
      { title: 'साधारण बस (हरा / ऑरेंज क्लस्टर)', value: '₹5 / ₹10 / ₹15', note: 'दूरी के अनुसार टिकट' },
      { title: 'एसी बस (लाल / इलेक्ट्रिक लो-फ्लोर)', value: '₹10 / ₹15 / ₹20 / ₹25', note: 'एयर-कंडीशन्ड बसें' },
      { title: 'महिलाओं के लिए मुफ्त यात्रा (पिंक टिकट)', value: 'मुफ्त (₹0)', note: 'किसी भी डीटीसी या क्लस्टर बस में कंडक्टर से पिंक टिकट लें' },
      { title: 'वरिष्ठ नागरिक / छात्र / दिव्यांग पास', value: 'रियायती मासिक पास', note: 'आनंद विहार, कश्मीरी गेट और डीटीसी पास काउंटर पर उपलब्ध' }
    ],
    guideTitle: 'पहली बार बस पकड़ने के 3 आसान नियम',
    steps: [
      '1. मैप पर हरे रंग का "1" स्टॉप देखें और समय से 5 मिनट पहले उस स्टैंड / बे पर पहुँचें।',
      '2. बस के आगे लगे बोर्ड पर बस नंबर (जैसे 740UP या 433UP) देखें और संदेह हो तो कंडक्टर से पूछ लें।',
      '3. क्रम से स्टॉप नंबर (1 -> 2 -> 3...) देखते रहें। यदि बस बदलनी हो तो पीले "⇄" स्टॉप पर उतरें।'
    ]
  },
  ur: {
    helplinesTitle: '24x7 دہلی ہنگامی اور بس ہیلپ لائن نمبرز',
    helplines: [
      { label: 'ڈی ٹی سی بس ہیلپ لائن (ٹول فری)', number: '1800-11-8181', desc: 'روٹ معلومات، شکایت یا پاس مدد' },
      { label: 'ڈی ٹی سی کنٹرول روم', number: '011-23370236', desc: 'گمشدہ سامان اور شکایات' },
      { label: 'دہلی پولیس / ہنگامی مدد', number: '112', desc: 'فوری حفاظتی مدد' },
      { label: 'خواتین ہیلپ لائن', number: '1091', desc: 'خواتین مسافروں کے لیے 24 گھنٹے مدد' },
      { label: 'ٹریفک پولیس ہیلپ لائن', number: '1095', desc: 'سڑک بندش اور ٹریفک جام' },
      { label: 'ایمبولینس', number: '102', desc: 'ہنگامی طبی امداد' }
    ],
    faresTitle: 'سرکاری ڈی ٹی سی کرایہ اور مفت پاس کی معلومات',
    fares: [
      { title: 'نان اے سی بس (سبز / اورنج کلستر)', value: '₹5 / ₹10 / ₹15', note: 'فاصلے کے مطابق کرایہ' },
      { title: 'اے سی بس (لال / الیکٹرک)', value: '₹10 / ₹15 / ₹20 / ₹25', note: 'ایئر کنڈیشنڈ بس' },
      { title: 'خواتین کے لیے مفت سفر (پنک ٹکٹ)', value: 'مفت (₹0)', note: 'کسی بھی ڈی ٹی سی بس میں کنڈکٹر سے پنک ٹکٹ حاصل کریں' },
      { title: 'بزرگ شہری / طالب علم / خصوصی پاس', value: 'رعایتی ماہانہ پاس', note: 'آنند وہار، کشمیری گیٹ اور ڈی ٹی سی پاس کاؤنٹر پر دستیاب' }
    ],
    guideTitle: 'پہلی بار بس میں سفر کرنے کے 3 آسان قدم',
    steps: [
      '1. نقشے پر سبز "1" اسٹاپ دیکھیں اور وقت سے 5 منٹ پہلے اس اسٹینڈ پر پہنچ جائیں۔',
      '2. بس کے سامنے لگے بورڈ پر بس نمبر (مثلاً 740UP یا 433UP) دیکھیں یا کنڈکٹر سے تصدیق کریں۔',
      '3. ترتیب سے اسٹاپ نمبرز (1 -> 2 -> 3...) دیکھتے رہیں۔ اگر بس بدلنی ہو تو پیلے "⇄" اسٹاپ پر اتریں۔'
    ]
  }
};

export function CitizenServicesModal({ isOpen, onClose }) {
  const { language, t } = useSettings();
  const data = CONTENT[language] || CONTENT.en;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('helpline_title')}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
          {t('helpline_subtitle')}
        </p>

        {/* 1. First-Time Guide */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '10px',
            backgroundColor: 'rgba(22, 163, 74, 0.08)',
            border: '1px solid rgba(22, 163, 74, 0.25)'
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#16A34A', marginBottom: '6px' }}>
            {data.guideTitle}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12.5px', color: 'var(--text-primary)' }}>
            {data.steps.map((s, i) => (
              <div key={i}>{s}</div>
            ))}
          </div>
        </div>

        {/* 2. Helplines Grid */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
            {data.helplinesTitle}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
            {data.helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number.replace(/[^0-9+]/g, '')}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-line)',
                  textDecoration: 'none',
                  color: 'var(--text-primary)'
                }}
              >
                <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  {h.label}
                </span>
                <span className="tabular-nums" style={{ fontSize: '15px', fontWeight: 800, color: '#2563EB' }}>
                  {h.number}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{h.desc}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 3. Fares & Passes */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
            {data.faresTitle}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.fares.map((f, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-line)'
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)' }}>{f.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{f.note}</div>
                </div>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#16A34A', whiteSpace: 'nowrap' }}>
                  {f.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default CitizenServicesModal;
