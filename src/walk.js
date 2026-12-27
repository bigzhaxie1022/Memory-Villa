"use strict";
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const byId = id => document.getElementById(id);
const gift = JSON.parse(byId('villa-gift').textContent);
locale.bind({
  "Memory Villa · 风铃岛来信": "Memory Villa · Windbell Island",
  "重新开始": "Restart",
  "风铃岛来信": "Windbell Island",
  "一封可以走进去的信": "A letter you can walk into",
  "完整故事": "Full Story",
  "从红信箱出发，解谜开门": "Start at the red mailbox",
  "快速参观": "Quick Tour",
  "从旅行墙开始，所有房间开放": "Explore every room without puzzles",
  "正在打开风铃岛的家…": "Opening the villa…",
  "别墅导览": "Villa map",
  "选择楼层": "Choose a floor",
  "一楼": "Ground",
  "二楼": "Upstairs",
  "庭院": "Garden",
  "关闭地图，继续走动": "Close map and keep exploring",
  "关闭地图 (Esc)": "Close map (Esc)",
  "目的地": "Destinations",
  "七号码头 · 挑战渡口迷宫": "Pier 7 · Play the ferry maze",
  "回到当前所在楼层": "Show my floor",
  "点击地图或目录传送": "Select a room to jump there",
  "收起": "Close",
  "返回首页": "Title screen",
  "别墅三维场景": "3D villa",
  "别墅可走动三维场景": "Explore the villa in 3D",
  "入户平台": "Porch",
  "彩蛋收集": "Discoveries",
  "彩蛋": "Found",
  "互动": "Interact",
  "次": "",
  "已收集彩蛋": "Discoveries found",
  "走动": "Move",
  "拖动鼠标或方向键转向": "Drag or use arrows to turn"
}, gift.lang, (gift.saveId || 'memory-villa-game') + '-language')
locale.apply(gift)
const savePrefix = gift.saveId ? 'memory-villa-gift-' + gift.saveId : 'memory-villa-windbell';
const review = JSON.parse(byId("room-review").textContent);
// Coordinates use metres. X increases toward the right end of the front façade,
// Y is height, Z increases toward the pool and the entrance steps.
const upper = { x0: 0, x1: 14.30, z0: -8.00, z1: 0, base: 2.62, floor: 3.45, ceiling: 6.46, roof: 6.62, rim: 6.80 };
const lower = { x0: 3.02, x1: 10.25, z0: upper.z0, z1: 8.10, slab: 0.18, deck: upper.floor };
const courtWing = { x1: upper.x1, z1: -0.68 };
const roomHall = -6;
const gymWall = 7.45;
const stairwell = {x0:11.89, split:12.91, x1:13.95, z0:-7.50, turn:-6.45, z1:-4.05, gap:0.10, steps:9};
const gymCourt = {x0:8.09,x1:11.36,z0:-7.39,z1:-2.69};
const shell = {
  upper, lower, courtWing,
  courtWindow: { x: courtWing.x1, z0: -5.50, z1: -1.70, bottom: 0.80, top: 2.53 },
  courtGarden: { x0: courtWing.x1, x1: 17.38, z0: lower.z0, z1: courtWing.z1 },
  pool: { x0: -2.95, x1: 0.72, z0: 0.55, z1: 7.92, water: -0.20 },
  poolside: {
    deck: { x0: -3.60, poolEnd: 8.32 },
    canopy: { x0: -0.48, x1: 1.80, z0: -3.68, z1: -1.34 },
    bar: { x0: 0.30, x1: 1.18, z0: -3.35, z1: -1.50 },
    coveredGym: {x0:0.10,x1:2.87,z0:-7.77,z1:-3.63},
    loungers: { x0: 0.886, x1: 1.816, starts:[1.02,2.83], length:1.48 }
  },
  exteriorStair: {
    visible: { x0: 7.24, x1: 9.55, z0: lower.z1, z1: 9.55, low: lower.slab, high: 1.72, steps: 7 },
    turn: { x0: 9.55, x1: 13.05, z0: lower.z1, z1: 9.55, y: 1.72 },
    hidden: { x0: 11.84, x1: 13.05, front: lower.z1, back: 4.71, low: 1.72, high: lower.deck, steps: 9 },
    bridge: { x0: lower.x1, x1: 13.05, z0: 3.46, z1: 4.71, y: lower.deck }
  }
};

const color = {
  stone: "#e0e3e7", stoneDark: "#c2cbd3", paving: "#b9c2c5", wood: "#ad9a84", woodDark: "#78685d",
  glass: "#607d8c", glassLight: "#7798a7", glassDark: "#4f6776", pool: "#62aab7", soil: "#abb09c",
  grass: "#9cad91", leaf: "#809571", lightLeaf: "#9daf84", sand: "#e3e0d8"
};
const wallThickness = 0.26;
const insideThickness = 0.14;
const terraceBase = lower.deck - 0.20;
const outerOpenings = {
  strip: review.window,
  entry: { start: 4.96, end: 7.02, bottom: lower.slab, top: 2.76 },
  court: { start: shell.courtWindow.z0, end: shell.courtWindow.z1, bottom: shell.courtWindow.bottom, top: shell.courtWindow.top },
  terrace: { start: 5.28, end: 8.92, bottom: upper.floor, top: 5.86 },
  frontCorner: { start: upper.x0, end: 4.69, bottom: upper.floor, top: 5.75 },
  sideCorner: { start: -3.11, end: upper.z1, bottom: upper.floor, top: 5.75 }
};
const vertices = [];
const surfaces = [];
const rgb = hex => [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);

function quad(a, b, c, d, paint, light = 1) {
  const shaded = rgb(paint).map(channel => channel * light);
  for (const point of [a, b, c, a, c, d]) {
    vertices.push(...point, ...shaded);
    surfaces.push(0,0,0);
  }
}

function box(x0, y0, z0, x1, y1, z1, paint) {
  const a = [x0,y0,z0], b = [x1,y0,z0], c = [x1,y0,z1], d = [x0,y0,z1];
  const e = [x0,y1,z0], f = [x1,y1,z0], g = [x1,y1,z1], h = [x0,y1,z1];
  quad(e,f,g,h,paint,1.04);
  quad(a,d,c,b,paint,0.72);
  quad(a,e,h,d,paint,0.96);
  quad(b,c,g,f,paint,0.82);
  quad(a,b,f,e,paint,0.84);
  quad(d,h,g,c,paint,0.87);
}

