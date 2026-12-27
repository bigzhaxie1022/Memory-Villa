function songArt(cover){
  const g=art(1600,900,'#171e31'),rand=seed(42);
  const grad=g.createLinearGradient(0,0,1550,970);
  grad.addColorStop(0,'#152438');grad.addColorStop(.55,'#37516a');grad.addColorStop(1,'#59495e');
  g.fillStyle=grad;g.fillRect(0,0,1600,900);
  for(let i=0;i<180;i++){
    const x=rand()*1600,y=rand()*900;line(g,x,y,x-5,y+rand()*36,1.4,'#e0f4ff15')
  }
  const pale='#f5efdb';
  word(g,'M E M O R Y',126,180,36,'#e0c193','Georgia','left');
  word(g,localText('潮汐','Tides'),112,351,167,pale,'SimSun','left',600);
  word(g,localText('风铃岛','Windbell Island'),127,507,50,pale,'Microsoft YaHei','left');
  word(g,localText('海边练习曲','A seaside étude'),129,597,33,'#d1dceb','Microsoft YaHei','left');
  for(let i=0;i<76;i++){
    let h=3+rand()*36*(.2+Math.abs(Math.sin(i*.26)));
    line(g,129+i*8,727-h,129+i*8,727+h,4,i<29?'#e8c286':'#d2e5ed8a')
  }
  const s=643,x=821,y=126;
  g.shadowColor='#0b101a88';g.shadowBlur=42;g.shadowOffsetY=25;g.fillStyle='#f0efea';g.fillRect(x-3,y-3,s+6,s+6);g.shadowColor='transparent';
  if(cover)g.drawImage(cover,x,y,s,s);
  else{
    const a=g.createLinearGradient(x,y,x,y+s);a.addColorStop(0,'#e9e9df');a.addColorStop(.5,'#85a7b6');a.addColorStop(1,'#0d243e');
    g.fillStyle=a;g.fillRect(x,y,s,s);
    for(let i=0;i<7;i++){
      g.beginPath();g.moveTo(x,y+s);g.fillStyle='rgba(21,43,68,'+(.14+i*.081)+')';
      for(let j=0;j<=643;j++)g.lineTo(x+j,y+390+i*36+Math.sin(j*.008+i)*33+Math.sin(j*.034+i*1.7)*4);
      g.lineTo(x+s,y+s);g.fill()
    }
    word(g,'Tides',x+46,y+81,93,'#194168','Georgia','left',700);
    word(g,localText('风铃岛    VILLA','WINDBELL   VILLA'),x+52,y+159,23,'#244463','Microsoft YaHei','left');
    for(let i=0;i<530;i++){
      const u=x+10+rand()*630,v=y+6+rand()*605;
      line(g,u,v,u-2,v+rand()*28,1.2,'#ffffff4a')
    }
  }
  return g.canvas
}
function textiles(){
  const g=art(512,512,'#f8f5ee');
  for(let i=1;i<=12;i++){
    const a=Math.PI*i/6;word(g,i,256+207*Math.sin(a),256-207*Math.cos(a),49,'#433333','Georgia','center',600)
  }
  const peg=art(640,1000,'#827e77');
  for(let i=0;i<32;i++)for(let j=0;j<50;j++){
    dot(peg,10+i*20,11+j*20,4.6,'#b9b4a7');dot(peg,10+i*20,10+j*20,4.4,'#363435')
  }
  const sign=art(630,189,'#332b28');word(sign,'G Y M',315,97,131,'#ffe4ad','Arial','center',900);
  const poster=art(550,720,'#69362e');
  for(let [i,w] of ['NO','PAIN,','NO','GAIN'].entries())word(poster,w,275,97+i*156,155,'#fff0d1','Arial','center',900);
  const images={dial:g.canvas,peg4:peg.canvas,gymLogo:sign.canvas,poster4:poster.canvas,journey:journeys(),duet:songArt()};
  for(let i=0;i<3;i++){
    let f=art(300,430,'#f9eed6');f.drawImage(postcard(3+i),18,20,264,263);
    word(f,['COURT','SUMMER','RALLY'][i],150,350,38,'#583931','Georgia');images['card'+i]=f.canvas
  }
  return images;
}
const prints=textiles();
function villaPrint(style){
 const g=art(768,768,'#742934'),gold='#ffdca2'
 if(style==='records'){
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   g.drawImage(postcard(14+j*3+i),i*256,j*256,256,256)
   dot(g,i*256+128,j*256+128,76,'#272438'); dot(g,i*256+128,j*256+128,26,gold)
  }
 }else if(style==='clock'){
  dot(g,384,384,380,'#5a3829');dot(g,384,384,352,'#fff4d9')
  for(let j=1;j<=12;j++)word(g,String(j),384+274*Math.sin(j*Math.PI/6),384-274*Math.cos(j*Math.PI/6),52,'#55342b','Georgia')
 }
 return g.canvas
}

