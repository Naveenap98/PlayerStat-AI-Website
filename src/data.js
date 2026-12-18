export const NAV = [
  { to: '/', label: 'Home', img: `${import.meta.env.BASE_URL}img/volley.jpg`, sub: 'The game, measured' },
  { to: '/technology', label: 'Technology', img: `${import.meta.env.BASE_URL}img/pods-macro.jpg`, sub: 'Pod · Anchor · Base station' },
  { to: '/platform', label: 'Platform', img: `${import.meta.env.BASE_URL}img/huddle.jpg`, sub: 'Command center for coaches' },
  { to: '/why', label: 'Why PlayerStat', img: `${import.meta.env.BASE_URL}img/keeper.jpg`, sub: 'Sports tech for everyone' },
  { to: '/contact', label: 'Contact', img: `${import.meta.env.BASE_URL}img/team.jpg`, sub: 'analytics@playerstat.ai' },
]

export const PILLARS = [
  { n: '01', t: 'Cost Efficiency', p: 'Affordable engineering that makes advanced sports technology accessible to every team.' },
  { n: '02', t: 'Easy Deployment', p: 'A simple, 3-step setup that gets you up and running without complex infrastructure.' },
  { n: '03', t: 'Fully Offline', p: 'Reliable, on-device AI and ML processing with no constant internet connection required.' },
  { n: '04', t: 'Intuitive Experience', p: 'An easy-to-use interface designed for quick adoption and effortless navigation.' },
  { n: '05', t: 'Complete Ownership', p: 'Buy it. Own it. No restrictive terms, unnecessary limitations, or recurring dependencies.' },
  { n: '06', t: 'Fatigue Analysis', p: 'Analyse player workload, movement patterns and performance indicators to identify signs of fatigue.' },
]

export const ALERTS = [
  { t: 'G-Force Detection', d: 'Detect sudden high-impact movements.', big: '8.4g', tag: 'IMPACT', tone: 'warn', who: '#7 · 62\'' },
  { t: 'Crash Detection', d: 'Identify potential collisions or falls.', big: 'CRASH', tag: 'COLLISION', tone: 'bad', who: '#4 · 38\'' },
  { t: 'Player Slowdown', d: 'Flag sudden drops in player movement.', big: '-31%', tag: 'SPEED DROP', tone: 'warn', who: '#11 · 71\'' },
  { t: 'Fatigue Alerts', d: 'Notify when players reach fatigue thresholds.', big: '58', tag: 'FATIGUE HIGH', tone: 'bad', who: '#9 · 74\'' },
  { t: 'AI Substitution', d: 'Suggest timely player replacements.', big: '#9→#14', tag: 'SUBSTITUTE', tone: 'info', who: 'Coach view' },
  { t: 'Heart Rate Spikes', d: 'Detect unusual increases in heart rate.', big: '189', tag: 'BPM SPIKE', tone: 'bad', who: '#6 · 55\'' },
]

export const PLAYERS = [
  { n: '#9', name: 'John', pos: 'Forward', fatigue: 18, hr: 156, hrv: 19.4, rpe: 6.0, trimp: 29.2, dist: 89, hsr: 20, risk: 'Low', acwr: 0.9,
    radar: [0.82, 0.7, 0.9, 0.6, 0.76], load: [320, 420, 405, 260, 140], acute: [420, 240, 40, 30, 20], rec: [52, 24, 58, 81, 82] },
  { n: '#5', name: 'Rafael', pos: 'Defender', fatigue: 47, hr: 171, hrv: 14.1, rpe: 7.5, trimp: 41.8, dist: 104, hsr: 31, risk: 'Moderate', acwr: 1.3,
    radar: [0.64, 0.9, 0.7, 0.84, 0.55], load: [300, 380, 440, 470, 430], acute: [310, 360, 420, 480, 520], rec: [60, 48, 41, 35, 38] },
  { n: '#10', name: 'Mateo', pos: 'Midfield', fatigue: 62, hr: 183, hrv: 11.2, rpe: 8.5, trimp: 54.6, dist: 118, hsr: 44, risk: 'High', acwr: 1.7,
    radar: [0.92, 0.6, 0.68, 0.9, 0.4], load: [280, 360, 430, 500, 560], acute: [250, 340, 470, 590, 690], rec: [66, 50, 33, 24, 18] },
  { n: '#1', name: 'Kofi', pos: 'Goalkeeper', fatigue: 12, hr: 118, hrv: 31.6, rpe: 3.5, trimp: 14.0, dist: 41, hsr: 4, risk: 'Low', acwr: 0.8,
    radar: [0.4, 0.55, 0.95, 0.5, 0.92], load: [180, 200, 210, 190, 200], acute: [170, 190, 220, 180, 190], rec: [78, 80, 77, 83, 85] },
]
