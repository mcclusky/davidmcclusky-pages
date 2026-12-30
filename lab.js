const guide = document.querySelector('.lab')
const result = document.querySelector('.result')
const log = result.querySelector('ol')
const message = result.querySelector('p')
const map = result.querySelector('.map')
function clearRun() {
  log.replaceChildren()
  map.hidden = true
  message.textContent = 'Ready to test in a fresh project.'
}
guide.onreset = guide.onchange = clearRun
guide.onsubmit = (event) => {
  event.preventDefault()
  clearRun()
  const selected = new FormData(guide)
  function record(text) {
    const item = document.createElement('li')
    item.textContent = text
    log.append(item)
  }
  function fail(text) {
    record('Stopped — ' + text)
    message.textContent = 'Revise the instructions and run again.'
  }
  record('Project created')
  if (selected.has('enable')) record('Maps service enabled')
  if (selected.has('key')) record('API key generated')
  if (selected.has('scope')) {
    if (!selected.has('key')) return fail('No API key to grant permissions to.')
    record('Read access granted')
  }
  if (selected.has('proxy')) record('Proxy setup skipped on this home network')
  if (!selected.has('key')) return fail('401 · Missing API key.')
  if (!selected.has('enable')) return fail('403 · Maps service disabled for this project.')
  if (!selected.has('scope')) return fail('403 · This key cannot read maps.')
  record('200 · Map loaded')
  map.hidden = false
  message.textContent = selected.has('proxy')
    ? 'Success! Can you remove the step that only applies to corporate networks?'
    : 'Success! These five steps are enough to load the map in a new project.'
  result.scrollIntoView({ block: 'nearest' })
}
