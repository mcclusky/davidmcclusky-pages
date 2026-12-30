const theme = document.querySelector('#theme')
function updateTheme() {
  theme.setAttribute(
    'aria-label',
    document.documentElement.dataset.theme === 'dark' ? 'Use light mode' : 'Use dark mode',
  )
}
updateTheme()
theme.onclick = () => {
  const html = document.documentElement
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'
  updateTheme()
  try {
    localStorage.setItem('theme', html.dataset.theme)
  } catch {}
}
const toggle = document.querySelector('#toggle')
const header = document.querySelector('header')
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  header.classList.toggle('expanded', open)
}
toggle.onclick = () => menu(!header.classList.contains('expanded'))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    menu(false)
    toggle.focus()
  }
})
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) menu(false)
})
header.onfocusout = (event) => {
  if (!header.contains(event.relatedTarget)) menu(false)
}
const clock = document.querySelector('#clock')
if (clock) {
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: '2-digit',
  })
  const tick = () => (clock.textContent = format.format(new Date()))
  tick()
  setInterval(tick, 10000)
}
const printResume = document.querySelector('#print-resume')
if (printResume) {
  printResume.hidden = false
  printResume.onclick = () => window.print()
}
