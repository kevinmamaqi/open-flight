const film = document.querySelector('.of-film')
if (film && typeof film.querySelector('dialog').showModal === 'function') {
  const dialog = film.querySelector('dialog')
  const launch = film.querySelector('.of-watch')
  const player = film.querySelector('video')
  launch.setAttribute('aria-haspopup', 'dialog')
  launch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const portrait = matchMedia('(max-width: 700px) and (orientation: portrait)').matches
    dialog.classList.toggle('of-tall', portrait)
    dialog.showModal()
    player.poster = launch.querySelector('img').currentSrc
    player.src = portrait ? player.dataset.portrait : launch.href
    // Keep native controls available if the browser blocks playback with sound.
    player.play().catch(() => {})
  })
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    player.pause()
    player.removeAttribute('src')
    player.load()
    launch.focus({ preventScroll: true })
  })
}