function libraryPaint(){
 const rand=seed(2027),gold='#edbc71',wine='#92382d',ink='#3e2921',navy='#163445',cream='#fae8bf';
 function sheet(key,w,h,c){const g=art(w,h,c);prints[key]=g.canvas;return g}
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function rim(g,x,y,w,h,c,s){g.lineWidth=s;g.strokeStyle=c;g.strokeRect(x,y,w,h)}
 function circle(g,x,y,r,c,s){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.lineWidth=s;g.strokeStyle=c;g.stroke()}
 function star(g,x,y,r,n,c,k=.43){
    g.beginPath();for(let j=0;j<2*n;j++){let t=j*Math.PI/n,a=j%2?r*k:r;g.lineTo(x+a*Math.sin(t),y-a*Math.cos(t))}
    g.fillStyle=c;g.fill()
 }
 function dust(g,w,h,n){
    for(let i=0;i<n;i++)rect(g,rand()*w,rand()*h,2+rand()*2,2,rand()>.5?'#32171320':'#ffefc834')
 }
 let g=sheet('envelope',512,320,'#fce4ac');
 for(let x of [0,512]){
   line(g,x,320,209+(x?94:0),153,3,'#b4926e');line(g,x,0,256,176,5,'#9b7146')
 }
 dot(g,256,177,46,'#7d2423');circle(g,256,177,37,'#c75937',5);star(g,256,177,25,7,gold);dust(g,512,320,4000);
 g=sheet('ledger',690,456,cream);rim(g,8,8,674,440,'#8c6742',4);
 for(let i=0;i<25;i++){
   for(let j=0;j<2;j++){
    let y=60+14*i,x=34+332*j
    while(x<290+332*j){let w=4+rand()*43;line(g,x,y,x+w,y,2,'#634b35');x+=w+6}
   }
 }
 line(g,345,0,345,456,4,'#c8ab85');
 g=sheet('celestial',580,1050,navy);
 for(let j=0;j<500;j++)star(g,rand()*580,rand()*1050,rand()*5,4,cream);
 for(let j=0;j<3;j++){
   let y=225+j*298;circle(g,290,y,193,gold,3);circle(g,290,y,178,gold,1);
   for(let i=0;i<72;i++){let t=i*Math.PI/36;line(g,290+178*Math.cos(t),y+178*Math.sin(t),290+190*Math.cos(t),y+190*Math.sin(t),2,gold)}
   if(j===1){star(g,290,y,162,16,gold,.25);dot(g,290,y,65,navy);circle(g,290,y,54,gold,3)}
   else {dot(g,290,y,77,gold);dot(g,321,y-16,71,navy)}
 }
 g=sheet('portrait',700,960,'#152336');
 let a=g.createLinearGradient(0,0,0,910);a.addColorStop(0,'#11223e');a.addColorStop(.51,'#d49a6a');a.addColorStop(1,'#152432');rect(g,0,0,700,960,a);
 for(let j=0;j<340;j++)star(g,rand()*700,rand()*430,rand()*5,4,cream);
 dot(g,420,312,153,'#ffe3aa');
 for(let j=0;j<6;j++){
   g.fillStyle=['#86636a','#594655','#493a4a','#373543','#2f3039','#20212d'][j];
   g.beginPath();g.moveTo(0,960);
   for(let x=0;x<=700;x+=3)g.lineTo(x,437+58*j+77*Math.sin(x*.009+j*4)+rand()*12);
   g.lineTo(700,960);g.fill()
 }
 // The beacon at the far end of the ferry route.
 rect(g,0,565,700,395,'#233748')
 for(let j=0;j<570;j++){
   const x=rand()*700,y=570+rand()*390
   rect(g,x,y,8+rand()*53,2+rand()*4,Math.abs(x-402)<rand()*128?'#ffb86699':'#a0c2c92e')
 }
 function paint(d,c){g.fillStyle=c;g.fill(new Path2D(d))}
 paint('M0 590 Q165 463 288 567 L520 809 L0 960Z','#131e2a')
 paint('M178 585 L210 307 H293 L329 602Z','#f9ce92')
 paint('M193 444L304 397L310 455L187 507Z','#9b4339')
 paint('M179 588L210 307H231L220 600Z','#48283499')
 paint('M191 235L251 184L311 235Z','#302436')
 paint('M261 264L700 172V357Z','#ffe6ae55')
 rect(g,205,233,93,69,'#231c30');rect(g,215,238,73,54,'#ffe7a4')
 rect(g,246,232,9,72,'#513441');rect(g,182,295,142,18,'#211c30')
 for(const y of [346,413,486,542])rect(g,250,y,14,24,'#442d31')
 for(let j=0;j<32;j++){
   let x=rand()*370,y=552+x*.63+rand()*146
   for(let i=0;i<5;i++){g.fillStyle='#161d27';g.beginPath();g.moveTo(x-21,y-i*21);g.lineTo(x,y-i*23-54);g.lineTo(x+21,y-i*21);g.fill()}
 }
 rim(g,18,18,664,924,gold,3);dust(g,700,960,49000);
 g=sheet('rug5',1300,1450,wine);
 const weave=[navy,cream,'#d69857','#a24431','#603038'];
 function rose(x,y,r,j){for(let k=0;k<4;k++){star(g,x,y,r*(1-k*.24),k%2?6:12,weave[(k+j)%5],.65)}}
 for(let j=0;j<6;j++){
   let t=6+j*13;rim(g,t,t,1300-2*t,1450-2*t,weave[j%5],13)
 }
 rim(g,98,98,1104,1254,navy,72);
 for(let i=0;i<=18;i++){
   for(let a of [98,1202])rose(a,98+i*69.65,33,2);
   for(let a of [98,1352])rose(98+i*61.33,a,30,1)
 }
 rim(g,142,142,1016,1166,gold,12);rim(g,161,161,978,1128,navy,11);
 for(let i=-7;i<=7;i++)for(let j=-8;j<=8;j++){
   const x=650+i*63,y=725+j*65;
   rose(x,y,(i+j)%2?14:30,Math.abs(i*j)%5);
   if(Math.abs(j)<8)line(g,x-18,y+24,x+18,y+43,3,gold)
 }
 for(let a of [223,1077])for(let b of [235,1215])rose(a,b,99,4)
 g.save();g.translate(650,725);g.scale(1,1.32);
 for(let i=0;i<9;i++)star(g,0,0,389-i*36,12,weave[i%5],.79)
 for(let i=0;i<12;i++)rose(272*Math.sin(i*Math.PI/6),272*Math.cos(i*Math.PI/6),44,1)
 rose(0,0,161,3);g.restore();dust(g,1300,1450,137000);
 g=sheet('score',1000,425,'#2e3136');
 for(let [i,t] of [...'2027'].entries()){
   rect(g,9+i*249,8,233,405,'#fff8e9');word(g,t,125+i*249,231,329,i<2?'#11213c':'#c1323b','Arial','center',800)
 }
 g=sheet('tactics',500,620,'#fdfbf2');
 word(g,'ROTATION   /   01',250,64,38,navy,'Arial','center',700);
 rim(g,58,138,384,410,'#357596',6);line(g,60,270,441,270,4,'#357596');
 for(let i=0;i<6;i++){
   let x=[373,371,250,129,129,249][i],y=[430,209,209,209,430,430][i];
   dot(g,x,y,34,i===4?wine:'#24528a');word(g,i+1,x,y,38,'white')
 }
 for(let i=0;i<3;i++)rect(g,62+131*i,565,100,46,['#ebbc4f','#97b980','#e59794'][i]);
 g=sheet('kite',400,260,'#1847aa');word(g,'VOLLEY',200,106,65,'white','Arial','center',900);
 word(g,'T R A I N I N G',200,170,25,gold);
 g=sheet('ski',280,1650,'#efdec5');word(g,'✦',140,217,131,wine);
 g.save();g.translate(141,829);g.rotate(-Math.PI/2);word(g,'ALPINE',0,0,223,'#345369','Arial','center',900);g.restore();
 for(let i=0;i<7;i++)line(g,0,1230+i*43,280,1370+i*43,17,i%2?'#467282':wine);
 g=sheet('label5',148,88,'#ffefca');rim(g,5,5,138,78,ink,3);word(g,'PANTRY',74,45,25,ink,'Georgia');
 g=sheet('memo',320,418,'#ffefd1');word(g,'Today',160,76,62,wine,'Georgia');
 for(let i=0;i<3;i++)word(g,['☐   Milk','☐   Berries','☐   Bread'][i],51,166+78*i,38,ink,'Georgia','left')
 g=sheet('poster5',384,550,'#803328');rim(g,14,14,356,522,gold,6);star(g,192,239,151,8,gold);
 circle(g,192,239,130,gold,6);word(g,'M M X X V I I',192,446,31,cream,'Georgia');
 g=sheet('ball5',1024,512,'#ffffff');
 // Six panels projected onto a sphere from the dominant Cartesian axis.
 const img=g.getImageData(0,0,1024,512);
 for(let i=0;i<1024*512;i++){
  let t=(i%1024)*Math.PI/512,v=(.5-(i>>10)/512)*Math.PI;
  let p=[Math.cos(t)*Math.cos(v),Math.sin(v),Math.sin(t)*Math.cos(v)],q=p.map(Math.abs),k=q.indexOf(Math.max(...q));
  let f=p[(k+1)%3]/q[k],h=p[(k+2)%3]/q[k],u=f+.32*(1-h*h)*Math.sign(p[k]);
  let c=u<-.21?[25,70,151]:u<.46?[255,204,46]:[255,252,234];
  if(Math.max(Math.abs(f),Math.abs(h))>.988||Math.min(Math.abs(u+.21),Math.abs(u-.46))<.013)c=c.map(v=>v*.61);
  img.data.set(c,4*i)
 }
 g.putImageData(img,0,0)
}
libraryPaint();
const prints9 = travelCards(gift.photos)
let cards9
async function hang9(){
 cards9 = await drawTravelWall(prints.journey,prints9)
}
