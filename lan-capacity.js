const area = document.querySelector('section')
const key = 'capacity'
function mount(){
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  if (key === 'rounding' || key === 'capacity') {
    const input = area.querySelector('input')
    const output = area.querySelector('output')
    const update = () => {
      const n = input.valueAsNumber
      if (!Number.isInteger(n) || !input.validity.valid) {
        output.textContent = 'Enter a whole number from 1 to ' + input.max + '.'
      } else if (key === 'rounding') {
        const item = 112 * n
        const order = 125 * n - Math.round(12.5 * n)
        output.textContent = 'Per item ' + money.format(item / 100) + ' · Per order ' + money.format(order / 100) + ' · Difference ' + money.format((order - item) / 100)
      } else {
        const bits = Math.ceil(Math.log2(n + 3))
        const available = 2 ** bits - 2
        output.textContent = '/' + (32 - bits) + ' · ' + available + ' usable addresses · ' + (available - n - 1) + ' spare after the gateway and devices.'
      }
    }
    input.addEventListener('input', update)
    update()
    return
  }
}
mount()
