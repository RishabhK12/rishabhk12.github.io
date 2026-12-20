export const start = [125, 633];
export const center = [363, 418];
export const goal = [616, 208];
export const distance = (a,b) => Math.hypot(b[0]-a[0], b[1]-a[1]);
export const clamp = (v,min,max) => Math.min(max,Math.max(min,v));
export const direction = (a,b) => Math.atan2(b[1]-a[1],b[0]-a[0]);
export const bound = ([x,y]) => [clamp(x,85,675),clamp(y,132,765)];

// Sample by arc length so the wheels don't surge on the straight sections of a curve.
export function route(a,b,control1,control2) {
  const points=[a], lengths=[0];
  let length=0;
  for(let i=1;i<=100;i++) {
    const t=i/100, s=1-t;
    const point=a.map((x,k)=>s**3*x+3*s*s*t*control1[k]+3*s*t*t*control2[k]+t**3*b[k]);
    length+=distance(points.at(-1),point);
    points.push(point);
    lengths.push(length);
  }
  return {points,lengths,length};
}
export function plan(a,b,angle) {
  const reach=Math.min(distance(a,b)*.4,190);
  const tangent=direction(a,b);
  const first=bound([a[0]+reach*Math.cos(angle),a[1]+reach*Math.sin(angle)]);
  const end=tangent+.6*Math.sign(Math.sin(angle-tangent)||1);
  const last=bound([b[0]-reach*Math.cos(end),b[1]-reach*Math.sin(end)]);
  return route(a,b,first,last);
}
export function advance(path,fraction) {
  const dist=clamp(fraction,0,1)*path.length;
  let i=1;
  while(i<path.points.length-1 && path.lengths[i]<dist)i++;
  const a=path.points[i-1], b=path.points[i];
  const t=(dist-path.lengths[i-1])/(path.lengths[i]-path.lengths[i-1]||1);
  return {pos:a.map((v,k)=>v+(b[k]-v)*t),angle:direction(a,b),i};
}
