"use strict";

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
const copy=async t=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}toast('Copied to clipboard')};
const dl=(href,name)=>{const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()};
const dlText=(t,n)=>{const u=URL.createObjectURL(new Blob([t],{type:'text/plain'}));dl(u,n);setTimeout(()=>URL.revokeObjectURL(u),800)};
const rnd=n=>{const a=new Uint32Array(1),l=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=l);return a[0]%n};
const pick=a=>a[rnd(a.length)];
const kb=b=>b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(2)+' MB';
const loadImg=f=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)});
const toBlob=(img,type,q,bg)=>new Promise(ok=>{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d');if(bg){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(img,0,0);c.toBlob(ok,type,q)});
function drop(id,cb){const z=$('#'+id),f=z.querySelector('input');
 f.onchange=()=>{if(f.files[0])cb(f.files[0])};
 ['dragover','dragenter'].forEach(e=>z.addEventListener(e,ev=>{ev.preventDefault();z.classList.add('hot')}));
 ['dragleave','drop'].forEach(e=>z.addEventListener(e,ev=>{ev.preventDefault();z.classList.remove('hot')}));
 z.addEventListener('drop',ev=>{if(ev.dataTransfer.files[0])cb(ev.dataTransfer.files[0])})}


/* ---------- theme, menu, search (shared by every page) ---------- */
const setTh=t=>{document.documentElement.dataset.theme=t;$('#theme').textContent=t=='dark'?'☀️':'🌙';try{localStorage.setItem('tn-theme',t)}catch(e){}};
let th0='dark';try{th0=localStorage.getItem('tn-theme')||'dark'}catch(e){}
setTh(th0);
$('#theme').onclick=()=>setTh(document.documentElement.dataset.theme=='dark'?'light':'dark');
$('#menu').onclick=()=>$('#side').classList.toggle('open');
$('#q').oninput=e=>{const q=e.target.value.trim().toLowerCase(),sel=$('.tile[data-s]')?'.tile[data-s]':'#nav a[data-s]';let n=0;
 $$('[data-s]').forEach(el=>{const m=!q||el.dataset.s.includes(q);el.style.display=m?'':'none';if(m&&el.matches(sel))n++});
 const nr=$('#nores');if(nr)nr.style.display=n?'none':'block'};
$('#q').onkeydown=e=>{if(e.key=='Enter'){const a=$$('#nav a[data-s]').find(x=>x.style.display!='none');if(a)location.href=a.getAttribute('href')}};
