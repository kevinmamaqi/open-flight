const button = document.querySelector('[data-print-scorecard]')
button.hidden = false
button.addEventListener('click', () => window.print())
