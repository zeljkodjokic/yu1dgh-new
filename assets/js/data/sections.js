/*
  Club sections ("Sekcije"). Edit freely: add, remove or rename entries.
  `fb` is optional: paste the Facebook link of that section (or post/group) and a button appears; leave '' to hide it.
*/
RK.D.SECTIONS = [
  {
    id: 'obuka',
    name: { sr: 'Obuka i ispiti', en: 'Training and exams' },
    desc: {
      sr: 'Priprema za radioamaterski ispit klase A, B i C: propisi, osnove radiotehnike, rad u etru i procedure.',
      en: 'Preparation for the amateur radio exam, classes A, B and C: regulations, radio basics, on-air practice and procedures.',
    },
    points: [
      { sr: 'Predavanja i vežbe u prostorijama kluba', en: 'Lectures and practice in the club rooms' },
      { sr: 'Pitanja i zadaci za ispit', en: 'Exam questions and exercises' },
      { sr: 'Prvi radio-veze pod nadzorom iskusnih operatera', en: 'First contacts under experienced operators' },
    ],
    fb: '',
  },
  {
    id: 'konstruktorska',
    name: { sr: 'Konstruktorska sekcija', en: 'Building section' },
    desc: {
      sr: 'Izrada i popravka antena, prijemnika, predajnika i dodatne opreme. Za one koji vole da leme, mere i prave sami.',
      en: 'Building and repairing antennas, receivers, transmitters and accessories, for those who like to solder, measure and make things themselves.',
    },
    points: [
      { sr: 'Žičane, vertikalne i usmerene antene', en: 'Wire, vertical and directional antennas' },
      { sr: 'Merenje antena i stojećih talasa (SWR)', en: 'Antenna and SWR measurements' },
      { sr: 'Mali kitovi, filteri, napajanja, kablovi', en: 'Small kits, filters, power supplies, cables' },
    ],
    fb: '',
  },
  {
    id: 'arg',
    name: { sr: 'ARG, radio-goniometrija', en: 'ARDF, radio direction finding' },
    desc: {
      sr: 'Sportsko traženje skrivenih predajnika („lov na lisicu“) u prirodi, sa prijemnikom i kartom. Spoj orijentacije, trčanja i radio-tehnike.',
      en: 'Sport of finding hidden transmitters (“fox hunting”) outdoors with a receiver and a map. A mix of orienteering, running and radio.',
    },
    points: [
      {
        sr: 'Rad sa goniometarskim prijemnikom i antenom',
        en: 'Working with a direction-finding receiver and antenna',
      },
      { sr: 'Treninzi u prirodi i takmičenja', en: 'Outdoor training and competitions' },
      { sr: 'Dobar uvod za mlade i za porodice', en: 'A good start for young people and families' },
    ],
    fb: '',
  },
  {
    id: 'takmicarska',
    name: { sr: 'Takmičarska sekcija', en: 'Contest section' },
    desc: {
      sr: 'Radio-takmičenja (kontesti): u ograničenom vremenu napraviti što više veza. Klub se od osnivanja takmičio u preko 1000 takmičenja.',
      en: 'Radio contests: make as many contacts as possible in a limited time. Since its founding the club has taken part in over 1000 contests.',
    },
    points: [
      {
        sr: 'Priprema stanice i antena za vikend takmičenja',
        en: 'Preparing the station and antennas for contest weekends',
      },
      { sr: 'Rad u timu ili pojedinačno', en: 'Team or single operator' },
      { sr: 'Pogledaj kalendar ispod, u sekciji Takmičenja', en: 'See the calendar below, in the Contests section' },
    ],
    fb: '',
  },
  {
    id: 'kt',
    name: { sr: 'Kratki talasi i DX', en: 'HF and DX' },
    desc: {
      sr: 'Rad na kratkim talasima (KT) i veze sa udaljenim zemljama (DX), uz diplome i QSL kartice za veze iz celog sveta.',
      en: 'Operating on the shortwave (HF) bands and working distant countries (DX), with awards and QSL cards from around the world.',
    },
    points: [
      { sr: 'Veze sa svim kontinentima', en: 'Contacts with every continent' },
      {
        sr: 'Praćenje propagacije (vidi sekciju Propagacija)',
        en: 'Following propagation (see the Propagation section)',
      },
      { sr: 'Diplome i QSL kartice', en: 'Awards and QSL cards' },
    ],
    fb: '',
  },
  {
    id: 'ukt',
    name: { sr: 'UKT i sateliti', en: 'VHF/UHF and satellites' },
    desc: {
      sr: 'Rad na ultrakratkim talasima: lokalne veze preko repetitora, veze preko radio-amaterskih satelita i meteor scatter.',
      en: 'Operating on VHF/UHF: local contacts through repeaters, contacts through amateur satellites and meteor scatter.',
    },
    points: [
      { sr: 'Repetitori i lokalne mreže', en: 'Repeaters and local nets' },
      { sr: 'Prolazi satelita sa ručnom antenom', en: 'Satellite passes with a handheld antenna' },
      { sr: 'Podešavanje opreme i antena za UKT', en: 'VHF/UHF equipment and antenna setup' },
    ],
    fb: '',
  },
  {
    id: 'digitalni',
    name: { sr: 'Digitalni modovi', en: 'Digital modes' },
    desc: {
      sr: 'FT8, FT4, PSK31, RTTY i drugi digitalni modovi: veze sa slabim signalom, računar umesto mikrofona.',
      en: 'FT8, FT4, PSK31, RTTY and other digital modes: weak-signal contacts, with a computer instead of a microphone.',
    },
    points: [
      { sr: 'Povezivanje radija i računara', en: 'Connecting a radio to a computer' },
      { sr: 'Softver i podešavanje zvučne kartice', en: 'Software and sound-card setup' },
      { sr: 'Idealno za početnike sa malom antenom', en: 'Ideal for beginners with a small antenna' },
    ],
    fb: '',
  },
  {
    id: 'cw',
    name: { sr: 'Telegrafija (CW)', en: 'Telegraphy (CW)' },
    desc: {
      sr: 'Morzeova abeceda u eteru: učenje, vežbanje brzine i rad sa tasterom. Isprobaj je u Morze studiju iznad.',
      en: 'Morse code on the air: learning, speed practice and working with a key. Try it in the Morse studio above.',
    },
    points: [
      { sr: 'Učenje slušanjem, ne napamet', en: 'Learning by ear, not by memory' },
      { sr: 'Vežbe brzine i CW veze', en: 'Speed practice and CW contacts' },
      { sr: 'Rad sa tasterom i keyer-om', en: 'Working with a key and keyer' },
    ],
    fb: '',
  },
  {
    id: 'priroda',
    name: { sr: 'Rad u prirodi (SOTA)', en: 'Portable and outdoors (SOTA)' },
    desc: {
      sr: 'Prenosni rad sa vrhova planina i iz prirode: lagana oprema, baterije i antena koja stane u ranac.',
      en: 'Portable operating from hilltops and the outdoors: light gear, batteries and an antenna that fits in a rucksack.',
    },
    points: [
      { sr: 'Planinarenje uz radio (SOTA)', en: 'Hiking with a radio (SOTA)' },
      { sr: 'Terenski dani i rad bez struje iz mreže', en: 'Field days and operating off the grid' },
      { sr: 'Izrada lakih antena', en: 'Building lightweight antennas' },
    ],
    fb: '',
  },
  {
    id: 'vanredne',
    name: { sr: 'Vanredne situacije (RMZO)', en: 'Emergency communications' },
    desc: {
      sr: 'Radio-veze kad ostale padnu: pripremljenost, vežbe i rad sa rezervnim napajanjem. U imeniku SRS klub se vodi i u službi RMZO.',
      en: 'Radio links when everything else is down: readiness, drills and operating on backup power. The SRS callbook also lists the club with the emergency service (RMZO).',
    },
    points: [
      { sr: 'Vežbe uspostavljanja veze', en: 'Link-up drills' },
      { sr: 'Rezervno napajanje i prenosne stanice', en: 'Backup power and portable stations' },
      { sr: 'Saradnja sa drugim klubovima', en: 'Cooperation with other clubs' },
    ],
    fb: '',
  },
];
