// Optional developer tool. Normal builds read the checked-in JSON.
// From the project root: node tools/piano-chart.cjs
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const {execFileSync} = require('node:child_process')
const root = path.join(__dirname,'..')
const source = fs.readFileSync(path.join(root,'studio/rhythm.js'),'utf8')
const Rhythm = vm.runInNewContext(source+'\nRhythm')

// Work in centiseconds, the same units as the spectral onset detector.
function pianoChart(samples) {
  const peaks = Rhythm.analyse({numberOfChannels:1,getChannelData:()=>samples})
  const hop = Rhythm.rate / 100
  const energy = [0]
  for(let i=0; i+hop<=samples.length; i+=hop){
    let power=0
    for(let j=0; j<hop; j++) power+=samples[i+j]**2
    energy.push(energy.at(-1)+power/hop)
  }
  const db = (a,b) => 10*Math.log10(1e-12+(energy[b]-energy[a])/(b-a))

  // Leave three seconds for the count-in. Prefer a rest after a strong
  // phrase with a decaying tail, just before the next clear attack.
  const limit = Math.min(5700,energy.length-1)
  const attacks = peaks.filter(p=>p.strength>.29)
  let end=limit, best=-Infinity
  for(let i=1; i<attacks.length; i++){
    const cut=attacks[i].at-9, gap=attacks[i].at-attacks[i-1].at
    if(cut<4200 || cut>limit || gap<55) continue
    const drop=db(cut-165,cut-63)-db(cut-21,cut)
    const score=drop + Math.min(gap,140)/20 + (cut-4200)/500
    if(score>best){end=cut;best=score}
  }

  // Use the picked attacks directly. A sustained note replaces lighter
  // taps in its span. Always leave at least 170 ms to release the key.
  const taps=Rhythm.chart(peaks,0,end/100,false,33)
  const weights=new Map(peaks.map(p=>[p.at,p.strength]))
  const times=taps.map(n=>Math.round(n.time*100))
  const notes=[]
  const holds={left:0,right:0,up:0,down:0}
  let lastHold=0
  for(let i=0; i<times.length; i++){
    const at=times[i]
    const note={time:at/100,lane:taps[notes.length].lane}
    const closing=end-at<=180
    const sustained=db(at+35,at+57)>db(at,at+18)-13
    if(sustained && (closing || at-lastHold>=325 && weights.get(at)>.98)){
      let j=i+1
      // Let strong attacks stand on their own, except in the closing chord.
      while(j<times.length && (closing || (times[j]-at<76 && weights.get(times[j])<weights.get(at)*.83))) j++
      const until=Math.min((times[j]??end)-17,end-53,at+125)
      if(until-at>=62){
        // Spread the longer gestures across the four keys. Do not reuse
        // either neighbour, even when a lighter tap has been absorbed.
        const lanes=Object.keys(holds).filter(l=>l!==notes.at(-1)?.lane && l!==taps[notes.length+1]?.lane)
        note.lane=lanes.sort((a,b)=>holds[a]-holds[b])[0]
        holds[note.lane]++
        note.dur=(until-at)/100
        lastHold=at
        i=j-1
      }
    }
    notes.push(note)
  }
  return {length:end/100,fade:.5,notes}
}

function generate(){
  const raw=execFileSync('ffmpeg',['-loglevel','error','-nostdin','-i',path.join(root,'assets/piano.mp3'),
    '-t','60','-ac','1','-ar',String(Rhythm.rate),'-f','f32le','pipe:1'],{maxBuffer:4000000})
  return pianoChart(new Float32Array(raw.buffer,raw.byteOffset,raw.byteLength/4))
}
if(require.main===module) console.log(JSON.stringify(generate(),null,2))
module.exports={pianoChart,generate}
