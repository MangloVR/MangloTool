"use strict";
const hsl2hex=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase()};
let pal=[],lk=[0,0,0,0,0];
function plRender(){$('#pl-out').innerHTML=pal.map((c,i)=>{const [r,g,b]=[1,3,5].map(k=>parseInt(c.substr(k,2),16));const tc=(r*299+g*587+b*114)/1000>150?'#111':'#fff';
 return `<div class="sw" data-i="${i}" style="background:${c};color:${tc}"><button class="lock" data-l="${i}">${lk[i]?'🔒':'🔓'}</button><b>${c}</b><small>Click to copy</small></div>`}).join('')}
function plGen(){const sc=$('#pl-s').value,b=rnd(360),s=55+rnd(30);
 for(let i=0;i<5;i++){if(lk[i]&&pal[i])continue;let h,l=42+rnd(26),st=s;
  if(sc=='Analogous')h=b+(i-2)*28;else if(sc=='Complementary')h=b+(i%2?180:0)+rnd(14);else if(sc=='Triadic')h=b+(i%3)*120+rnd(10);
  else if(sc=='Monochrome'){h=b;l=22+i*14;st=45+rnd(35)}else h=rnd(360);
  pal[i]=hsl2hex(((h%360)+360)%360,st,l)}
 plRender()}
$('#pl-out').onclick=e=>{const l=e.target.closest('[data-l]');if(l){lk[+l.dataset.l]^=1;plRender();return}const s=e.target.closest('.sw');if(s)copy(pal[+s.dataset.i])};
$('#pl-go').onclick=plGen;
$('#pl-copy').onclick=()=>copy(pal.join(', '));
$('#pl-dl').onclick=()=>dlText(':root{\n'+pal.map((c,i)=>`  --color-${i+1}: ${c};`).join('\n')+'\n}\n','palette.css');
$('#pl-reset').onclick=()=>{lk=[0,0,0,0,0];$('#pl-s').value='Random';plGen()};
plGen();
