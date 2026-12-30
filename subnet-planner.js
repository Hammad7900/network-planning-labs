const area = document.querySelector('section')
const key = 'vlsm'
const out=area.querySelector('output')
  const input = area.querySelector('input')
  function update() {
    const q = input.value.trim().toLowerCase()
    const sizes = q.split(',').map(s => s.trim())
    if (sizes.some(s=>!/^\d+$/.test(s) || +s<1 || +s>254)) return 'Use whole team sizes from 1 to 254.'
    let start = 0
    const plan = sizes.map(Number).sort((a,b)=>b-a).map(size => {
      const bits = Math.max(2, Math.ceil(Math.log2(size+2)))
      const cidr = `192.0.2.${start}/${32-bits}`
      start+=2**bits
      return `${size} hosts → ${cidr}`
    })
    return start>256 ? 'The requested groups exceed this /24.' : plan.join('\n')
  
  }
  input.oninput=()=>{out.textContent=update()}
  input.oninput()
