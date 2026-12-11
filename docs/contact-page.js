// Sends the contact form, with its Cloudflare Turnstile token, as JSON to /api/contact and
// reports the result in place.
const form = document.getElementById('contact-form')
if (form) {
  const opened = Date.now()
  const status = form.querySelector('.contact-status')
  const button = form.querySelector('button[type="submit"]')
  const say = text => { status.textContent = text }
  const resetCheck = () => globalThis.turnstile?.reset?.(form.querySelector('.cf-turnstile'))
  // Links such as contact/?topic=publishing arrive with that topic chosen.
  const topic = new URLSearchParams(location.search).get('topic')
  const topics = form.querySelector('#contact-topic')
  if (topic && [...topics.options].some(option => option.value === topic)) topics.value = topic
  if (topic === 'copy') form.querySelector('#contact-message').value ||= form.dataset.copyMessage
  // Translated editions reuse the English form: report the language the visitor reads.
  form.querySelector('[data-page-lang]').value = document.documentElement.lang
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    // Mark each wrong field, show its own error and move focus to the first one.
    const checks = {
      name: String(data.name).trim().length > 0,
      email: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(String(data.email).trim()),
      message: String(data.message).trim().length >= 10,
    }
    for (const [name, ok] of Object.entries(checks)) {
      form.querySelector('#contact-' + name).setAttribute('aria-invalid', String(!ok))
      form.querySelector('#contact-' + name + '-error').hidden = ok
    }
    const wrong = Object.keys(checks).find(name => !checks[name])
    if (wrong) {
      form.querySelector('#contact-' + wrong).focus()
      return say(form.dataset.invalid)
    }
    if (!data['cf-turnstile-response']) return say(form.dataset.challenge)
    button.disabled = true
    say(form.dataset.sending)
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - opened }),
      })
      const result = await response.json().catch(() => ({}))
      if (response.ok && result.ok) {
        form.reset()
        say(form.dataset.sent)
      } else if (result.error === 'invalid') {
        say(form.dataset.invalid)
      } else if (result.error === 'challenge') {
        say(form.dataset.challenge)
      } else {
        say(form.dataset.failed)
      }
    } catch {
      say(form.dataset.failed)
    } finally {
      // A Turnstile token is single-use.
      resetCheck()
      button.disabled = false
    }
  })
}