// Shared procedural geometry for interactive objects and gym equipment.
const detailedModels = (() => {
const MAT = { plain:0, fabric:1, wood:2, stone:3, rubber:4, screen:5, glow:6, floor:7 };
const colorCache = new Map();
function rgb(hex) {
  if (!colorCache.has(hex)) colorCache.set(hex, [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255));
  return colorCache.get(hex);
}
const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const mul = (a,n) => a.map(v=>v*n);
const dot = (a,b) => a.reduce((s,v,i)=>s+v*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => mul(a,1/(Math.hypot(...a)||1));
const mix = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);
const turn = (p, angle) => [Math.cos(angle)*p[0]+Math.sin(angle)*p[2],p[1],-Math.sin(angle)*p[0]+Math.cos(angle)*p[2]];
const axes = [[1,0,0],[0,1,0],[0,0,1]];

class Mesh {
  data = [];
  frame = { origin:[0,0,0], basis:axes };
  transform(v) { return this.frame.basis.reduce((a,b,i)=>add(a,mul(b,v[i])),[0,0,0]); }
  vertex(p,n,paint,material,uv=[0,0]) {
    this.data.push(...add(this.frame.origin,this.transform(p)),...this.transform(n),...rgb(paint),material,...uv);
  }
  quad(p, n, paint, material=MAT.plain) {
    const uv = [[0,0],[1,0],[1,1],[0,1]];
    for (const i of [0,1,2,0,2,3]) this.vertex(p[i], n, paint, material, uv[i]);
  }
  face(a,b,c,paint,material=MAT.plain,normal=unit(cross(sub(b,a),sub(c,a)))) {
    for (const p of [a,b,c]) this.vertex(p,normal,paint,material);
  }
  place(origin,basis,draw) {
    const saved = this.frame;
    this.frame = {origin:add(saved.origin,this.transform(origin)),basis:basis.map(a=>this.transform(a))};
    draw(this);
    this.frame = saved;
  }
  box(x,y,z,w,h,d,r,paint,material=MAT.plain) {
    const half = [w/2,h/2,d/2];
    const radius = Math.min(r,...half.map(v=>v*0.99));
    const center = [x,y,z];
    for (let axis=0; axis<3; axis++) {
      const a=(axis+1)%3, b=(axis+2)%3;
      const stops = i => radius ? [-half[i],-half[i]+radius*0.29,-half[i]+radius,half[i]-radius,half[i]-radius*0.29,half[i]] : [-half[i],half[i]];
      const u=stops(a), v=stops(b);
      for (const sign of [-1,1]) {
        const points = (ua,vb) => {
          const p=[0,0,0]; p[axis]=sign*half[axis];p[a]=ua;p[b]=vb;
          const inset=p.map((t,i)=>Math.max(-half[i]+radius,Math.min(half[i]-radius,t)));
          const n=radius?unit(sub(p,inset)):mul(axes[axis],sign);
          return [add(center,add(inset,mul(n,radius))),n];
        };
        for (let i=1;i<u.length;i++) for (let k=1;k<v.length;k++) {
          const patch = [points(u[i-1],v[k-1]),points(u[i],v[k-1]),points(u[i],v[k]),points(u[i-1],v[k])];
          for (const p of [0,1,2,0,2,3].map(j=>patch[j])) this.vertex(p[0],p[1],paint,material);
        }
      }
    }
  }
  rod(a,b,r1,r2,paint,material=MAT.plain,count=16) {
    const axis=unit(sub(b,a));
    const side=unit(cross(axis,Math.abs(axis[0])<0.7?axes[0]:axes[1]));
    const tangent=cross(axis,side);
    const slope=(r1-r2)/Math.hypot(...sub(a,b));
    for (let i=0;i<count;i++) {
      const radial=j=>add(mul(side,Math.cos(j*2*Math.PI/count)),mul(tangent,Math.sin(j*2*Math.PI/count)));
      const n0=radial(i),n1=radial(i+1);
      const p0=add(a,mul(n0,r1)),p1=add(a,mul(n1,r1)),q0=add(b,mul(n0,r2)),q1=add(b,mul(n1,r2));
      const u0=count<=8?unit(add(n0,n1)):unit(add(n0,mul(axis,slope)));
      const u1=count<=8?u0:unit(add(n1,mul(axis,slope)));
      for (const [p,n] of [[p0,u0],[p1,u1],[q1,u1],[p0,u0],[q1,u1],[q0,u0]]) this.vertex(p,n,paint,material);
      this.face(a,p1,p0,paint,material,mul(axis,-1));this.face(b,q0,q1,paint,material,axis);
    }
  }
  line(points,r,paint,material=MAT.plain) {
    for (let i=1;i<points.length;i++) this.rod(points[i-1],points[i],r,r,paint,material,9);
  }
  ring(center,r,t,paint,material=MAT.plain, count=36) {
    for (let i=0;i<count;i++) {
      const p=j=>add(center,[r*Math.cos(j*2*Math.PI/count),r*Math.sin(j*2*Math.PI/count),0]);
      this.rod(p(i),p(i+1),t,t,paint,material,10);
    }
  }
}

function drawTreadmill(m) {
  const steel="#696e78", frame="#4b5159", dark="#383c43", rubber=MAT.rubber;
  m.box(0,0.11,0.008,0.85,0.153,1.72,0.051,frame);
  m.box(0,0.196,0.025,0.676,0.040,1.533,0.018,"#4d5358",rubber);
  for(const x of [-0.378,0.378]) {
    m.box(x,0.199,0.068,0.085,0.046,1.41,0.018,steel);
    m.box(x,0.224,0.128,0.039,0.008,1.16,0.004,"#929697",rubber);
    m.box(x,0.061,0.64,0.104,0.118,0.177,0.018,dark,rubber);
    m.rod([x,0.206,-0.58],[x*0.95,1.118,-0.61],0.040,0.032,steel);
    m.rod([x*0.95,1.070,-0.61],[x*0.95,1.024,-0.25],0.028,0.036,frame);
    m.rod([x*0.95,1.036,-0.45],[x*0.95,1.017,-0.22],0.034,0.034,dark,rubber);
  }
  m.box(0,0.241,-0.626,0.81,0.115,0.373,0.054,steel);
  m.box(0,0.291,-0.644,0.522,0.041,0.212,0.015,"#5c626b");
  m.box(0,1.087,-0.582,0.725,0.085,0.14,0.024,frame);
  const a=-0.42;
  m.place([0,1.191,-0.612],[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]],()=>{
    m.box(0,0,0,0.622,0.257,0.083,0.029,dark);
    m.quad([[-0.208,-0.047,0.043],[0.208,-0.047,0.043],[0.208,0.095,0.043],[-0.208,0.095,0.043]],[0,0,1],"#356f83",MAT.screen);
    for(const [x,c] of [[-0.132,"#a8b69e"],[0,"#c37e6d"],[0.132,"#929da2"]]) m.box(x,-0.083,0.043,0.071,0.025,0.009,0.007,c);
  });
}

  return { Mesh, MAT, turn, drawTreadmill };
})();

function detailed(build, x, y, z, yaw=0, scale=1) {
  const {Mesh,turn}=detailedModels;
  const model=new Mesh();
  build(model);
  const a=Math.cos(yaw), b=Math.sin(yaw);
  for (let i=0;i<model.data.length;i+=12) {
    const [px,py,pz,nx,ny,nz,r,g,blue,material,u,v]=model.data.slice(i,i+12);
    const normal=turn([nx,ny,nz],yaw);
    const sun=Math.max(0,normal[0]*-0.48+normal[1]*0.76+normal[2]*0.42);
    const level=material>=5 ? 1 : 0.79+0.19*sun+0.050*Math.max(0,normal[0]);
    vertices.push(x+(a*px+b*pz)*scale,y+py*scale,z+(a*pz-b*px)*scale,r*level,g*level,blue*level);
    surfaces.push(material,u,v);
  }
}

function band(axis, fixed, a0, a1, y0, y1, thickness, paint) {
  if (a1 <= a0 || y1 <= y0) return;
  if (axis === "x") box(fixed - thickness / 2, y0, a0, fixed + thickness / 2, y1, a1, paint);
  else box(a0, y0, fixed - thickness / 2, a1, y1, fixed + thickness / 2, paint);
}

function wall(axis, fixed, a0, a1, y0, y1, openings = [], thickness = wallThickness, paint = color.stone, blockers) {
  const part = (start,end,bottom,top) => {
    band(axis,fixed,start,end,bottom,top,thickness,paint);
    if (!blockers || end <= start || top <= bottom || bottom > y0+0.30 || top < y0+0.08) return;
    const low = fixed-thickness/2, high = fixed+thickness/2;
    blockers.push(axis === "x" ? {x0:low,x1:high,z0:start,z1:end} : {x0:start,x1:end,z0:low,z1:high});
  };
  let cursor = a0;
  for (const opening of openings) {
    const { start, end, bottom, top } = opening;
    part(cursor,start,y0,y1);
    part(start,end,y0,Math.min(bottom,y1));
    part(start,end,Math.max(y0,top),y1);
    cursor = end;
  }
  part(cursor,a1,y0,y1);
}

function glazing(axis, fixed, opening, panes, rails = [], clear = false) {
  const { start, end, bottom, top } = opening;
  const frame = 0.065;
  const panel = (end - start) / panes;
  const glass = [color.glass, color.glassLight, color.glassDark];
  for (let i = 0; i < panes; i++) {
    const left = start + panel * i;
    if (!clear) band(axis, fixed, left, left + panel, bottom, top, 0.042, glass[i % glass.length]);
    band(axis, fixed, Math.max(start,left-frame/2), left+frame/2, bottom, top, 0.11, color.woodDark);
  }
  band(axis, fixed, end-frame/2, end, bottom, top, 0.11, color.woodDark);
  for (const y of [bottom,top,...rails]) {
    band(axis,fixed,start,end,Math.max(bottom,y-frame/2),Math.min(top,y+frame/2),0.11,color.woodDark);
  }
}

function exteriorWalls(floor, cut = Infinity, blockers) {
  const t = wallThickness;
  const op = outerOpenings;
  const groundFloor = floor === "ground";
  const y = groundFloor ? lower.slab : upper.floor;
  // Face coordinates are outside edges. Z walls close the corners, and X
  // walls end at their inside faces so adjacent surfaces never overlap.
  const face = (axis, edge, inward, a0, a1, head, openings) => {
    wall(axis, edge+inward*t/2, a0, a1, y, Math.min(cut,head), openings,t,color.stone,blockers);
  };
  if (groundFloor) {
    face("z",lower.z0,1,lower.x0,courtWing.x1,upper.base);
    face("x",lower.x0,1,lower.z0+t,upper.z1,upper.base);
    face("x",lower.x0,1,upper.z1,lower.z1-t,terraceBase,[op.strip]);
    face("z",lower.z1,-1,lower.x0,lower.x1,terraceBase,[op.entry]);
    face("x",lower.x1,-1,courtWing.z1,upper.z1,upper.base);
    face("x",lower.x1,-1,upper.z1,lower.z1-t,terraceBase);
    face("z",courtWing.z1,-1,lower.x1,courtWing.x1-t,upper.base);
    face("x",courtWing.x1,-1,lower.z0+t,courtWing.z1,upper.base,[op.court]);
  } else {
    face("z",upper.z0,1,upper.x0,upper.x1,upper.ceiling);
    face("z",upper.z1,-1,upper.x0,upper.x1,upper.ceiling,[op.frontCorner,op.terrace]);
    face("x",upper.x0,1,upper.z0+t,upper.z1-t,upper.ceiling,[{...op.sideCorner,end:upper.z1-t}]);
    face("x",upper.x1,-1,upper.z0+t,upper.z1-t,upper.ceiling);
  }
}

