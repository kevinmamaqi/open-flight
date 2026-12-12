import localizedCopy from "./assets/copy/model-origins.json?v=b8a09c3b1924" with { type: "json" }
import flyingObjectCopy from './assets/copy/flying-object-map.json?v=b8a09c3b1924' with { type: 'json' };
import { aircraftHeritage } from './assets/planes/heritage.js?v=b8a09c3b1924';

const location = (id, kind, lat, lon, label, place, date) => ({
  id, kind, lat, lon, label, place, date,
});

const source = (label, url) => ({label, url});
const person = (name, role) => ({name, role});
const firstFlight = localizedCopy["firstFlight"];
const habitat = localizedCopy["habitat"];
const eraNames = {
  US: localizedCopy["eraNames.US"],
  USSR: localizedCopy["eraNames.USSR"],
};
const testPilot = localizedCopy["testPilot"];
const designLead = localizedCopy["designLead"];

const origins = {
  monarch: {
    kind: 'butterfly',
    model: localizedCopy["origins.monarch.model"],
    scientificName: 'Danaus plexippus',
    date: localizedCopy["origins.monarch.date"],
    story: localizedCopy["origins.monarch.story"],
    discovery: localizedCopy["origins.monarch.discovery"],
    specimen: localizedCopy["origins.monarch.specimen"],
    illustration: {
      file: 'monarch.jpg',
      caption: localizedCopy["origins.monarch.illustration.caption"],
      credit: 'JamesDeMers · CC0',
      url: 'https://pixabay.com/photos/monarch-butterfly-pink-flowers-60824/',
    },
    locations: [
      location('sierra-chincua', 'wintering', 19.67, -100.28,
        localizedCopy["origins.monarch.locations.sierra-chincua.4"],
        localizedCopy["origins.monarch.locations.sierra-chincua.5"]),
    ],
    sources: [
      source(localizedCopy["origins.monarch.sources.0.0"], 'https://www.fws.gov/species/monarch-danaus-plexippus'),
      source(localizedCopy["origins.monarch.sources.1.0"], 'https://biomx.biodiversidad.gob.mx/especies/espPrioritaria/monarca/travesia'),
    ],
  },
  morpho: {
    kind: 'butterfly',
    model: localizedCopy["origins.morpho.model"],
    scientificName: 'Morpho peleides',
    date: localizedCopy["origins.morpho.date"],
    story: localizedCopy["origins.morpho.story"],
    discovery: localizedCopy["origins.morpho.discovery"],
    specimen: localizedCopy["origins.morpho.specimen"],
    illustration: {
      file: 'morpho.jpg',
      caption: localizedCopy["origins.morpho.illustration.caption"],
      credit: 'Meli1670 · CC0',
      url: 'https://pixabay.com/photos/blue-morpho-butterfly-morpho-peleides-947714/',
    },
    locations: [
      location('guanacaste', 'habitat', 10.84, -85.61, habitat,
        localizedCopy["origins.morpho.locations.guanacaste.5"]),
    ],
    sources: [
      source(localizedCopy["origins.morpho.sources.0.0"], 'https://www.nhm.ac.uk/discover/spotlight-blue-morpho.html'),
      source(localizedCopy["origins.morpho.sources.1.0"], 'https://www.acguanacaste.ac.cr/bosque_seco_virtual/bs_web_page/paginas_de_especies/morpho_peleides.html'),
      source(localizedCopy["origins.morpho.sources.2.0"], 'https://mczbase.mcz.harvard.edu/name/Morpho%20peleides'),
    ],
  },
  swallowtail: {
    kind: 'butterfly',
    model: localizedCopy["origins.swallowtail.model"],
    scientificName: 'Papilio machaon',
    date: localizedCopy["origins.swallowtail.date"],
    story: localizedCopy["origins.swallowtail.story"],
    discovery: localizedCopy["origins.swallowtail.discovery"],
    specimen: localizedCopy["origins.swallowtail.specimen"],
    illustration: {
      file: 'swallowtail.jpg',
      caption: localizedCopy["origins.swallowtail.illustration.caption"],
      credit: 'makamuki0 · CC0',
      url: 'https://pixabay.com/photos/macaon-papilio-machaon-butterfly-1710213/',
    },
    locations: [
      location('kizhi', 'habitat', 62.07, 35.22, habitat,
        localizedCopy["origins.swallowtail.locations.kizhi.5"]),
    ],
    sources: [
      source(localizedCopy["origins.swallowtail.sources.0.0"], 'https://site.kizhi.karelia.ru/nature/babochki/74'),
    ],
  },
  'boeing-747': {
    kind: 'airplane', ...aircraftHeritage['boeing-747'],
    model: localizedCopy["origins.boeing-747.model"],
    story: localizedCopy["origins.boeing-747.story"],
    discovery: localizedCopy["origins.boeing-747.discovery"],
    // A photograph of the real aircraft type (assets/origins); downloaded 12 December 2026.
    illustration: {
      file: 'boeing-747.webp',
      caption: localizedCopy["origins.boeing-747.illustration.caption"],
      credit: 'Steve001 · Pixabay Content License',
      url: 'https://pixabay.com/photos/flight-boeing-747-aircraft-airport-3979719/',
    },
    people: [
      person(localizedCopy["origins.boeing-747.people.0.0"], designLead),
      person(localizedCopy["origins.boeing-747.people.1.0"], testPilot),
    ],
    locations: [
      location('everett', 'first-flight', 47.91, -122.28, firstFlight,
        localizedCopy["origins.boeing-747.locations.everett.5"]),
    ],
    sources: [
      source(localizedCopy["origins.boeing-747.sources.0.0"], 'https://www.boeing.com/features/2025/04/mount-rainier-our-beloved-backdrop'),
      source(localizedCopy["origins.boeing-747.sources.1.0"], 'https://archives.museumofflight.org/repositories/2/resources/800'),
      source(localizedCopy["origins.boeing-747.sources.2.0"], 'https://www.boeing.com/content/dam/boeing/v2/company/history/pdf/Boeing_Products.pdf'),
    ],
  },
  'douglas-dc3': {
    kind: 'airplane', ...aircraftHeritage['douglas-dc3'],
    model: localizedCopy["origins.douglas-dc3.model"],
    story: localizedCopy["origins.douglas-dc3.story"],
    discovery: localizedCopy["origins.douglas-dc3.discovery"],
    illustration: {
      file: 'douglas-dc3.webp',
      caption: localizedCopy["origins.douglas-dc3.illustration.caption"],
      credit: 'TitusStaunton · Pixabay Content License',
      url: 'https://pixabay.com/photos/dc-3-aircraft-vintage-airplane-4500304/',
    },
    people: [
      person(localizedCopy["origins.douglas-dc3.people.0.0"],
        localizedCopy["origins.douglas-dc3.people.0.1"]),
    ],
    locations: [
      location('santa-monica', 'first-flight', 34.02, -118.45, firstFlight,
        localizedCopy["origins.douglas-dc3.locations.santa-monica.5"]),
    ],
    sources: [
      source(localizedCopy["origins.douglas-dc3.sources.0.0"], 'https://airandspace.si.edu/collection-objects/douglas-dc-3/nasm_A19530075000'),
      source(localizedCopy["origins.douglas-dc3.sources.1.0"], 'https://www.boeing.com/content/dam/boeing/v2/company/history/pdf/Boeing_Products.pdf'),
    ],
  },
  'ilyushin-il62': {
    kind: 'airplane', ...aircraftHeritage['ilyushin-il62'],
    model: localizedCopy["origins.ilyushin-il62.model"],
    story: localizedCopy["origins.ilyushin-il62.story"],
    discovery: localizedCopy["origins.ilyushin-il62.discovery"],
    // Neither Pixabay nor Pexels had an Il-62 on 12 December 2026, so this one is from Commons.
    illustration: {
      file: 'ilyushin-il62.webp',
      caption: localizedCopy["origins.ilyushin-il62.illustration.caption"],
      credit: 'Leremin · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Il62_Monino.jpg',
    },
    people: [
      person(localizedCopy["origins.ilyushin-il62.people.0.0"], designLead),
      person(localizedCopy["origins.ilyushin-il62.people.1.0"], testPilot),
    ],
    locations: [
      location('moscow', 'design', 55.79, 37.54, localizedCopy["origins.ilyushin-il62.locations.moscow.4"],
        localizedCopy["origins.ilyushin-il62.locations.moscow.5"]),
    ],
    sources: [
      source(localizedCopy["origins.ilyushin-il62.sources.0.0"], 'https://www.aviaport.ru/news/246613/'),
      source(localizedCopy["origins.ilyushin-il62.sources.1.0"], 'https://www.mashin.ru/files/pol_05_1_60.pdf'),
    ],
  },
  'tupolev-tu144': {
    kind: 'airplane', ...aircraftHeritage['tupolev-tu144'],
    model: localizedCopy["origins.tupolev-tu144.model"],
    story: localizedCopy["origins.tupolev-tu144.story"],
    discovery: localizedCopy["origins.tupolev-tu144.discovery"],
    illustration: {
      file: 'tupolev-tu144.webp',
      caption: localizedCopy["origins.tupolev-tu144.illustration.caption"],
      credit: 'Nik Oak · Pexels License',
      url: 'https://www.pexels.com/photo/supersonic-passenger-airliner-in-a-museum-19390224/',
    },
    people: [
      person(localizedCopy["origins.tupolev-tu144.people.0.0"], testPilot),
    ],
    locations: [
      location('zhukovsky', 'first-flight', 55.56, 38.15, firstFlight,
        localizedCopy["origins.tupolev-tu144.locations.zhukovsky.5"]),
    ],
    sources: [
      source(localizedCopy["origins.tupolev-tu144.sources.0.0"], 'https://www.tsagi.ru/pressroom/news/5979/'),
      source(localizedCopy["origins.tupolev-tu144.sources.1.0"], 'https://www.aviationunion.ru/upload/iblock/9e0/ljt40oomk4qwdv1zp8zwdjzlq3ji0jga/PAO-Tupolev-na-sayt.pdf'),
    ],
  },

  // Record and championship planes: the original design, who flew it and where it won.
  'red-dart': {
    kind: 'airplane', record: true, country: 'RS',
    model: localizedCopy["origins.red-dart.model"],
    date: localizedCopy["origins.red-dart.date"],
    story: localizedCopy["origins.red-dart.story"],
    discovery: localizedCopy["origins.red-dart.discovery"],
    people: [person(localizedCopy["origins.red-dart.people.0.0"], localizedCopy["origins.red-dart.people.0.1"])],
    locations: [
      location('hangar-7', 'record', 47.79, 13.0, localizedCopy["origins.red-dart.locations.hangar-7.4"],
        localizedCopy["origins.red-dart.locations.hangar-7.5"]),
    ],
    sources: [
      source(localizedCopy["origins.red-dart.sources.0.0"], 'https://www.redbull.com/us-en/red-bull-paper-wings-world-final-results'),
      source(localizedCopy["origins.red-dart.sources.1.0"], 'https://www.guinnessworldrecords.com/world-records/729614-farthest-throw-at-the-red-bull-paper-plane-championship'),
      source(localizedCopy["origins.red-dart.sources.2.0"], 'https://www.youtube.com/watch?v=4D6HZRaVFF8'),
    ],
  },
  'shaheen-shin': {
    kind: 'airplane', record: true, country: 'KR',
    model: localizedCopy["origins.shaheen-shin.model"],
    date: localizedCopy["origins.shaheen-shin.date"],
    story: localizedCopy["origins.shaheen-shin.story"],
    discovery: localizedCopy["origins.shaheen-shin.discovery"],
    people: [
      person(localizedCopy["origins.shaheen-shin.people.0.0"], localizedCopy["origins.shaheen-shin.people.0.1"]),
      person(localizedCopy["origins.shaheen-shin.people.1.0"], localizedCopy["origins.shaheen-shin.people.1.1"]),
    ],
    locations: [
      location('hangar-7', 'record', 47.79, 13.0, localizedCopy["origins.shaheen-shin.locations.hangar-7.4"],
        localizedCopy["origins.shaheen-shin.locations.hangar-7.5"]),
    ],
    sources: [
      source(localizedCopy["origins.shaheen-shin.sources.0.0"], 'https://www.redbull.com/us-en/red-bull-paper-wings-world-final-results'),
      source(localizedCopy["origins.shaheen-shin.sources.1.0"], 'https://www.guinnessworldrecords.com/world-records/729617-longest-time-aloft-at-the-red-bull-paper-wings-championship'),
      source(localizedCopy["origins.shaheen-shin.sources.2.0"], 'https://www.youtube.com/watch?v=lIBeQDtJLf4'),
    ],
  },
  'crescent-boomerang': {
    kind: 'airplane', record: true, country: 'KR',
    model: localizedCopy["origins.crescent-boomerang.model"],
    date: localizedCopy["origins.crescent-boomerang.date"],
    story: localizedCopy["origins.crescent-boomerang.story"],
    discovery: localizedCopy["origins.crescent-boomerang.discovery"],
    people: [person(localizedCopy["origins.crescent-boomerang.people.0.0"], localizedCopy["origins.crescent-boomerang.people.0.1"])],
    locations: [
      location('hangar-7', 'record', 47.79, 13.0, localizedCopy["origins.crescent-boomerang.locations.hangar-7.4"],
        localizedCopy["origins.crescent-boomerang.locations.hangar-7.5"]),
    ],
    sources: [
      source(localizedCopy["origins.crescent-boomerang.sources.0.0"], 'https://www.redbull.com/int-en/red-bull-paper-wings-world-final-results'),
      source(localizedCopy["origins.crescent-boomerang.sources.1.0"], 'https://www.youtube.com/watch?v=qP8FrPScgos'),
      source(localizedCopy["origins.crescent-boomerang.sources.2.0"], 'https://www.youtube.com/watch?v=PAp6CToFr3Y'),
    ],
  },
  'sky-king': {
    kind: 'airplane', record: true, country: 'JP',
    model: localizedCopy["origins.sky-king.model"],
    date: localizedCopy["origins.sky-king.date"],
    story: localizedCopy["origins.sky-king.story"],
    discovery: localizedCopy["origins.sky-king.discovery"],
    people: [person(localizedCopy["origins.sky-king.people.0.0"], localizedCopy["origins.sky-king.people.0.1"])],
    locations: [
      location('japan', 'design', 36.2, 138.25, localizedCopy["origins.sky-king.locations.japan.4"],
        localizedCopy["origins.sky-king.locations.japan.5"]),
    ],
    sources: [
      source(localizedCopy["origins.sky-king.sources.0.0"], 'https://www.youtube.com/watch?v=c1fXWVhd6dU'),
      source(localizedCopy["origins.sky-king.sources.1.0"], 'https://content.time.com/time/specials/packages/article/0,28804,1934027_1934003_1933991,00.html'),
      source(localizedCopy["origins.sky-king.sources.2.0"], 'https://www.guinnessworldrecords.com/world-records/longest-time-flying-a-paper-aircraft.html'),
    ],
  },
};

