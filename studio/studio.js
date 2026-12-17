(() => {
  const spot = document.querySelector('.cs-spot')
  const slides = [...spot.querySelectorAll('.cs-feature')]
  const pager = spot.querySelector('.cs-position')
  const counter = pager.querySelector('.cs-numbers b')
  let current = 0
  function show(step) {
    current = (current + step + slides.length) % slides.length
    slides.forEach((slide, index) => { slide.hidden = index !== current })
    counter.textContent = String(current + 1).padStart(2, '0')
    pager.style.setProperty('--progress', (current + 1) / slides.length)
  }
  for (const arrow of pager.querySelectorAll('button')) {
    arrow.addEventListener('click', () => show(Number(arrow.dataset.step)))
  }
  pager.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      show(event.key === 'ArrowRight' ? 1 : -1)
    }
  })
  pager.hidden = false

  const filters = document.querySelector('.cs-filters')
  const categories = [...filters.querySelectorAll('button')]
  const entries = document.querySelectorAll('.cs-game')
  for (const selected of categories) {
    selected.addEventListener('click', () => {
      const category = selected.dataset.category
      categories.forEach(item => item.setAttribute('aria-pressed', String(item === selected)))
      entries.forEach(item => { item.hidden = category !== 'all' && category !== item.dataset.genre })
    })
  }
  filters.hidden = false
})()