function exteriorGlazing(floor, cut = Infinity, clear = false) {
  const op = outerOpenings;
  const t = wallThickness;
  const window = (axis, fixed, opening, panes, rails = []) => {
    const top = Math.min(cut,opening.top);
    if (top > opening.bottom) glazing(axis,fixed,{...opening,top},panes,rails.filter(y => y < top),clear);
  };
  if (floor === "ground") {

    window("x",courtWing.x1-t/2,op.court,4);
  } else {
    const cornerX = upper.x0+t/2, cornerZ = upper.z1-t/2;
    window("x",cornerX,{...op.sideCorner,end:cornerZ},3);

  }
}

function lowerSlab(bottom, top, paint) {
  const outline = [[lower.x0,lower.z0],[courtWing.x1,lower.z0],[courtWing.x1,courtWing.z1],
    [lower.x1,courtWing.z1],[lower.x1,lower.z1],[lower.x0,lower.z1]];
  const at = y => outline.map(([x,z]) => [x,y,z]);
  const [a,b,c,d,e,f] = at(top);
  const [g,h,i,j,k,l] = at(bottom);
  quad(a,b,c,d,paint,1.04);
  quad(a,d,e,f,paint,1.04);
  quad(g,j,i,h,paint,0.72);
  quad(g,l,k,j,paint,0.72);
  const topEdge = [a,b,c,d,e,f], bottomEdge = [g,h,i,j,k,l];
  const lighting = [0.84,0.82,0.87,0.82,0.87,0.96];
  for (let edge=0; edge<outline.length; edge++) {
    const next = (edge+1)%outline.length;
    quad(bottomEdge[edge],bottomEdge[next],topEdge[next],topEdge[edge],paint,lighting[edge]);
  }
}

function terraceDeck() {
  const y = lower.deck;
  const finish = y-0.02;
  const x0 = lower.x0, x1 = lower.x1, z0 = upper.z1, z1 = lower.z1;
  const rim = 0.17;
  box(x0,terraceBase,z0,x1,finish,z1,color.stone);
  box(x0,finish,z0,x0+rim,y,z1,color.stone);
  box(x1-rim,finish,z0,x1,y,z1,color.stone);
  box(x0+rim,finish,z1-rim,x1-rim,y,z1,color.stone);
  box(x0+rim,finish,z0,x1-rim,y,z1-rim,color.wood);
}

const interiors = {
  ground: {
    partitions: [
      { axis:"z", fixed:-2.75, a0:lower.x0+wallThickness, a1:gymWall-insideThickness/2, doors:[[5.04,6.16]] },
      { axis:"x", fixed:gymWall, a0:lower.z0+wallThickness, a1:courtWing.z1+insideThickness/2 },
      { axis:"z", fixed:courtWing.z1, a0:gymWall+insideThickness/2, a1:lower.x1, doors:[[8.93,10.02]] }
    ],
    labels: [[localText('游戏房','Game room'),5.33,-5.50],[localText('羽球练习','Badminton'),9.72,-5.55],[localText('器械区','Weights'),13.24,-1.37],[localText('楼梯','Stairs'),12.92,-6.35],
      [localText('餐厅','Dining room'),5.18,-1.02],[localText('开放式厨房','Kitchen'),5.44,1.75],[localText('客厅','Lounge'),5.92,6.08]]
  },
  upper: {
    partitions: [
      { axis:"z", fixed:roomHall, a0:upper.x0+wallThickness, a1:10.46+insideThickness/2, doors:[[2.18,3.24],[7.44,8.50]] },
      { axis:"x", fixed:4.97, a0:roomHall+insideThickness/2, a1:upper.z1-wallThickness },
      { axis:"x", fixed:10.46, a0:roomHall+insideThickness/2, a1:upper.z1-wallThickness }
    ],
    labels: [[localText('卧室','Bedroom'),2.40,-3.45],[localText('书房','Study'),7.40,-3.34],[localText('过道 1.67 m','Hall · 1.67 m'),7.25,-7.04],[localText('楼梯与平台','Landing'),12.58,-2.24],[localText('二楼露台','Terrace'),6.2,4.65]]
  }
};

function upperSlab(bottom,top,paint) {
  const s = stairwell;
  box(upper.x0,bottom,upper.z0,s.x0,top,upper.z1,paint);
  box(s.x1,bottom,upper.z0,upper.x1,top,upper.z1,paint);
  box(s.x0,bottom,upper.z0,s.x1,top,s.z0,paint);
  box(s.x0,bottom,s.z1,s.x1,top,upper.z1,paint);
}

function buildInsideStairs() {
  const s = stairwell, y = lower.slab;
  const middle = (upper.floor+y)/2, run = (s.z1-s.turn)/s.steps;
  const wood = "#ad825a", riser = "#b4916e";
  box(s.x0,middle-.104,s.z0,s.x1,middle,s.turn,riser);
  for (let index=0; index<s.steps; index++) {
    const low = y+(middle-y)*(index+1)/s.steps;
    const high = middle+(upper.floor-middle)*(index+1)/s.steps;
    box(s.x0,low-.061,s.z1-(index+1)*run,s.split-s.gap/2,low,s.z1-index*run,index%2 ? wood : riser);
    box(s.split+s.gap/2,high-.061,s.turn+index*run,s.x1,high,s.turn+(index+1)*run,index%2 ? wood : riser);
  }
  const rail = "#765f49";

}

function interiorWalls(floor, cut, blockers) {
  const y = floor === "ground" ? lower.slab : upper.floor;
  for (const { axis,fixed,a0,a1,doors = [] } of interiors[floor].partitions) {
    const openings = doors.map(([start,end]) => ({start,end,bottom:y,top:y+2.15}));
    wall(axis,fixed,a0,a1,y,cut,openings,insideThickness,"#eee7da",blockers);
    if (blockers) for (const {start,end,top} of openings) {
      wall(axis,fixed,start,start+0.025,y,top,[],0.18,"#b18a67",blockers);
      wall(axis,fixed,end-0.025,end,y,top,[],0.18,"#b18a67",blockers);
      band(axis,fixed,start,end,top-0.025,top,0.18,"#b18a67");
    }
  }
}

function addLounger(x0, x1, z0, length) {
  const z1 = z0 + length;
  const backEnd = z0 + 0.54;
  const cushion = "#e0ddd4";
  box(x0,0,z0+0.06,x1,0.22,z1-0.06,color.woodDark);
  box(x0,0.22,backEnd,x1,0.34,z1,cushion);
  // Backrest slopes down toward the flat cushion, within the same footprint.
  const a = [x0,0.78,z0], b = [x1,0.78,z0];
  const c = [x1,0.34,backEnd], d = [x0,0.34,backEnd];
  const e = [x0,0.65,z0], f = [x1,0.65,z0];
  const g = [x1,0.22,backEnd], h = [x0,0.22,backEnd];
  quad(a,b,c,d,cushion,1.04);
  quad(e,h,g,f,color.woodDark,0.74);
  quad(a,d,h,e,cushion,0.91);
  quad(b,f,g,c,cushion,0.82);
  quad(a,e,f,b,cushion,0.84);
  box(x0+0.06,0.22,z0+0.12,x1-0.06,0.54,z0+0.25,color.woodDark);
}

function buildPoolside() {
  const {bar,canopy,loungers,coveredGym:g} = shell.poolside;
  const post = "#b3bdc4";
  box(0.21,0,-3.55,0.69,upper.base,-3.02,post);
  box(2.47,0,-0.46,2.91,upper.base,upper.z1,post);
  box(0.16,0,-6.69,0.65,upper.base,-6.22,post);

  box(bar.x0+0.06,0,bar.z0+0.07,bar.x1-0.07,1.03,bar.z1-0.07,color.stoneDark);
  box(bar.x0,1.03,bar.z0,bar.x1,1.12,bar.z1,color.woodDark);
  box(0.10,2.35,canopy.z0+0.09,0.31,upper.base,canopy.z1-0.09,color.woodDark);
  box(canopy.x0,2.28,canopy.z0,canopy.x1,2.40,canopy.z1,color.wood);
  for (let z=canopy.z0+0.04;z<canopy.z1-0.03;z+=0.14) box(canopy.x0-0.06,2.26,z,canopy.x1+0.02,2.42,z+0.043,color.woodDark);
  for (const z of [-2.87,-1.97]) detailed(drawStool,1.462,0.016,z);

  for (const z of loungers.starts) addLounger(loungers.x0,loungers.x1,z,loungers.length);
}

const walkBlockers = { ground:[], upper:[] };
const furniture = {
  counter:{x0:3.30,x1:3.94,z0:0.33,z1:2.72},
  fridge:{x0:3.32,x1:3.95,z0:-0.55,z1:0.24},
  peninsula:{x0:3.94,x1:5.82,z0:0.43,z1:1.08},
  dining:{x0:4.29,x1:6.13,z0:-1.40,z1:-0.48},
  treadmill:{x0:12.99,x1:13.89,z0:-3.34,z1:-1.60},
};
const walkObjects = {

  map:{floor:"ground",x:9.91,z:1.253,title:localText('旅行照片墙','Travel wall')}
};

function drawStool(m) {
  const {MAT}=detailedModels;
  for(const [x,z] of [[0.16,0.14],[-0.16,0.14],[0.16,-0.14],[-0.16,-0.14]])
    m.rod([x,0,z],[x*0.76,0.64,z*0.76],0.024,0.026,"#aa825c",MAT.wood);
  m.rod([0,0.62,0],[0,0.69,0],0.19,0.21,"#b18c66",MAT.wood,24);
  m.rod([0,0.69,0],[0,0.735,0],0.21,0.194,"#ded1b7",MAT.fabric,24);
}

