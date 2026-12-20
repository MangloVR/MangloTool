"use strict";
let qrOk=false;
function qrDraw(){const t=$('#qr-t').value,cv=$('#qr-cv'),m=$('#qr-m'),ctx=cv.getContext('2d');
 if(!t){cv.width=cv.height=10;ctx.fillStyle='#fff';ctx.fillRect(0,0,10,10);qrOk=false;$('#qr-dl').disabled=true;m.textContent='Enter some text or a URL to create your QR code.';return}
 const M=qr(t);if(!M){qrOk=false;$('#qr-dl').disabled=true;m.textContent='Text is too long for this QR generator (max about 210 characters). Please shorten it.';return}
 const n=M.length,sc=Math.max(2,Math.floor(+$('#qr-s').value/(n+8))),W=sc*(n+8);cv.width=cv.height=W;
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,W);ctx.fillStyle='#000';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(M[y][x])ctx.fillRect((x+4)*sc,(y+4)*sc,sc,sc);
 qrOk=true;$('#qr-dl').disabled=false;m.textContent=`${W}×${W} px · ${n}×${n} modules`}
$('#qr-t').oninput=qrDraw;$('#qr-s').onchange=qrDraw;
$('#qr-dl').onclick=()=>{if(qrOk)dl($('#qr-cv').toDataURL('image/png'),'qrcode.png')};
$('#qr-reset').onclick=()=>{$('#qr-t').value='';$('#qr-s').value='512';qrDraw()};
qrDraw();
