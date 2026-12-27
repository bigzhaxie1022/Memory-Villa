// Windbell ferry pier. The same foundry mark appears on the sign, upholstery and chart.
function harborPrints() {
  const wine='#751f26', dark='#451722', red='#9b3431', teal='#214e50'
  const brass='#d9a04d', pale='#ffe09a', foam='#92c2ad'
  const tau=Math.PI*2
  function cloth(key,w,h,shade=wine) {
    const g=art(w,h,shade)
    prints[key]=g.canvas
    g.lineJoin='round';g.lineCap='round'
    return g
  }
  function path(g,d,paint,stroke,width=4){
    const p=new Path2D(d)
    if(paint){g.fillStyle=paint;g.fill(p)}
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(p)}
  }
  function circle(g,x,y,r,color,width){
    g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,r,0,tau);g.stroke()
  }
  function spark(g,x,y,s,color=pale){
    g.save();g.translate(x,y);g.scale(s,s)
    path(g,'M0 -1 Q.1 -.1 .76 0 Q.1 .1 0 1 Q-.1 .1 -.76 0 Q-.1 -.1 0 -1',color)
    g.restore()
  }
  function rim(g,w,h) {
    for(const [i,s] of [[12,6],[23,2],[31,3]]){
      g.lineWidth=s;g.strokeStyle=brass;g.strokeRect(i,i,w-i*2,h-i*2)
    }
    for(const x of [0,w])for(const y of [0,h]){
      g.save();g.translate(x,y);g.scale(x?-1:1,y?-1:1)
      path(g,'M31 119 Q106 106 119 31 L31 31Z',dark,brass,3)
      spark(g,58,56,21);g.restore()
    }
  }
  function chime(g,x,y,k){
    g.save();g.translate(x,y);g.scale(k,k)
    dot(g,0,0,200,dark);circle(g,0,0,194,brass,8)
    dot(g,0,0,180,teal);circle(g,0,0,178,pale,3)
    for(let i=0;i<40;i++){g.rotate(tau/40);dot(g,0,-163,i%5?2:5,brass)}
    for(const [a,b,s] of [[0,-139,17],[-91,-77,21],[102,-46,15],[72,-103,8],[-123,-16,8]])spark(g,a,b,s)
    circle(g,0,-103,12,pale,7)
    path(g,'M-87 14 Q-69 2 -66 -40 C-64 -113 60 -114 66 -40 Q69 2 87 14 Z',brass,pale,6)
    path(g,'M-55 -28 Q-55 -75 0 -76 Q-30 -61 -33 -27 Z',pale)
    path(g,'M-75 0 Q0 -10 75 0',null,wine,7)
    dot(g,0,27,12,pale);line(g,0,35,0,58,5,pale)
    path(g,'M-9 50 Q-3 87 -37 103 L-18 119 Q16 87 10 50Z','#e9945b',pale,3)
    for(const sign of [-1,1]){
      g.save();g.scale(sign,1)
      path(g,'M24 57 Q53 21 94 46 Q114 56 140 31 Q128 80 88 74 Q59 55 24 57',foam)
      path(g,'M38 84 C68 69 79 113 111 86',null,pale,7);g.restore()
    }
    g.restore()
  }
  const g=cloth('pierSeal',600,600,'#702328')
  for(const [r,t] of [[284,8],[270,3],[251,4]])circle(g,300,300,r,brass,t)
  for(let i=0;i<56;i++)dot(g,300+261*Math.sin(i*tau/56),300+261*Math.cos(i*tau/56),3,pale)
  word(g,'7',305,276,328,pale,'Georgia','center',700)
  word(g,'P I E R',300,452,44,pale,'Georgia','center',700)
  for(const x of [126,474])spark(g,x,297,32)
  const plaque=cloth('pierSign',900,300,dark)
  rim(plaque,900,300)
  word(plaque,localText('风 铃 岛 渡 口','Ferry Landing'),450,132,locale.en?69:93,pale,'KaiTi','center',700)
  word(plaque,'W I N D B E L L   ·   P I E R    7',450,221,32,brass,'Georgia','center',700)
  for(const x of [110,790])spark(plaque,x,146,26)
  const flag=cloth('pierFlag',740,930)
  rim(flag,740,930)
  // A setting sun, constellations and a wind bell suspended over the strait.
  path(flag,'M65 86H675V676L370 849L65 676Z',dark,brass,6)
  path(flag,'M83 102H657V660L370 822L83 660Z',red,brass,3)
  for(let i=0;i<32;i++){
    const a=tau*i/32
    line(flag,370+Math.cos(a)*210,406+Math.sin(a)*210,370+Math.cos(a)*(i%2?258:282),406+Math.sin(a)*(i%2?258:282),i%2?3:7,brass)
  }
  chime(flag,370,406,1.18)
  path(flag,'M151 645 Q370 601 589 645 L581 727 Q370 690 159 727Z',dark,brass,7)
  word(flag,'W I N D B E L L',370,674,42,pale,'Georgia','center',700)
  for(const [x,y] of [[149,172],[591,172],[370,764],[148,591],[592,591]])spark(flag,x,y,25)
  const pillow=cloth('pierPillow',740,740)
  rim(pillow,740,740);chime(pillow,370,370,1.43)
  for(const x of [118,622])for(const y of [118,622])spark(pillow,x,y,36)
  const plaid=cloth('pierWeave',512,512)
  for(let i=0;i<512;i+=128){
    for(const [d,w,c] of [[20,35,'#bd5d36'],[67,5,brass],[80,5,brass],[96,23,dark]]){
      plaid.fillStyle=c;plaid.fillRect(i+d,0,w,512)
      plaid.globalAlpha=.36;plaid.fillRect(0,i+d,512,w);plaid.globalAlpha=1
    }
  }
  const rug=cloth('pierChart',1280,502)
  rim(rug,1280,502)
  for(let i=0;i<2;i++){
    rug.save();if(i){rug.translate(1280,502);rug.rotate(Math.PI)}
    for(let j=0;j<15;j++)spark(rug,150+j*70,65,10,brass)
    for(let j=0;j<12;j++){
      const x=78+j*35
      path(rug,'M'+x+' 385q9 -10 18 0t18 0',null,brass,4)
    }
    path(rug,'M92 243 Q154 231 165 179Q203 146 222 198L257 191L284 224L246 251L119 265Z',teal,brass,5)
    path(rug,'M326 327 Q352 308 358 267L390 251L427 295L472 309L447 335Z',teal,brass,5)
    rug.setLineDash([7,13])
    path(rug,'M186 219 C99 364 382 403 395 296 S321 117 513 142',null,pale,6)
    rug.setLineDash([])
    for(const [x,y] of [[186,219],[395,296]]){dot(rug,x,y,16,wine);circle(rug,x,y,14,pale,6);dot(rug,x,y,4,pale)}
    spark(rug,300,128,28);spark(rug,97,309,19)
    rug.restore()
  }
  chime(rug,640,251,.86)
  const sky=cloth('pierNight',700,448,dark)
  dot(sky,188,131,69,brass);dot(sky,209,115,63,dark)
  for(let i=0;i<32;i++)spark(sky,20+(i*137)%661,17+(i*53)%212,i%3?6:13)
  path(sky,'M455 331L480 146H535L560 331Z',pale)
  path(sky,'M471 202L542 166L546 214L465 257Z',red)
  path(sky,'M456 113L507 66L559 113Z',red)
  sky.fillStyle=pale;sky.fillRect(480,113,55,30)
  path(sky,'M0 286Q141 439 359 322T700 300V448H0Z',teal)
  for(let i=0;i<28;i++)line(sky,i*59%675,355+(i*17)%90,i*59%675+31,355+(i*17)%90,4,foam)
  const rand=seed(71)
  for(const c of [flag,pillow,plaid,rug]){
    const {width:w,height:h}=c.canvas
    for(let i=0;i<30000;i++){c.fillStyle=rand()>.5?'#f4be7133':'#280d1640';c.fillRect(rand()*w,rand()*h,3,1.6)}
  }
}
harborPrints()
