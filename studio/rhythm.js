// The editor decodes to 12 kHz. One analysis frame is 10 ms.
// Measure new energy in each band, rather than picking the loudest samples.
const Rhythm = (() => {
  const rate = 12000, hop = 120, size = 512
  function analyse(buffer) {
    const left = buffer.getChannelData(0)
    const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left
    const count = Math.floor(left.length / hop)
    const flux = new Float32Array(count)
    const window = new Float32Array(size), reverse = new Uint16Array(size)
    const re = new Float32Array(size), im = new Float32Array(size)
    const cos = new Float32Array(size/2), sin = new Float32Array(size/2)
    let prev = new Float32Array(size/2), mag = new Float32Array(size/2)
    for (let i=0; i<size; i++) {
      const angle = 2*Math.PI*i/size
      window[i] = .5 - .5*Math.cos(angle)
      reverse[i] = (reverse[i>>1]>>1) | ((i&1) * size/2)
      if (i<size/2) { cos[i]=Math.cos(angle); sin[i]=-Math.sin(angle) }
    }
    for (let frame=0; frame<count; frame++) {
      const start = frame*hop - size/2
      for (let i=0; i<size; i++) {
        const n = start+i
        re[reverse[i]] = n<0 || n>=left.length ? 0 : window[i]*(left[n]+right[n])*.5
      }
      im.fill(0)
      for (let half=1; half<size; half*=2) {
        const step = size/(2*half)
        for (let base=0; base<size; base+=2*half) {
          for (let j=0; j<half; j++) {
            const a=base+j, b=a+half, k=j*step
            const x=re[b]*cos[k]-im[b]*sin[k], y=re[b]*sin[k]+im[b]*cos[k]
            re[b]=re[a]-x; im[b]=im[a]-y
            re[a]+=x; im[a]+=y
          }
        }
      }
      let sum = 0
      for (let i=1; i<mag.length-1; i++) {
        mag[i] = Math.log1p(6*Math.sqrt(re[i]*re[i]+im[i]*im[i]))
        // A small pitch slide in a sustained vocal is not a fresh beat.
        const change = mag[i]-Math.max(prev[i],prev[i-1],prev[i+1])
        sum += Math.max(0,change)*(i<10 ? 3 : 1)
      }
      flux[frame] = sum
      const temp=prev; prev=mag; mag=temp
    }
    return detect(flux)
  }

  function detect(flux) {
    const total = new Float64Array(flux.length+1)
    let strongest=0
    for (let i=0; i<flux.length; i++) {
      total[i+1]=total[i]+flux[i]
      strongest=Math.max(strongest,flux[i])
    }
    const peaks=[]
    for (let i=1; i<flux.length-1; i++) {
      const f=flux[i]
      if (f<Math.max(.15,strongest*.018) || f<flux[i-1] || f<=flux[i+1]) continue
      const l=Math.max(0,i-40), r=Math.min(flux.length,i+41)
      const mean=(total[r]-total[l])/(r-l)
      if (f<mean*1.4) continue
      const strength=Math.min(3, f/(mean+strongest*.025)) * Math.sqrt(f/strongest)
      peaks.push({at:i+1, strength})
    }
    return peaks
  }

  // Vote for a pulse using pairs of nearby attacks. Tempo only biases the
  // selection: every arrow remains attached to an actual onset in the file.
  function pulse(peaks) {
    const votes = new Float32Array(305)
    for (let i=0; i<peaks.length; i++) {
      for (let j=i+1; j<peaks.length; j++) {
        const dt = peaks[j].at-peaks[i].at
        if (dt>300) break
        if (dt<30) continue
        const w=peaks[i].strength*peaks[j].strength
        for (let k=-3;k<=3;k++) votes[dt+k]+=w*(4-Math.abs(k))
      }
    }
    let best=0, period=60
    for (let lag=32;lag<=100;lag++) {
      const score=(votes[lag]+.65*votes[lag*2]+.35*votes[lag*3])*(lag<40 || lag>85 ? .9 : 1)
      if (score>best) { best=score; period=lag }
    }
    return period
  }

  function bestStart(peaks,duration) {
    if (duration<=60) return 0
    let best=0, start=0, sum=0, left=0, right=0
    for (let second=0; second<=duration-50; second++) {
      while (right<peaks.length && peaks[right].at<(second+49)*100) sum+=peaks[right++].strength
      while (left<right && peaks[left].at<(second+1)*100) sum-=peaks[left++].strength
      if (sum>best) { best=sum; start=second }
    }
    return start
  }

  function chart(peaks,start,length,easy,gap=easy ? 67 : 44) {
    const region = peaks.filter(p=>p.at >= start*100+100 && p.at <= (start+length)*100-65)
    const period=pulse(region)
    // The built-in piano challenge uses a narrower gap for quick passages.
    const chosen=[]
    // Keep the strongest consistent path in each phrase, leaving silence empty.
    let best=-1
    for (const peak of region) {
      const {at,strength}=peak
      const weight=strength-.20
      let score=weight, parent=-1
      for (let j=chosen.length-1;j>=0;j--) {
        const dt=at-chosen[j].at
        if (dt<gap) continue
        // Beyond two seconds any earlier phrase is equally eligible.
        const candidate=dt>200 ? chosen[j].best : j
        const beats=dt/period
        const regular=Math.abs(beats-Math.round(beats))
        const bonus=dt>200 ? 0 : .52*Math.exp(-100*regular*regular)
        const value=chosen[candidate].score+weight+bonus
        if (value>score) { score=value; parent=candidate }
        if (dt>200) break
      }
      if (score<=0) continue
      if (best<0 || score>chosen[best].score) best=chosen.length
      chosen.push({at,score,parent,best})
    }
    const times=[]
    for (let j=best; j>=0; j=chosen[j].parent) times.push(chosen[j].at-start*100)
    const pattern=['left','down','right','up','right','down','left','up','down','right','left','down','up','left','right','up']
    return times.reverse().map((at,i)=>({time:at/100,lane:pattern[i%pattern.length]}))
  }
  return {rate,analyse,chart,bestStart}
})()
