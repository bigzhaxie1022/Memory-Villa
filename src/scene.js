function makeCast94(gl){
const {sin,cos,PI,sqrt,abs,pow}=Math,tau=2*PI
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,s)=>a.map(x=>x*s),norm=a=>scale(a,1/(Math.hypot(...a)||1)),cross=([x,y,z],[X,Y,Z])=>[y*Z-z*Y,z*X-x*Z,x*Y-y*X]
const blend=(a,b,t)=>add(scale(a,1-t),scale(b,t)),rgb=c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255)
const program=gl.createProgram()
function shader(kind,s){let sh=gl.createShader(kind);gl.shaderSource(sh,'#version 300 es\n'+s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
shader(gl.VERTEX_SHADER,`layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec3 color;
layout(location=3) in float ao;
layout(location=4) in float part;
uniform mat4 camera94;
uniform vec4 root94; // position + yaw
uniform vec4 action94; // scale, actor, seconds, stride
uniform vec4 pose94; // embrace, tilt, stride phase, wave
out vec3 N;out vec3 col;out vec3 pos;out float occ;out vec3 obj;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 v=p,m=n;
 float t=action94.z,run=action94.w,hold=pose94.x,phase=pose94.z;
 bool dog=action94.y>1.5, woman=action94.y<.5;
 float side=sign(p.x);
 float bounce=abs(sin(phase))*.019*run;
 if(color.r>=0.){
  if(!dog){
   float breath=.0045*sin(t*2.48+action94.y);
   if(part==1.){
    float stepAngle=side*run*sin(phase)*.35*(1.-smoothstep(.34,.535,p.y));
    v.yz=rot(stepAngle)*(p.yz-vec2(.437,0.))+vec2(.437,0.);
    m.yz=rot(stepAngle)*m.yz;
    v.y+=max(0.,side*cos(phase))*.045*run;
   }else if(part==2.){
    // Sleeve follows the shoulder. At full contact the forearm curves around the waist.
    float progress=clamp((.814-p.y)/.268,0.,1.14);
    float lift=hold*(woman?1.46:1.065)+side*sin(phase)*run*.32;
    float reach=1.+(side>0. ? .74 : .56)*hold;
    float wrist=smoothstep(side>0. ? .39 : .12,1.1,progress);
    float splay=.084*sin(hold*3.14159);
    float a=lift+.20*hold*progress;
    vec2 center=vec2(.81,0.);
    v.yz=rot(-a)*((p.yz-center)*vec2(mix(1.,reach,smoothstep(.0,.19,progress)),1.))+center;
    m.yz=rot(-a)*m.yz;
    v.x+=side*(splay*progress-.058*hold*wrist)-(side>0. ? .282 : .213)*hold*wrist;
    v.y+=hold*(woman?.017:-.033)*wrist;
    v.z-=hold*.046*smoothstep(.84,1.14,progress);
   }
   if(part==3.){
    // Keep the head above the collar. Make room for the embrace with
    // staggered steps and a turn around the neck, not a lateral head slide.
    float tilt=pose94.y*(1.-hold);
    v.xy=rot(tilt)*(p.xy-vec2(0.,.93))+vec2(0.,.93);
    m.xy=rot(tilt)*m.xy;
    float nod=mix(-.025-.026*sin(t*2.4),.012,hold);
    v.yz=rot(nod)*(v.yz-vec2(1.2,0.))+vec2(1.2,0.);
    m.yz=rot(nod)*m.yz;
    v.xz=rot(-.47*hold)*v.xz;m.xz=rot(-.47*hold)*m.xz;
   }
   float upper=smoothstep(.48,.95,p.y);
   v.y+=breath*upper+.003*run+.011*run*cos(phase)*cos(phase)*upper;
   float lean=smoothstep(.25,.65,p.y);
   float collar=part==3. ? 1. : smoothstep(.68,.922,p.y);
   v.x+=upper*.011*sin(t*1.95)*(1.-hold)+(.055*collar-.063*(lean-collar))*hold;
   v.z+=(.085*lean-.118*collar)*hold;
  }else{
   float pet=pose94.w, wag=sin(t*(10.+pet*6.));
   if(part==11.){
    float foot=sin(phase)*sign(p.z+.085)*side*run;
    float a=foot*.59*(1.-smoothstep(.14,.28,p.y));
    vec2 base=vec2(.212,p.z<-.085?-.224:.026);
    v.yz=rot(a)*(p.yz-base)+base;m.yz=rot(a)*m.yz;
    v.y+=.034*max(0.,cos(phase)*sign(p.z+.085)*side)*run;
   }
   if(part==12.){
    float a=(.58+.39*pet)*wag*smoothstep(.248,.43,p.y);
    v.xz=rot(a)*(p.xz-vec2(0.,-.25))+vec2(0.,-.25);m.xz=rot(a)*m.xz;
   }
   if(part==10.||part==13.){
    if(part==13.){
     float flap=(.08+.24*run)*sin(phase*2.+1.)*side;
     v.xy=rot(flap)*(p.xy-vec2(.207*side,.56))+vec2(.207*side,.56);
     m.xy=rot(flap)*m.xy;
    }
    float tilt=pose94.y+.16*pet*sin(t*4.);
    float nod=.072*sin(t*3.6)-.79*pet+.089*run*cos(phase*2.);
    v.xy=rot(tilt)*(v.xy-vec2(0.,.414))+vec2(0.,.414);
    m.xy=rot(tilt)*m.xy;
    v.yz=rot(nod)*(v.yz-vec2(.405,.099))+vec2(.405,.099);
    m.yz=rot(nod)*m.yz;
   }
   v.y+=bounce*smoothstep(.09,.28,p.y);
   v.x+=.027*pet*sin(t*5.)*smoothstep(.12,.4,p.y);
  }
 }
 vec3 world=v*action94.x;
 world.xz=rot(-root94.w)*world.xz;
 m.xz=rot(-root94.w)*m.xz;
 N=m;pos=v;obj=p;col=color;occ=ao;
 gl_Position=camera94*vec4(world+root94.xyz,1.);
}
`)
shader(gl.FRAGMENT_SHADER,`precision highp float;in float occ;in vec3 obj;in vec3 N;in vec3 col;in vec3 pos;out vec4 result;
void main(){
 if(col.r<0.){float r=length((pos.xz-vec2(.055,-.08))/vec2(.52,.38));float a=length((vec2(abs(pos.x),pos.z)-vec2(.117,.03))/vec2(.138,.195));result=vec4(.27,.14,.069,.32*exp(-2.85*r*r)+.47*exp(-1.84*a*a));return;}
 vec3 n=normalize(N+.000001);vec3 light=normalize(vec3(-.56,.82,.58));
 float dp=dot(n,light),soft=smoothstep(-.72,1.06,dp);
 float ndv=abs(n.z);
 float key=max(0.,dot(n,normalize(light+vec3(0.,0.,1.))));
 float shine=pow(key,28.);
 float edge=pow(1.-ndv,2.4)*max(0.,dot(n,normalize(vec3(.85,.52,-.1))));
 float lum=dot(col,vec3(.28,.60,.12));
 float dark=1.-smoothstep(.1,.32,lum);
 vec3 tone=col*(vec3(.72,.648,.65)+vec3(.36,.416,.444)*soft+.05*n.y);
 tone+=vec3(1.,.82,.70)*((.047+.043*dark)*shine+edge*.27)+.032*max(0.,n.y);
 tone+=vec3(.034,.025,.023)*pow(max(0.,-n.y),2.);
 if(obj.y>.39&&obj.y<.888&&abs(obj.x)<.234 && (col.b>col.r||col.r-col.b>.39||abs(col.r-col.b)<.07||abs(col.r-.75)<.055)){
   float weave=sin(obj.x*1190.+sin(obj.y*25.))*sin(obj.y*1160.+obj.z*240.);
   tone+=.012*weave/(1.+fwidth(obj.y)*400.);
 }
 tone*=1.-vec3(.53,.62,.66)*occ;
 tone*=.8+.2*smoothstep(.0,.088,pos.y);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
 result=vec4(tone+grain*.014,1.);
}`)
gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 let tag=0,parts=[]

let V=[],I=[]
function surface(f,c,m=36,k=18){
 let id=V.length/9,base=typeof c==='string'?rgb(c):c
 for(let j=0;j<=k;j++)for(let i=0;i<=m;i++){
  let u=i/m,v=j/k,h=.0001,x=f(u,v),t=Math.min(.9999,Math.max(.0001,v))
  let a=sub(f(u+h,t),f(u-h,t)),b=sub(f(u,t+h),f(u,t-h)),n=norm(cross(a,b))
  parts.push(tag);V.push(...x,...n,...(typeof c==='function'?c(x,u,v):base))
  if(i*j){let q=id+j*(m+1)+i;I.push(q-m-2,q-m-1,q,q,q-1,q-m-2)}
 }
}
function ball(x,y,z,w,h,d,c,rot=0,p=1){
 const ep=a=>Math.sign(a)*pow(abs(a),p)
 surface((u,v)=>{let a=u*tau,b=(v-.5)*PI,X=w*ep(sin(a)*cos(b)),Y=h*ep(sin(b))
 return [x+X*cos(rot)-Y*sin(rot),y+X*sin(rot)+Y*cos(rot),z+d*ep(cos(a)*cos(b))]},c,w>.22?104:w>.08?44:24,w>.22?64:w>.08?26:14)
}
function ring(y,w,d,r,c,x=0,z=0){surface((u,v)=>[x+(w+r*cos(tau*v))*sin(u*tau),y+r*sin(tau*v),z+(d+r*cos(tau*v))*cos(u*tau)],c,48,12)}
function tube(fn,r,c,k=24){
 surface((u,v)=>{let t=Math.max(0,Math.min(1,v)),p=fn(t),b=norm(sub(fn(t+.0001),fn(t-.0001))),e=norm(cross(abs(b[2])>.95?[1,0,0]:[0,0,1],b)),q=cross(b,e)
 return add(p,scale(add(scale(e,cos(u*tau)),scale(q,sin(u*tau))),typeof r==='number'?r:r(t)))},c,14,k)
}
function path(a,b,c,d,r,color){
 tube(t=>blend(blend(blend(a,b,t),blend(b,c,t),t),blend(blend(b,c,t),blend(c,d,t),t),t),r,color)
}
function band(x,y,z,w,h,d,c,taper=0,rot=0){
 surface((u,v)=>{let a=tau*u,Y=h*(2*v-1),r=(1+taper*(.5-v))*Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,abs(v-.5)-.413)/.087,2)))),X=w*r*sin(a)
 return [x+X*cos(rot)-Y*sin(rot),y+Y*cos(rot)+X*sin(rot),z+d*r*cos(a)]},c,44,38)
}
const baked=["@@lighting-0.bin@@","@@lighting-1.bin@@","@@lighting-2.bin@@"];function finish(){
 const vao=gl.createVertexArray();gl.bindVertexArray(vao)
 function buf(type,data){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,data,gl.STATIC_DRAW)}
 buf(gl.ARRAY_BUFFER,new Float32Array(V));buf(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I))
 for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,12*i)}
 const values=V[6]<0?new Uint8Array(V.length/9):Uint8Array.from(atob(baked.shift()),v=>v.charCodeAt(0))
 if(values.length!==V.length/9)throw Error('vertex count')
 buf(gl.ARRAY_BUFFER,values);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,1,gl.UNSIGNED_BYTE,true,1,0)
 buf(gl.ARRAY_BUFFER,new Uint8Array(parts));gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,1,gl.UNSIGNED_BYTE,false,1,0)
 parts=[];tag=0
 let draw={vao,count:I.length};I=[];V=[];return draw
}
function shade(){surface((u,v)=>[(u-.5)*1.8,.002,(v-.5)*1.5],[-1,0,0],1,1);return finish()}
const shadow=shade()

