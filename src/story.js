// Draw the same photos in 3D and in the full-size reader. Unused frames
// retain the original island illustrations.
const featurePhoto = gift.photos[gift.frameIndex]
const memories92=[
 ...Array.from({length:5},(_,i)=>gift.photos[i]?.image || postcard(i+28).toDataURL()),
 featurePhoto?.image || postcard(33).toDataURL(),
 letterCanvas(gift,gift.deskTitle,gift.deskText).toDataURL(),
 letterCanvas(gift,gift.frameTitle,gift.frameText).toDataURL()
]

let sitting92=null
function interactionLabels(){
 const labels92={birth:localText('展开书桌上的信','Read the letter on the desk'),keepsake:localText('拿起桌上的相框','Pick up the photo frame'),pups:localText('听听玩偶在说什么','Listen to the plush pups'),seat:localText('在拼布椅上坐一会儿','Sit in the patchwork chair'),days:localText('看看我们在一起多久了','See how long we’ve been together')}
 for(let j=0;j<5;j++)labels92['hall'+j]=localText('查看走廊照片','Look at the photo')
 return labels92
}
let labels92=interactionLabels()
const panels92=[
 [.366,5.16,-6.905,Math.PI/2],[2.72,5.041,-7.645,0],[5.48,5.041,-7.645,0],[8.22,5.041,-7.645,0],[10.852,5.041,-7.645,0],
 [6.186,4.211,-4.407,1.07]
]
const photoBuffers92={}
let frames92
async function prepare92(){
 await Promise.all(panels92.map(async(p,i)=>{
   const im=new Image();im.src=memories92[i];await im.decode()
   const a=im.width/im.height
   const h=i===5?Math.min(.224,.35/a):Math.min(.79,.891/a),w=h*a
   const edge=i===5?.012:.039
   p.push(w+edge*2,h+edge*2)
   const ratio=1200/Math.max(p[4],p[5])
   const g=art(Math.round(p[4]*ratio),Math.round(p[5]*ratio),'#fffaf0')
   g.drawImage(im,edge*ratio,edge*ratio,w*ratio,h*ratio)
   prints['memory'+i]=g.canvas
 }))
 frames92=mesh(()=>panels92.forEach(([x,y,z,a,w,h],i)=>detailed(m=>{
   let r=i===5?.014:.035
   m.box(0,0,-r,w+2*r,h+2*r,1.9*r,r*.24,'#65371e',2)
   for(const k of [-1,1]){
     m.box(k*(w+r)/2,0,.003,r,h+2*r,r*.8,r*.16,'#98592e',2)
     m.box(0,k*(h+r)/2,.003,w,r,r*.8,r*.16,'#98592e',2)
     m.box(k*w/2,0,r*.52,r*.19,h,r*.25,0,'#e4b36e')
     m.box(0,k*h/2,r*.52,w,r*.19,r*.25,0,'#e4b36e')
   }
   if(i===5)m.rod([0,0,-.02],[0,-h/2-r,-.095],.008,.008,'#82442a')
 },x,y,z,a)))
}
function near92(){
 const {floor,x,z,yaw}=walker
 function face(a,b,r,k=.42){let d=Math.hypot(a-x,b-z);return d<r&&((a-x)*Math.sin(yaw)-(b-z)*Math.cos(yaw)>d*k||d<.22)}
 if(floor==='upper'){
   if(z< -6.12){
     let score=.58,best
     panels92.slice(0,5).forEach(([a,,b],j)=>{
       let d=Math.hypot(a-x,b-z),v=((a-x)*Math.sin(yaw)-(b-z)*Math.cos(yaw))/d
       if(d<1.74&&v>score){score=v;best='hall'+j}
     })
     return best
   }
   if(x<4.97&&face(3.915,-3.00,2.30,.32))return 'pups'
   if(progress9.library&&x>4.97&&x<10.45&&z<-.13){
     if(face(6.53,-1.18,1.96,.66)&&!(x>7.74&&Math.cos(yaw)<-.87))return 'birth'
     if(face(6.186,-4.407,1.95,.22))return 'keepsake'
   }
 }
 if(floor==='ground'){
  if(face(5.74,4.05,1.79))return 'seat'
  if(x>12&&z<-.93&&face(13.425,-1.01,1.85,.18))return 'days'
 }
}
walkStage.addEventListener('click',e=>{
 if(!ready||walker.floor!=='upper'||!down91||Math.hypot(e.clientX-down91[0],e.clientY-down91[1])>5||byId('paper9').open)return
 const r=walkStage.getBoundingClientRect(),rows=walkRows(r.width/r.height)
 const nx=2*(e.clientX-r.left)/r.width-1,ny=1-2*(e.clientY-r.top)/r.height
 const ray=rows[3].slice(0,3).map((v,i)=>v+[nx,ny].reduce((a,p,j)=>a+p*rows[j][i]/rows[j].slice(0,3).reduce((s,b)=>s+b*b,0),0))
 for(let i=0;i<panels92.length;i++){
  const [x,y,z,a,w,h]=panels92[i],c=Math.cos(a),s=Math.sin(a)
  const t=((x-walker.x)*s+(z-walker.z)*c)/(s*ray[0]+c*ray[2])
  if(t>0&&t<2.4&&Math.abs((walker.x+t*ray[0]-x)*c-(walker.z+t*ray[2]-z)*s)<w/2+.025&&Math.abs(4.98+ray[1]*t-y)<h/2+.025){
    if(i<5&&walker.z< -6.12)ui9.reveal('hall'+i)
    if(i===5&&near92()==='keepsake')ui9.reveal('keepsake')
    return
  }
 }
 if(near92()==='birth'&&ray[1]<0){
   const t=(4.32-4.98)/ray[1]
   if(Math.abs(walker.x+t*ray[0]-6.53)<.30&&Math.abs(walker.z+t*ray[2]+1.18)<.26)ui9.reveal('birth')
 }
})

