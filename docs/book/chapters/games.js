import localizedCopy from "../../assets/copy/book/chapters/games.json?v=f622ac1bf4f9" with { type: "json" }
// Games between the chapters. One source for the chapter page and the book.
// Same contract as how-it-flies.js, with `kind: 'game'` sections. Each game text holds:
// title, lead, goal, players, need[], setup[], play[], score, teaches, tryIt, grownUps[].
// `chapter` names the chapter the game belongs after (a catalog id, or a module id until
// catalog.js lists it); render-chapter.js links back to it.
// Every game needs only paper, a pencil, tape or coins, and one sheet for the flyer. None of
// them produces test data: scores are for play, and the evidence rules in AGENTS.md still apply.

const chapter = {
  id: 'games',
  asOf: '2026-11-25',
  review: { en: 'editorial-draft', es: 'needs-native-review', ru: 'needs-native-review' },
  meta: {
    title: localizedCopy["chapter.meta.title"],
    standfirst: localizedCopy["chapter.meta.standfirst"],
  },
  opener: {
    figure: null,
    photo: 'folding-hands',
    text: localizedCopy["chapter.opener.text"],
  },
  sections: [
    {
      id: 'spot-the-trim',
      kind: 'game',
      chapter: 'how-it-flies',
      figure: null,
      photo: null,
      text: localizedCopy["chapter.sections.spot-the-trim.text"],
    },
    {
      id: 'match-the-flyer',
      kind: 'game',
      chapter: 'nature',
      figure: null,
      photo: 'gliding-bird',
      text: localizedCopy["chapter.sections.match-the-flyer.text"],
    },
    {
      id: 'airline-pilot',
      kind: 'game',
      chapter: 'airplanes',
      figure: null,
      photo: 'paper-plane',
      text: localizedCopy["chapter.sections.airline-pilot.text"],
    },
    {
      id: 'landing-zone',
      kind: 'game',
      chapter: 'butterflies',
      figure: null,
      photo: 'monarch',
      text: localizedCopy["chapter.sections.landing-zone.text"],
    },
    {
      id: 'seed-drop-race',
      kind: 'game',
      chapter: 'flying-objects',
      figure: null,
      photo: 'dandelion',
      text: localizedCopy["chapter.sections.seed-drop-race.text"],
    },
    {
      id: 'timeline-race',
      kind: 'game',
      chapter: 'history',
      figure: null,
      photo: 'kite',
      text: localizedCopy["chapter.sections.timeline-race.text"],
    },
    {
      id: 'mission-to-mars',
      kind: 'game',
      chapter: 'space',
      figure: null,
      photo: 'mars',
      text: localizedCopy["chapter.sections.mission-to-mars.text"],
    },
    {
      id: 'paper-plane-golf',
      kind: 'game',
      chapter: 'contests',
      figure: null,
      photo: null,
      text: localizedCopy["chapter.sections.paper-plane-golf.text"],
    },
    {
      id: 'seed-designer',
      kind: 'game',
      chapter: 'experiments',
      figure: null,
      photo: 'maple-seeds',
      text: localizedCopy["chapter.sections.seed-designer.text"],
    },
  ],
  references: [
    { id: 'wired-phoenix', label: 'WIRED, “How to Fold the ‘Phoenix’ Paper Airplane” with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=2V55rc58cDg', reuse: 'cite', checked: '2026-11-25' },
    { id: 'lentink-2009', label: 'Lentink, Dickson, van Leeuwen and Dickinson, “Leading-edge vortices elevate lift of autorotating plant seeds”, Science 324 (2009) 1438–1440, doi:10.1126/science.1174196', url: 'https://doi.org/10.1126/science.1174196', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nhm-pterosaurs', label: 'Natural History Museum, London, “The truth about pterosaurs”', url: 'https://nhm.ac.uk/discover/the-truth-about-pterosaurs.html', reuse: 'cite', checked: '2026-11-25' },
    { id: 'si-bats', label: 'Smithsonian Institution, “Bat Facts”', url: 'https://www.si.edu/spotlight/bats/batfacts', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nps-squirrel', label: 'US National Park Service, “Species spotlight: flying squirrels”', url: 'https://www.nps.gov/articles/species-spotlight-flying-squirrels.htm', reuse: 'cite', checked: '2026-11-25' },
    { id: 'britannica-draco', label: 'Encyclopaedia Britannica, “Draco”', url: 'https://www.britannica.com/animal/Draco-lizard-genus', reuse: 'cite', checked: '2026-11-25' },
    { id: 'britannica-fish', label: 'Encyclopaedia Britannica, “Flying fish”', url: 'https://www.britannica.com/animal/flying-fish', reuse: 'cite', checked: '2026-11-25' },
    { id: 'guinness-kites', label: 'Guinness World Records, “First kites” (about 200 BCE)', url: 'https://www.guinnessworldrecords.com/world-records/760239-first-kites', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasm-leonardo', label: 'Smithsonian National Air and Space Museum, “Leonardo da Vinci and flight” (2013)', url: 'https://airandspace.si.edu/stories/editorial/leonardo-da-vinci-and-flight', reuse: 'cite', checked: '2026-11-25' },
    { id: 'guinness-balloon', label: 'Guinness World Records, “First untethered crewed balloon flight” (21 November 1783)', url: 'https://www.guinnessworldrecords.com/world-records/385167-first-free-manned-balloon-flight', reuse: 'cite', checked: '2026-11-25' },
    { id: 'britannica-cayley-disc', label: 'Encyclopaedia Britannica, “Silver Disc machine”', url: 'https://www.britannica.com/topic/Silver-Disc-machine', reuse: 'cite', checked: '2026-11-25' },
    { id: 'britannica-cayley', label: 'Encyclopaedia Britannica, “Sir George Cayley”', url: 'https://www.britannica.com/biography/Sir-George-Cayley', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasm-lilienthal', label: 'Smithsonian National Air and Space Museum, Lilienthal Glider (object record)', url: 'https://si.edu/object/lilienthal-glider:nasm_A19060001000', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasm-wright', label: 'Smithsonian National Air and Space Museum, 1903 Wright Flyer (object record)', url: 'https://si.edu/object/1903-wright-flyer:nasm_A19610048000', reuse: 'cite', checked: '2026-11-25' },
    { id: 'time-1967', label: 'TIME, “Modern Living: Big Boys at Play” (3 March 1967)', url: 'https://time.com/archive/6890149/modern-living-big-boys-at-play/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'nasa-mars-fact', label: 'NASA Space Science Data Coordinated Archive, “Mars Fact Sheet” (surface density about 0.016 ± 0.006 kg/m³; gravity 3.73 m/s²)', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html', reuse: 'public-domain-check-images', checked: '2026-11-25' },
    { id: 'gwr-history', label: 'Guinness World Records, “Evolution of the paper plane flight and how far it’s actually possible to throw one” (May 2026)', url: 'https://www.guinnessworldrecords.com/news/2026/5/evolution-of-the-paper-plane-flight-and-how-far-its-actually-possible-to-throw-one', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-distance', label: 'Guinness World Records, “Farthest flight by a paper aircraft”', url: 'https://www.guinnessworldrecords.com/world-records/farthest-flight-by-a-paper-aircraft', reuse: 'cite', checked: '2026-11-25' },
    { id: 'socha-2002', label: 'Socha, “Gliding flight in the paradise tree snake”, Nature 418 (2002) 603–604, doi:10.1038/418603a', url: 'https://doi.org/10.1038/418603a', reuse: 'cite', checked: '2026-11-25' },
    { id: 'cummins-2018', label: 'Cummins, Seale, Macente, Certini, Mastropaolo, Viola and Nakayama, “A separated vortex ring underlies the flight of the dandelion”, Nature 562 (2018) 414–418, doi:10.1038/s41586-018-0604-2', url: 'https://doi.org/10.1038/s41586-018-0604-2', reuse: 'cite', checked: '2026-11-25' },
    { id: 'guinness-seed', label: 'Guinness World Records, “Largest seeds, winged seeds” (Alsomitra macrocarpa, 13 cm wingspan)', url: 'https://www.guinnessworldrecords.com/world-records/86919-largest-seeds-winged-seeds', reuse: 'cite', checked: '2026-11-25' },
    { id: 'k2-note', label: 'Open Flight, “K2 costa butterfly: why K1 does not fly and what changes”, research note, 25 November 2026 (docs/research/butterfly-k2-airframe.md in the source)', url: null, reuse: 'own-cc-by-sa-4.0', checked: '2026-11-25' },
  ],
}

export default chapter
