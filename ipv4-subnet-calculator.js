const area = document.querySelector('section')
const key = 'ipv4'
const out=area.querySelector('output')
  const input = area.querySelector('input')
  function update() {
    const q = input.value.trim().toLowerCase()
    if (key === 'ipv4') {
      if (!q || !input.validity.valid) return 'Choose a prefix from 24 to 30.'
      const hosts = 2 ** (32 - Number(q)) - 2
      return `${hosts} usable hosts\n192.0.2.1 – 192.0.2.${hosts}`
    }

  }
  input.oninput=()=>{out.textContent=update()}
  input.oninput()
