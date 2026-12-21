// Original vector illustrations. Namespace all paint servers by project.
export function cover(id){
  const each=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const svg=content=>`<svg aria-hidden="true" viewBox="0 0 760 400" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  if(id==='rxmind')return svg(`<defs>
    <linearGradient id="rx" x2="1" y2="1"><stop stop-color="#123f52"/><stop offset="1" stop-color="#007d83"/></linearGradient>
    </defs><path fill="url(#rx)" d="M0 0h760v400H0z"/>
    <g fill="none" stroke="#83e6d7" opacity=".25">${each(18,i=>`<path d="M-20 ${90+i*11}C200 ${290+i*14} 220 ${180-i*7} 430 ${210+i*7} S610 ${65-i*6} 780 ${60+i*21}"/>`)}</g>
    <rect x="216" y="151" width="98" height="98" rx="26" fill="#d7fff4"/>
    <path fill="#00757a" d="M255 169h20v21h21v20h-21v21h-20v-21h-21v-20h21Z"/>
    <text x="338" y="222" font-family="Space,sans-serif" font-weight="700" font-size="68" fill="white" letter-spacing="-4">RxMind</text>`);
  if(id==='rubik-pi')return svg(`<path d="M0 0h760v400H0z" fill="#191521"/>
    <g transform="translate(380 200) rotate(-12)" fill="none" stroke="#ff9969">
    ${each(4,i=>`<g transform="rotate(${90*i})">${each(14,j=>{
      const x=(j-6.5)*13;
      return `<path opacity=".55" d="M${x} -100v-${35+j%3*22}l${x*1.2} -68v-260"/><path stroke-width="6" d="M${x} -100v-14"/>`;
    })}</g>`)}
    <rect x="-100" y="-100" width="200" height="200" rx="12" fill="#352632" stroke-width="3"/>
    <rect x="-82" y="-82" width="164" height="164" rx="8" fill="#201a28"/>
    <circle cx="-65" cy="-65" r="5" fill="#ff9969"/>
    <text text-anchor="middle" y="15" fill="#ffd6b9" stroke="none" font-family="Plex,monospace" font-size="46">NPU</text></g>`);
  if(id==='cortex'){
    return svg(`<defs><radialGradient id="space"><stop stop-color="#4636b1"/><stop offset=".6" stop-color="#221961"/><stop offset="1" stop-color="#100f2c"/></radialGradient>
    <radialGradient id="star"><stop stop-color="#fff"/><stop offset=".2" stop-color="#cbb8ff"/><stop offset="1" stop-color="#7954ff" stop-opacity="0"/></radialGradient></defs>
    <path fill="url(#space)" d="M0 0h760v400H0z"/>
    ${each(240,i=>`<circle cx="${i*231.7%760}" cy="${i*i*31.12%400}" r="${.45+i%3*.3}" fill="#dbd4ff" opacity=".5"/>`)}
    <g transform="translate(380 200) rotate(-19)">
    ${each(8,i=>`<ellipse rx="${192+i*42}" ry="${80+i*16}" stroke="#baadff" stroke-opacity="${.38-i*.033}" fill="none" transform="rotate(${i*3})"/>`)}
    ${each(25,i=>{const n=i%8, t=i*2.42,r=3+i%6;return `<g transform="rotate(${n*3}) translate(${(192+n*42)*Math.cos(t)} ${(80+n*16)*Math.sin(t)})"><circle r="${r*4}" fill="url(#star)"/><circle r="${r*.6}" fill="#efeaff"/></g>`})}</g>
    <g fill="none" stroke="white" stroke-width="3.5" transform="translate(284 200)">${each(6,i=>`<ellipse rx="13" ry="33" transform="rotate(${30*i})"/>`)}</g>
    <text x="331" y="221" font-family="Space, sans-serif" font-weight="600" font-size="66" letter-spacing="-4" fill="white">Cortex</text>`);
  }
  if(id==='autonomy'){
    const wheel=`<g stroke="white" fill="#2452d2"><rect x="-32" y="-46" width="64" height="92" rx="15" stroke-width="3"/>
    ${each(9,i=>`<path d="M-29 ${(i-4)*9}l15 4m28 0 15-4"/>`)}
    <rect x="-14" y="-43" width="28" height="86" rx="6" fill="#7396ff"/><circle r="22"/><circle r="13"/><circle r="6" fill="#fff"/></g>`;
    return svg(`<defs><pattern width="24" height="24" id="draft" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" stroke="#a6c1ff" fill="none" opacity=".34"/></pattern></defs>
    <path fill="#2556e4" d="M0 0h760v400H0z"/><path fill="url(#draft)" d="M0 0h760v400H0z"/>
    <g transform="translate(395 204) rotate(-29)" stroke="#dbe7ff" fill="none">
    <path stroke-dasharray="14 6 4 6" d="M-600 0H600M0-400V400M-140-400V400M140-400V400"/>
    <circle r="232" stroke-dasharray="5 6"/><circle r="219" opacity=".6"/>
    <rect x="-152" y="-130" width="304" height="260" stroke-width="21" stroke="#b7cfff"/>
    <rect x="-152" y="-130" width="304" height="260" stroke-width="15" stroke="#3463ec"/>
    <path d="M-142-121 142 121M142-121-142 121" stroke-width="9" stroke="#b7cfff"/>
    <path d="M-142-121 142 121M142-121-142 121" stroke="#2853c2" stroke-width="5"/>
    ${each(4,i=>`<g transform="translate(${i%2?139:-139} ${i<2?111:-111})"><circle r="52" stroke-dasharray="4 3"/><g transform="rotate(15)">${wheel}</g></g>`)}
    <g fill="#2452d2"><rect x="-76" y="-48" width="152" height="96" rx="9" stroke-width="3"/><rect x="-68" y="-40" width="136" height="80" rx="3"/></g>
    <text x="0" y="16" text-anchor="middle" fill="white" stroke="none" font-size="54" font-family="Space, sans-serif" font-weight="700">4499</text>
    <path d="M-190 -133H-230M-190 133H-230M-221-133V133m-6-260 12-12m-12 278 12-12"/></g>`);
  }
  if(id==='hexam')return svg(`<path d="M0 0h760v400H0z" fill="#d8ece5"/>
  <g transform="translate(380 200) rotate(-12)">${each(9,i=>`<path stroke="#96bdb5" fill="none" d="M${(i-4)*118} -315v630 M-510 ${(i-4)*74}h1020"/>`)}
  ${each(48,i=>{let x=(i%8-4)*118,y=(Math.floor(i/8)-3)*74;return Math.abs(x+59)<150&&Math.abs(y+37)<100||i%5===2?'':`<rect x="${x+6}" y="${y+6}" rx="7" width="106" height="62" fill="${['#52bd99','#faf9f4','#80caba','#2a8078'][i*i%7%4]}"/>`})}</g>
  <text x="380" y="225" font-size="80" font-family="Space, sans-serif" letter-spacing="-5" font-weight="700" text-anchor="middle" fill="#063a36">Hexam</text>`);
  return svg(`<defs><linearGradient id="sound"><stop stop-color="#fe7d45"/><stop offset=".55" stop-color="#ffd592"/><stop offset="1" stop-color="#ff6591"/></linearGradient></defs>
    <path fill="#260f20" d="M0 0h760v400H0z"/>
    <g stroke="url(#sound)" fill="none">${each(30,i=>`<path stroke-opacity="${1-i*.026}" stroke-width="2.3" d="M-10 ${125+5*i} Q170 ${344-4*i} 252 ${134+6*i} T405 ${162+i*5} T555 ${205-4*i} T780 ${136+6*i}"/>`)}</g>
    <g fill="#ffcd94">${each(77,i=>{const h=14+Math.pow(Math.sin(i*.29),6)*Math.cos(i*2)**2*142;return `<rect x="${i*10}" width="3.5" rx="2" y="${200-h}" height="${h*2}"/>`})}</g>`);
}
