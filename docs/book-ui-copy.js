import copy from './assets/copy/book-ui-copy.json?v=b38fc8f0b44e' with { type: 'json' }

export const builderCopy = {
  en: {
    ...copy.labels.en,
    origin: name => copy.labels.en.origin.replace('{{name}}', () => name),
    count: (n) =>
      `${n} ${n === 1 ? "page" : "pages"} · ${n} ${n === 1 ? "sheet" : "sheets"}`,
  },
  es: {
    ...copy.labels.es,
    origin: name => copy.labels.es.origin.replace('{{name}}', () => name),
    count: (n) =>
      `${n} ${n === 1 ? "página" : "páginas"} · ${n} ${n === 1 ? "hoja" : "hojas"}`,
  },
  ru: {
    ...copy.labels.ru,
    origin: name => copy.labels.ru.origin.replace('{{name}}', () => name),
    count: (n) => {
      const form = (many, few, one) =>
        (n % 100 >= 11 && n % 100 <= 14) || n % 10 > 4 || n % 10 === 0
          ? many
          : n % 10 === 1
            ? one
            : few;
      return `${n} ${form("страниц", "страницы", "страница")} · ${n} ${form("листов", "листа", "лист")}`;
    },
  },
}
