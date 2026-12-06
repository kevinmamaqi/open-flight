import localizedCopy from "../../assets/copy/book/chapters/contests.json?v=b38fc8f0b44e" with { type: "json" }
// Chapter 9 · Contests and records. One source for the chapter page (/contests/) and
// the book (One Sheet; spreads in packages/one-sheet/flatplan.json). Same contract as how-it-flies.js.
//
// Every record carries the date we checked it (`records.asOf`) and its sources. Records
// change: re-check Guinness World Records the week before anything is printed.
// Red Bull and Guinness are named only to describe them, with no marks or logos
// (owner decision K10). People are profiled from cited sources only: no quotes, no
// reproduced diagrams, no portraits without a licence.

/** Records drawn to scale and listed in the data spread. Values are as published. */
export const records = {
  asOf: '2026-11-25',
  distance: [
    { id: 'felch-1985', date: '1985-05', value: 58.82, imperial: '193 ft', who: localizedCopy["records.distance.felch-1985.who"], place: null, refs: ['gwr-history'] },
    { id: 'krieger-2003', date: '2003-09-06', value: 63.19, imperial: '207 ft 4 in', who: localizedCopy["records.distance.krieger-2003.who"], place: localizedCopy["records.distance.krieger-2003.place"], refs: ['gwr-history', 'gwr-2012', 'seattletimes-2003'] },
    { id: 'collins-2012', date: '2012-02-26', value: 69.14, imperial: '226 ft 10 in', who: localizedCopy["records.distance.collins-2012.who"], place: localizedCopy["records.distance.collins-2012.place"], refs: ['gwr-history', 'gwr-2012'] },
    { id: 'daegu-2022', date: '2022-04-16', value: 77.134, imperial: '252 ft 7 in', who: localizedCopy["records.distance.daegu-2022.who"], place: localizedCopy["records.distance.daegu-2022.place"], refs: ['gwr-2022'] },
    { id: 'ruble-2022', date: '2022-12-02', value: 88.31, imperial: '289 ft 9 in', who: localizedCopy["records.distance.ruble-2022.who"], place: localizedCopy["records.distance.ruble-2022.place"], refs: ['gwr-ruble', 'gwr-history'] },
    { id: 'shanghai-2025', date: '2025-12-28', value: 98.43, imperial: '322 ft 11 in', current: true, who: localizedCopy["records.distance.shanghai-2025.who"], place: localizedCopy["records.distance.shanghai-2025.place"], refs: ['gwr-distance', 'gwr-history'] },
  ],
  time: [
    { id: 'blackburn-1998', date: '1998', value: 27.6, who: localizedCopy["records.time.blackburn-1998.who"], place: localizedCopy["records.time.blackburn-1998.place"], refs: ['deseret-2003'] },
    { id: 'toda-2010', date: '2010', value: 29.2, who: localizedCopy["records.time.toda-2010.who"], place: localizedCopy["records.time.toda-2010.place"], refs: ['gwr-kids-2023'] },
    { id: 'kunshan-2026', date: '2026-02-11', value: 31.2, current: true, who: localizedCopy["records.time.kunshan-2026.who"], place: localizedCopy["records.time.kunshan-2026.place"], refs: ['gwr-time'] },
  ],
}