function buildDiningKitchen(y, blockers) {
  const {counter:c,fridge:f,peninsula:p,dining:d} = furniture;
  const honey = "#c69b6d", oak = "#d6b185", cream = "#ede5d0";
  const top = {...p,x1:p.x1+0.04,z0:p.z0-0.09};
  const bench = {x0:d.x0+0.12,x1:d.x1-0.12,z0:d.z0-0.49,z1:d.z0-0.08};

  blockers.push(c,f,top,...[{"x0":5.019999995231628,"x1":5.760000004768371,"z0":-1.8040000190734864,"z1":-0.34399998092651374},{"x0":4.149500011205673,"x1":4.870000003576278,"z0":-1.8040000190734864,"z1":-0.34399998092651374},{"x0":5.935000003576278,"x1":6.5325,"z0":-1.8084209396839144,"z1":-1.119579060316086},{"x0":5.935000003576278,"x1":6.5325,"z0":-1.0284209396839143,"z1":-0.339579060316086},{"x0":9.9,"x1":9.99,"z0":-0.127,"z1":2.633},{"x0":10.45,"x1":12.727,"z0":-2.12,"z1":-0.94},{"x0":11.33,"x1":11.85,"z0":-2.65,"z1":-2.1},{"x0":12.9,"x1":14,"z0":-1.39,"z1":-0.94},{"x0":7.52,"x1":7.94,"z0":-1.78,"z1":-0.815},{"x0":7.52,"x1":7.74,"z0":-2.87,"z1":-1.78},{"x0":10.38,"x1":11.75,"z0":-7.74,"z1":-7.46}]);
  for(const p of blockers){if(p.x0>=4.14&&p.x1<6.54&&p.z0< -1&&p.z0> -1.82&&p.z1<-.32){p.x0-=.09;p.x1-=.09;}}

}

function buildGym(y, blockers) {
  const c = gymCourt, t = furniture.treadmill;
  blockers.push(t);
  box(gymWall+0.08,y+0.005,-7.71,14.03,y+0.013,-0.94,"#575f62");
  box(c.x0-0.08,y+0.014,c.z0-0.09,c.x1+0.08,y+0.021,c.z1+0.09,"#61a6bf");
  const mid = (c.z0+c.z1)/2;
  for (const x of [c.x0,c.x1-0.026]) box(x,y+0.022,c.z0,x+0.026,y+0.026,c.z1,"#fff5e3");
  for (const z of [c.z0,c.z1-0.026,mid-0.86,mid+0.86]) box(c.x0,y+0.022,z,c.x1,y+0.026,z+0.026,"#fff5e3");
  const center = (c.x0+c.x1)/2;
  for (const [a,b] of [[c.z0,mid-0.86],[mid+0.86,c.z1]]) box(center-0.013,y+0.022,a,center+0.013,y+0.026,b,"#fff5e3");
  const netX0 = c.x0+0.06, netX1 = c.x1-0.06;
  for (const x of [netX0,netX1]) box(x-0.03,y+0.02,mid-0.027,x+0.03,y+1.19,mid+0.027,"#425e72");
  box(netX0,y+1.15,mid-0.014,netX1,y+1.18,mid+0.014,"#fff4dd");
  for (let x=netX0+0.065;x<netX1;x+=0.087) box(x,y+0.71,mid-0.006,x+0.007,y+1.15,mid+0.006,"#344b57");
  for (let h=0.71;h<1.14;h+=0.08) box(netX0,y+h,mid-0.006,netX1,y+h+0.007,mid+0.006,"#344b57");
  blockers?.push({x0:netX0-0.03,x1:netX1+0.03,z0:mid-0.027,z1:mid+0.027});

  detailed(detailedModels.drawTreadmill,13.44,y+0.014,-2.47);

}

function buildGameRoom(y, blockers) { blockers.push(...[{"x0": 3.28, "x1": 3.372, "z0": -7.74, "z1": -2.82}, {"x0": 7.296, "x1": 7.38, "z0": -7.74, "z1": -2.82}, {"x0": 3.28, "x1": 7.38, "z0": -7.74, "z1": -7.662}, {"x0": 3.379, "x1": 4.142, "z0": -7.653, "z1": -7.215}, {"x0": 4.072, "x1": 4.456, "z0": -7.16, "z1": -6.78}, {"x0": 4.388, "x1": 6.334, "z0": -7.665, "z1": -6.828}, {"x0": 5.238, "x1": 6.04, "z0": -6.732, "z1": -5.911}, {"x0": 6.375, "x1": 7.32, "z0": -7.705, "z1": -6.995}, {"x0": 3.512, "x1": 3.912, "z0": -6.54, "z1": -6.11}, {"x0": 6.76, "x1": 7.16, "z0": -6.22, "z1": -5.82}, {"x0": 3.28, "x1": 3.81, "z0": -5.42, "z1": -3.0}, {"x0": 6.315, "x1": 7.37, "z0": -5.268, "z1": -3.152}]); }

function buildFurnishings(floor) {
  const blockers=walkBlockers[floor];
  if (floor==="ground") {
    const y=lower.slab;
    blockers.push(...review.blockers.map((b,i)=>i===5?{x0:4.474,x1:4.798,z0:7.304,z1:7.628}:b));
    blockers.push({x0:7.535,x1:8.104,z0:-7.726,z1:-7.075});
    buildDiningKitchen(y,blockers);
    buildGym(y,blockers);
    buildGameRoom(y,blockers);
    blockers.push(...[{"x0":3.56,"x1":4.64,"z0":8.1,"z1":8.445},{"x0":3.079,"x1":3.559,"z0":8.146,"z1":8.473},{"x0":8.23,"x1":8.79,"z0":7.161,"z1":7.754},{"x0":0.847,"x1":1.87,"z0":0.958,"z1":4.381},{"x0":0.99,"x1":1.728,"z0":6.72,"z1":7.352},{"x0":2.54,"x1":2.923,"z0":7.156,"z1":7.529},{"x0":-0.061,"x1":1.796,"z0":-3.57,"z1":-1.31},{"x0":2.47,"x1":2.91,"z0":-0.46,"z1":0.01},{"x0":0.02,"x1":0.721,"z0":-6.83,"z1":-4.634},{"x0":-3.28,"x1":-2.323,"z0":-2.41,"z1":-0.51},{"x0":2.1,"x1":2.76,"z0":-7.045,"z1":-6.32},{"x0":0.865,"x1":1.46,"z0":-7.28,"z1":-6.67},{"x0":-0.97,"x1":-0.26,"z0":-5.17,"z1":-4.47},{"x0":-3.49,"x1":-2.87,"z0":-7.2,"z1":-6.56}]);
    blockers.push(...[{"x0":3.075,"x1":14.291,"z0":-8.445,"z1":-8},{"x0":-2.808,"x1":-2.384,"z0":-1.65,"z1":-1.228},{"x0":-3.379,"x1":-2.975,"z0":-7.004,"z1":-6.603},{"x0":-2.108,"x1":-1.724,"z0":-1.837,"z1":-1.445},{"x0":2.538,"x1":2.95,"z0":6.045,"z1":6.448},{"x0":2.566,"x1":2.881,"z0":5.096,"z1":5.4},{"x0":0.103,"x1":0.688,"z0":-6.739,"z1":-6.154},{"x0":7.24,"x1":13.049,"z0":9.55,"z1":11.592}]);
    blockers.push(...[{"x0":-5.486,"x1":-5.328,"z0":-10.065000000000001,"z1":-9.907},{"x0":-5.486,"x1":-5.328,"z0":-3.6590000000000003,"z1":-3.501},{"x0":-5.486,"x1":-5.328,"z0":3.461,"z1":3.619},{"x0":-5.486,"x1":-5.328,"z0":9.530999999999999,"z1":9.689},{"x0":-0.459,"x1":-0.301,"z0":-10.099,"z1":-9.940999999999999},{"x0":7.784000000000001,"x1":7.942,"z0":-10.099,"z1":-9.940999999999999},{"x0":15.761999999999999,"x1":15.92,"z0":-10.099,"z1":-9.940999999999999},{"x0":15.783,"x1":15.941,"z0":2.1109999999999998,"z1":2.269},{"x0":15.783,"x1":15.941,"z0":9.594,"z1":9.752},{"x0":-5.454,"x1":-5.296,"z0":13.444999999999999,"z1":13.603},{"x0":2.0709999999999997,"x1":2.229,"z0":13.444999999999999,"z1":13.603},{"x0":9.181,"x1":9.339,"z0":13.444999999999999,"z1":13.603},{"x0":15.774999999999999,"x1":15.933,"z0":13.444999999999999,"z1":13.603}]);
  } else {
    blockers.push(...review.upperBlockers.filter(p=>p.x1<4.98||p.z0>=-.26),...[{"x0":10.602,"x1":13.961,"z0":-0.952,"z1":-0.265},{"x0":9.891,"x1":10.387,"z0":-5.794,"z1":-0.385},{"x0":9.292,"x1":9.936,"z0":-4.975,"z1":-4.334},{"x0":5.04,"x1":5.66,"z0":-3.5,"z1":-1.358},{"x0":5.27,"x1":7.227,"z0":-5.918,"z1":-4.912},{"x0":5.868,"x1":6.991,"z0":-4.794,"z1":-4.092},{"x0":5.649,"x1":7.46,"z0":-1.468,"z1":-0.44},{"x0":6.14,"x1":6.777,"z0":-2.21,"z1":-1.578},{"x0":8.708,"x1":9.707,"z0":-1.068,"z1":-0.301}]);
    blockers.push(...[{"x0": 0.27, "x1": 1.04, "z0": -3.12, "z1": -1.57}, {"x0": 1.03, "x1": 1.56, "z0": -2.6, "z1": -2.09}, {"x0": 0.27, "x1": 1.05, "z0": -5.39, "z1": -3.25}, {"x0": 8.67, "x1": 9.63, "z0": -5.865, "z1": -4.91}, {"x0": 1.68, "x1": 2.43, "z0": -4.06, "z1": -3.69}, {"x0": 5.28, "x1": 7.7, "z0": -0.26, "z1": 0}, {"x0": 8.86, "x1": 8.92, "z0": -0.26, "z1": 0}, {"x0":6.56,"x1":9.49,"z0":6.702,"z1":7.82}]);
    blockers.push(...[{"x0":7.32,"x1":8.61,"z0":5.081,"z1":6.373},{"x0":6.48,"x1":7.11,"z0":5.131,"z1":5.762},{"x0":8.81,"x1":9.443,"z0":5.36,"z1":5.999},{"x0":3.08,"x1":3.667,"z0":0.796,"z1":6.524},{"x0":9.33,"x1":10,"z0":0.891,"z1":1.58},{"x0":3.79,"x1":4.491,"z0":0.8,"z1":1.456},{"x0":5.461,"x1":6.07,"z0":7.211,"z1":7.901},{"x0":9.4,"x1":9.901,"z0":7.15,"z1":7.641}]);
    blockers.push(...[{"x0":4.586,"x1":4.96,"z0":1.013,"z1":1.36},{"x0":4.39,"x1":4.715,"z0":0.537,"z1":0.859},{"x0":9.377,"x1":9.803,"z0":1.763,"z1":2.124},{"x0":4.842,"x1":5.342,"z0":7.262,"z1":7.717},{"x0":9.705,"x1":10.062,"z0":5.091,"z1":6.804}]);

  }
}