const sat=x=>Math.max(0,Math.min(1,x)),bell=t=>Math.exp(-t*t),taper=t=>pow(Math.max(0,sin(t*PI)),.5)
function section(rows,t){
 let u=sat(t)*(rows.length-1),j=Math.min(rows.length-2,Math.floor(u)),k=u-j
 return rows[j].map((a,i)=>{
  const b=rows[j+1][i],c=rows[Math.max(0,j-1)][i],d=rows[Math.min(rows.length-1,j+2)][i]
  return a+.5*k*(b-c+k*(2*c-5*a+4*b-d+k*(3*(a-b)+d-c)))
 })
}
function loft(rows,color,shift=0,angle=0,fold=0){
 surface((u,v)=>{
  let [y,w,d,z=0,x=0]=section(rows,v),a=u*tau
  let fl=fold*sin(9*a+1.2*v)*(.6+.4*cos(5*a))*pow(1-v,2)
  let X=(w+fl)*sin(a)+x,Y=y+fl*.47
  return [shift+X*cos(angle)-Y*sin(angle),Y*cos(angle)+X*sin(angle),z+(d+fl)*cos(a)]
 },color,64,rows.length*5)
}
function flower(x,y,z,r,petal,center){
 for(let j=0;j<7;j++){let t=j*tau/7
  ball(x+r*.61*sin(t),y+r*.61*cos(t),z,r*.228,r*.46,r*.174,petal,-t)}
 ball(x,y,z+.11*r,.39*r,.39*r,.235*r,center)
}
function strand(rows,w,d,c,axis=[0,0,1],shine=0){
 const P=t=>section(rows,t)
 const strip=(t,a)=>{
  const p=P(t),v=norm(sub(P(t+.0002),P(t-.0002))),b=norm(cross(v,axis)),f=cross(b,v)
  let r=pow(Math.max(.00001,sin(PI*t)),.46)*(.83+.28*(1-t))
  return add(p,add(scale(b,w*r*sin(a)),scale(f,d*r*cos(a))))
 }
 surface((u,t)=>strip(t,tau*u),([x,y,z],u,t)=>scale(rgb(c),1+.045*cos(6*tau*u+.6*t)+.024*sin(13*tau*u)),28,40)
 if(shine)for(let a of [-.55,.18])tube(t=>strip(.2+.53*t,a+.08*sin(t*PI)),t=>.00145*taper(t),shine,28)
}
function wardrobe(g,skin){
 const tee=g?'ffda79':'44484e',rib=g?'f4ba55':'353940',trim=g?'fff1b4':'71787b',short=g?'5882a1':'bfa17a',cuff=g?'82a8c1':'d6b990',stitch=g?'c6d9df':'e9d5ad',milk='fff9eb'
 for(let s of [-1,1]){
  const x=.116*s
  tag=1
  loft([[.094,.051,.053],[.15,.058,.061],[.242,.066,.066],[.32,.072,.073],[.435,.081,.082]],skin,x)
  loft([[.091,.069,.068],[.165,.07,.067],[.203,.07,.07],[.216,.07,.07],[.217,.066,.066]],milk,x)
  for(let i=0;i<2;i++)ring(.194+i*.011,.07,.07,.003,g?'eda952':'658381',x)
  const shoe=g?'eaa66d':'627673'
  loft([[.009,.084,.125,.042],[.016,.098,.144,.042],[.036,.102,.151,.042],[.055,.103,.152,.042],[.066,.099,.15,.042],[.069,.08,.13,.042]],milk,x)
  ring(.024,.101,.15,.004,'be9166',x,.042)
  ring(.056,.101,.152,.003,shoe,x,.042)
  loft([[.059,.099,.147,.042],[.089,.098,.144,.04],[.112,.092,.132,.035],[.132,.088,.11,.012],[.146,.081,.092,-.004],[.16,.078,.082,-.006],[.163,.063,.069,-.002]],g?'f9e6c9':'e8ebe2',x)
  ring(.159,.077,.08,.005,shoe,x,-.006)
  ball(x,.093,.145,.079,.027,.043,milk)
  for(let i=0;i<3;i++){
   let y=.149-i*.01,z=.076+i*.022
   path([x-.042,y-.008,z-.01],[x-.022,y+.009,z],[x+.022,y+.009,z],[x+.042,y-.008,z-.01],.005,milk)
  }
  for(let side of [-1,1])for(let j=0;j<2;j++)
   tube(t=>[x+side*(.098-.01*t),.077+.042*t,.059+.023*j-.036*t],.0046,shoe,10)
  tag=0
  loft([[.385,.108,.118],[.421,.118,.136],[.448,.116,.134],[.47,.11,.118],[.5,.105,.098],[.545,.105,.09]],short,x)
  loft([[.386,.11,.122],[.39,.121,.14],[.425,.12,.141],[.432,.116,.135]],cuff,x)
  ring(.422,.12,.141,.0016,stitch,x)
  tube(t=>{let a=.67+.48*t;return [.22*s*sin(a),.54-.043*t,.154*pow(cos(a),.74)]},.002,stitch)
  ball(.2*s,.499,.077,.005,.005,.005,'ce9151')
  tube(t=>{const a=.32+.56*t;return [.222*s*sin(a),.492+.047*pow(2*t-1,4),-.153*pow(cos(a),.74)]},.00215,stitch)
  tag=2
  // Tapered forearm and rounded fingers.
  loft([[.487,.026,.026,.032,.31*s],[.507,.05,.054,.032,.31*s],[.552,.063,.066,.025,.306*s],[.607,.057,.058,.012,.293*s],[.68,.062,.063,.005,.27*s],[.779,.066,.068,0,.232*s],[.817,.045,.048,0,.204*s]],skin)
  ball(.28*s,.555,.072,.024,.037,.027,skin,s*.22)
  for(let j=-1;j<=1;j++)ball((.31+j*.019)*s,.509+.004*j*j,.033,.023,.025,.042,skin,s*.09)
  loft([[.706,.078,.08,0,.27*s],[.72,.09,.096,0,.266*s],[.785,.09,.097,0,.241*s],[.843,.085,.101,0,.213*s],[.876,.067,.081,0,.185*s],[.895,.03,.042,0,.149*s]],tee)
  loft([[.707,.084,.093,0,.269*s],[.712,.091,.099,0,.268*s],[.728,.091,.099,0,.263*s],[.732,.088,.095,0,.261*s]],rib)
  ring(.727,.091,.099,.0023,trim,.263*s)
 }
 tag=0
 // Fitted waist flows into both short legs.
 surface((u,v)=>{
  const a=u*tau,l=sin(a),c=cos(a),x=.231*l
  const lower=.137*sqrt(Math.max(.000001,1-((abs(x)-.116)/.119)**2))
  const weight=1-pow(1-v,3)
  const z=(1-weight)*lower+weight*.152*pow(abs(c),.74)
  return [x*(1-.066*v),.428+.132*v+.021*bell(x/.041)*(1-v),Math.sign(c)*z]
 },short,128,36)
 tube(t=>[.005,.46+.092*t,.067+.089*(1-pow(1-t,3))],.0018,cuff)
 loft([[.542,.207,.147],[.552,.237,.17],[.59,.236,.171],[.655,.224,.164],[.78,.211,.154],[.848,.201,.148],[.884,.169,.127],[.902,.116,.102],[.904,.095,.089]],tee,0,0,.0045)
 tube(t=>{let a=t*tau,w=.004*sin(9*a+.12)*(.6+.4*cos(5*a));return [(.238+w)*sin(a),.566+w*.47,(.171+w)*cos(a)]},.002,rib,88)
 ball(0,.921,0,.095,.082,.097,skin)
 ring(.898,.112,.102,.014,rib)
 ring(.893,.126,.111,.003,trim)
 if(g){
  flower(.09,.745,.148,.032,'fffbea','ce7f35')
  ball(.064,.712,.155,.013,.006,.004,'77946c',-.6)
  ball(.104,.713,.146,.012,.005,.004,'77946c',.7)
 }else{
  const pocket=(u,v)=>{let x=.051+.109*u,y=.668+.104*v+.023*abs(u-.5)*2*(1-v);return [x,y,.16*sqrt(1-(x/.22)**2)+.005]}
  surface(pocket,'50555b',22,12)
  tube(t=>pocket(t,.938),.0019,'858180')
  for(let s of [-1,1])ball(.09+s*.007,.728,.161,.009,.016,.005,'e8b074',-s*.75)
 }
}
function person(g){
 const skin=g?'ffdbbc':'f8cfaa',hair=g?'422a24':'2d2221',ink='39231f',milk='fff6df'
 const y=1.216,rx=.349,ry=.302,rz=.3
 const face=(x,h)=>rz*sqrt(Math.max(0,1-(x/rx)**2-((h-y)/ry)**2))+.023
 wardrobe(g,skin)
 tag=3
 ball(0,y,.023,rx,ry,rz,([x,h,z])=>{
   let blush=bell((abs(x)-.199)/.073)*bell((h-1.114)/.043)*sat(z*7)
   return blend(rgb(skin),rgb('f18572'),blush*(g?.75:.59))
 })
 for(let s of [-1,1]){
  ball(.337*s,1.167,.005,.052,.063,.046,skin)
  ball(.351*s,1.165,.041,.025,.036,.013,'e8a381')
  let fx=.135*s
  function stroke(x,w,h,bend,r,c){
    tube(t=>{let a=x+w*(t*2-1),b=h+bend*(1-(t*2-1)**2)-s*(t-.5)*.008;return [a,b,face(a,b)+.005]},t=>r*pow(.001+sin(PI*t),.43),c)
  }
  stroke(fx,.066,g?1.266:1.267,g?.018:.014,g?.0085:.012,hair)
  if(g){
   stroke(fx,.055,1.162,.034,.0135,ink)
   path([fx+s*.035,1.181,face(fx+s*.035,1.181)+.006],[fx+s*.053,1.179,face(fx+s*.053,1.179)+.009],[fx+s*.063,1.183,face(fx+s*.063,1.183)+.009],[fx+s*.068,1.19,face(fx+s*.068,1.19)+.008],t=>.006*(1-t),ink)
  }else{
   let z=face(fx,1.179)
   ball(fx,1.179,z-.006,.037,.052,.024,([x,h])=>blend(rgb('291b1a'),rgb('724126'),sat((1.178-h)*19)))
   ball(fx,1.183,z+.012,.024,.035,.009,'261b19')
   ball(fx-.009,1.2,z+.02,.0095,.011,.005,'fffaee')
   ball(fx+.009,1.159,z+.018,.0045,.0045,.003,'e5bc87')
   const box=t=>Math.sign(t)*pow(abs(t),.83)
   tube(t=>{let a=.144*s+.108*box(cos(t*tau)),b=1.18+.084*box(sin(t*tau));return [a,b,.35-.45*a*a-.084*abs(a)]},.0058,'49352b',80)
   path([.255*s,1.201,.299],[.31*s,1.204,.243],[.353*s,1.216,.114],[.354*s,1.209,.016],.005,'51382a')
   ball(.255*s,1.2,.302,.012,.007,.006,'c99a52')
   ball(.255*s,1.2,.307,.004,.004,.002,milk)
  }
 }
 if(!g)path([-.036,1.187,.348],[-.016,1.203,.35],[.016,1.203,.35],[.036,1.187,.348],.0054,'674932')
 ball(0,1.133,.312,.023,.016,.017,g?'f6b08b':'eda47b')
 tube(t=>{let x=(t-.5)*(g?.169:.143),h=1.083-(g?.036:.029)*sin(t*PI);return [x,h,face(x,h)+.005]},t=>.0082*pow(.001+sin(PI*t),.38),'793a32')
 hairdo(g,hair)
 return finish()
}

function hairdo(g,hair){
 const lock=g?'4a3029':'342724',glint=g?'613d2e':'4a3429'
 // Sweep from crown to nape, following a wavy part line.
 const profile=g?[[.843,.336,.296],[.89,.364,.323],[1.002,.387,.349],[1.152,.394,.355],[1.262,.381,.349],[1.415,.332,.292],[1.515,.224,.198],[1.566,.105,.099],[1.578,0,0]]:[[1.051,.246,.221],[1.106,.327,.282],[1.205,.374,.341],[1.348,.37,.336],[1.472,.32,.28],[1.546,.212,.189],[1.576,.104,.101],[1.585,0,0]]
 const shell=(a,v)=>{
  const front=sat((cos(a)-(g?.225:.01))/(g?.6:.98))
  const h=front*front*(3-2*front)
  let t=v+(g?.68-.103*abs(sin(a+.18)):.47)*h*(1-v)
  const [y,w,d]=section(profile,t)
  const phase=a+.097*cos(5*t+.67)+.27*t+.049*sin(4*a+5*t)
  const sculpt=(.0075*sin(14*phase)+.005*cos(19*phase)-.009*pow(abs(cos(7*phase)),16))*(1-t*t)
  const end=(.012*cos(14*phase)+.006*sin(9*phase))*(1-h)*pow(1-v,6)
  const z=-.026+.015*t+(.033+.038*cos(a))*(1-h)*pow(1-v,5)
  return [(w+sculpt)*sin(a),y+end,z+(d+sculpt)*cos(a)]
 }
 surface((u,v)=>shell(u*tau,v),([x,y,z],u,v)=>scale(rgb(hair),1+.043*sin(27*tau*u+9*v)+.032*sin(tau*u*42+9*v)),192,70)
 surface((u,v)=>{const p=shell(u*tau,0);return [p[0]*(1-v),p[1]+.023*v,-.038+(p[2]+.038)*(1-v)]},hair,192,4)
 if(g){
  for(let s of [-1,1]){
   for(let i=0;i<3;i++){
    strand([[s*.212,1.441,-.034-i*.044],[s*.325,1.303,.107-i*.083],[s*(.33+.014*i),1.1,.129-i*.079],[s*(.339+.015*i),.941,.12-i*.08],[s*(.269+i*.049),.823+.014*i,.115-i*.095]],.078,.061, i===1?hair:lock,[s*.8,0,.62],i===0?glint:0)
   }
   let q=s>0
   strand([[-.067,1.52,.081],[-.06+.085*s,1.483,.217],[q?.18:-.249,1.383,.274],[s*.298,1.259,.196],[s*.344,1.034,.133]],q?.09:.072,.055,lock,[0,.3,1],glint)
   strand([[-.082,1.515,.075],[-.065+.112*s,1.521,.147],[q?.224:-.274,1.447,.189],[s*.327,1.315,.134],[s*.376,1.148,.053]],.071,.049,hair,[0,.4,1],glint)
   strand([[s*.267,1.329,.192],[s*.314,1.227,.181],[s*.302,1.096,.16],[s*.342,.961,.149],[s*.301,.868,.143]],.031,.029,lock,[s*.59,0,.86])
  }
  strand([[-.071,1.545,.086],[-.079,1.478,.219],[-.114,1.411,.288],[-.174,1.361,.288],[-.182,1.307,.265]],.026,.022,lock,[0,.35,1])
  flower(-.264,1.355,.326,.042,'fff7da','f2aa42')
  flower(-.301,1.302,.285,.027,'fff3dd','dd9041')
 }else{
  // Tousled side part. Each lock follows an independent arc.
  ball(0,1.43,.033,.319,.149,.26,hair)
  const locks=[
   [[.07,1.51,0],[-.062,1.537,.142],[-.234,1.453,.181],[-.313,1.319,.162],[-.34,1.209,.101]],
   [[.084,1.519,.082],[-.044,1.521,.191],[-.161,1.451,.253],[-.244,1.353,.24],[-.31,1.278,.172]],
   [[.116,1.499,.08],[.036,1.524,.193],[-.051,1.456,.295],[-.122,1.385,.318],[-.234,1.344,.252]],
   [[.095,1.489,.102],[.082,1.485,.224],[.04,1.429,.289],[.003,1.336,.327],[-.056,1.306,.327]],
   [[.085,1.506,.129],[.159,1.472,.215],[.186,1.417,.264],[.162,1.369,.291],[.1,1.345,.305]],
   [[.102,1.49,.063],[.212,1.471,.141],[.276,1.389,.201],[.267,1.319,.231],[.293,1.255,.173]],
   [[.148,1.497,-.043],[.256,1.454,.061],[.329,1.373,.098],[.349,1.297,.085],[.336,1.211,.086]]
  ]
  locks.forEach((p,j)=>strand(p,[.079,.086,.089,.066,.074,.067,.055][j],.055,j%2?hair:lock,[0,.5,1],j===2||j===4?glint:0))
  strand([[-.2,1.462,0],[-.115,1.557,.007],[-.054,1.593,.026],[.034,1.59,.056]],.036,.025,lock,[0,0,1])
  strand([[.107,1.477,.01],[.028,1.552,.07],[-.115,1.545,.099],[-.221,1.491,.131]],.063,.045,lock,[0,.6,.8])
 }
}

