/* What the exam lab and its admin lab share. Everything is kept on this device only. */
'use strict';
const LAB = (() => {
  const KEY = 'bgeo-examlab-v2', CFG = 'bgeo-examlab-admin-v1';
  const STUDENT = { name: 'Sample student', regNo: '2027010001', region: 'Rajshahi' };
const DEFAULT_PAPER = [
    { s: 'Rahim lives beside the Padma in Rajshahi. His grandfather says the river used to stay wide all year. Now, every dry season, the water falls so low that large sandbars (chars) appear in the middle of the river.',
      q: 'Which structure upstream is most often linked to the low dry-season flow of the Padma?', o: ['Farakka Barrage', 'Kaptai Dam', 'Teesta Barrage', 'Aswan High Dam'], a: 0 },
    { s: 'Bangladesh stretches from about 20°34′ N in the south to about 26°38′ N in the north. One of the major lines of latitude drawn on world maps crosses the middle of the country, close to Dhaka.',
      q: 'Which line of latitude passes through Bangladesh?', o: ['The Tropic of Cancer', 'The Equator', 'The Tropic of Capricorn', 'The Arctic Circle'], a: 0 },
    { s: 'সুন্দরবনের ম্যানগ্রোভ বনে জোয়ার-ভাটার কারণে দিনে দুবার মাটি পানিতে ডুবে যায়। কাদামাটিতে বাতাস কম থাকে, তাই এখানকার অনেক গাছের শিকড় মাটি ফুঁড়ে ওপরের দিকে উঠে আসে।',
      q: 'মাটি ফুঁড়ে ওপরের দিকে উঠে আসা এই শিকড়গুলোকে কী বলে?', o: ['শ্বাসমূল', 'স্তম্ভমূল', 'কন্দমূল', 'প্রধান মূল'], a: 0, bn: true },
    { s: 'For a field trip, a student measures the straight-line gap between two villages on a topographic map. The gap on the map is 25 mm, and the map\'s scale is 1:50,000.',
      q: 'What is the real straight-line distance between the two villages?', o: ['1.25 km', '12.5 km', '125 m', '2.5 km'], a: 0 },
    { s: 'From June to October, moist air from the Bay of Bengal brings most of the year\'s rain to Bangladesh. In winter, dry, cool air comes from the land to the north instead.',
      q: 'From which direction does the summer monsoon wind mainly blow into Bangladesh?', o: ['South-west', 'North-east', 'North-west', 'South-east'], a: 0 },
    { s: 'Dhaka lies close to 90° E. Local solar time changes by one hour for every 15° of longitude. When the sun is highest over a place at 90° E, it is local noon there.',
      q: 'At that moment, what is the local solar time at 0° longitude?', o: ['6:00 in the morning', '6:00 in the evening', 'Midnight', '3:00 in the morning'], a: 0 },
  ];
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const GRACE = 10 * 60000;   // a student who joins in the first 10 minutes still gets the full length
  const cfg = () => { const c = read(CFG) || {};
    if (!(c.startAt > 0) || !(c.endAt > c.startAt)) { c.startAt = Math.floor(Date.now() / 60000) * 60000; c.endAt = c.startAt + 60 * 60000; write(CFG, c); }   // the lab's first paper: from now, for an hour
    return { title: c.title || 'eRegional Exam - BdGeO 2027', startAt: c.startAt, endAt: c.endAt, open: c.open !== false, paper: Array.isArray(c.paper) ? c.paper : DEFAULT_PAPER.map(q => ({ ...q, o: q.o.slice() })) }; };
  /* when a student who joins at `join` must stop: joined within 10 minutes of the start, they get the full length (what they
     lost is added at the end); joined later than that, they stop at the exam's own end */
  const endFor = (join, c) => join <= c.startAt + GRACE ? join + (c.endAt - c.startAt) : c.endAt;
  const hm = ms => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return { KEY, CFG, STUDENT, AWAY_LIMIT: 30, GRACE, endFor, hm, cfg, saveCfg: c => write(CFG, c), attempt: () => read(KEY), saveAttempt: st => write(KEY, st), clearAttempt: () => { try { localStorage.removeItem(KEY); } catch (e) { } } };
})();