function buildWalkScene(floor) {
  const groundFloor = floor === "ground";
  const y = groundFloor ? lower.slab : upper.floor;
  if (groundFloor) {
    lowerSlab(y-0.25,y,"#c4a17e");
    for (let z=lower.z0+wallThickness;z<lower.z1-wallThickness-0.24;z+=0.29) {
      const row = Math.round((z-lower.z0)/0.29);
      box(lower.x0+wallThickness,y,z,lower.x1-wallThickness,y+0.006,Math.min(z+0.285,lower.z1-wallThickness),["#c4a17e","#c8a583","#c7a381"][row%3]);
    }

  } else {
    upperSlab(upper.base,y-0.02,"#f0e7d9");
    upperSlab(y-0.02,y,"#b19274");
    box(upper.x0,upper.ceiling,upper.z0,upper.x1,upper.roof,upper.z1,"#f0e7d9");
    terraceDeck();

  }
  exteriorWalls(floor,Infinity,walkBlockers[floor]);
  exteriorGlazing(floor,Infinity,true);
  interiorWalls(floor,groundFloor ? terraceBase : upper.ceiling,walkBlockers[floor]);
}

function buildWalkGarden() {
  const p = shell.pool, deck = shell.poolside.deck;
  box(deck.x0,-0.90,upper.z0,p.x0,0,deck.poolEnd,color.stone);
  box(p.x0,-0.90,upper.z0,lower.x0,0,p.z0,color.wood);
  box(p.x1,-0.90,p.z0,lower.x0,0,lower.z1,color.wood);
  box(p.x0,-0.90,p.z1,p.x1,0,deck.poolEnd,color.stone);
  box(p.x0,-0.64,p.z0,p.x1,p.water,p.z1,color.pool);
  buildPoolside();
      box(.72,-.9,8.10,3.02,0,9.03,color.wood);

    
  const garden = shell.courtGarden;

}