const storyKey=savePrefix+'-story'
let touring=false
const storyQuestions = {
 entry: AlbumQuizzes['villa-lock'].questions,
 gym: AlbumQuizzes['map-lock'].questions
}

// Local storage can contain old saves, invalid JSON or even a valid JSON primitive.
// Keep only fields that the story understands. The collection filters its own IDs.
function loadStory(){
 let data
 try { data = JSON.parse(localStorage.getItem(storyKey)) } catch { return {} }
 if (!data || typeof data !== 'object' || Array.isArray(data)) return {}

 const progress = {}
 for (const key of ['mail','entry','gym','library','surf','rhythm','hug']){
   if (data[key] === true) progress[key] = true
 }
 for (const [door,questions] of Object.entries(storyQuestions)){
   const key = door + 'Index'
   const index = data[key]
   if (Number.isInteger(index) && index >= 0 && index < questions.length) progress[key] = index
 }
 if (Array.isArray(data.found)) progress.found = data.found
 if (Number.isSafeInteger(data.times) && data.times >= 0) progress.times = data.times
 return progress
}

let progress9 = loadStory()
function saveStory(){
 if (touring) return
 try { localStorage.setItem(storyKey, JSON.stringify(progress9)) } catch {
   // A browser that blocks local storage can still run this visit in memory.
 }
}

function escape9(){return ['entry','gym','library'].every(k=>progress9[k]===true)}
let mailOpen=false
function extra9(){
 const note=near92();if(note)return note
 if(walker.floor!=='ground')return
 const {x,z,yaw}=walker
 const media=near91(x,z,yaw);if(media)return media
 if(z>8.25&&Math.hypot(x-3.327,z-8.953)<1.52&&((3.327-x)*Math.sin(yaw)-(8.953-z)*Math.cos(yaw)>-.13))return 'mail'
 if(z< -8.08&&Math.hypot(x-8.639,z+8.089)<1.82&&Math.cos(yaw)<-.09)return 'meal'
 if(!escape9()&&x>6.35&&x<7.26&&z>8.12&&z<9.59&&Math.sin(yaw)>.48)return 'stairs'
}
function prompt9(id,door){
 if(id==='cuddle95')return localText('比格开心地摇了摇尾巴','The beagle wags its tail.')
 if(id==='pet95')return localText('E　摸摸比格的小脑袋','E　Pet the beagle')
 if(id==='hug94')return progress9.hug?localText('E　再抱一下','E　Hug again'):localText('E　抱一下','E　Hug')
 if(door){
   if(id==='entry'&&!progress9.mail)return localText('E　查看门上的便签','E　Read the note on the door')
   if(progress9[id]!==true&&['entry','gym','library'].includes(id))
    return id==='library'?localText('E　查看七号码头的船票','E　Check the ticket for Pier 7'):id==='entry'?localText('E　试试开门','E　Try the front door'):localText('E　打开健身房的题卡','E　Take the gym quiz')
   return (['entry','gym','library'].includes(id)&&progress9[id]===true&&!door.busy&&door.progress===0?localText('已解锁　','Unlocked　'):'')+doorLabel(door)
 }
 if(labels92[id])return 'E　'+labels92[id]
 const tip=tip91(id);if(tip)return tip
 return ({mail:localText('E　打开信箱','E　Open the mailbox'),meal:localText('E　捡起纸条','E　Pick up the note'),stairs:localText('外梯将在所有区域解锁后开放','Unlock every room to use the outside stairs.'),map:localText('E　看看旅行照片','E　Browse travel photos')})[id]||''
}
const portrait91=new Image()
portrait91.src=featurePhoto?.image || postcard(52).toDataURL()
const monitors91=[[4.814,-7.317,.31],[5.358,-7.403,0],[5.902,-7.317,-.31]]
const screenTitles=()=>[featurePhoto?localText('合影','Our photo'):localText('海湾','The bay'),localText('纪念日','Anniversary'),localText('致谢','Credits')]
let screens91=screenTitles()
function translateStory(){
 labels92=interactionLabels()
 screens91=screenTitles()
 memories92[6]=letterCanvas(gift,gift.deskTitle,gift.deskText).toDataURL()
 memories92[7]=letterCanvas(gift,gift.frameTitle,gift.frameText).toDataURL()
 prints9.forEach((p,i)=>{if(!gift.photos[i])p.name=postcardName(i)})
 light91()
 prints.pub91=sign91()
 prints.duet=songArt()
 harborPrints()
 for(const [name,write] of Object.entries(signWriters))write(prints[name])
}
const signWriters={}
const writers91=[]
function near91(x,z,yaw){
 const faces=(a,b,k)=>((a-x)*Math.sin(yaw)-(b-z)*Math.cos(yaw))>k*Math.hypot(a-x,b-z)
 if(x>3.34&&x<7.32&&z< -2.88&&z> -7.66){
  if(z< -4.94&&faces(5.358,-7.4,.45))return 'pc'
  if(z> -5.78&&faces(3.49,-4.21,.38))return 'rhythm'
 }
 if(x<3.01&&x>-.65&&z<.04&&z> -3.92&&(faces(.79,-1.09,.15)||faces(1,-2.43,.35)))return 'surf'
}
function tip91(id){
 if(id==='pc')return progress9.rhythm?localText('E　查看电脑　·　也可直接点击屏幕','E　Use the computer or click a screen'):localText('E　查看尚未点亮的电脑','E　Inspect the dark screens')
 if(id==='rhythm')return progress9.rhythm?localText('E　再唱一首','E　Sing another song'):localText('E　KTV 节奏挑战','E　Play the rhythm game')
 if(id==='surf')return progress9.surf?localText('E　再去冲浪','E　Surf again'):localText('E　拿起冲浪板','E　Pick up the surfboard')
}
function cover91(i){
 const g=art(960,540,'#112539'),w=960,h=540
 const grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,'#102336');grad.addColorStop(1,'#345563')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 g.fillStyle='#f3daab';g.textAlign='center'
 const title=(t,y,size)=>{g.font=size+'px KaiTi,STKaiti,serif';g.fillText(t,480,y,900)}
 if(!progress9.rhythm){
  g.strokeStyle='#efcf93';g.lineWidth=7;g.beginPath();g.arc(480,211,32,Math.PI,Math.PI*2);g.stroke()
  g.fillRect(430,210,100,79);g.fillStyle='#173343';g.fillRect(474,236,12,32)
  g.fillStyle='#f6deb2';title('KTV',375,46)
 }else if(i===0){
   const scale=Math.min(960/portrait91.width,540/portrait91.height)
   const a=portrait91.width*scale,b=portrait91.height*scale
   g.drawImage(portrait91,(960-a)/2,(540-b)/2,a,b)
 }else if(i===1){
   for(let [x,y,r] of [[215,151,104],[765,152,83],[652,105,48]])for(let j=0;j<28;j++){
     let a=j*Math.PI/14
     line(g,x+.21*r*Math.cos(a),y+.21*r*Math.sin(a),x+r*Math.cos(a),y+r*Math.sin(a),4,j%2?'#ffbaa1':'#ffe6b1')
   }
   title(localText('风铃岛','Windbell Island'),290,106);title(localText('纪念日','Anniversary'),391,68)
 }else{title(localText('致　谢','Credits'),278,106);title(localText('C R E D I T S','M E M O R Y   V I L L A'),367,37)}
 return g.canvas
}
async function load91(){
 await prepare92()
 await portrait91.decode()
 for(let i=0;i<3;i++)prints['pc'+i]=cover91(i)
 prints.pub91=sign91()
}
function light91(){for(let i=0;i<3;i++)writers91[i]?.(prints['pc'+i]=cover91(i))}
// Invert the camera projection and intersect each of the three angled panels.
function pick91(clientX,clientY){
 if(!ready||walker.floor!=='ground'||walker.z> -4.35||walker.x<3.28||walker.x>7.38)return -1
 const r=walkStage.getBoundingClientRect(),rows=walkRows(r.width/r.height)
 const nx=2*(clientX-r.left)/r.width-1,ny=1-2*(clientY-r.top)/r.height
 const ray=rows[3].slice(0,3).map((v,i)=>v+[nx,ny].reduce((sum,p,j)=>sum+p*rows[j][i]/rows[j].slice(0,3).reduce((s,a)=>s+a*a,0),0))
 return monitors91.findIndex(([x,z,a])=>{
  const c=Math.cos(a),s=Math.sin(a),den=s*ray[0]+c*ray[2]
  if(den>=-.02)return false
  const t=((x-walker.x)*s+(z-walker.z)*c)/den
  return t>0&&Math.abs((walker.x+t*ray[0]-x)*c-(walker.z+t*ray[2]-z)*s)<.273&&Math.abs(1.71+ray[1]*t-1.325)<.16
 })
}
let down91
walkStage.addEventListener('pointerdown',e=>{down91=[e.clientX,e.clientY]})
walkStage.addEventListener('pointermove',e=>{if(!e.buttons)walkStage.style.cursor=pick91(e.clientX,e.clientY)>=0?'pointer':''})
walkStage.addEventListener('click',e=>{
 if(!down91||Math.hypot(e.clientX-down91[0],e.clientY-down91[1])>5||byId('paper9').open)return
 const i=pick91(e.clientX,e.clientY)
 if(i>=0)ui9.reveal(progress9.rhythm?'screen'+i:'pc')
})
function sign91(){
 const g=art(1536,320,'#154948')
 g.strokeStyle='#e6b66f';g.lineWidth=5;g.strokeRect(15,15,1506,290)
 g.textAlign='center';g.fillStyle='#fff0c5';g.font='bold 148px KaiTi,STKaiti,serif';g.fillText(localText('风 铃 岛 啤 酒 屋','Windbell Pub'),768,175,1400)
 g.font='bold 48px Georgia';g.fillText('S U R F    &    B R E W',768,252)
 for(const x of [165,1371]){
   dot(g,x,123,57,'#ff9964')
   for(let i=0;i<4;i++){
    g.beginPath();g.moveTo(x-93,163+22*i);g.bezierCurveTo(x-28,122+i*22,x+18,204+i*22,x+93,163+i*22)
    g.strokeStyle='#154948';g.lineWidth=19;g.stroke()
    g.strokeStyle='#b5dfcd';g.lineWidth=8;g.stroke()
   }
 }
 return g.canvas
}