const pilots = {
  'yuri-gagarin': {
    kind: 'pilot', country: 'USSR',
    model: localizedCopy["pilots.yuri-gagarin.model"],
    date: localizedCopy["pilots.yuri-gagarin.date"],
    story: localizedCopy["pilots.yuri-gagarin.story"],
    discovery: localizedCopy["pilots.yuri-gagarin.discovery"],
    locations: [
      location('chkalov', 'training', 51.76, 55.1, localizedCopy["pilots.yuri-gagarin.locations.chkalov.4"],
        localizedCopy["pilots.yuri-gagarin.locations.chkalov.5"],
        localizedCopy["pilots.yuri-gagarin.locations.chkalov.6"]),
      location('baikonur', 'spaceflight', 45.92, 63.34, localizedCopy["pilots.yuri-gagarin.locations.baikonur.4"],
        localizedCopy["pilots.yuri-gagarin.locations.baikonur.5"],
        localizedCopy["pilots.yuri-gagarin.locations.baikonur.6"]),
    ],
    sources: [
      source(localizedCopy["pilots.yuri-gagarin.sources.0.0"], 'https://rgantd.ru/virtual/lyudi/internet-vystavka-kakim-on-parnem-byl-k-85-letiyu-so-dnya-rozhdeniya-yu-a-gagarina-new/'),
      source(localizedCopy["pilots.yuri-gagarin.sources.1.0"], 'https://www.prlib.ru/history/1864421'),
    ],
    illustration: {
      file: 'orenburg-mig-15bis.jpg',
      caption: localizedCopy["pilots.yuri-gagarin.illustration.caption"],
      credit: 'Ratursun · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Оренбурггагарин.jpg',
    },
  },
  'john-glenn': {
    kind: 'pilot', country: 'US',
    model: localizedCopy["pilots.john-glenn.model"],
    date: localizedCopy["pilots.john-glenn.date"],
    story: localizedCopy["pilots.john-glenn.story"],
    discovery: localizedCopy["pilots.john-glenn.discovery"],
    locations: [
      location('los-alamitos', 'takeoff', 33.79, -118.05, localizedCopy["pilots.john-glenn.locations.los-alamitos.4"],
        localizedCopy["pilots.john-glenn.locations.los-alamitos.5"]),
      location('floyd-bennett', 'landing', 40.59, -73.89, localizedCopy["pilots.john-glenn.locations.floyd-bennett.4"],
        localizedCopy["pilots.john-glenn.locations.floyd-bennett.5"]),
    ],
    sources: [
      source(localizedCopy["pilots.john-glenn.sources.0.0"], 'https://www.history.navy.mil/news-and-events/news/2021/nhm-071321.html'),
      source(localizedCopy["pilots.john-glenn.sources.1.0"], 'https://library.osu.edu/john-glenn-biographical-sketch'),
      source(localizedCopy["pilots.john-glenn.sources.2.0"], 'https://www.nasa.gov/history/40thmerc7/shepard.htm'),
    ],
    illustration: {
      file: 'rf-8a-crusader.jpg',
      caption: localizedCopy["pilots.john-glenn.illustration.caption"],
      credit: 'U.S. Navy',
      url: 'https://commons.wikimedia.org/wiki/File:Vought_RF-8A_Crusader_of_VFP-62_in_flight_c1963.jpg',
    },
  },
};