function beagle(){
 const cream='fff5de',tan='cf8246',coffee='84472a',dark='3c302b'
 ball(0,.246,-.085,.161,.159,.247,cream)
 ball(0,.278,-.12,.166,.14,.211,dark)
 for(let s of [-1,1]){
  tag=11
  for(let z of [.026,-.224]){
   ball(.096*s,.131,z,.049,.124,.049,cream)
   ball(.096*s,.047,z+.026,.061,.046,.077,cream)
   for(let j of [-1,0,1])ball(.096*s+j*.028,.031,z+.073-.006*j*j,.023,.022,.029,cream)
  }
  ball(.099*s,.187,-.215,.062,.109,.114,tan)
 }
 tag=12
 path([0,.266,-.25],[.04,.46,-.4],[.07,.509,-.384],[.119,.509,-.364],.028,tan)
 path([.112,.509,-.367],[.147,.514,-.35],[.178,.501,-.34],[.188,.48,-.33],t=>.029*(1-t*t),cream)
 tag=0
 ring(.35,.139,.127,.021,'778d73',0,.087)
 ball(0,.29,.248,.038,.038,.012,'e9ab4b')
 ring(.329,.15,.134,.02,'4f8178',0,.089)
 for(let i of [-1,1])ball(i*.006,.29,.262,.006,.011,.002,'a8542e',-i*.65)
 tag=10
 ball(0,.505,.093,.236,.205,.202,([x,y,z])=>blend(rgb(tan),rgb(cream),sat((.017+.027*bell((y-.48)/.07)+.009*bell((y-.65)/.05)-abs(x))/.009)*sat((.709-y)*90)*sat((z-.09)*24)))
 for(let s of [-1,1]){
  tag=13
  loft([[.232,.006,.01,.076,.266*s],[.249,.043,.061,.085,.265*s],[.29,.074,.103,.081,.26*s],[.353,.082,.123,.071,.248*s],[.44,.073,.12,.066,.237*s],[.533,.073,.12,.055,.217*s],[.599,.064,.094,.055,.2*s],[.629,.044,.059,.072,.177*s],[.64,.013,.018,.072,.168*s]],coffee)
  tag=10
  ball(.107*s,.505,.269,.034,.043,.024,([x,y])=>blend(rgb('2c1b18'),rgb('724127'),sat((.505-y)*24)))
  ball(.107*s+.011,.492,.293,.004,.004,.002,'fed397')
  ball(.107*s-.008,.52,.291,.009,.01,.005,cream)
  ball(.115*s,.569,.259,.028,.014,.01,'f4bd79',-.19*s)
 }

 ball(0,.412,.268,.127,.094,.1,cream)
 ball(0,.453,.358,.047,.032,.022,'392623')
 ball(-.011,.467,.376,.014,.004,.003,'ab8370')
 for(let side of [-1,1])for(let j of [-1,0,1])ball(side*(.064+j*.013),.43-j*j*.014,.35-j*.007,.003,.003,.003,'94654a')
 ball(0,.374,.364,.032,.035,.014,'f08c82')
 for(let s of [-1,1])path([0,.428,.369],[0,.386,.38],[s*.049,.393,.364],[s*.058,.414,.355],.005,'4f3120')
 return finish()
}
const actors=[person(true),person(false),beagle()]


const mat94=gl.getUniformLocation(program,'camera94'),origin94=gl.getUniformLocation(program,'root94'),action94=gl.getUniformLocation(program,'action94'),pose94=gl.getUniformLocation(program,'pose94')
function paint94(rows,list){
 if(!list.length)return
 gl.useProgram(program)
 gl.uniformMatrix4fv(mat94,false,new Float32Array(rows.flatMap((_,j)=>rows.map(r=>r[j]))))
 for(let pass=0;pass<2;pass++){
  if(!pass){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
  else {gl.disable(gl.BLEND);gl.depthMask(true)}
  for(const a of list){
   const shape=pass?actors[a.i]:shadow
   gl.uniform4f(origin94,a.x,a.y,a.z,a.yaw)
   gl.uniform4f(action94,[1.013,1.057,1.018][a.i],a.i,a.t,a.run||0)
   gl.uniform4f(pose94,a.hold||0,a.tilt||0,a.phase||0,a.pet||0)
   gl.bindVertexArray(shape.vao);gl.drawElements(gl.TRIANGLES,shape.count,gl.UNSIGNED_INT,0)
  }
 }
 gl.bindVertexArray(null)
}
return paint94

}
// Coordinates in the accepted house, with +Z facing the terrace sofa.
const cast94=(()=>{
 const pi=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t
 function ease(t){t=clamp(t);return t*t*(3-2*t)}
 function angle(a,b,t){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t}
 const sx=7.12,sz=3.08,h=3.467
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let movie=null,last=0,clock=0,gaze=-.8,raf=0
 const dog={x:15.53,z:-3.02,mode:'play',yaw:-1.64,phase:0,run:0,pet:0,until:0,cool:0,direction:1}
 const body=document.body, veil=document.createElement('div')
 veil.id='veil94';body.append(veil)
 const atDeck=()=>walker.floor==='upper'&&walker.x<10.25&&walker.z>.22&&walker.z<7.96
 function close(){
  if(!atDeck()||movie)return false
  const dx=sx-walker.x,dz=sz-walker.z,d=Math.hypot(dx,dz)
  return d<2.04&&(dx*Math.sin(walker.yaw)-dz*Math.cos(walker.yaw))>d*.47
 }
 function start(){
  if(movie||!atDeck()||byId('paper9').open)return
  stopWalking();walkDrag=null
  movie={frameTime:performance.now(),elapsed:0,yaw:walker.yaw,pitch:walker.pitch,gaze,from:[walker.x,4.98,walker.z]}
  body.classList.add('hug94');byId('restart9').disabled=true
  log95.add('hug');
  schedule()
 }
 function finish(render=true){
  if(!movie)return
  movie=null;veil.style.opacity='0';body.classList.remove('hug94');byId('restart9').disabled=false
  log95.flash()
  Object.assign(walker,{floor:'upper',x:8.69,z:3.08,yaw:-pi/2,pitch:-.265,previewAngle:32})
  gaze=pi/2;stopWalking();progress9.hug=true;saveStory();walkStage.focus({preventScroll:true});if(render)draw()
 }
 function entered(){
  if(!progress9.hug&&!movie&&atDeck()&&walker.x<10.17&&walker.z>.34)start()
 }
 function camera(){
  if(!movie)return null
  const t=movie.elapsed
  if(t<1.1){
   let f=ease(t/.98)
   return {eye:movie.from,yaw:angle(movie.yaw,Math.atan2(sx-movie.from[0],movie.from[2]-sz),f),pitch:mix(movie.pitch,-.187,f),f:32}
  }
  if(t>=7.55)return {eye:[8.69,4.98,3.08],yaw:-pi/2,pitch:-.265,f:32}
  const k=reduced.matches?.7:ease((t-1.08)/5.95),a=mix(.08,.481,k),r=2.82-.415*Math.sin(k*pi)
  const eye=[7.9+r*Math.sin(a),4.73-.16*k,sz-r*Math.cos(a)]
  return {eye,yaw:pi+a,pitch:-Math.atan2(eye[1]-4.361,r),f:24.6}
 }
 function people(){
  let t=movie.elapsed
  if(t>=7.55)return [{i:0,x:sx,y:h,z:sz,yaw:pi/2,t}]
  if(t<1.1)return [{i:0,x:sx,y:h,z:sz,yaw:angle(movie.gaze,Math.atan2(movie.from[0]-sx,movie.from[2]-sz),ease(t/.84)),tilt:.09*ease(t/.74),t}]
  const a=ease((t-1.46)/1.32),b=ease((t-5.95)/1.26),k=a-b
  const hold=ease((t-1.84)/1.16)-ease((t-5.72)/1.09)
  const walk=Math.sin(pi*a)+Math.sin(pi*b),phase=(a+b)*2*pi
  return [0,1].map(i=>{
   const sign=i?1:-1
   return {i,x:7.9+sign*mix(.78,.222,k),y:h,z:sz+sign*.19*k,yaw:-sign*pi/2,t,hold,phase:phase+(i?pi:0),run:walk,tilt:sign*.012*Math.sin(t*1.8)}
  })
 }
// Keep the dog ahead of an approaching walker and give it room to turn back.
 let dip=0,lookAway=false
 const inYard=()=>walker.floor==='ground'&&walker.x>=14.47&&walker.x<=15.84&&walker.z> -8.1&&walker.z<.28
 const greeting=()=>inYard()&&(dog.mode==='greet'||dog.mode==='cuddle')
 function canPet(){
  if(!inYard()||dog.mode==='cuddle')return false
  const dx=dog.x-walker.x,dz=dog.z-walker.z,d=Math.hypot(dx,dz)
  return d>.38&&d<=2.18&&dx*Math.sin(walker.yaw)-dz*Math.cos(walker.yaw)>.72*d
 }
 function dogTick(dt){
  const w=walker,outside=inYard(),dist=()=>Math.hypot(w.x-dog.x,w.z-dog.z)
  function mode(name,seconds){dog.mode=name;dog.until=clock+seconds}
  if(!outside){dog.met=false;dog.cool=0}
  if(!outside&&dog.mode!=='play'){
   Object.assign(dog,{x:15.43,z:-3.05,mode:'play',pet:0,run:0,cool:0})
  }
  if(dog.mode==='play'&&outside&&!dog.met&&clock>=dog.cool&&dist()<4.85){
   dog.met=true
   lookAway=false
   dog.direction=w.z> -2.35?-1:w.z< -5.7?1:Math.cos(w.yaw)>=0?-1:1
   mode('greet',8)
  }
  let x=15.48+.1*Math.sin(clock*2.2),z=-3.55+1.05*Math.sin(clock*1.28+.7),speed=1.31
  if(greeting()){
   if(clock>=dog.until||dog.mode==='cuddle'&&dist()>2.6){
    dog.cool=clock+12;mode('return',3.2)
   }else if(dog.mode==='cuddle'){
    // Stay where the player reached us, even when they turn or walk away.
    x=dog.x;z=dog.z
   }else{
    x=clamp(w.x,14.92,15.48)
    z=clamp(w.z+dog.direction*1.48,-7.56,.05)
    speed=3.5
   }
  }
  if(dog.mode==='return'){
   x=15.4;z=-3.25;speed=2.62
   if(Math.hypot(dog.x-x,dog.z-z)<.14||clock>dog.until)mode('play',0)
  }
  const dx=x-dog.x,dz=z-dog.z,len=Math.hypot(dx,dz),move=Math.min(speed*dt,len)
  if(len>.001){dog.x+=dx*move/len;dog.z+=dz*move/len}
  const cuddle=dog.mode==='cuddle',walking=move>dt*.18
  const target=cuddle||dog.mode==='greet'&&!walking?Math.atan2(w.x-dog.x,w.z-dog.z):walking?Math.atan2(dx,dz):-1.57+.24*Math.cos(clock*2.3)
  dog.yaw=angle(dog.yaw,target,1-Math.exp(-dt*9))
  dog.pet=mix(dog.pet,+cuddle,1-Math.exp(-dt*6))
  dog.phase+=move*7.8
  dog.run=mix(dog.run,clamp(move/Math.max(.001,dt)*.81),1-Math.exp(-dt*10))
  const ahead=(dog.x-w.x)*Math.sin(w.yaw)-(dog.z-w.z)*Math.cos(w.yaw)>.58*dist()
  const windowView=!outside&&w.x>11.6&&w.x<14.34&&w.z> -5.7&&w.z< -1.37&&Math.sin(w.yaw)>.71
  const aim=(greeting()||canPet())&&ahead&&!lookAway?-Math.atan2(1.1,Math.max(.74,dist())):windowView&&ahead?-.31:0
  dip=mix(dip,aim?Math.min(0,aim-w.pitch):0,1-Math.exp(-dt*5))
 }
 function pet(){
  if(!canPet())return
  lookAway=false
  dog.mode='cuddle'
  dog.until=clock+4.2;dog.phase+=1.5;log95.add('dog')
  draw()
 }
 function dogVisible(){return walker.floor==='ground'&&walker.x>8.1&&walker.z<3.7&&walker.z> -10.1}

 function girlVisible(){return walker.floor==='upper'&&walker.z> -6.2&&walker.x>4.97&&walker.x<13.06||walker.floor==='flight'||walker.floor==='ground'&&walker.z>8.1}
 function update(now){
  const dt=last?clamp((now-last)/1000,0,.1):0;last=now;clock+=dt
  if(movie){
   const t=movie.elapsed+=clamp((now-movie.frameTime)*.001,0,.22);movie.frameTime=now
   veil.style.opacity=String(ease((t-.86)/.24)-ease((t-1.1)/.25)+ease((t-7.31)/.24)-ease((t-7.55)/.27))
   if(t>=7.83){finish(false);return}
  }else{
   if(dogVisible())dogTick(dt)
   if(girlVisible()){
    let dx=walker.x-sx,dz=walker.z-sz
    let watch=atDeck()||walker.floor==='flight'&&walker.x<11.6||walker.floor==='upper'&&openings7[5].progress>.6&&walker.z> -2.1
    gaze=angle(gaze,watch?Math.atan2(dx,dz):-.8+.15*Math.sin(clock*.6),1-Math.exp(-dt*3.25))
   }
  }
 }
 function list(){
  if(movie)return people()
  let actors=[]
  if(girlVisible())actors.push({i:0,x:sx,y:h,z:sz,yaw:gaze,t:clock,tilt:.04*Math.sin(clock*1.42)})
  if(dogVisible())actors.push({...dog,i:2,y:.044,t:clock,tilt:.096*Math.sin(clock*2.4)})
  return actors
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(now){
  raf=0
  if(!ready||document.hidden||byId('paper9').open||byId('routeMap').open)return
  if(!movie&&!dogVisible()&&(!girlVisible()||walker.floor==='ground'))return
  const active=movie||dogVisible()||atDeck()||walker.floor==='flight'
  if(!walkFrame&&(!walkDrag||movie)&&now-last>(active?29:105))draw()
  if(!reduced.matches||movie||dogVisible())schedule()
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(movie)movie.pauseAt=performance.now()}
  else {if(movie&&movie.pauseAt){movie.frameTime=performance.now();movie.pauseAt=0}schedule()}
 })
 window.addEventListener('keydown',e=>{
  if(!movie||e.metaKey||e.ctrlKey||e.altKey)return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.key==='Escape')finish()
 },true)
 return {get playing(){return !!movie},
  get greeting(){return canPet()},get petting(){return inYard()&&dog.mode==="cuddle"},pet,manual(){dip=0;lookAway=true},viewPitch(){return dogVisible()?clamp(walker.pitch+dip,-1.03,1.03):walker.pitch},camera,list,start,entered,near:close,
  blocks:(x,z)=>Math.hypot(x-sx,z-sz)<.64,
  tick(){update(performance.now());if(movie||dogVisible()||girlVisible())schedule()}}
})()