const ui9=(()=>{
 const layer=byId('paper9'),host=byId('paperBody9').attachShadow({mode:'open'})
 host.innerHTML=byId('stationery9').innerHTML
 const stage=host.querySelector('main'),game=byId('game9')
 const paper='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="f"><feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#f)" opacity=".76"/></svg>'
function mascot(id){return '<svg class="mascot" viewBox="0 0 200 144" aria-hidden="true"><use href="#'+id+'"/></svg>'}
const seal='<div class="stamp"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="3" filter="url(#wobble)"><circle cx="80" cy="80" r="76"/><circle cx="80" cy="80" r="69" stroke-width="1.8"/><circle cx="80" cy="80" r="65" stroke-dasharray="1 5" stroke-width="1.4"/><path fill="currentColor" d="M80 23l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/><g fill="currentColor" stroke="none"><ellipse cx="80" cy="90" rx="29" ry="19"/><path id="armInk" d="M57 91Q40 86 39 73C23 65 29 50 40 50L41 60 50 53Q61 66 46 74L60 83Z"/><use href="#armInk" transform="translate(160 0) scale(-1 1)"/><circle cx="71" cy="69" r="4"/><circle cx="90" cy="69" r="4"/></g><path stroke-width="5" stroke-linecap="round" d="M55 91q-14 0-17 7M59 97q-13 4-13 12M67 101q-10 9-9 16M105 91q14 0 17 7M101 97q13 4 13 12M93 101q10 9 9 16"/><path stroke="#ffefcc" stroke-linecap="round" d="M74 88q6 9 13 0"/><path d="M69 125h22"/></svg></div>'
const island='<svg class="postmark" viewBox="0 0 120 99"><g filter="url(#wobble)"><path fill="#d7ae5d" d="M13 72Q59 40 94 72Z"/><path stroke="#835531" stroke-width="5" fill="none" d="M43 69Q43 37 64 22"/><path fill="#658467" d="M64 23Q38 9 18 33Q37 25 58 26Q31 28 31 51Q42 38 61 29Q60 43 78 52L68 29Q85 32 98 48Q97 24 70 23Q82 9 104 17Q83 0 64 23Q63 3 37 5Z"/><g stroke="#64999c" stroke-width="3" fill="none" stroke-linecap="round"><path d="M5 75h30m12 0h52M23 82h43m7 0h38M40 89h37"/></g></g></svg>'
const button=(txt,id)=>'<button class="act" data-id="'+id+'">'+txt+'</button>'
const card=(cls,body)=>'<article class="'+cls+'"><i class="tape"></i><button aria-label="'+localText('收起','Close')+'" class="x" data-id="-1">×</button>'+body+'</article>'
 host.host.style.setProperty('--fiber','url(data:image/svg+xml;base64,'+btoa(paper)+')')
 let item='',handle=null,mode='',photo=0,lastPhoto=0,goAfter=null
 const norm=t=>t.normalize('NFKC').replace(/\s/g,'').toLowerCase()
 const clearAudio=()=>stage.querySelectorAll('audio,video').forEach(a=>a.pause())
 function render(html,f='button.act'){
   clearAudio();stage.innerHTML=html;stage.querySelectorAll('audio,video').forEach(music95.listen)
   const next=stage.querySelector('input')||stage.querySelector('h1')||stage
   if(next===stage||next?.tagName==='H1')next.tabIndex=-1
   if(next)next.focus({preventScroll:true})
 }
 function close(){
   if(!layer.open)return
   cleanup92();if(item==='mail'){progress9.mail=true;saveStory()}
   stopShow91()
   if(handle){handle.dispose();handle=null}
   clearAudio();stage.replaceChildren();game.hidden=true;host.host.hidden=false
   const door=goAfter;goAfter=null;mailOpen=false;item='';mode=''
   layer.close();walkStage.focus({preventScroll:true});draw()
   if(door&&progress9[door.id])operateDoor(door)
   log95.flash()
 }
 function reveal(id){
   if(id==='stairs')return
   stopWalking();walkDrag=null;item=id;mode=id;mailOpen=id==='mail'
   draw();layer.showModal()
   
   if(!['resume','restart'].includes(id)&&!id.startsWith('screen'))log95.add(id)
   if(labels92[id])open92(id)
   else if(id==='mail')render(card('letter',island+'<h1>'+localText('欢迎回家','Welcome home')+'</h1><p>'+escapeText(gift.recipient)+localText('，',',<br>')+escapeText(gift.welcome).replaceAll('\n','<br>')+'</p><div class="signature">—— '+escapeText(gift.sender)+mascot('crab').replace('class="mascot"','')+'</div><div class="foot">'+button(localText('收好','Keep letter'),-1)+'</div>'))
   else if(id==='unread')render(card('quiz','<h1>'+localText('先读一封信吧','A letter awaits')+'</h1><p>'+localText('台阶左边的红信箱里，','Look in the red mailbox')+'<br>'+localText('有一封写给你的信。','to the left of the steps.')+'</p><br>'+button(localText('去看看','Take a look'),-1)))
   else if(id==='surf'||id==='rhythm')play91(id)
   else if(id==='pc')desk91()
   else if(id.startsWith('screen'))watch91(Number(id.slice(-1)))
   else if(id==='meal')render(card('voucher','<div style="flex:1"><h1>'+localText('一顿饭兑换券','Dinner for two')+'</h1><p>'+localText('凭此纸条找','Show this to ')+escapeText(gift.sender)+'<br>'+localText('领取一顿饭','to claim a meal.')+'</p></div><div class="stub">'+seal+'</div>'))
   else if(id==='map')wall()
   else if(id==='library')maze()
   else if(id==='resume')render(card('quiz','<div class="label">'+localText('上次的脚印','Last visit')+'</div><h1>'+localText('接着逛一逛？','Pick up where you left off?')+'</h1><p>'+localText('已解锁的门可以直接打开。','Unlocked doors will stay open to you.')+'<br>'+localText('想重新答题，可以从头开始。','Start over to solve the puzzles again.')+'</p><br>'+button(localText('继续探索','Continue'),'leave')+'　'+button(localText('从头开始','Start over'),'new95')))
   else if(id==='restart')render(card('quiz','<h1>'+localText('重新开始这趟旅行？','Start over?')+'</h1><p>'+localText('重新开始会清空这次故事的所有进度。','This will erase your story progress.')+'<br>'+localText('返回首页可保留进度，切换到快速参观。','To keep it, return to the title screen.')+'</p><br>'+button(localText('继续探索','Continue'),-1)+'　'+button(localText('返回首页','Title screen'),'home')+'　'+button(localText('重新开始','Restart'),'reset')))
   else question()
 }
 // Questions and options are editable text, even when they contain markup.
 const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 function question(){
   mode='quiz'
   const qs=storyQuestions[item],n=progress9[item+'Index']||0,q=qs[n]
   const opts=q.type==='choice'?'<div class="choices">'+q.options.map((x,j)=>'<button data-choice="'+j+'"><i>'+String.fromCharCode(65+j)+'</i>'+escapeText(x)+'</button>').join('')+'</div>':
    '<form>'+(q.audio?'<audio controls preload="auto" src="data:audio/wav;base64,@@bells.wav@@"></audio>':'')+'<input required aria-label="'+localText('答案','Answer')+'" placeholder="'+localText('在这里写下答案','Type your answer')+'" autocomplete="off" maxlength="64"><button type="submit" class="act">'+localText('写好了','Submit')+'</button></form>'
   render(card('quiz','<div class="label">'+(item==='entry'?localText('家门口','Front door'):localText('健身房门口','Gym entrance'))+'　·　'+(n+1)+' / '+qs.length+'</div><h1>'+escapeText(q.q)+'</h1>'+opts),'input,button[data-choice]')
 }
 function answer(v){
   if(mode!=='quiz'||!String(v).trim())return
   log95.add('answer')
   const qs=storyQuestions[item],k=item+'Index',n=progress9[k]||0,q=qs[n]
   if(q.type==='choice'?+v!==q.answer:norm(v)!==norm(q.answer)){
    mode='retry';render(card('feedback no',mascot('fish')+'<h1>'+localText('再想想？','Not quite')+'</h1>'+button(localText('再试一次','Try again'),'again')));return
   }
   if(n+1===qs.length){delete progress9[k];return solved()}
   progress9[k]=n+1;saveStory()
   mode='correct';render(card('feedback',mascot('crab')+'<h1>'+localText('答对啦！','That’s right!')+'</h1>'+button(localText('下一题 →','Next question →'),'again')))
 }
 function solved(){
   progress9[item]=true;saveStory()
   goAfter=openings7.find(d=>d.id===item&&d.progress===0)
   mode='solved'
   render(card('feedback',mascot('crab')+'<h1>'+({entry:localText('欢迎回家！','Welcome home!'),gym:localText('答对啦！','That’s right!'),library:localText('靠岸啦！','Land ahoy!')})[item]+'</h1><p style="font-size:22px;margin:-12px 0 22px">'+({entry:localText('大门已解锁','Front door unlocked'),gym:localText('健身房已解锁','Gym unlocked'),library:(escape9()?localText('书房和外梯都已开放','Study and outside stairs unlocked'):localText('书房已解锁','Study unlocked'))})[item]+'</p>'+button(goAfter?localText('打开门','Open door'):localText('继续探索','Continue'),-1)))
 }
 function maze(){
   mode='maze';host.host.hidden=true;game.hidden=false
   handle=window.AlbumMinigames.open({gameId:'maze',container:game,onPassed(){progress9.library=true;saveStory()},onClose(r){
     handle=null;game.hidden=true;host.host.hidden=false
     if(r.status==='passed')solved();else close()
   }})
   game.tabIndex=-1;game.focus({preventScroll:true})
 }
 let fromDesk91=false,current91=0,frame91=0
 function stopShow91(){cancelAnimationFrame(frame91);frame91=0}
 function play91(id){
   mode='arcade';host.host.hidden=true;game.hidden=false
   const surf=id==='surf',prefix=surf?'asurf':'amg'
   function win(){
    if(progress9[id])return
    progress9[id]=true;saveStory()
    if(!surf)light91()
   }
   handle=window.AlbumMinigames.open({gameId:id,container:game,onWin:win,onClose(r){
    handle=null;game.hidden=true;host.host.hidden=false
    if(r.status!=='passed'){close();return}
    win();mode='award'
    render(card('voucher','<div style="flex:1"><h1>'+(surf?localText('冰啤酒一杯','One cold beer'):localText('三块屏幕亮了','Lights on!'))+'</h1><p>'+(surf?localText('给乘风破浪的你，','Here’s to riding the waves.')+'<br>'+localText('干杯！','Cheers!'):localText('去电脑桌前看看，','Head to the computer desk.')+'<br>'+localText('每块屏幕都藏着惊喜。','Each screen hides a surprise.'))+'</p>'+button(surf?localText('去吧台看看','Visit the bar'):localText('回到影音室','Back to karaoke'),'leave')+'</div><div class="stub">'+seal+'</div>'))
   }})
   const quit=document.createElement('button')
   quit.className=prefix+'-btn ghost';quit.textContent=surf?localText('回到吧台','Back to the bar'):localText('回到影音室','Back to karaoke')
   game.querySelector('.'+prefix+'-actions').prepend(quit)
   quit.onclick=close;game.tabIndex=-1;game.focus({preventScroll:true})
 }
 function desk91(){
   stopShow91();mode='desk';fromDesk91=true
   if(!progress9.rhythm){render(card('quiz','<h1>'+localText('屏幕还没亮','The screens are dark')+'</h1><p>'+localText('去沙发对面的 KTV 屏幕，','Face the karaoke screen across from the sofa.')+'<br>'+localText('完成一首歌的节奏挑战吧。','Beat the rhythm game to turn them on.')+'</p><br>'+button(localText('知道了','Got it'),'leave')));return}
   render('<div class="desk91">'+screens91.map((t,i)=>'<button data-id="show'+i+'"><span>'+(i+1)+'　'+t+'</span></button>').join('')+'</div><div class="tools">'+button(localText('回到房间','Back to room'),'leave')+'</div>','[data-id="show1"]')
   stage.querySelectorAll('.desk91 button').forEach((b,i)=>b.prepend(prints['pc'+i]))
 }
 function watch91(i){
   if(!progress9.rhythm)return desk91()
   log95.add('screen'+i)
   if(item!=='pc')fromDesk91=false
   mode='screen';current91=i;stopShow91()
   let content=['<img alt="'+localText('我们的海湾','Our bay')+'" src="'+portrait91.src+'">',
    '<canvas class="love91" aria-label="'+localText('风铃岛纪念日烟花','Anniversary fireworks')+'" width="1440" height="810"></canvas>',
    '<div class="film91"><div><h2>'+localText('致　谢','Credits')+'</h2><small>'+localText('设　计','Design')+'</small>'+escapeText(gift.sender)+'<small>'+localText('旅　伴','Travel companions')+'</small>'+escapeText(gift.recipient)+'　'+escapeText(gift.sender)+'<small>'+localText('执　行','Made with')+'</small>Memory Villa<p>♡</p></div></div>'][i]
   render('<section aria-label="'+screens91[i]+'" class="watch91">'+content+'</section><div class="tools">'+(i?button(localText('重新播放','Replay'),'replay'):'')+(fromDesk91?button(localText('返回电脑桌','Back to desk'),'desk'):'')+button(localText('回到房间','Back to room'),'leave')+'</div>','[data-id="leave"]')
   if(i===1){fireworks91(stage.querySelector('canvas'))}

 }

 function fireworks91(canvas){
   const g=canvas.getContext('2d',{alpha:false}),rnd=seed(4317)
   const sky=art(1440,810,'#060f24')
   const grad=sky.createLinearGradient(0,0,0,810)
   ;['#040a20','#182448','#66465a','#142544','#060e1b'].forEach((v,i)=>grad.addColorStop([0,.47,.779,.78,1][i],v))
   sky.fillStyle=grad;sky.fillRect(0,0,1440,810)
   for(let i=0;i<670;i++)dot(sky,rnd()*1440,rnd()*610,rnd()*1.3,'#ffedcb88')
   for(let k=0;k<2;k++){
    sky.beginPath();sky.moveTo(0,637)
    for(let x=0;x<=1440;x+=3.5)sky.lineTo(x,584+24*k+19*Math.sin(x*.008+k)+9*Math.cos(x*.021+k)+6*Math.sin(x*.047)+2*rnd())
    sky.lineTo(1440,637);sky.fillStyle=k?'#0a1224':'#26314c';sky.fill()
   }
   for(let n=0;n<72;n++){let x=rnd()*1440;dot(sky,x,632-rnd()*5,.6+rnd()*1.6,'#ffc478');for(let k=0;k<7;k++)line(sky,x-3,639+k*4,x+rnd()*7,639+k*4,1,'#f3ad5c42')}
   for(let i=0;i<1200;i++){let x=rnd()*1440,y=639+rnd()*175;line(sky,x,y,x+3+rnd()*33,y,1,'#d0d9ff13')}
   // Rasterize glyphs only to sample destinations. Every visible stroke consists of falling sparks.
   const mask=art(1440,810,'#000')
   mask.fillStyle='#fff';mask.textAlign='center'
   mask.font='bold 166px SimSun,"Songti SC",serif';mask.fillText(localText('风铃岛纪念日','Anniversary'),720,328,1020)
   mask.font='italic 74px Georgia,serif';mask.fillText('Our island, our story',720,462)
   const pixels=mask.getImageData(0,0,1440,810).data,stars=[]
   for(let y=148;y<510;y+=3.5)for(let x=180;x<1260;x+=3.5)if(pixels[(Math.floor(y)*1440+Math.floor(x))*4]>85){
     let j=Math.max(0,Math.min(5,Math.floor((x-222)/166)))
     stars.push([x+rnd()*1.6,y+rnd()*1.6,j,rnd(),rnd()-.5])
   }
   const palette=['#ffc879','#ff8d99','#9ddefe','#fff3ba','#caacff']
   function glow(c){
     const z=art(48,48,'#000');let r=z.createRadialGradient(24,24,0,24,24,24)
     r.addColorStop(0,'#fff9ed');r.addColorStop(.12,c);r.addColorStop(.37,c+'50');r.addColorStop(1,c+'00')
     z.fillStyle=r;z.fillRect(0,0,48,48);return z.canvas
   }
   const lamps=palette.map(glow)
   const sparks=(n,x,y,r,a=1)=>{g.globalAlpha=Math.max(0,Math.min(a,1));g.drawImage(lamps[n],x-r,y-r,r*2,r*2)}
   const shells=Array.from({length:9},(_,i)=>({x:i===0?720:i%2?108+rnd()*120:1210+rnd()*140,y:i===0?270:90+360*rnd(),t:i===0?.78:i*.98+.45,n:[0,2,1,3,4,0,2,1,3][i],p:Array.from({length:155},(_,j)=>{
    let a=j*2.4,v=(i?151:321)*(.32+.68*Math.sqrt(rnd()))
    return [v*Math.cos(a),v*Math.sin(a),1.14+rnd()*.68]
   })}))
   const start=performance.now()
   function tick(t){
    let sec=((t-start)*.001)%10
    g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(sky.canvas,0,0)
    g.globalCompositeOperation='lighter'
    for(let {x,y,t:b,n,p} of shells){
     let h=sec-b;if(h<-.73||h>1.9)continue
     if(h<0){for(let j=0;j<20;j++)sparks(n,x+Math.sin(j+sec*26)*1.5,y+(636-y)*((-h+j*.005)/.73)**1.55,9-j*.36,1-j/20);continue}
     sparks(n,x,y,135,Math.exp(-6*h))
     const f=a=>1.31*(1-Math.exp(-1.62*a))
     for(let [vx,vy,l] of p){
       if(h>l)continue
       const tail=Math.max(0,h-.109)
       const u=x+f(h)*vx,w=y+f(h)*vy+82*h*h
       g.globalAlpha=.62*(1-h/l)
       g.strokeStyle=palette[n];g.lineWidth=1.35;g.beginPath()
       g.moveTo(x+f(tail)*vx,y+f(tail)*vy+82*tail*tail)
       g.lineTo(u,w);g.stroke()
       for(let k=0;k<4;k++){
         const a=Math.max(0,h-k*.018)
         sparks(n,x+f(a)*vx,y+f(a)*vy+82*a*a,6.5-k,(1-h/l)*(1-k*.23))
       }
     }
     for(let j=0;j<34;j++)sparks(n,x+Math.sin(j*13+sec*4)*(5+j*.99),642+j*4.8,6+2*Math.sin(sec*4+j),.28*(1-h/1.9))
    }
    for(const [x,y,j,v,d] of stars){
     let h=sec-1.39-j*.135-v*.23-(y>360?.94:0)
     if(h<=0)continue
     const p=1-(1-Math.min(1,h/1.37))**3,fall=Math.max(0,sec-7.07-v*1.19)
     const px=(305+j*166)*(1-p)+x*p+fall*d*68,py=349*(1-p)+y*p-73*p*(1-p)+fall*fall*90
     sparks(y>360?2:v<.28?3:0,px,py,4.48+d*2,Math.min(1,h*1.8)*(.75+.25*Math.sin(t*.009+v*32))*Math.max(0,1-fall*.83))
    }
    g.globalAlpha=1;frame91=requestAnimationFrame(tick)
   }
   frame91=requestAnimationFrame(tick)
 }

 function cleanup92(){
   observer93?.disconnect();observer93=null
   if(sitting92){Object.assign(walker,sitting92);sitting92=null;layer.classList.remove('rest92')}
 }
 let zoom92,observer93

 function open92(id){
   if(id.startsWith('hall'))return view92(+id.slice(4))
   if(id==='birth')return view92(6)
   if(id==='keepsake')return framePhoto92()
   if(id==='seat'){
     sitting92={...walker};Object.assign(walker,{x:5.75,z:4.13,yaw:-1.91,pitch:-.10})
     layer.classList.add('rest92');draw()
     render('<div class="seat92"><span>'+localText('好想去冲浪','I could go for a surf.')+'</span>'+button(localText('起身','Stand up'),'leave')+'</div>')

   }
   if(id==='days'){
     const [year,month,day]=gift.date.split('-').map(Number)
     const days=Math.floor((Date.now()+8*3600000-Date.UTC(year,month-1,day))/86400000)+1
     const dayLabel=locale.en
       ? (days>0?'Day '+days+' together':(1-days)+(days===0?' day':' days')+' until our anniversary')
       : (days>0?'我们在一起的第 '+days+' 天':'距离纪念日还有 '+(1-days)+' 天')
     const dateLabel=locale.en?gift.date:year+' 年 '+month+' 月 '+day+' 日'
     render(card('quiz','<div class="label">'+dateLabel+' · '+(gift.saveId?localText('我们的纪念日','Our anniversary'):localText('初遇风铃岛','Our first visit'))+'</div><h1>'+dayLabel+'</h1>'+mascot('crab')+button(localText('收好','Close'),'leave')))
   }
   if(id==='pups')render(card('quiz','<p>'+localText('比格小声问','One pup whispers')+'</p><h1>'+localText('你还爱我吗？','Do you still love me?')+'</h1>'+button(localText('听听另一只的回答','Hear the other pup'),'reply92')))

 }
 function framePhoto92(){
   observer93?.disconnect()
   mode='frame'
   render('<img class="fullphoto" alt="'+localText('风铃岛','Windbell Island')+'" src="'+memories92[5]+'"><div class="tools">'+button(localText('放大照片','Zoom in'),'magnify92')+button(localText('翻到背面','Turn it over'),'turn92')+button(localText('放回桌上','Put it back'),'leave')+'</div>','[data-id="turn92"]')
 }
 function view92(i){
   mode=i===7||i===5?'reverse':'letter92'
   render('<div class="reader92"><img draggable="false" alt="'+(i===7?localText('相框背面的信','Letter behind the photo'):i===6?localText('书桌上的信','Desk letter'):i===5?localText('风铃岛','Windbell Island'):localText('走廊照片','Hallway photo'))+'" src="'+memories92[i]+'"></div><div class="tools">'+(i===7?button(localText('左转 90°','Left 90°'),'ccw93')+button(localText('右转 90°','Right 90°'),'cw93'):'')+button('−','smaller92')+button(localText('适应窗口','Fit'),'fit92')+button('＋','bigger92')+(mode==='reverse'?button(localText('回到相框','Back to frame'),'front92'):'')+button(localText('收起','Close'),'leave')+'</div>','[data-id="leave"]')
   const box=stage.querySelector('.reader92'),im=box.firstChild
   let z=1,x=0,y=0,p=null,deg=0
   function place(){
     const side=deg%180!==0,W=side?im.offsetHeight:im.offsetWidth,H=side?im.offsetWidth:im.offsetHeight
     const fit=Math.min(box.clientWidth/Math.max(1,W),box.clientHeight/Math.max(1,H))
     const a=Math.max(0,(W*fit*z-box.clientWidth)/2),b=Math.max(0,(H*fit*z-box.clientHeight)/2)
     x=Math.max(-a,Math.min(a,x));y=Math.max(-b,Math.min(b,y))
     im.style.transform='translate('+x+'px,'+y+'px) rotate('+deg+'deg) scale('+fit+') scale('+z+')'
     box.style.cursor=z===1?'zoom-in':'grab'
   }
   observer93?.disconnect();observer93=new ResizeObserver(place);observer93.observe(box)
   zoom92=(fact,u=0,v=0)=>{
     if(typeof fact==='string'){
       deg=fact==='fit92'?0:(deg+(fact==='ccw93'?-90:90))%360
       z=1;x=y=0;place();return
     }
     const nz=Math.min(9,Math.max(1,z*fact))
     x=u+(x-u)*nz/z;y=v+(y-v)*nz/z;z=nz;place()
   }
   function zoomAt(e,f){
     const r=box.getBoundingClientRect()
     zoom92(f,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
   }
   box.onwheel=e=>{e.preventDefault();zoomAt(e,e.deltaY<0?1.23:1/1.23)}
   box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);p=[e.clientX,e.clientY,x,y]}
   box.onpointermove=e=>{if(!p)return;x=p[2]+e.clientX-p[0];y=p[3]+e.clientY-p[1];place()}
   box.onpointerup=e=>{if(p&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<4)zoomAt(e,z===1?2.4:0);p=null}
   box.onpointercancel=()=>p=null
   im.onload=place;place()
 }
 function control92(id){
   if(id==='reply92'||id==='magnify92')log95.add(id)
   if(id==='turn92'){log95.add('reverse');view92(7)}
   else if(id==='magnify92')view92(5)
   else if(id==='front92')framePhoto92()
   else if(id==='reply92')render(card('quiz','<p>'+localText('另一只凑近了说','The other leans in')+'</p><h1>'+localText('一直爱。','Always.')+'</h1>'+button(localText('抱抱它们','Hug them both'),'leave')))
   else if(['ccw93','cw93','fit92'].includes(id))zoom92(id)
   else if(['smaller92','bigger92'].includes(id))zoom92(id==='smaller92'?.72:1.45)
   else return false
   return true
 }
 function key92(e){
   const keys={'+':'bigger92','=':'bigger92','-':'smaller92','0':'fit92'}
   if(!keys[e.key]||e.ctrlKey)return false
   e.preventDefault();return control92(keys[e.key])
 }

 function wall(){
   mode='wall'
   render('<div class="board" aria-label="'+localText('旅行照片墙','Travel wall')+'"></div><div class="tools">'+button(localText('回到房间','Back to room'),-1)+'</div>', '.tools button')
   const board=stage.querySelector('.board')
   board.append(prints.journey);prints.journey.hidden=false
   cards9.forEach(({x,y,w,h,a},i)=>{
     const b=document.createElement('button');b.dataset.photo=i
     b.setAttribute('aria-label',prints9[i].name+' · '+(i+1))
     b.style.cssText='left:'+x/24+'%;top:'+y/13.52+'%;width:'+(w+24)/24+'%;height:'+(h+24)/13.52+'%;transform:translate(-50%,-50%) rotate('+a+'rad)'
     board.append(b)
   })
   board.tabIndex=-1;board.focus({preventScroll:true})
 }
 function enlarge(i){
   mode='photo';photo=(i+prints9.length)%prints9.length;lastPhoto=photo
   log95.add('photo'+photo)
   const p=prints9[photo]
   render('<img class="fullphoto" src="'+p.image+'" alt="'+escapeText(p.name).replaceAll('"','&quot;')+'" ><div class="tools">'+button(localText('上一张','Previous'),'prev')+'<span>'+escapeText(p.name)+'　'+(photo+1)+' / '+prints9.length+'</span>'+button(localText('下一张','Next'),'next')+button(localText('返回照片墙','Back to wall'),'wall')+'</div>','[data-id="wall"]')
 }
 function back(){
  if(mode==='reverse'){framePhoto92();return}
  if(mode==='screen'&&fromDesk91){desk91();return}
  if(mode==='photo')wall()
  else if(mode==='maze'&&game.querySelector('.amz-verdict[data-passed="true"]'))game.querySelector('.amz-return').click()
  else close()
 }
 host.addEventListener('submit',e=>{e.preventDefault();answer(host.querySelector('input').value)})
 host.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b){if(e.target===stage)back();return}
  if(b.form && b.type==='submit')return
  const {choice,id,photo:p}=b.dataset
  if(control92(id))return
  if(choice!=null)return answer(choice)
  if(p!=null)return enlarge(+p)
  if(id&&id.startsWith('show'))return watch91(+id.slice(-1))
  if(id==='desk')return desk91()
  if(id==='replay')return watch91(current91)
  if(id==='leave')return close()
  if(id==='again')return question()
  if(id==='new95'){close();reveal('restart');return}
  if(id==='home'){location.reload();return}
  if(id==='reset'){
    for(let k of Object.keys(progress9))delete progress9[k]
    saveStory();location.reload();return
  }
  if(id==='prev'||id==='next')return enlarge(photo+(id==='prev'?-1:1))
  back()
 })
 layer.addEventListener('cancel',e=>{e.preventDefault();back()})
 layer.addEventListener('keydown',e=>{
   if(e.isComposing||e.repeat)return
   if(['reverse','letter92'].includes(mode)&&key92(e))return
   if(mode==='desk'&&/^[123]$/.test(e.key)){e.preventDefault();watch91(+e.key-1);return}
   if(mode==='photo'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();enlarge(photo+(e.key==='ArrowRight'?1:-1))}
   if(mode==='quiz'&&!host.querySelector('input')&&/^[1-4]$/.test(e.key))answer(+e.key-1)
 })
 byId('restart9').onclick=()=>touring?tourGuide.open():reveal('restart')
 return {reveal,host}
})()

