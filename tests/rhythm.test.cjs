// Run with node tests/rhythm.test.cjs. Only numerical impulse fixtures, no files to decode.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const source = fs.readFileSync(path.join(__dirname,'../studio/rhythm.js'),'utf8')
const rhythm = vm.runInThisContext('(() => {'+source+'\nreturn Rhythm})()')
function analyse(times) {
  const channel=new Float32Array(70*rhythm.rate)
  for (const time of times) channel[Math.round(time*rhythm.rate)]=.8
  return rhythm.analyse({numberOfChannels:1,getChannelData:()=>channel})
}
assert.equal(analyse([]).length,0)
for (const step of [.50,.625,.75,.375,.25]) {
  const points = Array.from({length:Math.floor(59/step)},(_,i)=>5.123+i*step)
  const peaks = analyse(points)
  const start = rhythm.bestStart(peaks,70)
  assert.ok(start>=0 && start<=20)
  const notes = rhythm.chart(peaks,start,50,false)
  const easy = rhythm.chart(peaks,start,50,true)
  assert.ok(notes.length>=46 && notes.length<=112)
  assert.ok(easy.length<=notes.length)
  for (const chart of [notes,easy]) chart.forEach(({time,lane},i)=>{
    assert.ok(time>=1 && time<=49.35)
    assert.ok(points.some(p=>Math.abs(p-(time+start))<.025))
    if (i>0) {
      assert.ok(time-chart[i-1].time >= (chart===easy ? .669 : .439))
      assert.notEqual(lane,chart[i-1].lane)
    }
  })
  console.log('interval',step,'normal',notes.length,'easy',easy.length)
}
const sparse=analyse([1,1.5,2,50,50.5,51])
assert.ok(rhythm.chart(sparse,0,60,false).every(n=>n.time<3||n.time>49))