async function startWalkRenderer(canvas) {
  const gl = canvas.getContext("webgl2", {antialias:true, alpha:true});
  if (!gl) throw new Error("WebGL 2 is unavailable");
  const program = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, `#version 300 es
      layout(location=0) in vec3 position;
      layout(location=1) in vec3 colorOrNormal;
      layout(location=2) in vec3 finish;
      layout(location=3) in vec2 coordinates;
      uniform mat4 camera;
      uniform float minutes5; uniform highp int finishType;
      uniform vec4 doorPose;
      out vec3 world, surface, detail;
      out vec2 uv;
      void main(){
        world=position;
        surface=colorOrNormal;
        detail=finish;
        uv=coordinates;
        if(doorPose.x>0.){
          float c=cos(doorPose.z),t=sin(doorPose.z);
          mat2 spin=mat2(c,t,-t,c);
          world.xz=spin*(world.xz-doorPose.xy)+doorPose.xy+vec2(doorPose.w,0.);
          surface.xz=spin*surface.xz;
        }
    
        if(finishType==29 && position.y>5.58) world.y+=.039*sin(minutes5*1.22);
        gl_Position=camera*vec4(world,1.0);
      }`],
    [gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float;
      uniform sampler2D baseColor;
      uniform bool asset, textured, emissive;
      uniform vec3 factor, eye;
      uniform vec3 fireCenter, lampCenter;
      uniform vec4 contactBoxes[4];
      in vec3 world, surface, detail;
      in vec2 uv;
      out vec4 result;

      vec3 encodeSRGB(vec3 c) {
        return mix(12.92*c, 1.055*pow(max(c,vec3(0)),vec3(1.0/2.4))-.055, greaterThan(c,vec3(.0031308)));
      }

      precision highp sampler3D;
uniform sampler3D roomOcclusion;
uniform highp int finishType;

float hash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx)*.1031);
    p3 += dot(p3, p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
}

float studioShadows(vec3 p,vec3 n) {
    vec3 dim=vec3(4.12,2.48,4.96);
    float close=texture(roomOcclusion,(p+.05*n)/dim).r;
    float middle=texture(roomOcclusion,(p+.112*n)/dim).g;
    float wide=texture(roomOcclusion,(p+.24*n)/dim).b;
    float wall=min(min(p.x,4.1-p.x),min(p.z,4.92-p.z));
    float seam=.19*exp(-8.*max(0.,wall))*(.44+.56*abs(n.y));
    return clamp(1.12-.29*close-.26*middle-.23*wide-seam,.59,1.);
}

