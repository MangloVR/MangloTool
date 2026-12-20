"use strict";
function wcRun(){const t=$('#wc-t').value,w=(t.trim().match(/\S+/g)||[]).length;
 const s=[['Words',w],['Characters',t.length],['No spaces',t.replace(/\s/g,'').length],['Sentences',(t.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[]).filter(x=>x.trim()).length],['Paragraphs',t.split(/\n\s*\n/).filter(x=>x.trim()).length],['Reading time',(w?Math.max(1,Math.round(w/200)):0)+' min']];
 $('#wc-s').innerHTML=s.map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}
$('#wc-t').oninput=wcRun;
$('#wc-copy').onclick=()=>$('#wc-t').value?copy($('#wc-t').value):toast('Nothing to copy');
$('#wc-dl').onclick=()=>$('#wc-t').value?dlText($('#wc-t').value,'text.txt'):toast('Nothing to download');
$('#wc-reset').onclick=()=>{$('#wc-t').value='';wcRun()};
wcRun();
