// The visitor guide uses the same x / z axes as walking. The entrance faces down.
const routeMap=byId('routeMap')
const tourGuide=(()=>{
  const plan=byId('guidePlan'),places=byId('places'),levels=routeMap.querySelector('.levels')
  const button=byId('restart9')
  Object.assign(walkStarts,{
    tourWall:{...walkStarts.journey,x:8.23},
    tourYard:{...walkStarts.gardenPath,x:15.15,z:-.18,yaw:.08},
    tourPC:{floor:'ground',x:4.8,z:-6.05,yaw:.4,pitch:-.18},
    tourStage:{...walkStarts.karaoke,x:5.93,z:-5.35},
    tourReading:{...walkStarts.reading,z:-3.27,yaw:-.94},
    tourStudy:{...walkStarts.study,x:7.16,z:-2.81,yaw:-2.56,pitch:-.22},
    tourMail:{floor:'ground',x:3.36,z:10.13,yaw:0,pitch:-.26},
    tourHall:{floor:'upper',x:5.32,z:-6.66,yaw:.12,pitch:.08},
    tourRear:{floor:'ground',x:8.65,z:-9.23,yaw:Math.PI,pitch:-.16},
    tourDeck:{floor:'upper',x:8.55,z:2.35,yaw:-2.02,pitch:-.17},
    tourGym:{floor:'ground',x:9.5,z:-2.08,yaw:0,pitch:-.13}
  })

  // Each clickable region is a union of rooms or parts of an open-plan room.
  // Coordinates in metres; label centres are in the drawing's viewBox.
  const apricot='#f1c5a4', sage='#bcd7bc', aqua='#aed7d8', rose='#eab5ad',
        blue='#bcd2e6', lilac='#d3c9de', honey='#f2d79d'
  function place(stop,name,detail,color,x,y,...boxes){return {stop,name,detail,color,x,y,boxes}}
  const makeFloors = () => ({
    ground:{
      title:localText('一楼','Ground'),scale:[40,225,35,25],draw:groundPlan,
      rooms:[
        place('living',localText('客厅','Lounge'),localText('壁炉与拼布椅','Fireplace and patchwork chair'),apricot,272,362,[3.02,3,10.25,8.1]),
        place('kitchen',localText('开放餐厨','Kitchen'),localText('餐桌与厨房','Dinner for two'),honey,218,239,[3.02,-2.75,7.45,3]),
        place('tourWall',localText('旅行墙','Travel wall'),gift.photos.length?localText('照片与明信片 · 共 20 张','20 photos and postcards'):localText('翻看 20 张明信片','Browse 20 postcards'),sage,349,275,[7.45,-.68,10.25,3]),
        place('tourStage',localText('影音室','Karaoke'),localText('四键节奏挑战','Four-key rhythm game'),rose,224,121,[3.02,-5.56,7.45,-2.75]),
        place('tourPC',localText('电脑区','PC desk'),localText('三块屏幕里的惊喜','Three screens to light up'),lilac,224,66,[3.02,-8,7.45,-5.56]),
        place('tourGym',localText('健身房','Gym'),localText('羽球场与比格时钟','Badminton and a beagle clock'),aqua,389,138,[7.45,-8,14.3,-.68])
      ]
    },
    upper:{
      title:localText('二楼','Upstairs'),scale:[40,225,35,25],draw:upperPlan,
      rooms:[
        place('suite',localText('卧室','Bedroom'),localText('床头的两只玩偶','Two plush pups by the bed'),sage,126,151,[0,-6,4.97,0]),
        place('tourHall',localText('相框走廊','Gallery'),localText('五幅风景画','Five framed memories'),honey,150,50,[0,-8,6.55,-6]),
        place('platform',localText('七号码头','Pier 7'),localText('书房门前的船票','A ticket outside the study'),apricot,349,50,[6.55,-8,10.46,-6]),
        place('tourReading',localText('阅读角','Reading nook'),localText('风铃挂旗与航线地毯','A pennant and a nautical rug'),rose,309,112,[4.97,-6,10.46,-3]),
        place('tourStudy',localText('渡口书房','Study'),localText('桌上的信与相框','A letter and a photo frame'),lilac,309,184,[4.97,-3,10.46,0]),
        place('cycle',localText('楼梯厅','Landing'),localText('骑行与滑雪装备','Cycling and ski gear'),blue,474,162,[10.46,-8,14.3,0]),
        place('tourDeck',localText('海景露台','Terrace'),localText('花架下的约定','Meet under the flowers'),aqua,257,304,[3.17,0,10.25,7.966])
      ]
    },
    garden:{
      title:localText('庭院','Garden'),scale:[170,201,23,18],draw:gardenPlan,
      rooms:[
        place('tourMail',localText('门前信箱','Mailbox'),localText('读一封欢迎信','Read your first letter'),rose,286,376,[3.02,8.1,7.24,11.78]),
        place('pool',localText('泳池','Pool'),localText('池台与躺椅','Poolside loungers'),aqua,142,288,[-5.38,.39,3.02,11.78]),
        place('bar',localText('啤酒屋','Pub'),localText('三道冲浪挑战','Three-lane surfing'),honey,149,158,[-5.38,-8,3.02,.39]),
        place('tourRear',localText('屋后花径','Back path'),localText('寻找藏起的兑换券','Find a hidden voucher'),sage,312,41,[-5.38,-9.99,15.83,-8]),
        place('tourYard',localText('侧院','Side yard'),localText('摸摸比格的小脑袋','Pet the beagle'),sage,508,234,[14.3,-8,15.83,-.68],[13.05,-.68,15.83,11.78],[10.25,-.68,13.05,3.46]),
        place('bridge',localText('外楼梯','Stairs'),localText('沿连桥走上露台','Cross the bridge to the terrace'),apricot,453,305,[10.25,3.46,13.05,4.71],[11.84,4.71,13.05,8.1],[7.24,8.1,13.05,9.55]),
        place('arrival',localText('海风步道','Sea walk'),localText('从海边望向别墅','See the villa from the shore'),blue,288,427,[-5.38,11.78,15.83,13.52])
      ]
    }
  })
  let floors = makeFloors()
  const boxPath=([x,z,r,b],[ox,oy,u,v])=>'M'+(ox+x*u)+' '+(oy+z*v)+'H'+(ox+r*u)+'V'+(oy+b*v)+'H'+(ox+x*u)+'Z'
  function currentPlace(){
    const {x,z,floor}=walker
    if(floor==='stair')return {key:stairHeight(x,z)<1.82?'ground':'upper',name:localText('室内楼梯','Stairs')}
    const key=floor==='upper'?'upper':floor==='flight'||courtyard82(x,z)?'garden':'ground'
    const room=floors[key].rooms.find(r=>r.boxes.some(([a,b,c,d])=>x>=a&&z>=b&&x<=c&&z<=d))
    return {key,name:room?.name||byId('walk-room').textContent.split(' · ').pop()}
  }

  // Miniature floor-plan symbols. Draw the furniture below the hit areas.
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const rect=(x,y,w,h,fill,r=2,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`
  const path=(d,stroke,width=2,fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash||'none'}"/>`
  const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const group=(x,y,body,rotate=0)=>`<g transform="translate(${x} ${y}) rotate(${rotate})">${body}</g>`
  const text=(x,y,label,size=16,c='#73583e')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="${c}">${label}</text>`
  const walnut='#795744',oak='#b5845b',pine='#497462',ivory='#fff6d9'
  function shrub(x,y,r=13){
    return group(x,y,disc(2,3,r,'#42694b38')+disc(0,0,r,'#719466')+
      disc(-r*.23,-r*.27,r*.69,'#98b774')+disc(-r*.42,-r*.45,r*.32,'#b9ca86')+
      path('M-3 3l5 -6m-3 3v-4m0 4h5','#55784d',1.3))
  }
  function seating(x,y,rotation=0,fabric='#b85f4e'){
    return group(x,y,rect(-43,-14,86,31,fabric,6,walnut)+
      repeat(3,i=>rect(-34+i*23,-10,22,19,'#fff3d85e',4,'#72432980'))+
      rect(-41,8,82,7,fabric,3,walnut)+rect(-29,0,12,10,ivory,2)+rect(15,-1,11,11,'#e2ac60',2),rotation)
  }
  function table(x,y){
    return group(x,y,repeat(4,i=>rect(i%2?5:-22,i<2?-22:6,17,16,oak,5,walnut))+
      rect(-30,-13,60,26,'#d5a572',5,walnut)+rect(-6,-13,12,26,'#e9d1a0')+
      disc(-16,-1,7,ivory)+disc(16,-1,7,ivory)+disc(1,1,5,pine)+disc(0,0,2,'#d97950'))
  }
  function stairs(x,y){
    return group(x,y,rect(0,0,72,86,'#edddbd',1,walnut)+rect(3,3,66,18,'#cfb087')+
      repeat(8,i=>path('M2 '+(23+i*8)+'h68','#bca17e',1.4))+
      path('M36 23V85',walnut,3)+path('M17 72V12H54V72m-6 -8l6 8 6 -8',pine,2.5))
  }
  function windows(d){return path(d,ivory,6)+path(d,'#7dafa9',3)}
  function door(x,y,angle=0){
    return group(x,y,path('M0 0V-26',walnut,3)+path('M0 -26Q34 -26 34 0','#936845',1.4,'none','3 3'),angle)
  }
  function compass(x,y){
    return group(x,y,disc(0,0,23,'#fcf7e4')+path('M-22 0A22 22 0 1 1 22 0A22 22 0 1 1 -22 0','#b6945b',1)+
      repeat(4,i=>group(0,0,path('M0 -28L5 0H-5Z','#98784e',1,i?'#dcc58c':'#b74a33')+path('M0 -28V0H-5Z','none',0,'#fff4d9'),90*i))+disc(0,0,4,walnut))
  }
  function link(level,x,y,title){
    return `<g data-level="${level}" transform="translate(${x} ${y})">${rect(-48,-15,96,30,'#fffcf0',14,'#9da78a')+text(0,0,title,16,'#285745')}</g>`
  }
  function groundPlan(){
    return compass(66,57)+
      // Pool and garden glimpsed beyond the building.
      rect(18,232,75,187,'#b6dcda',14,'#81b8b3')+
      repeat(8,i=>path('M30 '+(248+i*22)+'q6 -6 12 0t12 0t12 0t12 0','#ebfff6',2))+
      repeat(2,i=>rect(103,248+i*56,20,43,'#e4c58e',5,oak)+rect(105,251+i*56,16,12,ivory))+
      shrub(78,204,17)+shrub(110,191)+shrub(108,391,18)+
      repeat(5,i=>shrub(562,54+32*i,12+i%2*4))+
      // Upper-left studio, PC desk and couch.
      rect(163,32,119,18,oak,3,walnut)+repeat(3,i=>rect(178+31*i,34,26,7,'#4b5861',2))+
      rect(152,104,12,33,'#614b45',1)+seating(280,114,-90,'#98636a')+
      path('M147 86H299','#a98167',1.5,'none','4 5')+
      // Badminton court and folded staircase.
      rect(323,39,114,119,'#71adaf',1)+
      path('M329 44H431V153H329ZM329 98H431M329 75H431M329 121H431M380 44V75M380 121V153',ivory,1.7)+
      path('M322 98H438',pine,3)+stairs(456,37)+
      repeat(3,i=>rect(474+17*i,152,12,41,'#678d87',4,ivory))+
      // Open kitchen, picture wall, living room.
      table(217,194)+rect(151,212,19,80,'#c79361',2,walnut)+rect(169,235,71,17,'#dca671',2,walnut)+
      disc(160,272,6,'#765449')+disc(160,285,5,'#765449')+
      rect(380,223,11,64,oak,2,walnut)+repeat(5,i=>rect(382,226+12*i,7,9,i%2?'#ffe7a1':'#a7c8b6'))+
      path('M301 212V300M149 300H395','#a98167',1.4,'none','5 5')+
      rect(195,324,132,70,'#c88067',6)+rect(200,329,122,60,'none',5,'#efc491')+
      seating(208,365,90,'#d49e74')+rect(249,331,29,56,oak,8,walnut)+
      rect(359,341,32,61,walnut,4)+rect(365,348,20,47,'#c66d3b')+shrub(171,405,14)+shrub(369,318)+
      // Solid walls, windows and door swings.
      path('M214 428H146V25H541V208H399V428H285M301 25V208H354M391 208H399M146 156H217M254 156H301',walnut,5)+
      windows('M146 300V403M541 87V183M333 428H377')+
      door(217,156)+door(214,428)+group(285,428,'<g transform="scale(-1 1)">'+door(0,0)+'</g>')+
      path('M354 208H388','#ad7b50',2)+
      path('M250 448v-12m-5 6 5-6 5 6','#a25035',2)+text(250,460,localText('正门','Entrance'),15)+
      // Outdoor staircase.
      path('M311 445H479V322','#d2bc94',27)+repeat(7,i=>path('M'+(304+i*11)+' 433v24','#ac895c',1.5))+
      repeat(8,i=>path('M467 '+(322+i*13)+'h24','#ac895c',1.5))+
      shrub(439,254,16)+shrub(465,248,11)+shrub(510,386,17)+shrub(536,369,12)+
      link('garden',68,353,localText('看庭院 ›','Garden ›'))+link('upper',490,105,localText('上二楼 ↑','Upstairs ↑'))
  }
  function upperPlan(){
    return compass(77,345)+
      // Corridor pictures, bed, wardrobe and desk.
      repeat(4,i=>rect(114+96*i,30,24,6,'#ad7255',1,walnut))+
      rect(51,91,22,79,oak,3,walnut)+rect(130,128,77,55,'#6c9278',5,walnut)+
      rect(180,129,25,53,ivory,4)+rect(190,134,12,18,'#eddba9',3)+rect(190,157,12,18,'#eddba9',3)+
      rect(166,128,12,55,'#99b79b')+disc(106,187,24,'#d4ba85')+disc(106,187,20,'#e9cf91')+
      shrub(58,204)+
      // Reading corner above the desk.
      seating(260,99,180)+rect(247,126,44,19,oak,6,walnut)+rect(378,84,19,117,oak,3,walnut)+
      rect(222,145,18,44,walnut,4)+path('M218 150H400','#a67865',1.4,'none','5 5')+
      rect(236,191,64,23,oak,4,walnut)+rect(259,197,19,12,ivory)+disc(246,197,6,pine)+
      rect(256,174,23,16,'#b77f58',7,walnut)+
      stairs(456,37)+rect(416,201,114,17,oak,2)+
      repeat(2,i=>group(442+i*55,198,disc(-13,0,10,pine)+disc(13,0,10,pine)+disc(-13,0,7,ivory)+disc(13,0,7,ivory)+path('M-13 0l9 -10L4 0H-13M4 0l7 -13 2 13M-4 -10h12','#a75b43',2)))+
      path('M116 75H40V25H541V225H350M309 225H40V75M151 75H302M336 75H406V225M214 75V225',walnut,5)+
      windows('M40 155V209M57 225H131M241 225H299M356 225H386')+door(151,75,180)+door(336,75,180)+
      // Timber terrace and bridge to the outside stairs.
      path('M151 229V424H399V229',walnut,4)+
      repeat(13,i=>path('M154 '+(237+i*15)+'h242','#a2835a35',1.4))+
      rect(201,243,132,105,'none',2,'#9d785b')+repeat(7,i=>path('M'+(207+i*20)+' 242v107','#fff5df80',5))+
      [199,333].map(x=>[242,348].map(y=>disc(x,y,5,oak)).join('')).join('')+
      table(321,370)+repeat(5,i=>shrub(168,253+i*30,12+i%2*3))+
      shrub(373,258,15)+shrub(373,286,12)+shrub(376,398,16)+shrub(353,404)+
      path('M400 312H497V428H454V343H400','#916946',2,'#dcb887')+
      repeat(7,i=>path('M457 '+(350+i*11)+'h37',oak,2))+
      link('garden',486,296,localText('去庭院 ↓','Garden ↓'))+link('ground',486,96,localText('下一楼 ↓','Ground ↓'))
  }

  function gardenPlan(){
    return rect(8,7,584,456,'#c6e6df',25)+
      repeat(12,i=>path('M16 '+(32+i*37)+'q6 -5 12 0t12 0M562 '+(32+i*37)+'q5 -5 10 0t10 0','#fffcef',1.5))+
      rect(36,13,518,441,'#fff6d7',28,'#b3c8ad')+
      // Villa footprint, deck, planted borders and pool.
      path('M239 57H499V189H406V347H239Z',walnut,4,'#e5ceb0')+
      path('M246 65H492V181H399V339H246Z','#fff3d3',2)+
      path('M239 57L282 101H456L499 57M239 347L282 301V101M406 347L359 301V150H456L499 189M282 301H359','#c9ad86',2)+
      rect(99,209,91,138,'#65b6c4',8,'#57999b')+
      repeat(7,i=>path('M110 '+(224+i*18)+'q6 -5 12 0t12 0t12 0t12 0t12 0','#b9e1da',2))+
      repeat(2,i=>rect(198,221+i*38,18,31,ivory,4,oak)+rect(199,224+i*38,16,7,'#db8962'))+
      rect(148,131,61,49,'#b58459',6,walnut)+repeat(6,i=>rect(151+i*9,134,6,42,'#d1a37b'))+
      repeat(3,i=>disc(220,140+i*16,7,oak))+
      path('M336 360H456V275H407','#ccaa7b',22)+
      repeat(7,i=>path('M'+(340+i*7)+' 350v20','#9f694b',1.6))+
      repeat(8,i=>path('M446 '+(285+i*9)+'h20','#9f694b',1.6))+
      repeat(3,i=>rect(250-i*6,381+i*8,72+i*12,7,'#e9ce98',2))+
      rect(235,351,22,15,'#c35337',4,walnut)+rect(239,354,13,3,ivory)+
      repeat(10,i=>shrub(72+44*i,71,11+(i%3)*2))+
      repeat(4,i=>shrub(63,110+i*34,14))+repeat(5,i=>shrub(476,201+i*31,12+i%2*4))+
      shrub(99,363,18)+shrub(133,369,11)+shrub(213,312,12)+shrub(119,185,12)+
      shrub(192,393,13)+shrub(181,369,15)+shrub(498,360,13)+shrub(488,385,16)+
      path('M255 352h55',ivory,4)+text(338,157,localText('风铃岛别墅','Windbell Villa'),21)+
      link('ground',320,203,localText('看一楼 ›','Ground ›'))+link('upper',320,243,localText('看二楼 ›','Upstairs ›'))+compass(126,110)
  }

  function marker(x,y){
    const angle=walker.yaw*180/Math.PI
    return `<g pointer-events="none">${group(x,y,
      disc(0,0,14,'#be4e303a')+disc(0,0,10,'white')+disc(0,0,7,'#c34530')+
      path('M-7 -11L0 -22L7 -11Z','white',1.5,'#c34530'),angle)}</g>`
  }
  const num=i=>String(i+1).padStart(2,'0')
  function tag(r,i,here){
    const w=locale.en?38+8*r.name.length:40+18*r.name.length
    // If the location marker would cover a name, offset that label within the room.
    let y=r.y
    if(here&&Math.abs(r.x-here[0])<w/2+12&&Math.abs(y-here[1])<29){
      y=here[1]+(y<here[1]||here[1]>415?-31:31)
      if(y<20)y=here[1]+31
    }
    const left=r.x-w/2
    return `<g data-stop="${r.stop}" class="tag" transform="translate(${left} ${y})">
      <rect x="0" y="-15" width="${w}" height="30" rx="6"/>
      ${disc(15,0,11,r.color)}
      <text x="15" y="1" text-anchor="middle" dominant-baseline="central" style="fill:#493729;font:600 13px Georgia">${num(i)}</text>
      ${text((w+27)/2,1,r.name)}
    </g>`
  }
  function showLevel(key){
    const floor=floors[key],pos=currentPlace()
    const [ox,oy,sx,sy]=floor.scale
    const here=key===pos.key?[ox+walker.x*sx,oy+walker.z*sy]:null
    for(const b of levels.children)b.setAttribute('aria-pressed',String(b.dataset.level===key))
    byId('levelTitle').textContent=floor.title+' · '+floor.rooms.length+localText(' 处',' stops')
    byId('locate').textContent=localText('当前位置　','You are here　')+floors[pos.key].title+' · '+pos.name
    routeMap.querySelector('.challenge').hidden=key!=='upper'
    const {rooms}=floor
    const shape=r=>r.boxes.map(b=>boxPath(b,floor.scale)).join('')
    const bases=rooms.map(r=>path(shape(r),'none',0,r.color)).join('')
    const hits=rooms.map(r=>`<path class="zone" d="${shape(r)}" fill="#368671" data-stop="${r.stop}"/>`).join('')
    plan.innerHTML=(key==='garden'?'':bases)+floor.draw()+hits+rooms.map((r,i)=>tag(r,i,here)).join('')
    // Stair and floor links must remain above room hit areas.
    for(const link of plan.querySelectorAll('[data-level]'))plan.append(link)
    if(here)plan.insertAdjacentHTML('beforeend',marker(...here))
    places.innerHTML=rooms.map((r,i)=>`<button data-stop="${r.stop}"><span class="ordinal" style="--tint:${r.color}">${num(i)}</span><span><strong>${r.name}</strong><small>${r.detail}</small></span></button>`).join('')
  }
  function highlight(stop){
    for(const el of routeMap.querySelectorAll('[data-stop]'))el.classList.toggle('lit',!!stop&&el.dataset.stop===stop)
  }
  function open(){
    if(!touring||!ready||routeMap.open||cast94.playing||byId('paper9').open)return
    stopWalking();walkDrag=null
    showLevel(currentPlace().key)
    routeMap.showModal()
    levels.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  function jump(stop){
    routeMap.close()
    activateWalkStart(stop==='maze'?'platform':stop)
    if(stop==='maze')ui9.reveal('library')
  }
  function mapLabel(){
    button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17"/></svg>'+localText('导览地图','Map')+'<small>M</small>'
  }
  function refresh(){
    floors = makeFloors()
    if(touring)mapLabel()
  }
  function enable(){
    mapLabel()
    button.classList.add('mapButton')
    button.setAttribute('aria-keyshortcuts','M')
    button.setAttribute('aria-haspopup','dialog')
    routeMap.querySelector('img').src=prints.pierSeal.toDataURL()
    byId('toTitle').onclick=()=>window.location.reload()
    byId('locate').onclick=()=>showLevel(currentPlace().key)
    routeMap.querySelector('.back').onclick=()=>routeMap.close()
    routeMap.addEventListener('click',e=>{
      const target=e.target.closest('[data-level],[data-stop]')
      if(target?.dataset.level)showLevel(target.dataset.level)
      if(target?.dataset.stop)jump(target.dataset.stop)
    })
    for(const event of ['focusin','pointerover'])routeMap.addEventListener(event,e=>highlight(e.target.closest('[data-stop]')?.dataset.stop))
    routeMap.addEventListener('pointerleave',()=>highlight(null))
    routeMap.addEventListener('close',()=>{
      if(!byId('paper9').open){walkStage.focus({preventScroll:true});draw()}
    })
    document.addEventListener('keydown',e=>{
      if(e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||byId('paper9').open||cast94.playing)return
      if(e.key.toLowerCase()==='m'){e.preventDefault();routeMap.open?routeMap.close():open()}
    })
  }
  return {enable,open,refresh}
})()