const chapter = {
  id: 'contests',
  asOf: '2026-11-25',
  review: { en: 'editorial-draft', es: 'needs-native-review', ru: 'needs-native-review' },
  opener: {
    figure: null,
    text: localizedCopy["chapter.opener.text"],
  },
  sections: [
    {
      id: 'what-counts',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.what-counts.text"],
    },
    {
      id: 'records',
      kind: 'records',
      figure: 'records-distance',
      figures: ['records-distance', 'records-time'],
      text: localizedCopy["chapter.sections.records.text"],
    },
    {
      id: 'paper-wings',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.paper-wings.text"],
    },
    {
      id: 'collins',
      kind: 'profile',
      figure: null,
      text: localizedCopy["chapter.sections.collins.text"],
    },
    {
      id: 'record-team',
      kind: 'profile',
      figure: null,
      text: localizedCopy["chapter.sections.record-team.text"],
    },
    {
      id: 'time-aloft',
      kind: 'profile',
      figure: null,
      text: localizedCopy["chapter.sections.time-aloft.text"],
    },
    {
      id: 'around-the-world',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.around-the-world.text"],
    },
    {
      id: 'throwing',
      kind: 'explainer',
      figure: null,
      text: localizedCopy["chapter.sections.throwing.text"],
    },
    {
      id: 'your-contest',
      kind: 'contest',
      figure: null,
      text: localizedCopy["chapter.sections.your-contest.text"],
    },
  ],
  references: [
    { id: 'gwr-largest-aircraft', label: 'Guinness World Records, “Largest paper aircraft” (20.04 m, Progetto Icarus and Jakidale, Bologna, Italy, 25 June 2026)', url: 'https://www.guinnessworldrecords.com/world-records/largest-paper-aircraft', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-kids-2023', label: 'Guinness World Records Kids, “Paper plane records that made history and how you can break one” (December 2023)', url: 'https://kids.guinnessworldrecords.com/news/2023/12/paper-plane-records-that-made-history-and-how-you-can-break-one-761876', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-2012', label: 'Guinness World Records, “Video: Is this the farthest ever flight by a paper airplane?” (February 2012)', url: 'https://www.guinnessworldrecords.com/news/2012/2/video-is-this-the-farthest-ever-flight-by-a-paper-airplane', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-history', label: 'Guinness World Records, “Evolution of the paper plane flight and how far it’s actually possible to throw one” (May 2026)', url: 'https://www.guinnessworldrecords.com/news/2026/5/evolution-of-the-paper-plane-flight-and-how-far-its-actually-possible-to-throw-one', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-distance', label: 'Guinness World Records, “Farthest flight by a paper aircraft”', url: 'https://www.guinnessworldrecords.com/world-records/farthest-flight-by-a-paper-aircraft', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-time', label: 'Guinness World Records, “Longest time flying a paper aircraft”', url: 'https://www.guinnessworldrecords.com/world-records/longest-time-flying-a-paper-aircraft', reuse: 'cite', checked: '2026-11-25' },
    { id: 'redbull-rules', label: 'Red Bull, “Red Bull Paper Wings World Final rules” (2022)', url: 'https://www.redbull.com/int-en/event-series/red-bull-paper-wings/red-bull-paper-wings-world-final-rules', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-collins-2018', label: 'WIRED, “How This Guy Folds and Flies World Record Paper Airplanes” with John Collins (2018), video', url: 'https://www.youtube.com/watch?v=3BNg4fDJC8A', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-2022', label: 'Guinness World Records, “Epic paper airplane throw shatters record in South Korea” (May 2022)', url: 'https://www.guinnessworldrecords.com/news/2022/5/epic-paper-airplane-throw-shatters-record-in-south-korea-704368', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-ruble', label: 'Guinness World Records Kids, “His paper plane flew 88 metres” (January 2023)', url: 'https://kids.guinnessworldrecords.com/news/2023/1/his-paper-plane-flew-88-metres-732788', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-largest', label: 'Guinness World Records, “Largest paper aircraft competition”', url: 'https://www.guinnessworldrecords.com/world-records/729563-largest-paper-aircraft-competition', reuse: 'cite', checked: '2026-11-25' },
    { id: 'redbull-2022', label: 'Red Bull, “Red Bull Paper Wings World Final results” (2022)', url: 'https://www.redbull.com/us-en/red-bull-paper-wings-world-final-results', reuse: 'cite', checked: '2026-11-25' },
    { id: 'redbull-2019', label: 'Red Bull, “Red Bull Paper Wings World Finals report” (May 2019)', url: 'https://www.redbull.com/int-en/red-bull-paper-wings-world-finals-report', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-level-up', label: 'WIRED, “Aerodynamics Explained by a World Record Paper Airplane Designer”, Level Up, with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=3KqjRPV9_PY', reuse: 'cite', checked: '2026-11-25' },
    { id: 'collins-book', label: 'John M. Collins, The New World Champion Paper Airplane Book, Ten Speed Press (2013), ISBN 9781607743880', url: 'https://www.penguinrandomhouse.com/books/219788/the-new-world-champion-paper-airplane-book-by-john-m-collins/9781607743880/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'collins-site', label: 'John M. Collins, The Paper Airplane Guy (website)', url: 'https://www.thepaperairplaneguy.com', reuse: 'cite', checked: '2026-11-25' },
    { id: 'jal-ippa', label: 'Japan Airlines, press release on the paper airplane contests with the International Paper Plane Association (March 2017)', url: 'https://press.jal.co.jp/en/release/201703/004211.html', reuse: 'cite', checked: '2026-11-25' },
    { id: 'seattletimes-2003', label: 'The Seattle Times, “Teen’s paper-plane flight exceeds 207 feet — and the world record” (13 September 2003): Stephen Krieger (spelled Kreiger there), 15, 207 ft 4 in, in a hangar at Moses Lake, Washington', url: 'https://archive.seattletimes.com/archive/20030913/paperplane13e/teens-paper-plane-flight-exceeds-207-feet-151-and-the-world-record', reuse: 'cite', checked: '2026-11-25' },
    { id: 'time-1967', label: 'TIME, “Modern Living: Big Boys at Play” (3 March 1967): 10,941 entries from 49 states and 26 foreign countries', url: 'https://time.com/archive/6890149/modern-living-big-boys-at-play/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'deseret-2003', label: 'Deseret News, “Paper airplane trivia” (25 September 2003), citing the Paper Aircraft Association', url: 'https://www.deseret.com/2003/9/25/19786319/paper-airplane-trivia/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'japantimes-2009', label: 'Kyodo News in The Japan Times, “New flight record for paper plane set” (17 May 2009)', url: 'https://www.japantimes.co.jp/news/2009/05/17/national/new-flight-record-for-paper-plane-set/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'aviationwire-2018', label: 'Aviation Wire, “JAL、初の折り紙ヒコーキ全国大会 滞空時間競う” (JAL’s first national origami-airplane contest; 19 March 2018, in Japanese)', url: 'https://www.aviationwire.jp/archives/143768', reuse: 'cite', checked: '2026-11-25' },
    { id: 'aiaa-2023', label: 'American Institute of Aeronautics and Astronautics, “Boeing Engineers Break World Record for Longest Paper Airplane Flight” (17 April 2023)', url: 'https://aiaa.org/2023/04/17/boeing-engineers-break-world-record-for-longest-paper-airplane-flight/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-kozlica', label: 'Guinness World Records, “Most wins of the Red Bull Paper Plane Championship”', url: 'https://www.guinnessworldrecords.com/world-records/729625-most-wins-of-the-red-bull-paper-plane-championship', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-rb-distance', label: 'Guinness World Records, “Farthest throw at the Red Bull Paper Plane Championship”', url: 'https://www.guinnessworldrecords.com/world-records/729614-farthest-throw-at-the-red-bull-paper-plane-championship', reuse: 'cite', checked: '2026-11-25' },
    { id: 'gwr-rb-airtime', label: 'Guinness World Records, “Longest time aloft at the Red Bull Paper Wings Championship”', url: 'https://www.guinnessworldrecords.com/world-records/729617-longest-time-aloft-at-the-red-bull-paper-wings-championship', reuse: 'cite', checked: '2026-11-25' },
    { id: 'sciam-2008', label: 'Scientific American, “Paper airplane competition” by Susannah F. Locke (31 October 2008)', url: 'https://www.scientificamerican.com/article/paper-airplane-competition/', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-five', label: 'WIRED, “How to Fold Five Incredible Paper Airplanes” with John Collins (2018), video', url: 'https://www.youtube.com/watch?v=JhYZy1ugI3Q', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-phoenix', label: 'WIRED, “How to Fold the ‘Phoenix’ Paper Airplane” with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=2V55rc58cDg', reuse: 'cite', checked: '2026-11-25' },
    { id: 'wired-tube', label: 'WIRED, “How to Fold the ‘Tube’ Paper Airplane” with John Collins (2020), video', url: 'https://www.youtube.com/watch?v=faR8b9DTZ1A', reuse: 'cite', checked: '2026-11-25' },
  ],
}

export default chapter