// Each visit to a scene object counts once. Only distinct discoveries fill the bar.
const log95=(()=>{
 const ids=new Set(['mail','entry','gym','library','surf','rhythm','meal','seat','days','pups',
  'keepsake','reverse','birth','dog','hug',...Array.from({length:3},(_,i)=>'screen'+i),
  ...Array.from({length:5},(_,i)=>'hall'+i),...prints9.map((_,i)=>'photo'+i)])
 const stamps=new Set((Array.isArray(progress9.found)?progress9.found:[]).filter(k=>ids.has(k)))
 const bar=byId('collect95'),track=bar.querySelector('.trail95')
 let count=Math.max(stamps.size,Number.isSafeInteger(progress9.times)?progress9.times:0),pending=false
 function paint(){
  byId('found95').textContent=stamps.size+' / '+ids.size
  byId('total95').textContent=count
  track.setAttribute('aria-valuemax',ids.size)
  track.setAttribute('aria-valuenow',stamps.size)
  track.firstElementChild.style.width=(100*stamps.size/ids.size)+'%'
  bar.classList.toggle('done',stamps.size===ids.size)
 }
 function flash(){
  if(!pending||byId('paper9').open||cast94.playing)return
  pending=false
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    byId('crab95').animate([{transform:'none'},{transform:'translateY(-7px) rotate(-10deg)'},{transform:'rotate(7deg)'},{transform:'none'}],{duration:520})
 }
 function add(id){
  count++
  if(ids.has(id)&&!stamps.has(id)){stamps.add(id);pending=true}
  progress9.times=count;progress9.found=[...stamps];saveStory();paint()
 }
 paint()
 return {add,flash,show(){
   if(touring){stamps.clear();count=0;pending=false;paint()}
   bar.hidden=false
 }}
})()
