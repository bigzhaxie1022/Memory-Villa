function art(w,h,fill){
  const c=document.createElement("canvas");c.width=w;c.height=h;
  const g=c.getContext("2d");g.fillStyle=fill;g.fillRect(0,0,w,h);return g;
}
function word(g,text,x,y,size,color,font='Microsoft YaHei',align='center',bold=500){
  g.fillStyle=color;g.textAlign=align;g.textBaseline="middle";
  g.font=bold+' '+size+'px "'+font+'", sans-serif';g.fillText(text,x,y);
}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function line(g,x,y,a,b,w,c){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
function seed(a){return ()=>((a=Math.imul(1664525,a)+1013904223>>>0)/4294967296)}
function postcard(i){
  let g=art(360,275,'#ebd6bd'),rand=seed(i*71+1);
  const [sky,fog,hill,tree]=[['#5f9fbd','#fdf8ed','#77a79f','#2d625c'],['#7986a9','#ffc485','#b37562','#593d45'],['#89b5c5','#ffdeb0','#92a35c','#365039'],['#699ec7','#f1d9c6','#8296aa','#2e495d'],['#488baa','#e3f7f7','#35a69f','#176062']][i%5];
  let a=g.createLinearGradient(0,0,0,247);a.addColorStop(0,sky);a.addColorStop(.62,fog);a.addColorStop(.73,hill);a.addColorStop(1,tree);
  g.fillStyle=a;g.fillRect(0,0,360,275);dot(g,59+rand()*240,45+rand()*73,17+rand()*22,'#fff6d6');
  for(let j=0;j<4;j++){
    g.fillStyle=j>1?tree:hill;g.globalAlpha=.48+j*.125;
    let p=rand()*15,q=rand()*40;
    g.beginPath();g.moveTo(0,274);
    for(let x=0;x<=360;x++)g.lineTo(x,116+j*37+(Math.sin(x*.017+p)*26+Math.cos(x*.059+q)*8+rand()*5)*(i%3===2?.42:1.2));
    g.lineTo(360,274);g.fill()
  }
  g.globalAlpha=1;
  if(i%3!==0){
    g.fillStyle=a;g.fillRect(0,181,360,94);
    for(let j=0;j<78;j++){let x=rand()*360,y=185+rand()*86;line(g,x,y,x+rand()*38,y,1.4,'#ffffff64')}
    let x=95+rand()*180;g.fillStyle='#fff8df';g.beginPath();g.moveTo(x,200);g.lineTo(x,141);g.lineTo(x-25,200);g.fill();line(g,x-30,205,x+11,205,6,tree)
  }else{
    for(let j=0;j<17;j++){
      let x=rand()*360,h=rand()*114+50;
      g.fillStyle=tree;g.beginPath();g.moveTo(x-19,274);g.lineTo(x,274-h);g.lineTo(x+19,274);g.fill();
    }
  }
  return g.canvas
}

function journeys(){
  const g=art(2400,1352,'#be8d60'),rand=seed(30);
  for(let i=0;i<170000;i++){
    g.fillStyle=rand()<.63?'#65371b28':'#ffefbe58';g.fillRect(rand()*2400,rand()*1352,rand()*6,rand()*4)
  }
  // Windchime archipelago. Every point is in local corkboard pixels.
  const shades=['#daa362','#af6b41','#e3bb80','#9a6340','#dfc59a','#ba7d47','#8c5130','#d9a976']
  function coast(points){
    const path=new Path2D()
    function edge([x,y],[u,v]){
      if(Math.hypot(u-x,v-y)<13){path.lineTo(u,v);return}
      const bend=(rand()-.5)*.36
      const mid=[(x+u)/2+(v-y)*bend,(y+v)/2-(u-x)*bend]
      edge([x,y],mid);edge(mid,[u,v])
    }
    path.moveTo(...points[0])
    points.forEach((pt,i)=>edge(pt,points[(i+1)%points.length]))
    path.closePath()
    return path
  }
  function island(points,centres){
    const shape=coast(points)
    g.save();g.shadowColor='#381c11b5';g.shadowBlur=14;g.shadowOffsetY=12
    g.translate(0,7);g.fillStyle='#56301c';g.fill(shape);g.restore()
    g.save();g.clip(shape)
    // Cut adjoining pieces along shared bisectors, then grain each veneer.
    centres.forEach(([x,y,tone],index)=>{
      let cell=[[600,30],[1800,30],[1800,1320],[600,1320]]
      centres.forEach(([u,v],k)=>{
        if(k===index)return
        const side=([a,b])=>(a-(x+u)/2)*(u-x)+(b-(y+v)/2)*(v-y)
        const next=[]
        cell.forEach((a,i)=>{
          const b=cell[(i+1)%cell.length],m=side(a),n=side(b)
          if(m<=0)next.push(a)
          if((m<=0)!==(n<=0))next.push(a.map((c,d)=>c+(b[d]-c)*m/(m-n)))
        })
        cell=next
      })
      const piece=new Path2D()
      cell.forEach(([a,b])=>piece.lineTo(a,b));piece.closePath()
      g.fillStyle=shades[tone];g.fill(piece)
      g.save();g.clip(piece);g.translate(x,y);g.rotate((rand()-.5)*.49)
      for(let k=-500;k<500;k+=1+rand()*4){
        g.strokeStyle=rand()>.39?'#60301125':'#fff3c635';g.lineWidth=.6+rand()*1.8
        g.beginPath();g.moveTo(-500,k);g.bezierCurveTo(-140,k+12*Math.sin(k/60),80,k-10,500,k);g.stroke()
      }
      g.restore();g.lineWidth=3;g.strokeStyle='#63371f';g.stroke(piece)
    })
    g.restore();g.strokeStyle='#592f1d';g.lineWidth=4;g.stroke(shape)
  }
  island([[668,621],[712,545],[695,504],[806,450],[849,337],[940,299],[983,224],[1065,228],[1102,142],[1203,92],[1254,174],[1237,247],[1339,244],[1428,308],[1511,289],[1582,381],[1551,439],[1642,493],[1653,572],[1566,617],[1525,550],[1467,581],[1373,504],[1295,499],[1249,567],[1139,537],[1082,608],[1091,702],[1144,762],[1092,837],[1147,885],[1247,861],[1314,929],[1274,987],[1192,981],[1176,1079],[1060,1160],[961,1100],[972,1000],[890,943],[824,963],[754,864],[793,799],[731,753],[754,685]],
   [[780,552,0],[922,430,3],[1106,315,2],[1180,168,1],[1306,373,5],[1489,388,4],[1558,532,1],[1176,465,7],[986,632,2],[839,743,6],[999,819,5],[863,902,2],[1084,993,4],[1233,931,1]])
  island([[1358,808],[1446,733],[1531,752],[1595,675],[1699,711],[1741,790],[1662,828],[1644,926],[1547,1007],[1500,1080],[1421,1051],[1444,956],[1373,927],[1421,863]],
   [[1449,819,2],[1536,922,3],[1640,761,5],[1464,1027,7]])
  function rock(x,y,w,h,t){
    island([[x-w,y],[x-w*.42,y-h],[x+w*.45,y-h*.78],[x+w,y],[x,y+h],[x-w*.84,y+h*.43]],[[x,y,t]])
  }
  rock(1260,682,67,74,0);rock(1338,620,28,35,4);rock(1200,760,22,28,3)
  rock(724,350,48,53,2);rock(776,274,22,28,5);rock(1698,593,33,31,7)
  rock(1325,1122,63,53,1);rock(1243,1191,26,36,4);rock(1664,1000,29,40,0)
  // Inlaid compass and short wave marks in the open water.
  g.save();g.translate(1633,189);g.strokeStyle='#694027';g.lineWidth=3
  g.beginPath();g.arc(0,0,66,0,2*Math.PI);g.stroke()
  for(let i=0;i<8;i++){
    const tip=i%2?49:91
    for(const side of [-1,1]){
      g.fillStyle=side===1?'#68361e':'#f2d090'
      g.beginPath();g.moveTo(0,0);g.lineTo(side*12,-16);g.lineTo(0,-tip);g.fill()
    }
    g.rotate(Math.PI/4)
  }
  g.restore()
  for(const [x,y] of [[780,1110],[1340,730],[938,183],[1600,1157]]){
    for(let j=0;j<2;j++){
      g.beginPath();g.moveTo(x-42,y+14*j)
      for(let k=-42;k<42;k+=28)g.quadraticCurveTo(x+k+14,y+14*j+12,x+k+28,y+14*j)
      g.strokeStyle='#774529ac';g.lineWidth=3;g.stroke()
    }
  }
  return g.canvas
}
// Room textures and the editor use one layout. Empty slots keep the island art.
function postcardName(i){
 return [localText('风帆','Sails'),localText('暮色','Dusk'),localText('浅湾','Shallows'),localText('松林','Pines'),localText('远山','Distant hills')][i%5]+' · '+(i+1)
}
function travelCards(images){
 return Array.from({length:20},(_,i)=>images[i] || {
  name:postcardName(i),
  image:postcard(i+1).toDataURL()
 })
}

async function drawTravelWall(canvas,items){
 const photos=await Promise.all(items.map(async item=>{
   const im=new Image()
   im.src=item.image
   await im.decode()
   return im
 }))
 const cards9=[]
 const g=canvas.getContext('2d')
 // Four columns of five split into two side strips around the map.
 const slots=[]
 for(let x of [159,455,1945,2241])for(let y of [139,407,675,943,1211])slots.push([x,y])

 const pins=[[936,378],[769,591],[917,808],[1082,1031],[1420,401],[1574,527],[1624,774],[1492,957]]
 photos.forEach((im,i)=>{
  const [x,y]=slots[i]
  const pin=pins[[0,2,7,9,10,12,17,19].indexOf(i)]
  if(pin){
   const [a,b]=pin
   line(g,x,y,a,b,2.4,'#7c28289c')
   dot(g,a+3,b+4,12,'#4e261880');dot(g,a,b,10,'#a13523');dot(g,a-3,b-3,3,'#ffe7b8')
  }
  const s=Math.min(242/im.width,214/im.height)
  cards9.push({x,y,a:Math.sin(i*4.54+3)*.068,w:im.width*s,h:im.height*s})
 })
 cards9.forEach(({x,y,w,h,a},i)=>{
  g.save();g.translate(x,y);g.rotate(a);g.shadowColor='#4a241989';g.shadowBlur=12;g.shadowOffsetY=9
  g.fillStyle='#fffaf0';g.fillRect(-w/2-12,-h/2-12,w+24,h+24);g.shadowColor='transparent'
  g.drawImage(photos[i],-w/2,-h/2,w,h)
  dot(g,0,-h/2-6,7,i%3?'#a84130':'#578071');dot(g,-2,-h/2-9,2,'#ffe6bf');g.restore()
 })
 return cards9
}

// Short letters keep the original spacing. Longer letters grow vertically
// and use the existing zoomable reader instead of clipping the closing lines.
function letterCanvas(data,title,body){
 const ink='#52362b'
 const pen=art(1,1,'#fff7e6')
 const font=localText('KaiTi','Georgia')
 pen.font='500 40px "'+font+'", sans-serif'
 const lines=[data.recipient+localText('，',',')]
 for (const paragraph of body.split('\n')){
   let line=''
   // Wrap Latin words together. Long unbroken strings still wrap by glyph.
   for (const token of paragraph.match(/[A-Za-z0-9’'-]+|./gu)||[]){
     if(line && pen.measureText(line+token).width>790){
       lines.push(line.trimEnd())
       line=''
       if(token===' ')continue
     }
     for (const char of token){
       if(pen.measureText(line+char).width>790){
         lines.push(line)
         line=''
       }
       line+=char
     }
   }
   lines.push(line)
 }
 const spacing=lines.length<=7?92:64
 const signature=Math.max(1120,460+(lines.length-1)*spacing+135)
 const height=signature+200
 const g=art(1050,height,'#fff7e6')
 g.strokeStyle='#b78554';g.lineWidth=2;g.strokeRect(46,46,958,height-92)
 word(g,'M E M O R Y   V I L L A',525,142,26,'#a06946','Georgia')
 pen.font='500 70px "'+font+'", sans-serif'
 word(g,title,525,300,70*Math.min(1,820/pen.measureText(title).width),'#903f33',font)
 lines.forEach((line,i)=>word(g,line,130,460+i*spacing,40,ink,font,'left'))
 word(g,data.sender,920,signature,48,'#903f33',font,'right')
 return g.canvas
}
