// Project cards share a 760 × 400 frame in both the homepage and gallery.
export function cover(id){
  if(id==='hexam')return hexamCover();
  if(id==='rubik-pi')return rubikCover();
  return `<img src="/assets/covers/${id}.webp" width="1216" height="640" loading="lazy" decoding="async" alt="">`;
}

// Students affected in the saved Fall 2026 simulation, before and after optimization.
function hexamCover(){
  const metrics=[['Back-to-back',449,250],['Night to morning',119,69],['3 in 24 hours',187,56],['4 in 48 hours',150,65]];
  const bar=(x,n,color)=>`<rect x="${x}" y="${-n*.35}" width="34" height="${n*.35}" rx="5" fill="${color}"/>
    <text x="${x+17}" y="${-n*.35-7}" font-size="17" text-anchor="middle">${n}</text>`;
  return `<svg role="img" aria-label="Students affected before and after scheduling optimization in a simulation of 1,000 students. ${metrics.map(([label,a,b])=>label+' decreased from '+a+' to '+b).join('. ')}." viewBox="0 0 760 400" font-family="Space,Arial,sans-serif">
    <path fill="#e2e9f2" d="M0 0h760v400H0z"/>
    <rect x="34" y="27" width="692" height="351" rx="17" fill="#003057" opacity=".09"/>
    <rect x="34" y="22" width="692" height="351" rx="17" fill="#fff"/>
    <path d="M51 22h658q17 0 17 17v55H34V39q0-17 17-17" fill="#003057"/>
    <path d="M77 36l20 11v22L77 80 57 69V47z" fill="#fff"/>
    <path d="M77 45l11 6v14l-11 6-11-6V51z" stroke="#b3a369" stroke-width="4" fill="none"/>
    <text x="112" y="69" fill="white" font-size="34" font-weight="700">Hexam</text>
    <text x="698" y="65" text-anchor="end" fill="#dfeafb" font-size="20">1,000 simulated students</text>
    <g fill="#16324c" font-weight="600">
      <text x="60" y="136" font-size="25">Students affected</text>
      <g font-size="19"><circle cx="472" cy="129" r="7" fill="#b8892a"/><text x="487" y="136">Original</text>
      <circle cx="593" cy="129" r="7" fill="#2a5fa8"/><text x="608" y="136">Optimized</text></g>
      <g stroke="#dbe3ed" stroke-dasharray="4 5">${[189,224,259,294].map(y=>`<path d="M60 ${y}H700"/>`).join('')}</g>
      ${metrics.map(([label,before,after],i)=>`<g transform="translate(${140+160*i} 329)">
        ${bar(-37,before,'#b8892a')}${bar(3,after,'#2a5fa8')}
        <text y="27" font-size="18" text-anchor="middle">${label}</text></g>`).join('')}
    </g><path stroke="#bdcbd9" d="M60 329H700"/>
  </svg>`;
}

function rubikCover(){
  const each=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  return `<svg aria-hidden="true" viewBox="0 0 760 400" font-family="Space,Arial,sans-serif">
    <defs>
      <linearGradient id="board" x2="1" y2="1"><stop stop-color="#0c4851"/><stop offset="1" stop-color="#071826"/></linearGradient>
      <linearGradient id="chip" x2=".8" y2="1"><stop stop-color="#213644"/><stop offset="1" stop-color="#0c1723"/></linearGradient>
    </defs>
    <path fill="url(#board)" d="M0 0h760v400H0z"/>
    <g transform="translate(380 200)" fill="none">
    ${each(4,i=>`<g transform="rotate(${90*i})">
      ${each(18,j=>{
        const x=(j-8.5)*15, h=161+Math.abs(j-8.5)*4;
        return `<path stroke="#41968e" stroke-width="2" opacity=".52" d="M${x} -137V-${h}l${x*.83} -${Math.abs(x*.83)}v-190"/>
          <rect x="${x-4}" y="-151" width="8" height="19" rx="2" fill="#d7b16c"/>`;
      })}
      <g transform="translate(0 -292)">${each(9,j=>`<circle cx="${(j-4)*36}" r="5" stroke="#e4bd7f" stroke-width="3"/>`)}</g>
    </g>`)}
    <rect x="-135" y="-135" width="270" height="270" rx="17" stroke="#528887" stroke-width="3" fill="#071621"/>
    <rect x="-121" y="-121" width="242" height="242" rx="12" stroke="#344858" stroke-width="2" fill="url(#chip)"/>
    <circle cx="-99" cy="-98" r="6" fill="#d7b16c"/>
    <g text-anchor="middle"><text fill="#a0f1d9" y="-49" font-size="23" font-weight="600">RUBIK Pi 3</text>
      <text y="20" fill="#fff" font-weight="700" font-size="50">40+ FPS</text>
      <text fill="#bed1dc" y="61" font-size="22">per workload</text></g>
    </g>
  </svg>`;
}
