// Prototype facts are shared by the workshop, atlas and printed markings.
// Il-62 sources agree on January 1963. The atlas documents their differing days.
import copy from '../copy/aircraft-heritage.json?v=b38fc8f0b44e' with { type: 'json' }

const countries = {
  US: copy['country.US'],
  USSR: copy['country.USSR'],
  RS: copy['country.RS'],
  KR: copy['country.KR'],
  JP: copy['country.JP'],
}

function prototype(country, firstFlight, date) {
  return {country, firstFlight, date}
}

export const aircraftHeritage = {
  'boeing-747': prototype('US', '1969-02-09', copy['date.boeing-747']),
  'douglas-dc3': prototype('US', '1935-12-17', copy['date.douglas-dc3']),
  'ilyushin-il62': prototype('USSR', '1963-01', copy['date.ilyushin-il62']),
  'tupolev-tu144': prototype('USSR', '1968-12-31', copy['date.tupolev-tu144']),
}
// Record planes: the designer's country and the winning flight (a championship final or a record).
export const recordHeritage = {
  'red-dart': prototype('RS', '2022-05-14', copy['date.red-dart']),
  'shaheen-shin': prototype('KR', '2022-05', copy['date.shaheen-shin']),
  'crescent-boomerang': prototype('KR', '2022-05-14', copy['date.crescent-boomerang']),
  'sky-king': prototype('JP', '2009', copy['date.sky-king']),
}
export const originCountryName = id => countries[(aircraftHeritage[id] ?? recordHeritage[id]).country]
