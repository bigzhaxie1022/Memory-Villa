// Silence is a property of the media currently playing, not the panel around it.
const music95=(()=>{
 const button=byId('music95'),track=new Audio()
 if(!gift.music) button.hidden=true
 else {track.preload='auto';track.src=gift.music;track.loop=true;track.volume=0}
 const pref=savePrefix+'-piano'
 const audible=new Set()
 let enabled=true,armed=false,playing=false,failed=false,fade=0,sequence=0
 try{enabled=localStorage.getItem(pref)!=='off'}catch{}
 function sync(){
  const busy=document.hidden||audible.size>0
  const want=!!gift.music&&enabled&&armed&&ready&&!busy
  if(want!==playing){
   playing=want
   const token=++sequence
   cancelAnimationFrame(fade)
   if(!want){track.pause();track.volume=0}
   else track.play().then(()=>{
    if(token!==sequence)return
    const start=performance.now()
    function rise(now){
     if(token!==sequence)return
     const t=Math.min(1,Math.max(0,(now-start)/650))
     track.volume=.33*t*t*(3-2*t)
     if(t<1)fade=requestAnimationFrame(rise)
    }
    fade=requestAnimationFrame(rise)
   }).catch(()=>{
    if(token!==sequence)return
    playing=false;failed=true;enabled=false;sync()
   })
  }
  const label=failed?localText('点击重试','Retry'):!enabled?localText('音乐关','Music off'):busy?localText('已暂停','Paused'):localText('音乐开','Music on')
  button.lastElementChild.textContent=label
  button.setAttribute('aria-pressed',String(enabled))
  button.title=enabled?localText('关闭背景音乐','Turn music off'):localText('开启背景音乐','Turn music on')
 }
 function foreground(key,on){
  if(audible.has(key)===on)return
  if(on)audible.add(key);else audible.delete(key)
  sync()
 }
 function listen(media){
  let started=false
  function update(){
   foreground(media,started&&!media.paused&&!media.ended&&!media.muted&&media.volume>0&&!media.error)
  }
  media.addEventListener('playing',()=>{started=true;update()})
  media.addEventListener('volumechange',update)
  for(const event of ['pause','ended','error','emptied','abort']){
   media.addEventListener(event,()=>{started=false;update()})
  }
 }
 function arm(e){
  if(armed||!ready||(e.target instanceof Node&&button.contains(e.target)))return
  if(e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey))return
  armed=true;sync()
 }
 button.addEventListener('click',()=>{
  armed=true;enabled=!enabled;failed=false
  if(!touring)try{localStorage.setItem(pref,enabled?'on':'off')}catch{}
  sync();walkStage.focus({preventScroll:true})
 })
 window.addEventListener('keydown',arm,true)
 window.addEventListener('pointerdown',arm,true)
 document.addEventListener('visibilitychange',sync)
 byId('game9').addEventListener('click',e=>{
  if(e.target.closest('.amg-retry,.asurf-retry,.amz-retry'))log95.add('retry')
 },true)
 sync()
 return {listen,foreground,sync}
})()

const landing=byId('landing')
let loadFailed=false
function updateGreeting(){
  document.title='Memory Villa · '+gift.title
  byId('total95').previousSibling.data=localText('互动 ','Actions ')
  byId('islandTitle').textContent=gift.title
  landing.querySelector('p').textContent=gift.subtitle
  byId('paper9').setAttribute('aria-label',gift.title)
  if(ready)byId('walk-status').textContent=localText('快速参观不写入故事存档','Quick Tour keeps your story save intact.')
  if(loadFailed)byId('walk-status').textContent=localText('无法载入三维场景。请在支持 WebGL 2 的桌面浏览器中打开。','Scene unavailable. Open this file in a desktop browser with WebGL 2.')
}
updateGreeting()
for(const button of all('[data-language]')){
  button.onclick=()=>{
    locale.set(locale.en?'zh':'en',true)
    locale.apply(gift)
    updateGreeting()
    tourGuide.refresh()
    music95.sync()
    if(ready){
      translateStory()
      draw()
      if(!landing.open)walkStage.focus({preventScroll:true})
    }
  }
}
const storyStart=byId('storyStart'),tourStart=byId('tourStart')
landing.querySelector('.sealMark').style.backgroundImage='url('+prints.pierSeal.toDataURL()+')'
landing.addEventListener('cancel',event=>event.preventDefault())
landing.showModal()
function enterIsland(quick){
  if(!ready||!landing.open)return
  touring=quick
  if(touring){
    // Discard the loaded story snapshot. This visit only exists in memory.
    progress9={mail:true,entry:true,gym:true,library:true}
    tourGuide.enable()
    light91()
  }
  landing.close()
  activateWalkStart(touring?'tourWall':'arrival')
  log95.show()
  if(!touring&&(progress9.mail||progress9.entry||progress9.gym||progress9.library))ui9.reveal('resume')
}
storyStart.onclick=()=>enterIsland(false)
tourStart.onclick=()=>enterIsland(true)

Promise.all([hang9(),load91()]).then(()=>startWalkRenderer(byId("room-canvas"))).then(render => {
  drawScene = render;
  ready = true;
  updateGreeting()
  byId('landingLanguage').disabled=false
  for (const button of all("nav button")) button.disabled = false;
  Object.assign(walker,walkStarts.villa,{yaw:.405,previewAngle:32})
  draw()
  storyStart.disabled=tourStart.disabled=false
  storyStart.focus({preventScroll:true})
  if (gift.previewKtv) {
    enterIsland(true)
    activateWalkStart('tourStage')
    ui9.reveal('rhythm')
  }

}).catch(error => {
  console.error(error);
  loadFailed=true
  byId('landingLanguage').disabled=false
  updateGreeting()
});
