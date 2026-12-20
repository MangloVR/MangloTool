"use strict";
let cv={};
async function cvRun(){if(!cv.img)return;const t=$('#cv-fmt').value,ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[t];
 const b=await toBlob(cv.img,t,.92,t=='image/jpeg');if(cv.url)URL.revokeObjectURL(cv.url);
 cv.url=URL.createObjectURL(b);cv.name=cv.file.name.replace(/\.[^.]+$/,'')+'.'+ext;
 $('#cv-info').innerHTML=`<div class="ba"><div><span class="mut">Original</span><img src="${cv.img.src}"><b>${kb(cv.file.size)}</b></div><div><span class="mut">Converted (${ext.toUpperCase()})</span><img src="${cv.url}"><b>${kb(b.size)}</b></div></div>`;
 $('#cv-dl').disabled=false}
drop('cv-drop',async f=>{if(!f.type.startsWith('image/'))return toast('Please choose an image file');
 try{cv.file=f;cv.img=await loadImg(f);cvRun()}catch(e){toast('Could not read that image')}});
$('#cv-fmt').onchange=cvRun;
$('#cv-dl').onclick=()=>cv.url&&dl(cv.url,cv.name);
$('#cv-reset').onclick=()=>{cv={};$('#cv-info').innerHTML='';$('#cv-dl').disabled=true;$('#cv-drop input').value='';$('#cv-fmt').value='image/png'};
