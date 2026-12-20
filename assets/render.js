import {distance} from './motion.js';
const tau=Math.PI*2;
const anchors=[[145,263],[393,103],[641,555],[371,777]];
const screen=([x,y],z=0)=>[x,25+y*.551-z*.835];
const blue='#275cff';

export function field(ctx, {pos,angle,trail,remaining,goal,spin,beams,estimate,time,dark,hover}) {
  const accent=dark?'#739aff':blue;
  const ink=dark?'#eef4ff':'#172033';
  function path(points,color,width=1,dash=[],fill=false) {
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill) {ctx.closePath();ctx.fillStyle=color;ctx.fill()}
    else {ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke()}
  }
  const poly=(pts,color)=>path(pts,color,0,[],true);
  function oval([x,y],rx,ry,fill,stroke,w=1) {
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.setLineDash([]);ctx.stroke()}
  }
  function shadow(point,w,h,opacity) {
    ctx.save();ctx.translate(...point);ctx.scale(w,h);
    const grad=ctx.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,'rgba(12,29,64,'+opacity+')');grad.addColorStop(1,'rgba(12,29,64,0)');
    oval([0,0],1,1,grad);ctx.restore();
  }
  ctx.clearRect(0,0,760,492);
  ctx.lineJoin='round';ctx.lineCap='round';
  // Orthographic floor, with the edges fading into the surrounding page.
  for(let i=-16;i<=16;i++){
    const y=420+i*72;
    const color=(i%4===0? (dark?'#3b4b63':'#bfccdf'):(dark?'#303e56':'#d6dfec'));
    for(const slope of [-1,1])path([screen([-10,y-slope*390]),screen([770,y+slope*390])],color,1);
  }
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
    const [x,y]=screen([380+72*(i+j),420+72*(i-j)]);
    path([[x-4,y],[x+4,y]],dark?'#758cb3':'#94a9c6');
    path([[x,y-2.4],[x,y+2.4]],dark?'#758cb3':'#94a9c6');
  }
  ctx.save();ctx.globalCompositeOperation='destination-in';ctx.translate(380,247);ctx.scale(385,250);
  const fade=ctx.createRadialGradient(0,0,.43,0,0,1.04);
  fade.addColorStop(0,'black');fade.addColorStop(.65,'#0009');fade.addColorStop(1,'#0000');
  ctx.fillStyle=fade;ctx.fillRect(-1,-1,2,2);ctx.restore();

  function tag(a,i) {
    const [x,y]=screen(a);
    const sign=x>380?-1:1;
    const p=(u,v)=>[x+u,y+sign*u*.32+v];
    shadow([x+6,y+2],38,10,.27);
    poly([p(-18,1),p(16,1),p(21,-2),p(-13,-2)],'#65748d');
    poly([p(-18,1),p(16,1),p(16,4),p(-18,4)],'#344157');
    poly([p(-3,0),p(3,0),p(3,-20),p(-3,-20)],'#5a6985');
    poly([p(-17,-12),p(21,-15),p(21,-52),p(-17,-49)],'#62718d');
    const sq=(x,y,w,c)=>poly([p(x,y),p(x+w,y),p(x+w,y+w),p(x,y+w)],c);
    sq(-19,-50,38,'#fcfdff');sq(-16,-47,32,'#121c30');
    const patterns=[0x9a52,0x5b86,0xad43,0xca35];
    for(let k=0;k<16;k++)if(patterns[i]>>k&1)sq(-10.8+k%4*5.4,-41.8+Math.floor(k/4)*5.4,5.6,'white');
    ctx.font='13px "Plex",monospace';ctx.fillStyle=dark?'#a7bce1':'#60718b';
    ctx.textAlign='center';ctx.fillText('0'+(i+1),x,y+23);
  }

  const base=screen(pos);
  if(estimate){
    const r=90+Math.min(...anchors.map(a=>distance(a,pos)))*.106;
    oval(base,r,r*.55,accent+'16',accent+'55',1.3);
    oval(base,r*.75,r*.41,accent+'16',accent+'45',1);
  }
  if(beams) anchors.forEach((a,i)=>{
    const pt=screen(a,35);
    const opacity=distance(a,pos)<415?'77':'38';
    path([screen(pos,43),pt],accent+opacity,1.5,[4,6]);
    const k=(time*.00032+i*.31)%1;
    oval(pt.map((x,j)=>x+(screen(pos,43)[j]-x)*k),2.5,2.5,accent+opacity);
  });
  if(trail.length>1){
    path(trail.map(p=>screen(p)),accent,4.5);
    oval(screen(trail[0]),9,5.5,dark?'#151d2b':'white',accent,3);
  }
  path(remaining.map(p=>screen(p)),accent,3.6,[8,9]);
  if(hover)oval(screen(hover),16,9,accent+'14',accent+'77',1.5);
  function flag(){
    const [x,y]=screen(goal);
    const r=25+Math.sin(time*.003)*3;
    oval([x,y],r,r*.55,accent+'18',accent+'77',1.5);
    oval([x,y],13,7,accent);oval([x,y],6,3,'white');
    path([[x,y],[x,y-61]],ink,3);
    poly([[x+1,y-60],[x+37,y-49],[x+1,y-34]],accent);
    oval([x,y-62],2.5,2.5,ink);
  }
  // Draw far components first. The rover is built in a rotating local frame.
  function robot(){
    const c=Math.cos(angle),s=Math.sin(angle);
    const p=(x,y,z)=>screen([pos[0]+c*x-s*y,pos[1]+s*x+c*y],z);
    const side=c>=0?1:-1, front=s>=0?1:-1;
    function box(x,y,z,w,d,h,top,wall,end=wall){
      const face=(dx,dy,dz)=>p(x+w*dx/2,y+d*dy/2,z+h*dz);
      poly([face(-1,side,0),face(1,side,0),face(1,side,1),face(-1,side,1)],wall);
      poly([face(front,-1,0),face(front,1,0),face(front,1,1),face(front,-1,1)],end);
      poly([face(-1,-1,1),face(1,-1,1),face(1,1,1),face(-1,1,1)],top);
    }
    function wheel(x,y){
      const point=(t,k,r)=>p(x+Math.cos(t)*r,y+side*k,19+Math.sin(t)*r);
      const ring=(offset,r)=>Array.from({length:40},(_,i)=>point(i*tau/40,offset,r));
      poly(ring(-9,19),'#0a1120');
      for(let i=0;i<40;i++){
        const a=i*tau/40+spin,b=a+tau/40;
        const v=Math.round(23+Math.max(0,Math.sin(a)*35-Math.cos(a)*10)+(i%2===0?10:-4));
        poly([point(a,-9,19),point(a,9,19),point(b+.025,9,19),point(b+.025,-9,19)],`rgb(${v},${v+8},${v+20})`);
      }
      for(const [r,color] of [[19,'#101929'],[16,'#29364b'],[13,'#111c31'],[10,'#91a2bc'],[8,'#46587a'],[5,'#dbe8fa'],[3,blue]])poly(ring(9,r),color);
      for(let i=0;i<6;i++)oval(point(i*tau/6+spin,9,7),1,1,'#101727');
    }
    shadow([base[0]+9,base[1]+6],106,54,.43);
    shadow(base,76,35,.55);
    const axles=[-44*front,0,44*front];
    axles.forEach(x=>wheel(x,-42*side));
    box(0,0,13,119,72,21,'#526788','#23324c','#152236');
    box(0,0,30,135,75,12,'#293f78','#1543bf','#113899');
    axles.forEach(x=>wheel(x,42*side));
    box(0,0,41,133,87,7,'#85a8ff','#2451eb','#1841c1');
    box(-2,0,48,123,80,10,'#eaf0fa','#a8bbd6','#8094b2');
    box(-4,0,58,108,68,2,'#fbfdff','#c5d1e6','#d6dfed');
    for(const y of [-34,34])for(const x of [-54,-32,32,50]) oval(p(x,y,60),2,1.2,'#586981');
    for(const y of [-29,29])box(0,y,60,100,3,1,'#b3c5e0','#8192b3');
    box(-35,0,60,32,47,5,'#cfdbee','#91a6c2');
    for(let i=0;i<6;i++)box(-46+4*i,0,65,1.8,31,.6,'#43546b','#6d8099');
    box(42,0,60,23,49,6,'#386dff','#1441b5','#0f309c');
    box(59,0,49,5,50,9,'#435474','#172237','#131c30');
    for(const y of [-17,17])oval(p(62,y,54),3,2.3,'#c3faff');
    // Mast, stereo cameras, and the spinning scanner.
    box(5,0,60,23,26,7,'#8496ae','#42546e');
    box(5,0,67,13,14,20,'#263650','#4a5e7e','#2c394b');
    box(5,0,84,24,49,14,'#fbfdff','#b0c2da','#e3ebf6');
    box(16,0,85,5,46,11,'#8593ab','#303c55','#0b1529');
    if(s>0)for(const y of [-15,15])oval(p(19,y,90),3.6,3.6,'#386fff','#90b5ff');
    for(const [z,color] of [[99,'#233650'],[102,'#1e55e3'],[106,'#122457'],[109,'#457bff'],[111,'#89aeff']])oval(p(5,0,z),14,7.6,color);
    oval(p(5,0,111),9,5,blue);
    const t=time*.003;
    path([p(5,0,112),p(5+11*Math.cos(t),11*Math.sin(t),112)],'white',1.8);
    path([p(-45,-25,63),p(-49,-25,98)],'#273650',2.5);
    oval(p(-49,-25,98),3,3,accent);
  }
  const objects=anchors.map((a,i)=>[a[1],()=>tag(a,i)]);
  objects.push([goal[1],flag],[pos[1]+5,robot]);
  objects.sort((a,b)=>a[0]-b[0]).forEach(([,draw])=>draw());
}
