/**
 * Full Tri-Lingual Internationalization (i18n) Dictionary & Voice Read-Aloud Helper
 * Supports English ('en'), Hindi ('hi' - हिन्दी), and Urdu ('ur' - اردو)
 * across Commuter, Operator, Maps, and Government Citizen Services portals.
 */

export const TRANSLATIONS = {
  en: {
    // Navigation & Profiles
    home_nav: 'Home',
    policies_nav: 'Policies & Terms',
    commuter_dashboard: 'Commuter Dashboard',
    operator_dashboard: 'Operator Dashboard',
    operations_overview: 'Operations Overview',
    live_route_map: 'Live Route Map',
    live_map: 'Live Map',
    bus_routes: 'Bus Routes',
    alerts: 'Alerts',
    settings: 'Settings',
    help_guide: 'Help & Guide',
    validation_proof: 'Validation & Proof',
    everyday_commuter: 'Everyday Commuter',
    dtc_planner: 'DTC Transit Planner',
    commuter_portal: 'Commuter',
    operator_portal: 'Operator',
    journey_planner_title: 'Delhi Bus Journey Planner',
    journey_planner_subtitle: 'Simple step-by-step bus routes, stop timings, platform bays, and seat availability.',

    // Search & Planner
    origin: 'From Stop',
    destination: 'To Stop',
    day_type: 'Day Type',
    departure_time: 'Departure Time',
    find_routes: 'Find Bus Routes',
    finding_routes: 'Finding Best Routes...',
    swap_stops: 'Swap From and To stops',
    weekday_schedule: 'Weekday Schedule',
    weekend_schedule: 'Weekend Schedule',
    from_placeholder: 'From Stop (e.g. Anand Vihar, CP)',
    to_placeholder: 'To Stop (e.g. Mandi House, AIIMS)',
    route_lookup_placeholder: 'Bus No. / Route Name (e.g. 740UP, 433UP, 975DOWN)...',
    check_route: 'Check Route',
    sort_label: 'SORT:',

    // Crowding & Simple Status
    seats_available: 'Seats Available',
    standing_room: 'Standing Room',
    crowded: 'Crowded',
    verified_schedule: 'Verified DTC Schedule',
    direct_no_change: 'Direct Bus - No Bus Change',
    one_bus_change: '1 Bus Change',
    bus_change_at: 'Switch bus at',

    // Cards & Sort
    fastest: 'Fastest',
    more_comfortable: 'Least Crowded',
    leave_later: 'Leave 20m Later',
    leave_later_seats: 'Leave 20 min Later for Seats',
    duration: 'Duration',
    transfers: 'Bus Changes',
    direct_trip: 'Direct Bus',
    est_riders: 'Approx. Riders',
    stop_crowding_breakdown: 'Stop-by-Stop Route & Timing',
    show_stops_btn: 'Show 1st, 2nd, 3rd stops & timings',
    hide_stops_btn: 'Hide stops & timings',
    step_by_step_title: 'Simple Step-by-Step Bus Guide',
    stop_timetable_title: 'All Stops in Order (1st, 2nd, 3rd...)',
    stop_col: 'Stop',
    platform_col: 'Stand / Platform',
    time_col: 'Time',
    bus_col: 'Bus',
    listen_btn: 'Listen (Read Aloud)',
    stop_listening_btn: 'Stop Audio',
    print_card_btn: 'Print Trip Slip',
    fare_label: 'Ticket Fare',
    frequency_label: 'Runs Every',

    // Map
    map_route_flow: 'Map Guide:',
    switch_here: 'Switch at',
    tap_stop_number: 'Tap any numbered stop (1, 2, 3...) for timing & stand',
    operator_map_title: 'Interactive Delhi Bottleneck & Route Map',

    // Gov Portal / Citizen Services
    helpline_btn: 'Citizen Helplines & Fares',
    helpline_title: 'Delhi Transit Citizen Portal & Helplines',
    helpline_subtitle: '24x7 emergency numbers, DTC fare slabs, Free Pink Ticket, and senior citizen passes.',
    text_size_label: 'Text Size',
    high_contrast_label: 'High Contrast Mode',
    high_contrast_desc: 'Increase border and text contrast for easier reading.',

    // Operator Headings
    corridor_hotspots: 'Corridor Bottlenecks',
    ranked_bottlenecks: 'Ranked Bottleneck Corridors',
    peak_hour: 'Peak Hours',
    extra_buses: 'Extra Buses Needed',
    model_assumptions: 'Model Assumptions',
    pass_multiplier: 'Pass Multiplier',
    bus_capacity: 'Bus Capacity',

    // Settings
    settings_title: 'Platform Preferences & Settings',
    settings_subtitle: 'Configure theme, language (English / Hindi / Urdu), text size, notifications, and time format.',
    appearance_section: 'Theme & Accessibility',
    theme_label: 'Color Theme',
    theme_desc: 'Select light, dark, or system appearance.',
    light_mode: 'Light',
    dark_mode: 'Dark',
    system_mode: 'System',
    language_section: 'Language / भाषा / زبان',
    language_label: 'Display Language',
    language_desc: 'Choose interface language (English, हिन्दी, or اردو).',
    notifications_section: 'Stop & Crowding Notifications',
    crowding_surge_title: 'Crowding Surge Alerts',
    crowding_surge_desc: 'Warn when a searched route exceeds 85% passenger capacity.',
    departure_reminder_title: 'Stop / Departure Reminders',
    departure_reminder_desc: 'Notify before a shifted +20 min departure option.',
    alert_threshold_title: 'Preferred Alert Threshold',
    alert_threshold_desc: 'Trigger warnings when crowding crosses selected threshold.',
    test_notification_btn: 'Test Notification',
    time_format_section: 'Time & Display Format',
    time_format_label: 'Time Display Format',
    time_format_desc: 'Choose between 12-hour (8:00 AM IST) and 24-hour (08:00 IST) format.',
    time_12h: '12-Hour (e.g. 8:00 AM)',
    time_24h: '24-Hour (e.g. 08:00)',
    about_legal_section: 'About & Legal Terms',
    terms_of_use: 'Terms of Use',
    privacy_policy: 'Privacy Policy',
    policies_title: 'Policies, Accessibility & Citizen Charter',
    policies_subtitle: 'Privacy protection, service disclaimer, GIGW/WCAG 2.2 AA accessibility standards, and DTC citizen rights.',
    reduce_motion_label: 'Reduce Animations',
    reduce_motion_desc: 'Minimize decorative motion and slide transitions.',
    journey_prefs_section: 'Bus & Walking Preferences',
    prefer_direct_label: 'Prefer Direct Buses',
    prefer_direct_desc: 'Show zero-transfer buses first when available.',
    step_free_label: 'Low-Floor / Wheelchair Priority',
    step_free_desc: 'Highlight wheelchair-friendly low-floor buses and accessible stands.',
    walking_speed_label: 'Walking Speed',
    hero_badge: 'Delhi Public Bus Intelligence · 2.56M Ground-Truth Journeys',
    hero_title: 'Simple, Clear Bus Journeys Across Delhi.',
    hero_subtitle: 'Find direct buses, exact stop-by-stop timings, stand numbers, and seat availability in plain language - built for every citizen.',
    hero_cta_plan: 'Plan a Bus Journey',
    hero_cta_operator: 'Open Operator Dashboard',
    restore_defaults: 'Restore Defaults',
    save_configuration: 'Save Configuration',
    saved_success: 'Settings updated successfully.',
    online_duckdb: 'Live: DuckDB',
    backend_offline: 'Backend Offline'
  },

  hi: {
    // Navigation & Profiles
    home_nav: 'होम',
    policies_nav: 'नीतियाँ और नियम',
    commuter_dashboard: 'यात्री डैशबोर्ड',
    operator_dashboard: 'ऑपरेटर डैशबोर्ड',
    operations_overview: 'संचालन विवरण',
    live_route_map: 'लाइव रूट मैप',
    live_map: 'लाइव मैप',
    bus_routes: 'बस रूट्स',
    alerts: 'अलर्ट्स',
    settings: 'सेटिंग्स',
    help_guide: 'सहायता और गाइड',
    validation_proof: 'सत्यापन और साक्ष्य',
    everyday_commuter: 'दैनिक यात्री',
    dtc_planner: 'डीटीसी ट्रांजिट प्लानर',
    commuter_portal: 'यात्री',
    operator_portal: 'ऑपरेटर',
    journey_planner_title: 'दिल्ली बस यात्रा प्लानर',
    journey_planner_subtitle: 'आसान चरण-दर-चरण बस मार्ग, स्टॉप समय, प्लेटफॉर्म नंबर और सीट उपलब्धता।',

    // Search & Planner
    origin: 'कहाँ से (From)',
    destination: 'कहाँ तक (To)',
    day_type: 'दिन चुनें',
    departure_time: 'निकलने का समय',
    find_routes: 'बस खोजें',
    finding_routes: 'बसें खोजी जा रही हैं...',
    swap_stops: 'शुरू और मंज़िल बदलें',
    weekday_schedule: 'सोमवार-शुक्रवार समय',
    weekend_schedule: 'शनिवार-रविवार समय',
    from_placeholder: 'शुरुआती स्टॉप (जैसे आनंद विहार, सीपी)',
    to_placeholder: 'मंज़िल स्टॉप (जैसे मंडी हाउस, एम्स)',
    route_lookup_placeholder: 'बस नंबर लिखें (जैसे 740UP, 433UP, 975DOWN)...',
    check_route: 'रूट देखें',
    sort_label: 'क्रम:',

    // Crowding & Simple Status
    seats_available: 'सीटें खाली हैं',
    standing_room: 'खड़े होने की जगह',
    crowded: 'अधिक भीड़',
    verified_schedule: 'सत्यापित डीटीसी समय',
    direct_no_change: 'सीधी बस - बस बदलने की ज़रूरत नहीं',
    one_bus_change: '1 बस बदलनी होगी',
    bus_change_at: 'बस बदलें:',

    // Cards & Sort
    fastest: 'सबसे तेज़',
    more_comfortable: 'कम भीड़ वाली',
    leave_later: '20 मिनट बाद',
    leave_later_seats: 'खाली सीट के लिए 20 मिनट बाद',
    duration: 'समय',
    transfers: 'बस बदलाव',
    direct_trip: 'सीधी बस',
    est_riders: 'अनुमानित यात्री',
    stop_crowding_breakdown: 'स्टॉप-दर-स्टॉप रूट और समय',
    show_stops_btn: 'पहला, दूसरा, तीसरा स्टॉप व समय देखें',
    hide_stops_btn: 'स्टॉप सूची बंद करें',
    step_by_step_title: 'आसान बस यात्रा गाइड (चरण 1, 2, 3)',
    stop_timetable_title: 'क्रम से सभी स्टॉप (1, 2, 3...)',
    stop_col: 'स्टॉप',
    platform_col: 'स्टैंड / प्लेटफॉर्म',
    time_col: 'समय',
    bus_col: 'बस नं.',
    listen_btn: 'सुनें (बोलकर बताएं)',
    stop_listening_btn: 'ऑडियो बंद करें',
    print_card_btn: 'यात्रा पर्ची प्रिंट करें',
    fare_label: 'किराया',
    frequency_label: 'बस अंतराल',

    // Map
    map_route_flow: 'मैप गाइड:',
    switch_here: 'यहाँ बस बदलें:',
    tap_stop_number: 'समय और स्टैंड देखने के लिए नंबर (1, 2, 3...) पर टैप करें',
    operator_map_title: 'इंटरैक्टिव दिल्ली बॉटलनेक और बस रूट मैप',

    // Gov Portal / Citizen Services
    helpline_btn: 'हेल्पलाइन व किराया',
    helpline_title: 'दिल्ली परिवहन नागरिक पोर्टल और हेल्पलाइन',
    helpline_subtitle: '24x7 आपातकालीन नंबर, डीटीसी किराया सूची, महिलाओं के लिए मुफ्त पिंक टिकट और वरिष्ठ नागरिक पास।',
    text_size_label: 'अक्षर का आकार',
    high_contrast_label: 'हाई कंट्रास्ट मोड',
    high_contrast_desc: 'पढ़ने में आसानी के लिए गहरा रंग और बॉर्डर बढ़ाएं।',

    // Operator Headings
    corridor_hotspots: 'कॉरिडोर बॉटलनेक',
    ranked_bottlenecks: 'प्रमुख भीड़ वाले कॉरिडोर',
    peak_hour: 'व्यस्त समय',
    extra_buses: 'अतिरिक्त बसें आवश्यक',
    model_assumptions: 'मॉडल सेटिंग्स',
    pass_multiplier: 'पास मल्टीप्लायर',
    bus_capacity: 'बस क्षमता',

    // Settings
    settings_title: 'प्लेटफ़ॉर्म सेटिंग्स',
    settings_subtitle: 'थीम, भाषा (English / हिन्दी / اردو), अक्षर आकार, नोटिफिकेशन और समय प्रारूप चुनें।',
    appearance_section: 'थीम और सुगमता (Accessibility)',
    theme_label: 'रंग थीम',
    theme_desc: 'लाइट, डार्क या सिस्टम थीम चुनें।',
    light_mode: 'लाइट',
    dark_mode: 'डार्क',
    system_mode: 'सिस्टम',
    language_section: 'भाषा / Language / زبان',
    language_label: 'डिस्प्ले भाषा',
    language_desc: 'अपनी भाषा चुनें (English, हिन्दी या اردو)।',
    notifications_section: 'स्टॉप और भीड़ अलर्ट',
    crowding_surge_title: 'भीड़भाड़ चेतावनी',
    crowding_surge_desc: '85% से अधिक भीड़ होने पर चेतावनी दें।',
    departure_reminder_title: 'प्रस्थान रिमाइंडर',
    departure_reminder_desc: 'बस छूटने से पहले याद दिलाएं।',
    alert_threshold_title: 'चेतावनी सीमा',
    alert_threshold_desc: 'किस स्तर पर चेतावनी मिले यह चुनें।',
    test_notification_btn: 'टेस्ट अलर्ट',
    time_format_section: 'समय प्रारूप',
    time_format_label: 'समय दिखाने का तरीका',
    time_format_desc: '12-घंटे (8:00 AM) या 24-घंटे (08:00) चुनें।',
    time_12h: '12-घंटे (8:00 AM)',
    time_24h: '24-घंटे (08:00)',
    about_legal_section: 'जानकारी और नियम',
    terms_of_use: 'उपयोग की शर्तें',
    privacy_policy: 'गोपनीयता नीति',
    policies_title: 'नीतियाँ, सुगमता और नागरिक चार्टर',
    policies_subtitle: 'गोपनीयता सुरक्षा, सेवा शर्तें, WCAG 2.2 AA सुगमता मानक और डीटीसी यात्री अधिकार।',
    reduce_motion_label: 'एनीमेशन कम करें',
    reduce_motion_desc: 'पेज और कार्ड एनीमेशन को कम या बंद करें।',
    journey_prefs_section: 'बस और पैदल यात्रा प्राथमिकताएं',
    prefer_direct_label: 'सीधी बस को प्राथमिकता दें',
    prefer_direct_desc: 'उपलब्ध होने पर बिना बस बदले जाने वाली सीधी बस पहले दिखाएं।',
    step_free_label: 'लो-फ्लोर / व्हीलचेयर प्राथमिकता',
    step_free_desc: 'व्हीलचेयर और बुजुर्गों के लिए सुगम लो-फ्लोर बसों को प्राथमिकता दें।',
    walking_speed_label: 'पैदल चलने की गति',
    hero_badge: 'दिल्ली सार्वजनिक बस सूचना · 25.6 लाख वास्तविक टिकट डेटा',
    hero_title: 'दिल्ली में सरल और स्पष्ट बस यात्रा।',
    hero_subtitle: 'सीधी बसें, स्टॉप-दर-स्टॉप समय, स्टैंड नंबर और खाली सीटों की जानकारी आसान भाषा में पाएं।',
    hero_cta_plan: 'बस यात्रा खोजें',
    hero_cta_operator: 'ऑपरेटर डैशबोर्ड खोलें',
    restore_defaults: 'डिफ़ॉल्ट करें',
    save_configuration: 'सेटिंग्स सहेजें',
    saved_success: 'सेटिंग्स सफलतापूर्वक सहेजी गईं।',
    online_duckdb: 'लाइव डेटा',
    backend_offline: 'ऑफलाइन'
  },

  ur: {
    // Navigation & Profiles
    home_nav: 'ہوم',
    policies_nav: 'پالیسیاں اور شرائط',
    commuter_dashboard: 'مسافر ڈیش بورڈ',
    operator_dashboard: 'آپریٹر ڈیش بورڈ',
    operations_overview: 'آپریشنز کا جائزہ',
    live_route_map: 'لائیو روٹ نقشہ',
    live_map: 'لائیو نقشہ',
    bus_routes: 'بس روٹس',
    alerts: 'الرٹس',
    settings: 'سیٹنگز',
    help_guide: 'مدد اور رہنمائی',
    validation_proof: 'تصدیق اور ثبوت',
    everyday_commuter: 'روزمرہ مسافر',
    dtc_planner: 'ڈی ٹی سی ٹرانزٹ پلانر',
    commuter_portal: 'مسافر',
    operator_portal: 'آپریٹر',
    journey_planner_title: 'دہلی بس سفر پلانر',
    journey_planner_subtitle: 'آسان قدم بہ قدم بس روٹس، اسٹاپ کے اوقات، پلیٹ فارم بے اور سیٹوں کی معلومات۔',

    // Search & Planner
    origin: 'کہاں سے (From)',
    destination: 'کہاں تک (To)',
    day_type: 'دن منتخب کریں',
    departure_time: 'روانگی کا وقت',
    find_routes: 'بس تلاش کریں',
    finding_routes: 'بہترین بسیں تلاش کی جا رہی ہیں...',
    swap_stops: 'شروع اور منزل تبدیل کریں',
    weekday_schedule: 'ہفتے کے عام دن',
    weekend_schedule: 'ہفتہ اور اتوار',
    from_placeholder: 'شروعاتی اسٹاپ (مثلاً آنند وہار، سی پی)',
    to_placeholder: 'منزل اسٹاپ (مثلاً منڈی ہاؤس، ایمس)',
    route_lookup_placeholder: 'بس نمبر لکھیں (مثلاً 740UP, 433UP, 975DOWN)...',
    check_route: 'روٹ دیکھیں',
    sort_label: 'ترتیب:',

    // Crowding & Simple Status
    seats_available: 'سیٹیں دستیاب ہیں',
    standing_room: 'کھڑے ہونے کی جگہ',
    crowded: 'زیادہ رش',
    verified_schedule: 'تصدیق شدہ ڈی ٹی سی وقت',
    direct_no_change: 'براہ راست بس - بس بدلنے کی ضرورت نہیں',
    one_bus_change: '1 بس تبدیل کرنی ہوگی',
    bus_change_at: 'یہاں بس بدلیں:',

    // Cards & Sort
    fastest: 'سب سے تیز',
    more_comfortable: 'کم رش والی',
    leave_later: '20 منٹ بعد',
    leave_later_seats: 'خالی سیٹوں کے لیے 20 منٹ بعد',
    duration: 'مدت',
    transfers: 'بس تبدیلی',
    direct_trip: 'براہ راست بس',
    est_riders: 'اندازاً مسافر',
    stop_crowding_breakdown: 'اسٹاپ بہ اسٹاپ روٹ اور وقت',
    show_stops_btn: 'پہلا، دوسرا، تیسرا اسٹاپ اور وقت دیکھیں',
    hide_stops_btn: 'اسٹاپ فہرست بند کریں',
    step_by_step_title: 'آسان سفر گائیڈ (قدم 1، 2، 3)',
    stop_timetable_title: 'ترتیب سے تمام اسٹاپ (1، 2، 3...)',
    stop_col: 'اسٹاپ',
    platform_col: 'اسٹینڈ / پلیٹ فارم',
    time_col: 'وقت',
    bus_col: 'بس نمبر',
    listen_btn: 'سنیں (آواز میں)',
    stop_listening_btn: 'آواز بند کریں',
    print_card_btn: 'سفر پرچی پرنٹ کریں',
    fare_label: 'کرایہ',
    frequency_label: 'ہر کتنی دیر میں',

    // Map
    map_route_flow: 'نقشہ گائیڈ:',
    switch_here: 'یہاں بس بدلیں:',
    tap_stop_number: 'وقت اور اسٹینڈ دیکھنے کے لیے نمبر (1، 2، 3...) پر کلک کریں',
    operator_map_title: 'انٹرایکٹو دہلی رش اور بس روٹ نقشہ',

    // Gov Portal / Citizen Services
    helpline_btn: 'ہیلپ لائن اور کرایہ',
    helpline_title: 'دہلی ٹرانسپورٹ شہری پورٹل اور ہیلپ لائن',
    helpline_subtitle: '24x7 ہنگامی نمبرز، ڈی ٹی سی کرایہ، خواتین کے لیے مفت پنک ٹکٹ اور بزرگ شہری پاس۔',
    text_size_label: 'تحریر کا سائز',
    high_contrast_label: 'ہائی کنٹراسٹ موڈ',
    high_contrast_desc: 'آسانی سے پڑھنے کے لیے گہرا رنگ اور بارڈر بڑھائیں۔',

    // Operator Headings
    corridor_hotspots: 'کوریڈور رش کے مقامات',
    ranked_bottlenecks: 'زیادہ رش والے بس کوریڈور',
    peak_hour: 'مصروف اوقات',
    extra_buses: 'مزید بسیں درکار',
    model_assumptions: 'ماڈل سیٹنگز',
    pass_multiplier: 'پاس ضرب',
    bus_capacity: 'بس گنجائش',

    // Settings
    settings_title: 'پلیٹ فارم سیٹنگز',
    settings_subtitle: 'تھیم، زبان (English / हिन्दी / اردو)، تحریر کا سائز، الرٹ اور وقت کا طریقہ منتخب کریں۔',
    appearance_section: 'تھیم اور رسائی (Accessibility)',
    theme_label: 'رنگ تھیم',
    theme_desc: 'لائٹ، ڈارک یا سسٹم تھیم منتخب کریں۔',
    light_mode: 'لائٹ',
    dark_mode: 'ڈارک',
    system_mode: 'سسٹم',
    language_section: 'زبان / Language / भाषा',
    language_label: 'ظاہری زبان',
    language_desc: 'اپنی زبان منتخب کریں (English، हिन्दी یا اردو)۔',
    notifications_section: 'اسٹاپ اور رش الرٹس',
    crowding_surge_title: 'زیادہ رش الرٹ',
    crowding_surge_desc: '85% سے زیادہ رش ہونے پر اطلاع دیں۔',
    departure_reminder_title: 'روانگی یاد دہانی',
    departure_reminder_desc: 'بس کی روانگی سے پہلے یاد دلائیں۔',
    alert_threshold_title: 'الرٹ کی حد',
    alert_threshold_desc: 'کس سطح پر الرٹ ملے یہ منتخب کریں۔',
    test_notification_btn: 'ٹیسٹ الرٹ',
    time_format_section: 'وقت کا طریقہ',
    time_format_label: 'وقت دکھانے کا انداز',
    time_format_desc: '12 گھنٹے (8:00 AM) یا 24 گھنٹے (08:00) منتخب کریں۔',
    time_12h: '12 گھنٹے (8:00 AM)',
    time_24h: '24 گھنٹے (08:00)',
    about_legal_section: 'معلومات اور شرائط',
    terms_of_use: 'استعمال کی شرائط',
    privacy_policy: 'رازداری کی پالیسی',
    policies_title: 'پالیسیاں، رسائی اور شہری چارٹر',
    policies_subtitle: 'رازداری کا تحفظ، سروس شرائط، WCAG 2.2 AA معیار اور ڈی ٹی سی مسافر حقوق۔',
    reduce_motion_label: 'اینیمیشن کم کریں',
    reduce_motion_desc: 'صفحہ اور کارڈ کی حرکت کو کم کریں۔',
    journey_prefs_section: 'بس اور پیدل سفر کی ترجیحات',
    prefer_direct_label: 'براہ راست بس کو ترجیح دیں',
    prefer_direct_desc: 'دستیاب ہونے پر بغیر بس بدلے جانے والی بس پہلے دکھائیں۔',
    step_free_label: 'لو فلور / وہیل چیئر ترجیح',
    step_free_desc: 'بزرگوں اور وہیل چیئر کے لیے آسان لو فلور بسوں کو ترجیح دیں۔',
    walking_speed_label: 'پیدل چلنے کی رفتار',
    hero_badge: 'دہلی پبلک بس سروس · 25.6 لاکھ اصل ٹکٹ ڈیٹا',
    hero_title: 'دہلی بھر میں آسان اور واضح بس سفر۔',
    hero_subtitle: 'براہ راست بسیں، اسٹاپ بہ اسٹاپ وقت، اسٹینڈ نمبر اور خالی سیٹوں کی معلومات آسان زبان میں حاصل کریں۔',
    hero_cta_plan: 'بس سفر تلاش کریں',
    hero_cta_operator: 'آپریٹر ڈیش بورڈ کھولیں',
    restore_defaults: 'ڈیفالٹ بحال کریں',
    save_configuration: 'سیٹنگز محفوظ کریں',
    saved_success: 'سیٹنگز کامیابی سے محفوظ ہو گئیں۔',
    online_duckdb: 'لائیو ڈیٹا',
    backend_offline: 'آف لائن'
  }
};

/**
 * Returns translation for a key in 'en', 'hi', or 'ur', falling back to English.
 */
export function getTranslation(key, lang = 'en') {
  const currentLang = lang === 'hi' ? 'hi' : lang === 'ur' ? 'ur' : 'en';
  if (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) {
    return TRANSLATIONS[currentLang][key];
  }
  if (TRANSLATIONS.en && TRANSLATIONS.en[key]) {
    return TRANSLATIONS.en[key];
  }
  return key;
}

/**
 * Reads step-by-step instructions aloud using browser Web Speech API (for elderly / low-vision riders).
 */
export function speakRouteInstructions(text, lang = 'en', onEnd = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'ur' ? 'ur-PK' : 'en-IN';
    utterance.rate = 0.92; // Slightly slower & clearer for senior citizens
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}