function mesh(build) {
  const start = vertices.length/6;
  build();
  return { start, count: vertices.length/6-start };
}
const meshes = {
  walkGround:mesh(() => buildWalkScene("ground")), walkUpper:mesh(() => buildWalkScene("upper")),
  furnishGround:mesh(() => buildFurnishings("ground")), furnishUpper:mesh(() => buildFurnishings("upper")),
  stairs:mesh(buildInsideStairs), garden:mesh(buildWalkGarden)
};
// Geometry in metres. Both mailbox poses share the same hinge.
function letterbox(m,open){
 const red='#b33427',lip='#8f271d',gold='#f2ba59',ivory='#fff1ce',oak='#905731'
 const box=(x,y,z,w,h,d,r,c)=>m.box(x,y,z,w,h,d,r,c)
 const rod=(x,y,z,u,v,w,r,c)=>m.rod([x,y,z],[u,v,w],r,r,c)
 box(0,.065,0,.334,.13,.35,.024,oak)
 box(0,.509,0,.133,.895,.145,.012,oak)
 box(0,.17,0,.174,.092,.182,.01,'#693d2c')
 box(0,.978,0,.548,.092,.456,.018,oak)
 box(0,1.04,0,.531,.056,.432,.016,lip)
 box(0,1.283,-.198,.513,.456,.035,.01,red)
 for(const side of [-1,1])box(side*.245,1.256,.005,.04,.42,.415,.012,red)
 box(0,1.47,0,.573,.099,.478,.039,red)
 box(0,1.514,0,.546,.05,.462,.022,'#d25236')
 box(0,1.262,-.17,.462,.38,.044,.003,'#44251f')
 box(0,1.369,.211,.488,.119,.034,.009,red)
 box(0,1.367,.231,.346,.035,.009,.004,'#3b231d')
 box(0,1.394,.24,.382,.023,.057,.006,gold)
 box(0,1.144,.025,.335,.14,.027,.004,ivory)
 rod(.275,1.21,.067,.275,1.687,.067,.014,gold)
 box(.342,1.665,.067,.156,.09,.029,.009,red)
 rod(.25,1.218,.067,.31,1.218,.067,.042,gold)
 const a=open?1.72:0,c=Math.cos(a),s=Math.sin(a)
 m.place([0,1.06,.219],[[1,0,0],[0,c,s],[0,-s,c]],()=>{
  box(0,.123,0,.498,.25,.037,.011,red)
  box(0,.122,.023,.18,.111,.008,.004,ivory)
  m.line([[-.085,.166,.029],[0,.109,.029],[.085,.166,.029]],.006,lip)
  rod(0,.111,.029,0,.111,.034,.019,lip)
  rod(0,.214,.015,0,.214,.047,.02,gold)
 })
 rod(-.223,1.055,.227,.223,1.055,.227,.014,gold)
}
function slip9(m){
 m.box(0,0,0,.286,.202,.017,.004,'#fff0c6')
 m.box(0,.099,.021,.05,.079,.039,.007,'#af713d')
 for(let j=0;j<3;j++)m.box(.016,j*.032-.022,.011,.168-.02*j,.006,.004,0,'#ae8464')
 m.rod([-.091,-.057,.009],[-.091,-.057,.016],.025,.025,'#b6462d')
}
function brew91(m){
 const wood='#814c31',gold='#dfaa57',ivory='#fff1cb',pine='#1a5a55'
 const box=(x,y,z,w,h,d,c,r=.005)=>m.box(x,y,z,w,h,d,r,c)
 const col=(x,y,z,h,r,c,r2=r)=>m.rod([x,y,z],[x,y+h,z],r,r2,c,0,18)
 // The plaque sits just proud of the awning's bamboo fringe.
 for(const z of [-3.02,-1.866])col(1.232,2.186,z,.095,.012,gold)
 box(1.232,2.044,-2.443,.057,.311,1.351,wood,.018)
 for(const y of [1.897,2.191])box(1.257,y,-2.443,.028,.019,1.353,gold)
 for(const z of [-3.105,-1.781])box(1.257,2.044,z,.027,.295,.022,gold)
 box(1.205,.502,-2.427,.026,.94,1.862,'#123d39')
 for(let j=0;j<22;j++){
  const z=-3.32+j*.085
  box(1.22,.504,z,.045,.93,.078,j%2?'#235652':'#296660',.009)
 }
 for(const y of [.073,.958])box(1.23,y,-2.427,.056,.044,1.86,gold)
 for(const z of [-3.325,-1.525])box(1.23,.522,z,.066,.924,.048,wood)
 for(const z of [-2.87,-1.97]){
   col(1.462,.749,z,.066,.199,pine,.185)
   col(1.462,.76,z,.008,.199,gold)
   m.rod([1.596,.266,z-.13],[1.596,.266,z+.13],.015,.015,gold)
 }
 // Brass top, coasters, citrus, and a line of pendant bulbs.
 box(1.218,1.105,-2.423,.009,.011,1.88,gold)
 for(const z of [-2.491,-2.158]){col(.983,1.122,z,.012,.109,'#f1c88b');col(.983,1.134,z,.003,.093,pine)}
 for(let i=0;i<6;i++){
   const z=-1.741-i*.178
   col(.269,1.272,z,.012,.059,gold)
 }
 // Curving pothos stems, with paired leaves tucked around the lights.
 for(let side of [1,-1]){
   const z=-2.455+side*.866
   col(.221,2.07,z,.126,.084,'#b86745',.108)
   col(.221,2.18,z,.027,.114,ivory)
   for(let j=0;j<4;j++){
     let p=[.221,2.19,z]
     for(let k=0;k<=7;k++){
       let a=k*.92+j*1.55
       let t=[.22+.19*Math.sin(j*.98)*Math.min(k*.52,1)+.028*Math.cos(a),2.241-k*.047*(.72+j*.106),z+side*(.169*Math.cos(j*.98)*Math.min(k*.52,1)+.031*Math.sin(a))]
       m.line([p,t],.004,'#3c6935')
       const v=k%2?1:-1,leaf=[t[0]+.081,t[1]-.044,t[2]+v*.053]
       m.rod(t,leaf,.006,.031,['#79963f','#396c42','#86ad52','#54833d'][(j+k)%4],0,7)
       m.rod(leaf,[leaf[0]+.012,leaf[1]-.055,leaf[2]+v*.031],.031,.001,'#52803c',0,7)
       p=t
     }
   }
 }
 for(let i=0;i<9;i++){
   const z=-1.74-i*.179
   col(.248,1.723,z,.041,.053,[ivory,'#ba5d37',pine][i%3])
   col(.248,1.8,z,.006,.053,gold)
 }
 for(let j=0;j<2;j++){
   let last
   for(let i=0;i<=12;i++){
     const p=[.48+i*.107,2.252-.146*Math.sin(i*Math.PI/12),j?-3.332:-1.515]
     if(last)m.line([last,p],.005,'#4a3327')
     last=p
     if(i%3===1){col(p[0],p[1]-.044,p[2],.047,.016,wood);m.rod([p[0],p[1]-.096,p[2]],[p[0],p[1]-.042,p[2]],.024,.037,'#ffe6a4',6,12)}
   }
 }
 // Surfboard, local +Z faces the pool approach.
 m.place([.823,.045,-1.107],[[.299,-.05,-.953],[0,.998,-.052],[.954,.016,.298]],()=>{
  const rows=[[0,.137],[.025,.167],[.26,.212],[.69,.239],[1.16,.218],[1.45,.165],[1.66,.085],[1.744,.019],[1.752,.001]]
  for(let i=1;i<rows.length;i++){
    const [y,r]=rows[i-1],[h,t]=rows[i]
    for(const side of [-1,1]){
      const pts=[[0,y,.034],[side*r,y,.016],[side*t,h,.016],[0,h,.034]]
      m.quad(pts,[0,0,1],i<=2?'#c96745':ivory)
      m.quad(pts.map(([x,y,z])=>[x,y,-z]),[0,0,-1],pine)
      m.quad([[side*r,y,.016],[side*r,y,-.016],[side*t,h,-.016],[side*t,h,.016]],[side,0,0],wood)
      m.line([[side*r,y,.016],[side*t,h,.016]],.009,pine)
    }
  }
  box(0,.845,.035,.015,1.68,.006,wood)
  for(let i=0;i<3;i++){
    const h=.423+i*.093
    m.quad([[-.215,h-.078,.039],[.216,h+.071,.039],[.216,h+.139,.039],[-.215,h-.01,.039]],[0,0,1],[pine,'#72b9aa','#d99149'][i])
  }
  m.rod([0,1.269,.04],[0,1.269,.047],.114,.114,'#da754a',0,30)
  for(let i=0;i<3;i++){
    let pts=[]
    for(let j=0;j<=24;j++)pts.push([-.154+j*.0128,1.165-i*.034+Math.sin(j*.31)*.02,.05])
    m.line(pts,.009,pine)
  }
  box(0,.014,0,.39,.055,.213,wood,.015)
 })
}
function pint91(m){
 const cyl=(y,h,r,r2,c)=>m.rod([0,y,0],[0,y+h,0],r,r2,c,0,32)
 cyl(0,.016,.074,.076,'#e4dabe');cyl(.016,.171,.066,.077,'#e59226')
 cyl(.023,.014,.071,.072,'#ffcc50')
 cyl(.183,.033,.081,.078,'#fff2cd');cyl(.216,.014,.076,.061,'#fff9df')
 for(let j=0;j<12;j++){
   let x=Math.sin(j*.524),z=Math.cos(j*.524)
   m.rod([x*.066,.204,z*.066],[x*.063,.222+.012*Math.sin(8*j),z*.063],.016,.012,'#fff7db')
   if(j%2)m.rod([.066*x,.035,.066*z],[.077*x,.182,.077*z],.004,.005,'#ffc157')
 }
 m.line([[0,.161,-.069],[0,.167,-.117],[0,.155,-.14],[0,.083,-.138],[0,.053,-.11],[0,.051,-.064]],.012,'#eedcaa')
}
const tavern91=mesh(()=>detailed(brew91,0,0,0))
const beer91=mesh(()=>detailed(pint91,.983,1.138,-2.491))
walkBlockers.ground.push({x0:.645,x1:.979,z0:-1.411,z1:-.846})

const mailPoses=[false,true].map(open=>mesh(()=>detailed(m=>letterbox(m,open),3.327,.18,8.953)))
const rearSlip=mesh(()=>detailed(slip9,8.639,1.087,-8.089,Math.PI))
walkBlockers.ground.push({x0:3.041,x1:3.613,z0:8.735,z1:9.183})