vec3 studioLight(vec3 p,vec3 n,vec3 toEye,vec3 paint) {
    vec3 diffuse=paint;
    bool floorboard=p.y<.001 && n.y>.7;
    if(floorboard){
        float row=floor(p.z*5.);
        vec2 tile=vec2((p.x+.481*row)/1.54,p.z*5.);
        vec2 edge=abs(fract(tile)-.5);
        float lines=smoothstep(.496,.499,edge.x)+smoothstep(.48,.5,edge.y);
        float grain=sin(451.*p.z+4.*sin(4.3*p.x+p.z*29.)+sin(83.*p.z));
        diffuse=vec3(.633,.435,.34)*(.92+.13*hash2(floor(tile))-.18*lines+.028*grain);
    }
    float fiber=hash2(floor(p.xy*670.)+floor(p.z*659.));
    if(finishType==1) {
        float grain=p.x*3.+p.z*23.+p.y*34.;
        diffuse*=.985+.032*sin(19.*grain+3.*sin(.73*grain+2.*p.x))+.023*fiber;
    }
    if(finishType==2) diffuse*=.945+.096*fiber;
    if(p.y>2.427 && n.y<-.7) diffuse=vec3(.92,.845,.786);
    vec3 spot=vec3(2.11,2.36,1.55)-p;
    vec3 soft=vec3(1.9,2.33,3.66)-p;
    vec3 rgb=vec3(2.06,1.684,.15)-p;
    vec3 hifi=vec3(.29,1.39,3.53)-p;
    vec3 pc=vec3(2.08,1.07,.54)-p;
    vec3 spill=mix(vec3(.62,.23,1.),vec3(.03,.72,1.),smoothstep(1.55,2.52,p.x));
    rgb.x*=.26;
    hifi.z*=.65;
    vec3 light=vec3(.786,.766,.792)+.092*n.y;
    light+=vec3(.55,.483,.389)*max(0.,dot(n,normalize(spot)))/(1.+.43*dot(spot,spot));
    light+=vec3(.54,.408,.356)*max(0.,dot(n,normalize(soft)))/(1.+.36*dot(soft,soft));
    light+=vec3(.158,.173,.205)*max(0.,n.z)+vec3(.083,.077,.078)*abs(n.x);
    light+=.79*spill*exp(-12.*dot(rgb,rgb));
    light+=vec3(.04,.11,.27)*exp(-2.3*dot(pc,pc));
    light+=vec3(.46,.18,.23)*exp(-1.6*dot(hifi,hifi));
    float edge=min(min(p.x,4.1-p.x),min(p.z,4.92-p.z));
    light+=vec3(.46,.28,.116)*exp(-4.6*abs(p.y-2.27)-5.*max(0.,edge));
    if(p.x<.54 && p.y<.22) light+=vec3(.62,.29,.13)*smoothstep(2.23,2.56,p.z)*smoothstep(-4.82,-4.47,-p.z);
    float ao=studioShadows(p,n);
    if(p.y>2.426 && n.y<-.7) light+=.41;
    if(p.y<.022 && n.y>.65) {
        vec2 foot = p.xz-vec2(2.37,1.42);
        ao*=1.-.34*exp(-dot(foot,foot)*11.);
        vec2 under = max(abs(p.xz-vec2(3.48,3.53))-vec2(.285,.962),0.);
        ao*=1.-.52*exp(-dot(under,under)*30.);
        vec2 base = max(abs(p.xz-vec2(2.07,.432))-vec2(.86,.23),0.);
        ao*=1.-.32*exp(-dot(base,base)*9.);
    }
    vec3 color=diffuse*light*ao;
    if(p.z<.106) color+=.28*spill*exp(-22.*dot(rgb,rgb));
    if(p.z<1.1){
        vec3 fromRing=p-vec3(.957,1.55,.775);
        float halo=length(fromRing.xy)-.18;
        color+=vec3(.16,.116,.087)*exp(-8.*(halo*halo+fromRing.z*fromRing.z));
    }
    float shine=finishType==3 ? .215 : (finishType==2 ? .018 : .062);
    vec3 incident=normalize(spot+soft);
    color+=shine*pow(max(dot(n,normalize(incident+toEye)),0.),27.)*ao;
    if(finishType==4){
        vec3 r=reflect(-toEye,n);
        color=paint*(.7+.3*r.y)+vec3(.63,.59,.71)*pow(abs(sin(6.*r.x+5.*r.z)),16.);
    }
    if(p.z>2.29 && p.y<2.42){
        vec3 delta=p-vec3(1.838,2.187,3.53);
        vec2 uv=abs(n.x)>.82?p.zy:p.xy;
        if(abs(n.y)>.82) uv=p.xz;
        vec2 field=uv*3.72;
        float pick=hash2(floor(field));
        float ds=length(fract(field)-.25-.48*vec2(pick,hash2(floor(field)+89.)));
        vec3 sparkle=mix(vec3(.22,.38,.63),vec3(.69,.27,.25),fract(pick*2.7));
        if(pick>.31 && length(delta)>.55)
            color+=sparkle*(.46*exp(-ds*ds*140.)+.08*exp(-ds*ds*15.));
    }
    return color;
}
uniform sampler3D decorOcclusion;
float softOcclusion(vec3 p,vec3 n){
    vec3 uv=(p-vec3(3.0,.14,-8.0))/vec3(11.2,3.2,11.2);
    vec3 stepN=n/vec3(11.2,3.2,11.2);
    float a=texture(decorOcclusion,uv+.068*stepN).r;
    float b=texture(decorOcclusion,uv+.16*stepN).g;
    float c=texture(decorOcclusion,uv+.32*stepN).b;
    return max(.53,1.085-.25*a-.29*b-.235*c);
}
vec3 remodel(vec3 p,vec3 n,vec3 eyeDir,vec3 paint,vec3 old,bool gym){
    float ao=softOcclusion(p,n);
    vec3 color=old;
    if(gym){
        vec3 win=vec3(14.1,2.24,-3.12)-p;
        vec3 l=normalize(win);
        vec3 lamp=vec3(11.75,2.53,-3.05)-p;
        vec3 track=vec3(8.32,2.56,-2.04)-p;
        float side=max(dot(n,l),0.)/(1.+.105*dot(win,win));
        float spot=max(dot(n,normalize(lamp)),0.)/(1.+.39*dot(lamp,lamp));
        float accent=max(dot(n,normalize(track)),0.)/(1.+.44*dot(track,track));
        vec3 albedo=paint;
        if(!asset && p.y>.24 && (p.z< -7.73 || p.x<7.53 || p.z>-.95 || p.x>14.03) && paint.r>.55)
            albedo=vec3(.876,.841,.787);
        if(!asset && p.y<.217 && paint.r<.36){
            vec2 cell=mod(p.xz,.56);
            float rubber=hash2(floor(420.*p.xz));
            albedo=vec3(.284,.287,.30)*(.955+.113*rubber);
            if(min(cell.x,cell.y)<.003)albedo*=.79;
        }
        if(finishType==11){
            vec3 r=reflect(-eyeDir,n);
            return mix(vec3(.38,.41,.42),vec3(.89,.855,.77),smoothstep(-.52,.22,r.y))+.09*smoothstep(.88,.99,cos(r.x*10.+r.y*3.));
        }
        color=albedo*(vec3(.753,.734,.724)+.14*max(n.y,0.)+side*vec3(.34,.395,.45)
               +(.55*spot+.565*accent)*vec3(1.,.843,.65));
        if(finishType==3)color+=.32*pow(max(0.,dot(n,normalize(l+eyeDir))),23.);
        if(p.y<.226) {
            vec2 q=max(abs(p.xz-vec2(13.44,-2.47))-vec2(.32,.77),0.);
            color*=1.-.36*exp(-27.*dot(q,q));
        }
        color+=vec3(.17,.093,.038)*exp(-6.*length(p-vec3(11.59,2.35,-1.05)));
    }else{
        if(!asset && abs(p.z+2.68)<.012 && abs(n.z)>.99){
            color=vec3(.884,.813,.725)*(.9+.073*cos((p.x-5.8)*1.8));
            color*=1.-.16*exp(-6.*max(0.,p.y-.185));
        }
        vec3 d=vec3(5.79,2.08,-.324)-p;
        color+=paint*max(dot(n,normalize(d)),0.)*vec3(.36,.238,.088)/(1.+dot(d,d)*1.3);
        if(p.x>9.82){
            float f=abs(abs(p.z-1.253)-.89);
            color+=paint*vec3(.28,.197,.1)*exp(-f*f*4.-abs(p.y-2.14)*1.64);
        }
    }
    if(finishType==1){
        float grain=sin(83.*p.y+55.*p.z+88.*p.x+2.*sin(28.*p.z+9.*p.x));
        color*=1.+grain*.027;
    }
    if(finishType==12)return paint*vec3(1.025,.991,.953);
    if (!gym) {
        float blend=smoothstep(-2.69,-2.54,p.z)*(1.-smoothstep(2.65,2.95,p.z));
        ao=mix(1.,ao,blend);
    }
    return color*ao;
}
uniform sampler3D upperAO;
uniform float minutes5;
float linenNoise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash2(i),hash2(i+vec2(1,0)),u.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),u.x),u.y);
}
float atmosphere(vec3 p,vec3 n){
 vec3 q=(p-vec3(5.,3.36,-6.2))/vec3(9.28,3.2,6.4);
 vec3 k=n/vec3(9.28,3.2,6.4);
 float a=texture(upperAO,q+.055*k).r;
 float b=texture(upperAO,q+.137*k).g;
 float c=texture(upperAO,q+.284*k).b;
 return clamp(1.10-.31*a-.25*b-.25*c,.51,1.);
}
vec3 galaxy(vec2 v){
 vec2 u=vec2(v.x+v.y*.66,v.y-v.x*.65);
 float fog=linenNoise(u*vec2(2.,.74))*.55+linenNoise(5.*v)*.28+.17*linenNoise(18.*v);
 float milky=exp(-pow(abs(u.x-.79)+.01,2.)*3.4);
 vec3 color=mix(vec3(.064,.104,.202),vec3(.176,.32,.47),fog);
 color+=milky*vec3(.22,.143,.169)*fog;
 for(int i=0;i<3;i++){
   vec2 p=v*(11.+19.*float(i));float r=hash2(floor(p));
   vec2 d=fract(p)-.25-.5*vec2(hash2(floor(p)+.9),hash2(floor(p)+.31));
   float glow=.68+.3*sin(minutes5*1.6+r*432.);
   if(r>.71)color+=vec3(1.,.886,.707)*glow*(.95*exp(-dot(d,d)*439.)+.18*exp(-dot(d,d)*37.));
 }
 return color;
}
vec3 fire5(vec2 v){
 float f=linenNoise(vec2(v.x*8.,v.y*3.-minutes5*1.78));
 float u=v.x+.033*sin(minutes5*2.33+v.y*12.)+.05*f;
 float h=sin(u*37.+f*3.)*.11+linenNoise(vec2(u*6.,minutes5*.8))*.42+.178;
 h*=1.-pow(abs(v.x-.5)*1.98,3.);
 float y=v.y/max(.01,h);
 vec3 c=vec3(.093,.042,.031)+vec3(.6,.147,.026)*exp(-2.36*y);
 c+=vec3(1.,.34,.038)*(1.-smoothstep(.42,1.09,y));
 c+=vec3(.115,.55,.264)*(1.-smoothstep(.15,.59,y));
 return c;
}
vec3 finish5(vec3 p,vec3 n,vec3 e,vec3 paint,vec3 old){
 if(finishType==25)return vec3(1.,.924,.696);
 if(finishType==27)return vec3(1.,.78,.27);
 bool upstairs=p.y>=3.449&&p.y<6.461&&p.z> -5.94&&p.z<-.254&&p.x>5.038&&p.x<14.043;
 bool kitchen=p.y>.18&&p.y<2.99&&p.x>3.271&&p.x<5.91&&p.z>-.58&&p.z<2.93;
 if(!upstairs&&!kitchen)return old;
 if(finishType==21)return galaxy(p.xz);
 if(finishType==22)return fire5(vec2(uv.x,1.-uv.y));
 vec2 a=abs(n.x)>.6?p.zy:(abs(n.y)>.6?p.xz:p.xy);
 if(finishType==23){
   vec2 cells=a*vec2(1.94,3.21);cells.x+=floor(cells.y)*.5;
   vec2 d=abs(fract(cells)-.5);
   float m=smoothstep(.479,.497,max(d.x,d.y));
   paint*=.934+.134*hash2(floor(cells))+.113*(linenNoise(a*22.)-.5)+.058*(hash2(floor(a*262.))-.5)-.167*m;
 }else if(finishType==24){
   vec2 t=a*vec2(5.,.827);t.y+=hash2(vec2(floor(t.x),11.));
   float seam=smoothstep(.484,.50,abs(fract(t.x)-.5))+.74*smoothstep(.497,.5,abs(fract(t.y)-.5));
   paint*=.77+.236*hash2(floor(t))+.10*linenNoise(a*vec2(111.,3.))-.268*seam;
 }else if(finishType==33){
   paint*=.935+.112*linenNoise(a*vec2(8.,95.)+sin(a*5.)*.57)+.035*sin(a.y*359.+4.*sin(a.x*15.));
 }
 if(kitchen){
   if(!asset)return old;
   vec3 d=vec3(5.55,2.6,2.93)-p;
   float shelf=max(0.,1.-abs(p.x-3.53)*2.6);
   float wash=shelf*exp(-4.4*abs(p.y-1.657));
   float high=shelf*exp(-5.*abs(p.y-2.11));
   float sun=max(0.,dot(n,normalize(d)));
   vec3 color=paint*(vec3(.782,.76,.741)+.19*sun+.087*max(n.y,0.)+vec3(.41,.288,.134)*(wash+high));
   color*=1.-.17*exp(-max(0.,p.y-.188)*5.);
   color+=vec3(.072,.053,.042)*pow(max(0.,dot(n,normalize(normalize(d)+e))),22.);
   return color;
 }
 float ao=atmosphere(p,n);
 if(p.x>10.47){
   vec3 d=vec3(12.31,5.98,-2.27)-p;
   float beam=exp(-4.*pow(abs(mod(p.x-12.31+.57,1.14)-.57),2.));
   float top=exp(-6.*abs(p.z+.51)-2.17*abs(p.y-5.845));
   vec3 c=paint*(.736+.256*max(dot(n,normalize(d)),0.)+.145*max(0.,n.y)+beam*.127)+vec3(.44,.29,.154)*top;
   return c*ao+.182*pow(max(0.,dot(n,normalize(normalize(d)+e))),29.);
 }
 vec3 win=vec3(7.21,5.42,-.31)-p,fire=vec3(5.50,4.16,-2.43)-p;
 vec3 key=vec3(7.65,5.921,-3.55)-p, lamp=vec3(7.98,4.64,-.98)-p;
 float bounce=1./(1.+dot(win,win)*.127);
 float flicker=.94+.055*sin(4.3*minutes5)+.035*cos(8.1*minutes5);
 float hearth=flicker/(1.+dot(fire,fire)*1.14);
 float topLight=max(0.,dot(n,normalize(key)))/(.84+dot(key,key)*.114);
 vec3 light=vec3(.755,.689,.634)+bounce*(.26+.42*max(dot(n,normalize(win)),0.))*vec3(.93,1.,1.068);
 light+=vec3(.379,.263,.138)*topLight+vec3(.17,.129,.114)*max(0.,n.y);
 light+=vec3(.87,.521,.163)/(1.+6.*dot(lamp,lamp));
 light+=vec3(.714,.324,.106)*hearth;
 if(p.x>9.78)light+=vec3(.41,.25,.094)*exp(-6.*abs(p.y-6.125));
 if(p.x<5.44)light+=vec3(.649,.384,.123)*exp(-3.*length(vec2(abs(p.z+2.425)-1.31,p.y-5.54)));
 if(finishType==28)paint+=vec3(.053,.088,.08)*(1.-max(dot(e,n),0.));
 float gloss=finishType==26?.37:((finishType==33||finishType==28)?.08:.031);
 vec3 c=paint*ao*light;
 c+=gloss*pow(max(dot(normalize(normalize(key)+e),n),0.),20.);
 c+=vec3(.133,.049,.017)*hearth;
 c+=vec3(.095,.073,.04)*exp(-2.*dot(key,key));
 return c;
}
      float floorContact() {
        float amount=0.0;
        for (int i=0;i<4;i++) {
          vec2 d=(world.xz-contactBoxes[i].xy)/contactBoxes[i].zw;
          amount=max(amount,exp(-dot(d,d)));
        }
        return amount;
      }

      void main() {
if(finishType==79 || finishType==77){
  // Both meshes sample the same panorama. No edge between sea plane and skybox.
  vec3 d=normalize(world-eye);
  float h=d.y, t=atan(d.x,d.z);
  float ridge=.028*sin(4.*t)+.013*cos(13.*t)+.008*sin(24.*t)-.023;
  vec3 air=vec3(.826,.915,.915);
  vec3 sky=mix(air,vec3(.318,.687,.91),smoothstep(-.015,.61,h));
  vec2 cp=d.xz*5./max(.12,h+.16);
  float cloud=.60*linenNoise(cp)+.27*linenNoise(cp*2.1)+.13*linenNoise(cp*4.4);
  sky+=vec3(.135,.11,.094)*smoothstep(.48,.9,cloud)*smoothstep(.048,.25,h);
  vec3 land=mix(air,vec3(.54,.708,.715),.53+.40*smoothstep(-.069,.024,h));
  vec3 farColor=mix(land,sky,smoothstep(-.0018,.0018,h-ridge));
  float depth=(eye.y+1.008)/max(.008,-h);
  vec2 water=eye.xz+depth*d.xz;
  vec3 sea=mix(vec3(.109,.568,.696),vec3(.507,.751,.803),smoothstep(6.,42.,depth));
  sea+=.026*(1.-smoothstep(6.,19.,depth))*(linenNoise(water*vec2(1.5,9.))-.5);
  float edge=-.063-.012*(eye.y-1.7);
  result=vec4(mix(sea,farColor,smoothstep(edge-.002,edge+.002,h)),1.);
  return;
}

        float x=world.x, y=world.y, z=world.z;
        vec3 toEye=normalize(eye-world);
        vec3 n=normalize(asset ? surface : cross(dFdx(world),dFdy(world)));
        if (dot(n,toEye)<0.0) n=-n;
        vec3 paint=asset ? encodeSRGB((textured ? texture(baseColor,uv).rgb : vec3(1))*factor) : surface;
        if(finishType==41)paint=encodeSRGB(texture(baseColor,fract(world.xz*1.32)).rgb);
        bool room=x>3.23 && x<10.19 && y>.177 && y<3.30 && z>-2.69 && z<8.06;
        bool floorboard=room && !asset && y<=.190 && n.y>.75;
        bool plaster=room && !asset && (!floorboard && (y>3.10 ||
          ((x<3.29 || x>9.985 || z>7.83) && paint.r>.60)));
        if (!asset && detail.x>4.5 && detail.x<5.5) {
          float wave=.48+.20*sin(detail.y*6.2+x*1.7);
          float stripe=abs(detail.z-wave);
          paint=mix(vec3(.08,.17,.36),vec3(.31,.61,.80),detail.z*.55+.34*(1.0-smoothstep(.02,.17,stripe)));
        }
        if (plaster) paint=vec3(.86,.82,.76);
        if (floorboard) {
          float row=floor((z+.31)/.28);
          vec2 grid=mod(vec2(x+.42*row,z+.31),vec2(1.48,.28));
          vec2 seams=min(grid,vec2(1.48,.28)-grid);
          float grain=.018*sin(105.0*x+3.0*sin(z*7.0));
          float board=.96+.07*sin(row*6.3+floor(x+.42*row));
          float line=1.0-min(smoothstep(.002,.009,seams.x),smoothstep(.001,.007,seams.y));
          paint=vec3(.667,.471,.341)*(board-.17*line+grain);
        }

        float above=max(n.y,0.0);
        if(floorboard){
          float row=floor(z/.285);
          float wood=.91+.07*linenNoise(vec2(x*1.3,z*29.))+.035*sin(z*194.+sin(x*1.4+row)*5.);
          paint*=mix(vec3(1.),vec3(.91,.78,.77)*wood,smoothstep(2.7,3.7,z));
        }
        if(asset && world.x>5.26 && world.x<7.22 && z> -5.92 && z< -4.92 && y<4.53 && y>3.55){
          if(paint.r>paint.g*1.26 && paint.g>paint.b*1.13)paint*=vec3(.99,.54,.66);
          if(paint.g>paint.r*1.12)paint=vec3(.51,.16,.19);
        }
    
        vec3 pixel=paint*(.89+.13*above);
        if (room) {
          vec3 delta=vec3(3.32,2.107,4.92)-world;
          vec3 daylight=normalize(delta);
          float direct=max(dot(n,daylight),0.0)/(1.0+.11*dot(delta,delta));
          float ambient=.76+.16*above;
          if (plaster && y>3.10) ambient+=.13;
          vec3 intensity=vec3(ambient)+direct*vec3(.26,.25,.20)+.0616*vec3(.87,.95,1.08);
          pixel=paint*intensity;
          vec3 fire=world-fireCenter, lamp=world-lampCenter;
          pixel+=exp(-dot(fire,fire)/1.7)*vec3(.12,.057,.016);
          pixel+=exp(-dot(lamp,lamp)/1.3)*vec3(.068,.045,.019);
          if (y<.57) pixel*=1.0-.43*floorContact()*exp(-max(y-.185,0.0)*12.0);
          float highlight=pow(max(dot(n,normalize(daylight+toEye)),0.0),32.0);
          pixel+=.014*highlight*vec3(1.0,.92,.78);
        }
        if (y>=3.449 && y<6.47 && z<-.12 && z>-5.94 && x<10.43) {
          bool bedroom=x<4.97;
          vec3 light=vec3(bedroom ? 2.4 : 7.1,5.25,-.12)-world;
          float sun=max(dot(n,normalize(light)),0.0)/(1.0+.084*dot(light,light));
          if (!asset && y<3.46 && n.y>.7) {
            float row=floor(z/.24);
            float seam=step(.004,mod(z,.24))*step(.004,mod(x+.45*row,1.42));
            paint=vec3(.745,.562,.413)*(.87+.11*seam+.037*sin(row*2.0)+.015*sin(95.0*z+sin(8.0*x)));
          } else if (!asset && surface.r>.62 && (x<.27 || x>10.38 || abs(x-4.97)<.09 || z>-.27 || z< -5.92 || y>6.44)) {
            paint=bedroom ? vec3(.944,.888,.788) : vec3(.918,.866,.786);
          }
          float occlusion=.09*exp(-max(y-3.45,0.0)*6.0);
          pixel=paint*(vec3(.83+.15*above-occlusion)+sun*vec3(.27,.26,.23));
          vec3 lamp=world-(bedroom ? vec3(4.60,4.45,-4.20) : vec3(7.30,4.55,-.57));
          pixel+=vec3(.101,.061,.023)*exp(-dot(lamp,lamp)/1.28);
        }
        vec3 local=world-vec3(3.28,.19,-7.74);
        if(local.x>=-.001 && local.x<4.101 && local.y>=-.012 && local.y<2.435 && local.z>=-.001 && local.z<4.923) {
          pixel=studioLight(local,n,toEye,paint);
        }
        if(finishType==40 && texture(baseColor,uv).a<.30)discard;
        bool gym4=x>7.519 && x<14.055 && z<-.747 && z>-7.759;
        if (y>.176 && y<2.65 && (gym4 || (z>-2.685 && z<2.96 && x<10.02 && x>3.269)))
            pixel=remodel(world,n,toEye,paint,pixel,gym4);
        if (asset && emissive) pixel=paint*1.11;
        pixel=finish5(world,n,toEye,paint,pixel);
        if(y<3.25 && y>.19 && z>3.1 && z<7.84 && x>3.26 && x<10.01){
          float soft=exp(-.22*(x-5.1)*(x-5.1))*smoothstep(3.2,4.,z);
          float bars=smoothstep(.015,.095,abs(fract((z+.49*x)*1.64)-.5));
          if(n.y>.65)pixel+=vec3(.058,.039,.016)*soft*bars;
        }
        if(!asset && x> -2.96 && x<.73 && z>.54 && z<7.93 && abs(y+.20)<.012){
          float ripple=sin(z*13.+sin(x*7.))*cos(x*8.+sin(z*3.));
          pixel=mix(vec3(.19,.57,.61),vec3(.62,.84,.81),.35+.13*ripple+.13*sin(z*5.-x*7.));
        }
    // Directional window light and contact shadows are local to the renovated rooms.
if (z>2.95 && z<8.07 && x>3.265 && x<10.01 && y>.177 && y<3.25){
    vec3 sun=normalize(vec3(-.85,1.32,.51));
    float horizontal=clamp(n.y,0.,1.);
    float projZ=z+.39*(x-3.26), projY=y+.45*(x-3.26);
    float edgeZ=smoothstep(2.91,3.41,projZ)*(1.-smoothstep(7.28,7.74,projZ));
    float edgeY=smoothstep(.16,.46,projY)*(1.-smoothstep(2.88,3.16,projY));
    float frameZ=smoothstep(.026,.095,abs(fract((projZ-2.92)/.84)-.5));
    float frameY=smoothstep(.025,.10,abs(fract((projY-.14)/.84)-.5));
    float light=edgeZ*edgeY*frameY*frameZ;
    float ambient=.83+.115*horizontal+.067*max(0.,dot(n,sun));
    float depth=max(0.,dot(n,sun))*(.094+.24*light);
    pixel=pixel*ambient+paint*depth*vec3(1.,.922,.78);
    if(y<.218){
      float shadow=exp(-dot(pow(abs((world.xz-vec2(4.79,5.63))/vec2(.60,1.38)),vec2(4.)),vec2(1.)));
      shadow+=.82*exp(-dot(pow(abs((world.xz-vec2(6.02,5.63))/vec2(.46,.80)),vec2(4.)),vec2(1.)));
      shadow+=.87*exp(-dot(pow(abs((world.xz-vec2(5.74,4.05))/vec2(.60,.52)),vec2(4.)),vec2(1.)));
      pixel*=1.-.29*min(shadow,1.);
    }
    if(finishType==42){
      float angle=world.z*6.+sin(world.y*4.)+linenNoise(world.zy*3.5)*2.3+linenNoise(world.zy*19.)*.3;
      pixel*=.99-.13*exp(-40.*abs(sin(angle)))+.023*linenNoise(world.zy*28.);
    }
    if(finishType==43){
      vec2 thread=world.zy*400.+world.xx*120.;
      pixel*=.98+.022*sin(thread.x)*cos(thread.y)+.019*linenNoise(thread*.48);
    }
}
if(y>3.45 && y<6.46 && z< -6.065 && x<11.82){
    float wallLight=0.;
    for(int j=0;j<4;j++){vec3 v=world-vec3(1.38+2.735*float(j),5.47,-7.52);wallLight+=.16/(.55+4.*dot(v,v));}
    pixel*=.887+.064*max(n.y,0.);
    pixel+=wallLight*vec3(1.,.68,.33);
}
if(y>3.45 && y<6.46 && z> -5.94 && z<-.25 && x<4.95){
    float key=max(0.,dot(n,normalize(vec3(-.38,.9,.77))));
    pixel*=.85+key*.22;
}
        if(finishType==66 && x<8.95)discard;
        if(!asset&&abs(x-3.28)<.022&&z<-.50&&z> -2.69&&y>.185&&y<2.68&&abs(n.x)>.9)pixel=vec3(.89,.817,.726)*(.92+.046*linenNoise(world.zy*8.));
    

// A quiet horizon and the pool are separate surfaces at their actual elevations.

if(finishType==80){
 if(abs(n.z)>.8||abs(n.x)>.8){
   vec3 ray=normalize(world-eye);
   pixel=mix(vec3(.26,.659,.752),vec3(.775,.88,.89),smoothstep(-.63,.06,ray.y));
   pixel+=.046*smoothstep(.86,1.,sin((x+z)*11.+6.*y));
 }
}
if(finishType==78){
 vec2 p=world.xz*6.2;float d=minutes5*.41;
 float c=sin(p.x+sin(p.y+d)*2.+d)+sin(p.y*1.4+sin(p.x-d)*1.3)+.44*cos(2.*p.x+p.y);
 float v=abs(c);
 float rim=min(min(x+2.95,.72-x),min(z-.55,7.92-z));
 pixel=mix(vec3(.335,.843,.844),vec3(.091,.601,.728),smoothstep(.0,1.6,rim));
 pixel+=.19*exp(-v*7.)+.027*cos(p.x-p.y)+.043*linenNoise(p*1.1);
 pixel+=vec3(.29,.234,.16)*smoothstep(.89,1.,sin(p.y*5.+sin(p.x*2.)+d))*smoothstep(.72,.93,cos(p.x*.6-p.y*.04));
 pixel*=.82+.18*smoothstep(.0,.11,rim);
 float f=length(world.xz-vec2(-1.81,5.46));pixel*=1.-.27*exp(-85.*(f-.37)*(f-.37));
}
if(finishType==82 && n.y>.4){
 float row=floor(x/.169);
 float k=.93+.055*sin(133.*x+3.*sin(z*1.57+row))+.057*linenNoise(vec2(x*54.,z*.97));
 pixel=vec3(.867,.719,.569)*k*(.944+.05*sin(row*91.));
 pixel*=.73+.27*smoothstep(.0,.033,min(fract(x/.169),fract(z/2.3+row*.382)));
 if(y>3.4){
  pixel*=1.-.36*exp(-2.05*dot(world.xz-vec2(7.84,5.65),world.xz-vec2(7.84,5.65)));
  pixel*=1.-.32*exp(-4.*pow(abs(z-7.07),2.))*smoothstep(6.3,6.75,x);
  pixel*=1.-.17*smoothstep(7.4,9.,x)*smoothstep(.05,.26,sin(32.*z+2.7*x));
 }else{
  pixel*=1.-.26*exp(-.7*abs(z+2.1));
  pixel*=1.-.38*exp(-3.*abs(x-1.473))*smoothstep(.82,1.1,z)*(1.-smoothstep(4.23,4.63,z));
 }
}
if(finishType==83||finishType==84){
 float key=max(dot(n,normalize(vec3(-.57,.81,.36))),0.);
 pixel=paint*(.69+.51*key+.097*linenNoise(world.xz*28.));
}
if(finishType==81)pixel=mix(vec3(.397,.366,.295),vec3(.839,.836,.736),smoothstep(4.2,5.21,y))+.083*sin((z-y)*11.);
if(finishType==71){
 float thread=(x+.175*z)*223.;
 pixel=vec3(.285,.069,.091)*(.76+.29*abs(n.y)+.09*max(n.z,.0));
 pixel+=vec3(.175,.133,.089)*mix(smoothstep(.61,1.,cos(thread)),.19,smoothstep(1.5,4.8,fwidth(thread)))+.043*linenNoise(world.xy*277.);
}
if(finishType==74){
 vec2 v=world.zy*vec2(6.4,6.4)+x*.87;
 vec2 t=abs(fract(v)-.5);
 pixel=vec3(.123,.165,.101)+.066*step(.19,t.x)+.059*step(.19,t.y);
 pixel+=vec3(.52,.407,.24)*(1.-smoothstep(.006,.024,min(t.x,t.y)));
 pixel+=vec3(.21,.19,.15)*(1.-smoothstep(.003,.021,min(abs(t.x-.35),abs(t.y-.35))));
}
if(finishType==75)pixel=vec3(.44,.277,.17)*(.83+.1*sin(131.*z+2.*sin(y*7.))+.16*max(n.y,0.));
if(finishType==73)pixel=vec3(.144,.233,.156)*(.86+.12*n.y+.092*sin(31.*z+sin(14.*x)))+.024*linenNoise(world.xz*97.);
if(finishType==86)pixel=paint*(.80+.19*max(.0,n.y)+.046*linenNoise(uv*142.));
if(y>3.44&&y<6.464&&x>.235&&x<4.914&&z> -5.948&&z<-.222){
 vec3 q=world-vec3(4.586,4.523,-4.202);
 float r=length(q);
 float key=max(dot(n,normalize(-q)),0.);
 if(!asset && abs(n.y)<.3)pixel=vec3(.727,.633,.507)*(.969+.051*linenNoise(world.zy*9.));
 if(!asset && y<3.461&&n.y>.6){
    float row=floor(z/.203);
    float grain=sin(z*156.+3.*sin(x*1.47+row*4.)+1.2*linenNoise(world.xz*6.));
    float joint=fract((x+.424*row+sin(row*176.))/(1.42+.4*cos(row*211.)));
    float seam=min(fract(z/.203),joint*6.);
    pixel=vec3(.416,.258,.157)*(.94+.18*sin(row*158.)+.098*grain+.177*linenNoise(vec2(x*1.34,z*40.)));
    pixel*=.52+.48*smoothstep(.0,.031,seam);
    pixel*=1.-.49*exp(-abs(x-2.6)*2.26)*smoothstep(-4.,-3.3,z)*(1.-smoothstep(-2.2,-1.4,z));
    pixel*=1.-.24*exp(-abs(x-1.08)*2.2);
 }
 if(finishType==76)pixel=vec3(.67,.647,.59)*(.834+.14*abs(n.x+n.z)+.053*cos((x+z)*50.));
 vec3 lamp=vec3(1.,.649,.304)*(.22+.84*key)/(1.+3.63*r*r);
 float wall=exp(-1.37*dot(q.yz,q.yz))*smoothstep(4.66,4.862,x);
 float light=.536+.125*max(n.y,0.)+.115*exp(-abs(z+.44));
 pixel=pixel*light*vec3(1.04,.957,.872)+lamp*sqrt(max(pixel,vec3(0.)))+wall*vec3(.37,.208,.053);
 if(finishType==86||finishType==74||finishType==73)pixel*=1.32;
 if(finishType==76)pixel+=vec3(.038,.064,.108);
 pixel+=vec3(.071,.037,.013)*exp(-r*r*.95);
 if(finishType==70)pixel=vec3(1.,.832,.51)*(.934+.093*sin(atan(q.z,q.x)*42.))+.27*exp(-abs(q.y)*9.);
}
if(y>3.448&&y<6.46&&z< -6.066&&abs(x-2.71)<.59&&y>5.673&&abs(z+6.07)<.067)pixel=vec3(.818,.75,.644);
if(!asset&&abs(x-3.28)<.055&&z<-.40&&z> -2.71&&y>.184&&y<2.669&&abs(n.x)>.6)pixel=vec3(.851,.779,.681);
if(finishType==70&&y<3.45)pixel=vec3(1.,.874,.581);

if(finishType==81){
 vec2 v=abs(world.xz-vec2(7.22,1.445));
 float coast=length(pow(v/vec2(15.71,13.46),vec2(3.6)))+.061*sin(z*1.367+x*.38)+.046*cos(x*2.227+z*.33);
 if(coast>1.19)discard;
 pixel=vec3(.915,.854,.734)*(.965+.046*linenNoise(world.xz*7.));
 pixel*=1.-.124*smoothstep(.95,1.138,coast);
 pixel+=.16*smoothstep(1.139,1.176,coast);
}
if(finishType==82){
 vec2 pos=world.xz;
 float sh=0.;
 if(y>3.){
  for(int i=0;i<2;i++){vec2 q=(pos-vec2(6.792+float(i)*2.323,5.596))/vec2(.373,.423);sh+=exp(-dot(q,q));}
  sh+=.76*exp(-length(pos-vec2(7.97,5.806))*2.132);
  sh+=.97*exp(-abs(x-3.38)*2.71);
 }else{
  sh+=.76*exp(-length(pos-vec2(-2.48,-1.372))*.93);
  sh+=.59*exp(-1.754*abs(x-.871))*smoothstep(.028,1.06,-z);
  for(int i=0;i<2;i++){vec2 q=(pos-vec2(1.551,-1.963-float(i)*.924))/vec2(.291,.315);sh+=exp(-dot(q,q));}
  sh+=.75*exp(-length(pos-vec2(1.33,7.06))*3.564);
  sh+=.42*exp(-abs(x-2.88)*3.11);
 }
 pixel*=1.-min(sh,.97)*.48;
}
if(y>3.432&&y<6.47&&x>10.518&&x<14.045&&z<-.29){
 if(!asset&&y<3.456&&n.y>.81){
  float row=floor(z/.192);
  pixel=vec3(.675,.474,.32)*(.91+.056*sin(row*13.8)+.05*sin(z*147.+sin(x+row)*3.));
  pixel*=.71+.29*smoothstep(.002,.018,min(fract(z/.192),fract(x*.65+row*.58)));
 }
 if(!asset&&abs(n.y)<.31&&y>3.48)pixel=vec3(.847,.774,.682);
}
if(x>2.12&&x<3.29&&z> -6.11&&z< -5.836&&y>3.44&&y<5.68&&eye.z> -6.0)pixel*=vec3(.606,.497,.421);
if(x>3.281&&x<3.333&&z<-.375&&z> -2.692&&y>.19&&y<2.606&&abs(n.x)>.82)pixel=vec3(.85,.78,.69);

if(x<4.917&&x>.262&&z> -5.94&&z<-.27&&y>3.436&&y<3.482){
 vec2 p=world.xz;
 float oc=0.;
 for(int i=0;i<2;i++){
   vec2 h=(p-vec2(4.469,-4.087+float(i)*2.654))/vec2(.353,.36);oc+=exp(-dot(h,h));
 }
 vec2 h=(p-vec2(2.232,-2.75))/vec2(.328,.583);oc+=exp(-dot(h,h));
 h=(p-vec2(2.073,-3.891))/vec2(.372,.193);oc+=exp(-dot(h,h));
 oc+=.96*exp(-3.4*max(max(0.,2.826-x),max(0.,abs(z+2.77)-.716)));
 pixel*=1.-.48*min(1.,oc);
}
if(y>3.459&&y<3.493&&x>5.29&&x<9.49&&z< -2.21&&z> -5.86){
 vec2 t=(world.xz-vec2(6.411,-4.42))/vec2(.648,.385);
 pixel*=1.-.44*exp(-dot(t,t))-.295*exp(-3.*abs(z+5.38))*(1.-smoothstep(6.84,7.45,x));
}
if(x>3.27&&x<3.44&&z<.276&&z> -2.692&&y>2.138&&y<2.62&&abs(n.x)>.77)pixel=vec3(.849,.776,.689);

// Parametric venation, edge lighting and falloff on corolla layers.
if(finishType>=90 && finishType<=92){
 vec3 sun=normalize(vec3(-.38,.88,.51));
 float ke=max(0.,dot(n,sun));
 float k=.75+.31*ke+.105*max(n.y,0.);
 if(finishType==90){
  float side=abs(uv.x);
  float rib=abs(fract((uv.y-.179*side)*7.2)-.5);
  float vein=.124*(1.-smoothstep(.009,.052,side))+.051*(1.-smoothstep(.001,.037,rib));
  float tip=clamp(uv.y,0.,1.);
  pixel=paint*k*(.68+.36*tip+.07*side)+vec3(.76,.81,.27)*(vein+.078*ke*tip);
 }else if(finishType==91){
  pixel=paint*(.79+.24*ke+.10*abs(uv.x))*(.54+.51*uv.y)+.042*uv.y;
 }else{
  float spec=pow(max(dot(n,normalize(toEye+sun)),0.),36.);
  pixel=paint*(.65+.42*ke+.125*n.y)+vec3(.242,.213,.162)*spec;
 }
}
if(finishType==93){
 float r=length(world.xz-vec2(17.04,-3.641));
 pixel=vec3(.134,.437,.414)+.042*sin(92.*r-minutes5*2.)+.087*linenNoise(world.xz*26.);
}
if(x>14.301 && y<.091 && y>-.1){
 float shade=.24*exp(-abs(x-16.611)*1.37)+.14*exp(-abs(x-14.44)*1.72);
 shade+=.35*exp(-2.7*abs(length(world.xz-vec2(16.825,-3.572))-.50));
 shade+=.34*exp(-length((world.xz-vec2(17.54,-1.10))*vec2(.87,1.22)))*(.65+linenNoise(world.xz*7.));
 shade+=.19*exp(-1.7*abs(x-18.95));
 pixel*=1.-min(shade,.67)+.069*linenNoise(world.xz*31.);
}
if(finishType==82 && y>3.4){
 float shade=.53*exp(-abs(x-3.60)*3.)*smoothstep(.51,1.,z)*(1.-smoothstep(6.44,6.97,z));
 shade+=.42*exp(-length((world.xz-vec2(4.21,1.16))*vec2(2.74,3.81)));
 shade+=.37*exp(-abs(z-7.558)*3.11)*smoothstep(3.,4.,x)*(1.-smoothstep(5.53,6.43,x));
 shade+=.39*exp(-length((world.xz-vec2(9.57,1.61))*vec2(3.,2.1)));
 float dapple=linenNoise(vec2(x*10.+sin(z*3.),z*8.))*.63+.37*linenNoise(world.xz*4.);
 shade+=.255*smoothstep(.4,.65,dapple)*exp(-abs(x-4.06)*1.49)*smoothstep(.76,1.5,z)*(1.-smoothstep(6.,7.,z));
 pixel*=1.-min(.65,shade);
}

if(finishType==94){
 vec2 tile=world.xz/vec2(.896,.60);tile.x+=.5*mod(floor(tile.y),2.);
 vec2 seam=abs(fract(tile)-.5);
 float mortar=smoothstep(.488,.499,max(seam.x,seam.y));
 float tint=.976+.034*linenNoise(floor(tile)*13.)+.021*linenNoise(world.xz*68.);
 pixel=vec3(.892,.826,.718)*(tint-.109*mortar)*(.808+.172*n.y+.055*n.z);
 if(abs(n.y)<.6)pixel=vec3(.751,.678,.56);
 float rim=0.;
 if(z< -8.)rim=.34*exp(-abs(z+8.432)*3.8)*smoothstep(2.4,3.4,x)*(1.-smoothstep(14.,15.,x));
 if(z>11.54)rim=.32*exp(-abs(z-11.582)*4.1)*smoothstep(7.,7.5,x)*(1.-smoothstep(12.96,13.4,x));
 if(z>8.09&&z<9.94)rim=.21*exp(-abs(z-8.09)*2.4);
 pixel*=1.-rim;
}

        result=vec4(clamp(pixel,0.0,1.0),finishType==80?.15:1.0);
      }`],
  ];
  for (const [type, source] of shaders) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniforms = Object.fromEntries(
    ["camera","eye","asset","textured","emissive","baseColor","factor","fireCenter","lampCenter","contactBoxes[0]"]
      .map(name => [name,gl.getUniformLocation(program,name)])
  );
  const fireplace = review.objects.fireplace.position;
  const lamp = review.placements.floor_lamp_v3.translation_m;
  gl.uniform3f(uniforms.fireCenter,fireplace[0]-.41,.65,fireplace[2]);
  gl.uniform3f(uniforms.lampCenter,4.634,1.59,7.166);
  gl.uniform4fv(uniforms["contactBoxes[0]"],["sofa","fireplace","chair","table"].flatMap(name => {
    const {x0,x1,z0,z1} = review.footprints[name];
    return [(x0+x1)/2,(z0+z1)/2,(x1-x0)/2+.16,(z1-z0)/2+.12];
  }));
  gl.uniform1i(uniforms.baseColor,0);

  function buffer(target,data) {
    const resource = gl.createBuffer();
    gl.bindBuffer(target,resource);
    gl.bufferData(target,data,gl.STATIC_DRAW);
  }

  function attribute(index,size,stride,offset) {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index,size,gl.FLOAT,false,stride,offset);
  }

  const villa = gl.createVertexArray();
  gl.bindVertexArray(villa);
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));
  attribute(0,3,24,0);
  attribute(1,3,24,12);
  buffer(gl.ARRAY_BUFFER,new Float32Array(surfaces));
  attribute(2,3,12,0);

  const assetData = JSON.parse(byId("room-assets").textContent);
  const studio =@@interior.json@@;

function restoreRoom(packed,layout){
  const bytes=new Uint8Array(layout.size);
  for(const [dst,src,length] of layout.raw)bytes.set(new Uint8Array(packed,src,length),dst);
  const scale=[8192,8192,8192,8192,8192,8192,32768,32768];
  for(const [dst,src,count] of layout.mesh){
    const stream=new Int32Array(packed,src,8*count),out=new Float32Array(bytes.buffer,dst,8*count);
    for(let c=0;c<8;c++){
      let sum=0;
      for(let i=0;i<count;i++){
        sum+=stream[c*count+i];out[i*8+c]=sum/scale[c];
      }
    }
  }
  return bytes.buffer;
}
  const studioZip = Uint8Array.from(atob("@@interior.bin.gz@@"),ch=>ch.charCodeAt(0));
  const extra = restoreRoom(await new Response(new Blob([studioZip]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),@@interior-index.json@@);
  const ao = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_3D,ao);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RGB8,103,62,124,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(extra,...studio.ao));
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D,param,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,"roomOcclusion"),1);
  gl.activeTexture(gl.TEXTURE0);
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_3D,gl.createTexture());
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RGB8,168,48,168,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(extra,...studio.decorAO));
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,'decorOcclusion'),2);
  gl.activeTexture(gl.TEXTURE0);
  function paintCanvas(m,c){
    gl.bindTexture(gl.TEXTURE_2D,m.texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.generateMipmap(gl.TEXTURE_2D)
  }
  Object.assign(assetData.materials,studio.materials);
  assetData.parts.push(...studio.parts);
  const fifth=@@garden.json@@;
  const newZip=Uint8Array.from(atob('@@garden.bin.gz@@'),c=>c.charCodeAt(0));
  const addition=restoreRoom(await new Response(new Blob([newZip]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),@@garden-index.json@@);
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_3D,gl.createTexture());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RGB8,145,50,100,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(addition,...fifth.ao));
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,'upperAO'),3);
  gl.activeTexture(gl.TEXTURE0);
  const clock5=gl.getUniformLocation(program,'minutes5');
  Object.assign(assetData.materials,fifth.materials);
  assetData.parts.push(...fifth.parts);
  const sixth=restoreRoom(await new Response(new Blob([Uint8Array.from(atob("@@decor.bin.gz@@"),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),@@decor-index.json@@);
  // The decor draw list uses the same tuple format as the three other bundles.
  Object.assign(assetData.materials,@@decor.json@@);
  assetData.parts.push(...@@decor-parts.json@@);
  for(let i=0;i<3;i++){
    const m=assetData.materials[10151+i]
    m.art='pc'+i;writers91.push(canvas=>paintCanvas(m,canvas))
  }
  const pubBuffer91=new ArrayBuffer(140)
  new Float32Array(pubBuffer91,0,32).set([
    1.264,2.182,-1.787,1,0,0,0,0, 1.264,1.906,-1.787,1,0,0,0,1,
    1.264,1.906,-3.099,1,0,0,1,1, 1.264,2.182,-3.099,1,0,0,1,0])
  new Uint16Array(pubBuffer91,128,6).set([0,1,2,0,2,3])
  assetData.parts.push([0,4,128,6,5123,50001,false])
  assetData.materials[50001]={factor:[1,1,1],glow:true,art:'pub91',kind:0,wrap:[33071,33071],outside:true}

  panels92.forEach(([x,y,z,angle,w,h],i)=>{
    const c=Math.cos(angle),s=Math.sin(angle),n=50100+i
    const buf=photoBuffers92[n]=new ArrayBuffer(140),verts=[]
    for(let [a,b] of [[0,0],[0,1],[1,1],[1,0]])verts.push(x+c*(a-.5)*w,y+(.5-b)*h,z-s*(a-.5)*w,s,0,c,a,b)
    new Float32Array(buf,0,32).set(verts)
    new Uint16Array(buf,128,6).set([0,1,2,0,2,3])
    assetData.parts.push([0,4,128,6,5123,n,true])
    assetData.materials[n]={factor:[1,1,1],glow:true,art:'memory'+i,kind:0,wrap:[33071,33071]}
  })

  const used5=new Set(assetData.parts.map(p=>p[5]));
  for(const key in assetData.materials)if(!used5.has(+key))delete assetData.materials[key];
  const finishType = gl.getUniformLocation(program,"finishType");
  const encoded = byId("room-data");
  const compressed = Uint8Array.from(atob(encoded.textContent.trim()), character => character.charCodeAt(0));
  encoded.remove();
  const original = restoreRoom(await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),@@house-index.json@@);

  const white = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,white);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  // Three retired image slots now use Canvas art. Byte lengths can collide.
  const paintedSlots = {20040:'records',20041:'records',40513:'clock'};
  for(const [id,material] of Object.entries(assetData.materials)){
    const bytes=+id>=40000?sixth:material.kind===undefined?original:extra;
    material.texture = white;
    if(material.art && material.art.startsWith("postcard"))prints[material.art]=postcard(Number(material.art.slice(-1))+1);
    if(material.art){
      material.texture=gl.createTexture();material.image=true;
      paintCanvas(material,prints[material.art]);
      if(['duet','pub91','pierSign'].includes(material.art)){
        signWriters[material.art]=canvas=>paintCanvas(material,canvas)
      }

      if(material.art==='dial'){
        let last='';
        function tick(){
          const t=new Date(),key=t.getHours()+'-'+t.getMinutes();
          if(last===key)return;
          last=key;
          let g=art(512,512,'#f8f5ee');g.drawImage(prints.dial,0,0);g.lineCap='round';
          for(let [angle,len,width] of [[t.getMinutes()*Math.PI/30,179,10],[(t.getHours()+t.getMinutes()/60)*Math.PI/6,127,17]]){
            line(g,256,256,256+len*Math.sin(angle),256-len*Math.cos(angle),width,'#372c2b')
          }
          paintCanvas(material,g.canvas);
          if(ready && walker.floor==='ground' && walker.x>7.44 && walker.z<-.68) draw()
        }
        tick();setInterval(tick,1000)
      }
      continue
    }
    if (!material.image) continue;
    const [offset,length] = material.image;
    const design = paintedSlots[id];
    const image = design ? await createImageBitmap(villaPrint(design)) : await createImageBitmap(new Blob([new Uint8Array(bytes,offset,length)]), {
      colorSpaceConversion:"none",
    });
    material.texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,material.texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,image);
    if(material.kind!==40)image.close();
    if(material.kind===40){
      const face=document.createElement('canvas');face.width=face.height=768;
      const ctx=face.getContext('2d');ctx.drawImage(image,0,0);
      let lastMinute=-1;
      function refreshClock(){
        const time=new Date(),minute=time.getHours()*60+time.getMinutes();
        if(minute===lastMinute)return;
        lastMinute=minute;ctx.clearRect(0,0,768,768);ctx.drawImage(image,0,0);
        ctx.save();ctx.translate(384,384);ctx.lineCap='round';
        for(const [angle,length,width] of [[minute*Math.PI/360,126,10],[time.getMinutes()*Math.PI/30,185,7]]){
          ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length*Math.sin(angle),-length*Math.cos(angle));ctx.lineWidth=width;ctx.strokeStyle='#392d2d';ctx.stroke()
        }
        ctx.beginPath();ctx.arc(0,0,12,0,2*Math.PI);ctx.fillStyle='#9e3433';ctx.fill();ctx.restore();
        paintCanvas(material,face);
        if(ready && walker.x>11 && walker.floor==='ground')draw()
      }
      refreshClock();setInterval(refreshClock,1000);
    }

    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,material.wrap[0]);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,material.wrap[1]);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  const dog93={"40014": [0, 1884], "40015": [0, 714], "40016": [0, 1273], "40017": [0, 918], "40018": [0, 756], "40019": [0, 306], "40020": [0, 306]};
  const draws = assetData.parts.map(([offset,size,indexOffset,count,indexType,material,upperFloor]) => {
    const bytes=photoBuffers92[material]|| (material===50001?pubBuffer91:material>=40000?sixth:material>=30000?addition:material>=10000?extra:original);
    const vao = gl.createVertexArray();
    if(upperFloor&&dog93[material]){
      const [start,n]=dog93[material]
      new Float32Array(bytes,offset,size*8).fill(0,start*8,(start+n)*8)
    }
    if(material>=118&&material<=120){
      const f=new Float32Array(bytes,offset,size*8),c=Math.cos(.94),s=Math.sin(.94)
      for(let j=0;j<f.length;j+=8){
        const x=f[j]-4.62,z=f[j+2]-7.412,n=f[j+3],m=f[j+5]
        f[j]=4.636+c*x+s*z;f[j+2]=7.466-s*x+c*z
        f[j+3]=c*n+s*m;f[j+5]=-s*n+c*m
      }
    }
    if(upperFloor&&[40034,40039,40040,40041,40042,40043].includes(material)){
      const f=new Float32Array(bytes,offset,size*8)
      for(let j=0;j<f.length;j+=8){
        const x=f[j],y=f[j+1],z=f[j+2]
        if(y<4.69||y>5.55)continue
        if(z< -7.60&&[2.72,5.48,8.22].some(c=>Math.abs(x-c)<.45))f[j+2]-=.12
        if(x<.38&&Math.abs(z+6.905)<.402)f[j]-=.13
      }
    }
    if(material>=40000&&material<40600&&!upperFloor){
      // Two former display mugs. Their vertices are separate from the counter and lime bowl.
      const f=new Float32Array(bytes,offset,size*8)
      for(let j=0;j<f.length;j+=8)if(f[j]>.87&&f[j]<1.04&&f[j+1]>1.119&&f[j+1]<1.315&&f[j+2]>-2.501&&f[j+2]<-2.034)f[j+1]-=.27
    }
    if(material>=518 && material<=522){
      const buf=new Float32Array(bytes,offset,size*8);
      for(let j=0;j<buf.length;j+=8){
        let x=buf[j]-10.085,z=buf[j+2]+3.64,nx=buf[j+3];
        buf[j]=9.21+z;buf[j+1]+=.023;buf[j+2]=-.68-x;
        buf[j+3]=buf[j+5];buf[j+5]=-nx;
      }
    }
    if(material>=30000 && material<40000 && upperFloor){
      const buf=new Float32Array(bytes,offset,size*8);
      for(let j=0;j<buf.length;j+=8){
        const x=buf[j],y=buf[j+1],z=buf[j+2];
        if(x>=6.25&&x<=8.40&&z> -2.30&&z<-.49&&y<=5.05&&y>3.455)buf[j]=(x-7.313)*.85+6.55;
        if(x>8.46&&x<9.12&&z>-.72&&z<-.32&&y>3.48&&y<6.1&&
          (material===30172||material===30035||material===30142)){
          buf[j]=8.946+(x-8.46)*.63;
          if(material===30172)buf[j+1]=4.36+(y-3.542)*.665;
        }
      }
    }
    
    gl.bindVertexArray(vao);
    buffer(gl.ARRAY_BUFFER,new Float32Array(bytes,offset,size*8));
    attribute(0,3,32,0);
    attribute(1,3,32,12);
    attribute(3,2,32,24);
    const indices = indexType === gl.UNSIGNED_SHORT ? new Uint16Array(bytes,indexOffset,count) : new Uint32Array(bytes,indexOffset,count);
    buffer(gl.ELEMENT_ARRAY_BUFFER,indices);

    const pos=new Float32Array(bytes,offset,size*8);
    let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(let j=0;j<pos.length;j+=8)for(let a=0;a<3;a++){
      lo[a]=Math.min(lo[a],pos[j+a]);hi[a]=Math.max(hi[a],pos[j+a]);
    }
    return {vao,count,indexType,upperFloor,material:assetData.materials[material],lo,hi};
  });
  draws.sort((a,b)=>Number(a.material.kind===80)-Number(b.material.kind===80));
  gl.enable(gl.DEPTH_TEST);
  const actors94=makeCast94(gl)
 const doorLocation=gl.getUniformLocation(program,"doorPose");
  return (rows, eye, ranges, floor) => {
    const ratio = Math.min(window.devicePixelRatio || 1,1.5,1440/canvas.clientWidth);
    const width = Math.max(1,Math.round(canvas.clientWidth*ratio));
    const height = Math.max(1,Math.round(canvas.clientHeight*ratio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    gl.viewport(0,0,width,height);
    gl.clearColor(.76,.85,.88,1);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uniforms.camera,false,new Float32Array(rows.flatMap((_,column)=>rows.map(row=>row[column]))));
    gl.uniform3fv(uniforms.eye,eye);
    gl.uniform1f(clock5,performance.now()*.001);
    gl.uniform1i(finishType,0);
    gl.uniform4f(doorLocation,0,0,0,0);
    gl.uniform1i(uniforms.asset,0);
    gl.bindVertexArray(villa);
    for (const {start,count} of ranges) gl.drawArrays(gl.TRIANGLES,start,count);
    gl.uniform1i(uniforms.asset,1);
    const planes=[];
    for(let i=0;i<3;i++)for(const t of [-1,1])
      planes.push(rows[3].map((v,j)=>v+t*rows[i][j]));
    function clipped(lo,hi){
      for(const p of planes){
        let u=p[3];
        for(let a=0;a<3;a++)u+=p[a]*(p[a]>0?hi[a]+.08:lo[a]-.08);
        if(u<0)return true;
      }
      return false;
    }
    actors94(rows,cast94.list())
    gl.useProgram(program)
    for (const {vao,count,indexType,material,upperFloor,lo,hi} of draws) {
      if(floor!=="vista"&&floor!=="stair" && floor!=="flight" && !material.outside && (floor==="upper")!==upperFloor && !(floor==="upper"&&eye[2]>.01) && !(floor==="ground"&&(eye[0]<3.02||eye[2]>8.1||eye[0]>14.3||eye[2]<-8||eye[0]>10.25&&eye[2]>-.68))) continue;
      if(material.motion===undefined && clipped(lo,hi))continue;
      gl.bindVertexArray(vao);
      gl.bindTexture(gl.TEXTURE_2D,material.texture);
      gl.uniform3fv(uniforms.factor,material.factor);
      gl.uniform1i(uniforms.textured,Boolean(material.image));
      gl.uniform1i(uniforms.emissive,material.glow);
      gl.uniform1i(finishType,material.kind || 0);
      if(material===assetData.materials[266]){gl.bindTexture(gl.TEXTURE_2D,assetData.materials[40000].texture);gl.uniform1i(finishType,41);gl.uniform3fv(uniforms.factor,[1,1,1]);gl.uniform1i(uniforms.textured,1);}
      if(material===assetData.materials[207])gl.uniform1i(finishType,42);if(material===assetData.materials[158]||material===assetData.materials[235]||material===assetData.materials[242])gl.uniform1i(finishType,43);
      if(material.motion===undefined)gl.uniform4f(doorLocation,0,0,0,0);
      else gl.uniform4fv(doorLocation,leafPose(material.motion,leaves7[material.motion].door.progress));
    
      if([275,276,279,280,286,287].some(id=>material===assetData.materials[id]))gl.uniform1i(finishType,75);
      if(material===assetData.materials[266])gl.uniform1i(finishType,73);
      if(material===assetData.materials[270]||material===assetData.materials[271])gl.uniform1i(finishType,74);
    
      if(material.kind===80){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);}
      gl.drawElements(gl.TRIANGLES,count,indexType,0);
      if(material.kind===80){gl.disable(gl.BLEND);gl.depthMask(true);}
    }
  };
}


function draw() {
  if (!ready) return;
  cast94.tick()
  log95.flash()
  const rows = walkRows(walkStage.clientWidth / walkStage.clientHeight);
  const ranges = [meshes.walkGround, meshes.walkUpper, meshes.stairs, meshes.garden];
  ranges.push(frames92);ranges.push(tavern91);if(progress9.surf)ranges.push(beer91)
  ranges.push(mailPoses[+mailOpen],rearSlip);
  ranges.push(meshes.furnishGround, meshes.furnishUpper);

  const height=walker.floor==="vista"?7.6:elevation8(walker.x,walker.z,walker.floor);

  const eye = [walker.x, height + (sitting92?1.02:1.53), walker.z];
  drawScene(rows,cast94.camera()?.eye||eye,ranges,walker.floor);
  updateWalkOverlay();
}

walkStage.addEventListener("keydown",event => {
  if (byId("paper9").open || !ready) return;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === "e") {
    event.preventDefault();
    if (!event.repeat) useWalkObject();
    return;
  }
  if (!["w","a","s","d","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(key)) return;
  event.preventDefault();
  walkKeys.add(key);
  if (!walkFrame) walkFrame = requestAnimationFrame(moveWalker);
});
window.addEventListener("keyup",event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (walkKeys.delete(key) && !walkKeys.size) stopWalking();
});
walkStage.addEventListener("blur",stopWalking);
window.addEventListener("blur",stopWalking);
let walkDrag = null;
walkStage.addEventListener("pointerdown",event => {
  if (cast94.playing || !ready || event.button !== 0) return;
  walkStage.focus({preventScroll:true});
  walkStage.setPointerCapture(event.pointerId);
  walkDrag = [event.clientX,event.clientY];
});
walkStage.addEventListener("pointermove",event => {
  if (!walkDrag) return;
  walker.yaw -= (event.clientX-walkDrag[0])*0.005;
  changeWalkPitch((event.clientY-walkDrag[1])*0.005);
  walkDrag = [event.clientX,event.clientY];
  draw();
});
walkStage.addEventListener("lostpointercapture",() => { walkDrag = null; });

window.addEventListener("resize",draw);
