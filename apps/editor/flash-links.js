export function flashLinks(id, lang, root = './') {
  const base = root + 'assets/flash/' + id + '-'
  return `<span class="flash-links" translate="no" lang="${lang}">
    <a href="${base}A4-${lang}.pdf" hreflang="${lang}" aria-label="${id} · PDF · A4 · ${lang.toUpperCase()}">A4</a>
    <a href="${base}US_LETTER-${lang}.pdf" hreflang="${lang}" aria-label="${id} · PDF · US Letter · ${lang.toUpperCase()}">Letter</a>
  </span>`
}