const walkStage = $(".walk-stage");
let ready = false;
let drawScene;
const walkStarts = Object.assign(review.starts,{"game": {"floor": "ground", "x": 5.155, "z": -4.2, "yaw": 0.048, "pitch": -0.168}, "karaoke": {"floor": "ground", "x": 6.07, "z": -5.6, "yaw": -2.066, "pitch": 0.013}, "sofa": {"floor": "ground", "x": 4.02, "z": -5.66, "yaw": 2.026, "pitch": -0.059}, "doorway": {"floor": "ground", "x": 5.6, "z": -2.45, "yaw": -0.04, "pitch": -0.071}});
Object.assign(walkStarts,{"table":{"floor":"ground","x":7.861,"z":0.946,"yaw":-0.87,"pitch":-0.202},"journey":{"floor":"ground","x":7.614,"z":1.254,"yaw":1.571,"pitch":-0.05},"workout":{"floor":"ground","x":9.29,"z":-4.55,"yaw":2.335,"pitch":-0.163},"rackets":{"floor":"ground","x":9.622,"z":-1.824,"yaw":-1.57,"pitch":-0.165},"steps":{"floor":"ground","x":10.14,"z":-2.77,"yaw":0.687,"pitch":-0.122},"vinyl":{"floor":"ground","x":4.898,"z":-4.23,"yaw":1.58,"pitch":0.0},"music":{"floor":"upper","x":7.294,"z":-4.388,"yaw":-2.19,"pitch":-0.045},"tv":{"floor":"ground","x":5.8,"z":-4.214,"yaw":-1.571,"pitch":-0.051}});
delete walkStarts.music; Object.assign(walkStarts,{"study":{"x":7.951,"z":-5.602,"yaw":-2.998,"pitch":0.046,"floor":"upper"},"shelves":{"x":6.234,"z":-3.507,"yaw":1.638,"pitch":-0.001,"floor":"upper"},"hearth":{"x":8.409,"z":-4.319,"yaw":-2.293,"pitch":-0.065,"floor":"upper"},"desk":{"x":8.493,"z":-2.94,"yaw":-2.632,"pitch":-0.164,"floor":"upper"},"reading":{"x":8.52,"z":-2.826,"yaw":-0.81,"pitch":-0.198,"floor":"upper"},"cycle":{"x":12.322,"z":-3.428,"yaw":3.14,"pitch":-0.071,"floor":"upper"},"volley":{"x":8.85,"z":-5.597,"yaw":-0.111,"pitch":-0.216,"floor":"ground"},"kitchen":{"x":6.305,"z":2.513,"yaw":-1.192,"pitch":-0.063,"floor":"ground"},"prep":{"x":5.43,"z":2.936,"yaw":-0.967,"pitch":-0.205,"floor":"ground"}});
Object.assign(walkStarts,{"retreat":{"x":7.57,"z":7.48,"yaw":-0.94,"pitch":-0.235,"floor":"ground"},"threshold":{"x":6.77,"z":2.0,"yaw":-3.08,"pitch":-0.138,"floor":"ground"},"mantel":{"x":7.31,"z":4.21,"yaw":2.18,"pitch":-0.135,"floor":"ground"},"suite":{"x":1.53,"z":-5.38,"yaw":2.35,"pitch":-0.178,"floor":"upper"},"house":{"x":8.93,"z":-2.77,"yaw":-0.735,"pitch":-0.18,"floor":"upper"},"passage":{"x":10.82,"z":-6.94,"yaw":-1.63,"pitch":-0.066,"floor":"upper"},"clock":{"x":12.43,"z":-3.24,"yaw":2.72,"pitch":0.06,"floor":"ground"},"pup":{"x":1.46,"z":-4.91,"yaw":2.56,"pitch":-0.73,"floor":"upper"},"vanity":{"x":2.55,"z":-4.68,"yaw":-2.35,"pitch":-0.155,"floor":"upper"}});
Object.assign(walkStarts,{"entry": {"x": 5.99, "z": 8.82, "yaw": 0, "pitch": -0.23, "floor": "ground"}, "gymDoor": {"x": 9.475, "z": 0.61, "yaw": 0, "pitch": -0.11, "floor": "ground"}, "gameDoor": {"x": 5.6, "z": -2.2, "yaw": 0, "pitch": -0.14, "floor": "ground"}, "platform": {"x": 7.97, "z": -7.388, "yaw": 3.14159, "pitch": 0.008, "floor": "upper"}, "bedDoor": {"x": 2.71, "z": -7.26, "yaw": 3.14159, "pitch": -0.12, "floor": "upper"}, "terrace": {"x": 8.22, "z": -1.39, "yaw": 3.14159, "pitch": -0.115, "floor": "upper"}, "deckView": {"x": 8.19, "z": 1.23, "yaw": 0, "pitch": -0.11, "floor": "upper"}, "study": {"x": 7.92, "z": -4.57, "yaw": -2.88, "pitch": -0.1, "floor": "upper"}, "desk": {"x": 8.17, "z": -2.8, "yaw": -2.4, "pitch": -0.21, "floor": "upper"}});
Object.assign(walkStarts,@@cameras.json@@);
const walker = { ...walkStarts.entry };
const walkKeys = new Set();
const radius = 0.19;
let walkFrame = 0, lastWalkFrame = 0;
// Every leaf uses the same pivot, travel and progress for its mesh and its collider.
const openings7 = [
  {id:'entry', get title(){return localText('别墅大门','front door')}, floor:'ground', x:5.99, z:7.955, width:2.02, leaves:[0,1]},
  {id:'studio',get title(){return localText('影音室','karaoke room')},floor:'ground',x:5.6,z:-2.75,width:1.07,leaves:[2]},
  {id:'gym',get title(){return localText('健身房','gym')},floor:'ground',x:9.475,z:-.68,width:1.04,leaves:[3]},
  {id:'bed',get title(){return localText('卧室','bedroom')},floor:'upper',x:2.71,z:-6,width:1.01,leaves:[4]},
  {id:'library',get title(){return localText('渡口书房','ferry study')},floor:'upper',x:7.97,z:-6,width:1.01,leaves:[5]},
  {id:'deck',get title(){return localText('书房露台','terrace door')},floor:'upper',x:8.275,z:-.085,width:1.15,leaves:[6]}
];
const leaves7 = [
  [4.99,1, -1,0],[6.99,-1,-1,0],[5.075,1,-1,0],[8.963,1,0,-1.055],
  [3.205,-1,1,0],[8.465,-1,1,0],[7.71,1,0,-1.16]
];
for(const door of openings7){
  door.progress=0;
  door.goal=0;
  door.busy=false;
  door.limit=door.id==='deck'?1.52:1.48;
  for(const i of door.leaves)leaves7[i].door=door;
}
function leafPose(index,p){
  const leaf=leaves7[index],door=leaf.door;
  const [hinge,side,into,slide]=leaf;
  const angle=into*side*p*Math.PI*.5;
  return [hinge,door.z,angle,slide*p];
}
function intersectsDoor(door,x,z,progress,margin=radius+.044){
  for(const i of door.leaves){
    const [hinge,plane,angle,slide]=leafPose(i,progress);
    const side=leaves7[i][1],dx=x-hinge-slide,dz=z-plane;
    const reach=door.width/door.leaves.length-.012;
    const t=Math.min(reach,Math.max(0,side*(dx*Math.cos(angle)+dz*Math.sin(angle))));
    if(Math.hypot(dx-side*t*Math.cos(angle),dz-side*t*Math.sin(angle))<margin)return true;
  }
  return false;
}
function doorHits(x,z,floor){
  return openings7.some(door=>door.floor===floor && intersectsDoor(door,x,z,door.progress));
}
function selectedDoor(){
  let best=Infinity,choice;
  for(const door of openings7){
    if(door.floor!==walker.floor)continue;
    const dx=door.x-walker.x,dz=door.z-walker.z;
    const distance=Math.hypot(dx,dz);
    if(distance>door.limit || Math.abs(dx)>door.width/2+.49)continue;
    const facing=dx*Math.sin(walker.yaw)-dz*Math.cos(walker.yaw);
    if(distance>.67 && facing<.06*distance)continue;
    if(distance<best){choice=door;best=distance}
  }
  return choice;
}
function operateDoor(door){
  if(door.busy)return;
  const start=door.progress,end=start>.5?0:1;
  const occupied=p=>walker.floor===door.floor && intersectsDoor(door,walker.x,walker.z,p,radius+.028);
  for(let j=1;j<=24;j++){
    if(occupied(start+(end-start)*j/24)){
      const prompt=byId('walk-prompt');
      prompt.hidden=false;prompt.textContent=localText('请稍退一步，给门扇留出空间','Step back a little so the door can swing open.');
      clearTimeout(door.hint);
      door.hint=setTimeout(updateWalkOverlay,1500);
      return;
    }
  }
  door.busy=true;door.goal=end;
  
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:520;
  const begin=performance.now();
  function advance(now){
    const t=Math.max(0,Math.min(1,(now-begin)/duration));
    const next=start+(end-start)*t*t*(3-2*t);
    const steps=Math.max(1,Math.ceil(Math.abs(next-door.progress)*30));
    for(let j=1;j<=steps;j++){
      if(occupied(door.progress+(next-door.progress)*j/steps)){
        door.busy=false;door.goal=door.progress;draw();return;
      }
    }
    door.progress=next;
    if(t===1){door.busy=false;}
    draw();
    if(door.busy)requestAnimationFrame(advance);
  }
  requestAnimationFrame(advance);
}
function doorLabel(door){
  if(door.busy)return door.title+' · '+(door.goal?localText('开启中','Opening'):localText('关闭中','Closing'));
  return 'E  '+(door.progress>.5?localText('关闭','Close the '):localText('打开','Open the '))+door.title;
}
// Heights follow the centreline of the five nosings. The two ends of the
// promenade join the pool and side court at deck level, 18 cm below the porch.
function elevation8(x,z,floor){
 if(floor==="stair")return stairHeight(x,z);
 if(floor==="upper")return 3.45;
 if(floor==="flight"){
    if(z>=8.1)return .18+1.54*Math.min(1,Math.max(0,(x-7.24)/2.31));
    return 1.72+1.73*Math.min(1,Math.max(0,(8.1-z)/3.39));
 }
 const step=Math.min(1,Math.max(0,(z-9.88)/1.90));
 if(x>=7.24&&x<=13.05&&z>9.55)return -.48;
 const slab=Math.min(1,Math.max(0,(x-2.81)/.42))*Math.min(1,Math.max(0,(14.41-x)/.42))*Math.min(1,Math.max(0,(z+8.2)/.4));
 if(x>=13.05&&z>-.68||x>=14.47||z<=-8.)return -.48*step;
 return slab*.18*(1-step)-.48*step;
}
function outside8(x,z){
 return (x>=7.24&&x<=13.05&&z>=8.1&&z<=9.55)||
  (x>=11.84&&x<=13.05&&z>=3.46&&z<=8.1)||
  (x>=10.25&&x<=13.05&&z>=3.46&&z<=4.71);
}
function edge8(x,z){return x>=10.25&&x<=10.74&&z>=3.46&&z<=4.71;}
function shore8(x,z){
 if(x< -5.38||x>15.83||z< -9.99||z>13.52)return false;
 if(z<=-8||z>=11.78)return true;
 if(z>9.55)return x<7.24||x>13.05||z>=11.67;
 if(x>=14.47)return true;
 if(z>=.18&&x>=13.14)return true;
 if(x<=-3.12||x<=3.02&&(z<=.39||z>=8.10||x>=.865))return true;
 return z>=8.1&&x>=3.02&&x<7.24;
}
function courtyard82(x,z){
 if(z>=9.93)return localText('庭院 · 海风步道','Garden · Sea walk');
 if(z< -8)return localText('庭院 · 屋后花径','Garden · Back path');
 if(x>=13.1&&z>0||x>=14.3)return localText('庭院 · 健身房窗外','Garden · Gym window');
 if(x< -3.07)return localText('庭院 · 泳池外沿','Garden · Pool edge');
 if(x<3.02)return z<0?localText('池畔 · 啤酒屋','Poolside · Pub'):localText('庭院 · 泳池','Garden · Pool');
 if(z>=8.10)return localText('庭院 · 门廊','Garden · Porch');
 return '';
}

function walkRows(aspect) {
  const { x,z,floor } = walker;
  const cam94 = cast94.camera();
  const {yaw,pitch} = cam94 || {yaw:walker.yaw,pitch:cast94.viewPitch()};
  const height=floor==="vista"?7.6:elevation8(x,z,floor);
  const eye = cam94?.eye || [x,height+(sitting92?1.02:1.53),z];
  const right = [Math.cos(yaw),0,Math.sin(yaw)];
  const up = [-Math.sin(yaw)*Math.sin(pitch),Math.cos(pitch),Math.cos(yaw)*Math.sin(pitch)];
  const forward = [Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];
  const row = (axis, scale, offset = 0) => [...axis.map(value => value*scale),-axis.reduce((sum,value,index) => sum+value*eye[index],0)*scale+offset];
  const f = 1/Math.tan((cam94?.f||walker.previewAngle||32)*Math.PI/180), near = 0.06, far = 120;
  return [row(right,f/aspect),row(up,f),row(forward,(far+near)/(far-near),-2*far*near/(far-near)),row(forward,1)];
}