for (const [id, key, placeId, lat, lon, kind, date, href] of [
  ['ring', 'ring', 'nasa-jpl', 34.20, -118.17, 'lesson', undefined, 'https://www.jpl.nasa.gov/edu/resources/lesson-plan/the-ring-wing-glider/'],
  ['samara', 'maple', 'nasa-glenn', 41.41, -81.86, 'lesson', undefined, 'https://www.grc.nasa.gov/www/k-12/TRC/Aeronautics/Maple_Seed.html'],
  ['tandem', 'tandem', 'london-publisher', 51.51, -0.13, 'publication', '1918', 'https://chestofbooks.com/crafts/popular-mechanics/Things-To-Make/XXIV-Paper-Gliders.html'],
]) origins[id] = {
  kind: 'object', model: flyingObjectCopy[key + 'Name'],
  date: date ? { en: date } : undefined,
  story: flyingObjectCopy[key + 'Story'], discovery: flyingObjectCopy[key + 'Discovery'],
  locations: [location(placeId, kind, lat, lon, flyingObjectCopy[kind], flyingObjectCopy[key + 'Place'])],
  sources: [source(flyingObjectCopy[key + 'Source'], href)],
};

export const originModelIds = Object.freeze(Object.keys(origins));

function localize(id, record, lang) {
  const t = value => value?.[lang] ?? value?.en;
  const locations = record.locations.map(({label, place, date, ...point}) => ({
    ...point, label: t(label), place: t(place), ...(date && {date: t(date)}),
  }));
  const {model, story, discovery, date, people = [], sources, illustration, specimen, ...other} = record;
  const era = eraNames[record.country];
  return {
    ...other, id, model: t(model), place: locations[0].place, date: t(date),
    story: t(story), discovery: t(discovery), locations,
    people: people.map(({name, role}) => ({name: t(name), role: t(role)})),
    sources: sources.map(({label, url}) => ({label: t(label), url})),
    ...(era && {era: t(era)}),
    ...(specimen && {specimen: t(specimen)}),
    ...(illustration && {illustration: {...illustration, caption: t(illustration.caption)}}),
  };
}

export function modelOrigin(modelId, lang = 'en') {
  const id = typeof modelId === 'string' ? modelId.replace(/-k1$/, '') : null;
  return Object.hasOwn(origins, id) ? localize(id, origins[id], lang) : null;
}

export function pilotStories(lang = 'en') {
  return Object.entries(pilots).map(([id, record]) => localize(id, record, lang));
}

export function relatedPilotStories(modelId, lang = 'en') {
  const country = modelOrigin(modelId, lang)?.country;
  return country ? pilotStories(lang).filter(pilot => pilot.country === country) : [];
}
