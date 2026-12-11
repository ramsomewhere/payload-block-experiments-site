import { samplePlan } from './plan.js'
const form = document.querySelector('#planner')
const find = (id) => document.getElementById(id)
const fmt = (n) => n.toLocaleString('en-US')
const days = (n) => fmt(n) + (n === 1 ? ' day' : ' days')
function update() {
  const opts = {}
  try {
    for (const input of form.querySelectorAll('input')) {
      if (!input.validity.valid)
        throw Error(
          'Check ' +
            input.parentElement.textContent.trim().toLowerCase() +
            '. Enter ' +
            (input.step === '1' ? 'a whole number' : 'a value') +
            ' between ' +
            input.min +
            ' and ' +
            input.max +
            '.',
        )
      opts[input.name] = input.valueAsNumber / (input.step === '1' ? 1 : 100)
    }
    const plan = samplePlan(opts)
    find('total').textContent = fmt(plan.total)
    find('a-count').textContent = 'A · ' + fmt(plan.control)
    find('b-count').textContent = 'B · ' + fmt(plan.variant)
    find('days').textContent = days(plan.days)
    find('explain').textContent =
      days(plan.enrollmentDays) +
      ' to enroll + ' +
      days(opts.windowDays) +
      ' of follow-up.'
    find('sparse').hidden = !plan.sparse
    document.querySelector('.split span').style.width =
      (1 - opts.variantShare) * 100 + '%'
    find('calc-result').hidden = false
    find('calc-error').hidden = true
  } catch (error) {
    find('calc-result').hidden = true
    find('calc-error').textContent = error.message
    find('calc-error').hidden = false
  }
}
form.oninput = update
form.onreset = () => requestAnimationFrame(update)
form.onsubmit = (e) => {
  e.preventDefault()
  update()
}
update()