function onWalkFloor(x,z,floor) {
  if (floor === "upper") return x>=upper.x0 && x<=upper.x1 && z>=upper.z0 && z<=upper.z1 || (x>=3.17&&x<=10.25&&z>=0&&z<=7.966) || edge8(x,z);
  if(floor==='flight')return outside8(x,z)||(x>=6.83&&x<=7.24&&z>=8.1&&z<=9.55)||(x>=9.86&&x<=10.25&&z>=3.46&&z<=4.71);
  if(shore8(x,z)||(x>=7.24&&x<7.57&&z>=8.10&&z<=9.55))return true;
  if (z>=lower.z0 && z<=lower.z1 && x>=lower.x0 && x<=lower.x1) return true;
  if (z>=lower.z0 && z<=courtWing.z1 && x>=lower.x1 && x<=courtWing.x1) return true;
  return z>=lower.z1 && z<=9.03 && x>=lower.x0 && x<=shell.exteriorStair.visible.x0;
}

function touches(x,z,bounds) {
  return x+radius>bounds.x0 && x-radius<bounds.x1 && z+radius>bounds.z0 && z-radius<bounds.z1;
}

function stairLane(x) {
  const s = stairwell;
  if (x>=s.x0+radius && x<=s.split-s.gap/2-radius) return "ground";
  if (x>=s.split+s.gap/2+radius && x<=s.x1-radius) return "upper";
}

function stairHeight(x,z) {
  const s = stairwell;
  const mid = (lower.slab+upper.floor)/2;
  if (z<=s.turn) return mid;
  const rise = (upper.floor-mid)*(s.z1-z)/(s.z1-s.turn);
  return x<s.split ? lower.slab+rise : upper.floor-rise;
}

function walkDestination(x,z) {
  const s = stairwell;
  let floor = walker.floor;if(floor==="vista")return false;
  if(floor==='upper' && edge8(x,z))floor='flight';
  else if(floor==='ground' && x>=7.24&&z>=8.10&&z<=9.55&&walker.x<7.24&&walker.z>=8.1)floor='flight';
  else if(floor==='flight' && x<7.24)floor='ground';
  else if(floor==='flight' && x<10.25 && z<=4.71)floor='upper';
  if(floor==='flight'){
    if(!escape9())return false;
    if(touches(x,z,{x0:9.69,x1:9.95,z0:8.21,z1:8.483}))return false;
    if(Math.abs(elevation8(x,z,floor)-elevation8(walker.x,walker.z,walker.floor))>.28)return false;
    return [-radius,radius].every(dx=>[-radius,radius].every(dz=>onWalkFloor(x+dx,z+dz,floor)))?floor:false;
  }
    
  const lane = stairLane(x);
  if (floor === "stair") {
    if (z>=s.z1) {
      if (!lane) return;
      floor = lane;
    } else {
      if (x>=s.x0+radius && x<=s.x1-radius && z>=s.z0+radius && (lane || z<=s.turn-radius)) return "stair";
      return;
    }
  } else if (z<s.z1 && touches(x,z,s)) {
    if (walker.z>=s.z1 && lane===floor) return "stair";
    return;
  }
  if(floor==="ground" && Math.abs(elevation8(x,z,floor)-elevation8(walker.x,walker.z,walker.floor))>.23)return false;
    if (![-radius,radius].every(dx => [-radius,radius].every(dz => onWalkFloor(x+dx,z+dz,floor)))) return false;
  if(floor==='upper'&&cast94.blocks(x,z))return false;
  if(doorHits(x,z,floor))return false;
  if (!walkBlockers[floor].some(bounds => touches(x,z,bounds))) return floor;
}

function stepWalker(x,z) {
  if(cast94.playing)return
  const floor = walkDestination(x,z);
  if (floor){Object.assign(walker,{x,z,floor});cast94.entered()}
}
function nearbyObject() {
  if(cast94.petting)return 'cuddle95'
  if(cast94.greeting)return 'pet95'
  if(cast94.near())return 'hug94'
  const extra=extra9();if(extra)return extra;
 const door=selectedDoor(); if(door)return door.id;
  for (const [id,target] of Object.entries(walkObjects)) {
    if (walker.floor!==target.floor) continue;
    if (id==="map" ? Math.hypot(walker.x-target.x, Math.max(0,Math.abs(walker.z-target.z)-1.12))>1.76 || walker.z<-.41 : Math.hypot(walker.x-target.x,walker.z-target.z)>1.43) continue;
    if (id === "gramophone" && Math.hypot(walker.x-target.x,walker.z-target.z)>.96) continue;
    if (id === "map" && walker.x>target.x) continue;
    return id;
  }
}

function updateWalkOverlay() {
  const {x,z,floor} = walker;
  let room = localText('一楼 · 客厅','1F · Living room');
 if(floor==="vista")room=localText('外观预览 · 选择房间返回','Outside · Choose a room to return');else   if(floor==="flight")room=localText('庭院 · 外楼梯','Garden · Stairs');else if(floor==="ground"&&courtyard82(x,z))room=courtyard82(x,z);else   if (floor === "stair") room = localText('室内折返楼梯','Staircase');
  else if (floor === "upper") {
    room = z>0?localText('二楼 · 露台','2F · Terrace'):z<roomHall ? localText('二楼 · 过道','2F · Gallery') : x<4.97 ? localText('二楼 · 卧室','2F · Bedroom') : x<10.46 ? localText('二楼 · 渡口书房','2F · Ferry study') : localText('二楼 · 楼梯厅','2F · Landing');
  } else if (z>lower.z1) room = localText('入户平台','Porch');
  else if (z<courtWing.z1 && x>gymWall) room = localText('一楼 · 健身房','1F · Gym');
  else if (z<-2.75 && x<gymWall) room = z < -5.56 ? localText('一楼 · 电脑房','1F · Computer desk') : localText('一楼 · KTV','1F · Karaoke');
  else if (z<3.0) room = localText('一楼 · 开放餐厨','1F · Kitchen & dining');
  const roomLabel = byId("walk-room");
  if (roomLabel.textContent !== room) roomLabel.textContent = room;
  const target = nearbyObject();
  const message=prompt9(target,openings7.find(d=>d.id===target));
  const prompt = byId("walk-prompt");
  if (prompt.textContent !== message) prompt.textContent = message;
  prompt.hidden = !message;
}

function useWalkObject() {
  if(cast94.playing)return
  const target = nearbyObject();
  if (!target) return;
  if(target==='hug94')return cast94.start()
  if(target==='cuddle95')return
  if(target==='pet95')return cast94.pet()
  const door=openings7.find(d=>d.id===target);
  if(door){
    if(door.busy)return;
    if(target==='entry'&&progress9.mail!==true){ui9.reveal('unread');return}
    if(['entry','gym','library'].includes(target)&&progress9[target]!==true)ui9.reveal(target)
    else {operateDoor(door);if(door.busy)log95.add(touring?target:'door')}
  }else ui9.reveal(target)

}

function stopWalking() {
  walkKeys.clear();
  if (walkFrame) cancelAnimationFrame(walkFrame);
  walkFrame = 0;
  lastWalkFrame = 0;
}

function moveWalker(time) {
  walkFrame = 0;
  if (!walkKeys.size) return;
  const dt = lastWalkFrame ? Math.min((time-lastWalkFrame)/1000,0.05) : 1/60;
  lastWalkFrame = time;
  const pressed = key => Number(walkKeys.has(key));
  walker.yaw += (pressed("ArrowRight")-pressed("ArrowLeft"))*1.64*dt;
  changeWalkPitch((pressed("ArrowUp")-pressed("ArrowDown"))*1.14*dt);
  const forward = pressed("w")-pressed("s"), side = pressed("d")-pressed("a");
  const speed = 2.60*dt/Math.max(1,Math.hypot(forward,side));
  if(walker.previewAngle>32&&(forward||side))walker.previewAngle=Math.max(32,walker.previewAngle-24*dt);
  const x = (Math.sin(walker.yaw)*forward+Math.cos(walker.yaw)*side)*speed;
  const z = (-Math.cos(walker.yaw)*forward+Math.sin(walker.yaw)*side)*speed;
  if (x) stepWalker(walker.x+x,walker.z);
  if (z) stepWalker(walker.x,walker.z+z);
  draw();
  if(!cast94.playing)walkFrame = requestAnimationFrame(moveWalker);
}

function changeWalkPitch(delta) {
  if(delta)cast94.manual()
  walker.pitch = Math.max(-1.03,Math.min(1.03,walker.pitch+delta));
}

function activateWalkStart(name) {
  stopWalking();
  Object.assign(walker,walkStarts[name]);
  walker.previewAngle=({tourWall:41,entry:58,gameDoor:54,platform:46,terrace:43,deckView:42,bedDoor:44,gymDoor:44})[name]||32;

  walkStage.focus({preventScroll:true});
  draw();
}
