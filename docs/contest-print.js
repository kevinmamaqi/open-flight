const button = document.querySelector('[data-print-scorecard], [data-print-page]')
button.hidden = false
button.addEventListener('click', () => window.print())
