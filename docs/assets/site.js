const $ = (s, root = document) => root.querySelector(s)
const all = (s) => Array.from(document.querySelectorAll(s))
const menu = $('.menu')
function closeMenu() {
  document.body.classList.remove('menu-open')
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open')
  menu.setAttribute('aria-expanded', String(open))
})
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) closeMenu()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    closeMenu()
    menu.focus()
  }
})
for (const button of all('.copy')) {
  let timer
  button.onclick = async () => {
    const block = button.closest('.snippet'),
      content = $('code', block),
      status = $('.copied', block)
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(content.textContent)
      block.classList.add('ok')
      status.textContent = 'Copied!'
    } catch {
      const range = document.createRange(),
        selection = window.getSelection()
      range.selectNodeContents(content)
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Selected. Copy with Ctrl+C or ⌘C.'
    }
    timer = setTimeout(() => {
      block.classList.remove('ok')
      status.textContent = ''
    }, 2200)
  }
}
for (const bar of all('.command pre')) {
  bar.addEventListener('click', () => {
    if (!window.getSelection()?.toString()) bar.nextElementSibling.click()
  })
}
const dialog = $('dialog')
if (dialog?.showModal) {
  const video = $('video', dialog)
  $('[data-watch]').onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    dialog.showModal()
    video.play().catch(() => {})
  }
  $('.close', dialog).onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
  dialog.onclose = () => video.pause()
}
const features = all('[data-feature]')
function selectFeature(index) {
  features.forEach((row, i) => {
    row.open = i === index
  })
  all('.proof figure').forEach((fig, i) => (fig.hidden = i !== index))
}
features.forEach((row, i) => {
  $('summary', row).onclick = (e) => {
    e.preventDefault()
    selectFeature(i)
  }
})
for (const b of all('[data-pm]')) {
  b.onclick = () => {
    const tool = b.dataset.pm,
      pack = 'payload-block-experiments'
    const run = { npm: 'npx ', pnpm: 'pnpm exec ', yarn: 'yarn ' }[tool] + pack
    const commands = [
      tool + (tool === 'npm' ? ' install ' : ' add ') + pack,
      run + ' init',
      run + ' doctor',
    ]
    $('.managers code').textContent = commands.join('\n')
    all('[data-pm]').forEach((x) =>
      x.setAttribute('aria-pressed', String(x === b)),
    )
  }
}

for (const cue of all('[data-seek]')) {
  cue.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const player = $('#player')
    player.currentTime = Number(cue.dataset.seek)
    player.scrollIntoView({ block: 'center' })
    player.focus({ preventScroll: true })
    player.play().catch(() => {})
  })
}
