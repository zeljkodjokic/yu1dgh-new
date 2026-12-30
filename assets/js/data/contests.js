/*
  Well-known contest families. Dates are given only as a rule ("last weekend of October"),
  never as a calendar date, so nothing here goes out of date. The live schedule comes from the WA7BNM calendar.
*/
RK.D.CONTESTS = [
  {
    n: 'CQ World Wide DX (CW / SSB)',
    tags: ['HF', 'CW', 'SSB'],
    when: { sr: 'CW: krajem novembra, SSB: krajem oktobra', en: 'CW: late November, SSB: late October' },
  },
  {
    n: 'CQ WPX (CW / SSB)',
    tags: ['HF', 'CW', 'SSB'],
    when: { sr: 'SSB: kraj marta, CW: kraj maja', en: 'SSB: late March, CW: late May' },
  },
  {
    n: 'ARRL International DX (CW / SSB)',
    tags: ['HF', 'CW', 'SSB'],
    when: { sr: 'CW: februar, SSB: mart', en: 'CW: February, SSB: March' },
  },
  {
    n: 'IARU HF World Championship',
    tags: ['HF', 'CW', 'SSB'],
    when: { sr: 'jedan vikend u julu', en: 'one weekend in July' },
  },
  { n: 'CQ WW RTTY', tags: ['HF', 'Digital'], when: { sr: 'krajem septembra', en: 'late September' } },
  { n: 'CQ WW VHF', tags: ['VHF', 'SSB', 'Digital'], when: { sr: 'jedan vikend u julu', en: 'one weekend in July' } },
  {
    n: 'IARU Region 1 VHF/UHF/Microwave',
    tags: ['VHF', 'CW', 'SSB'],
    when: { sr: 'nekoliko vikenda godišnje', en: 'several weekends a year' },
  },
  {
    n: 'ARRL Field Day',
    tags: ['HF', 'Portable', 'CW', 'SSB'],
    when: { sr: 'četvrti vikend u junu', en: 'fourth weekend of June' },
  },
  {
    n: 'SOTA aktivacije',
    tags: ['Portable', 'CW', 'SSB'],
    when: { sr: 'tokom cele godine, bez roka', en: 'all year round' },
  },
  {
    n: 'Kratka večernja takmičenja (sprint)',
    tags: ['HF', 'CW', 'SSB'],
    when: { sr: 'nedeljno, po par sati uveče', en: 'weekly, a few hours in the evening' },
  },
];
