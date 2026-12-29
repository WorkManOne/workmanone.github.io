// One address for both languages: #en or #ru, otherwise the language of the browser. Nothing is stored.
const root = document.documentElement, pages = document.querySelectorAll('nav a[href$=".html"], nav a[href="./"]')
const talk = document.querySelector('.talk'), bus = document.querySelector('.bus')
let spoken = talk

function speak(from) { spoken = from; talk.textContent = from.dataset[root.lang] }

function choose() {
  const asked = location.hash.slice(1)
  root.lang = ['en', 'ru'].includes(asked) ? asked : (navigator.language || 'en').startsWith('ru') ? 'ru' : 'en'
  root.classList.add('ready')
  document.querySelectorAll('.langs a').forEach(a => a.hash === '#' + root.lang ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
  pages.forEach(a => { a.hash = root.lang })
  document.querySelectorAll('[data-alt-ru]').forEach(i => { i.dataset.altEn ??= i.alt; i.alt = root.lang === 'ru' ? i.dataset.altRu : i.dataset.altEn })
  if (talk) speak(spoken)
}
addEventListener('hashchange', choose)
choose()

// Passengers are not rectangles, so a tap is looked up by seat, as in the game.
bus?.addEventListener('click', event => {
  let rider = event.detail === 0 ? event.target.closest('.rider') : null
  if (!rider) {
    const r = bus.getBoundingClientRect(), x = (event.clientX - r.left) / r.width * 295.2, y = (event.clientY - r.top) / r.height * 382.3
    const seat = Math.floor((x - 27.6) / 60) + ',' + Math.floor((y - 103.9) / 60)
    rider = [...bus.querySelectorAll('.rider')].find(p => p.dataset.cells.split(' ').includes(seat))
  }
  if (!rider) return
  speak(rider)
  rider.classList.remove('hop'); void rider.offsetWidth; rider.classList.add('hop')
})
