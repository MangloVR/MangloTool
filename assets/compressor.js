"use strict";
let cp={},cpT;
async function cpRun(){if(!cp.img)return;const t=$('#cp-fmt').value,ext=t=='image/webp'?'webp':'jpg';
 const b=await toBlob(cp.img,t,$('#cp-q').value/100,t=='image/jpeg');if(cp.url)URL.revokeObjectURL(cp.url);
 cp.url=URL.createObjectURL(b);cp.name=cp.file.name.replace(/\.[^.]+$/,'')+'-compressed.'+ext;
 const d=Math.round((1-b.size/cp.file.size)*100);
 $('#cp-info').innerHTML=`<div class="ba"><div><span class="mut">Before</span><img src="${cp.img.src}"><b>${kb(cp.file.size)}</b></div><div><span class="mut">After</span><img src="${cp.url}"><b>${kb(b.size)}</b> <span style="color:${d>=0?'#22c55e':'#f59e0b'}">(${d>=0?'−'+d+'% smaller':Math.abs(d)+'% larger – try lower quality'})</span></div></div>`;
 $('#cp-dl').disabled=false}
drop('cp-drop',async f=>{if(!f.type.startsWith('image/'))return toast('Please choose an image file');
 try{cp.file=f;cp.img=await loadImg(f);cpRun()}catch(e){toast('Could not read that image')}});
$('#cp-q').oninput=e=>{$('#cp-qv').textContent=e.target.value;clearTimeout(cpT);cpT=setTimeout(cpRun,150)};
$('#cp-fmt').onchange=cpRun;
$('#cp-dl').onclick=()=>cp.url&&dl(cp.url,cp.name);
$('#cp-reset').onclick=()=>{cp={};$('#cp-info').innerHTML='';$('#cp-dl').disabled=true;$('#cp-drop input').value='';$('#cp-q').value=70;$('#cp-qv').textContent=70;$('#cp-fmt').value='image/jpeg'};
