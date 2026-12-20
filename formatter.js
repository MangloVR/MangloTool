"use strict";
const TF={upper:s=>s.toUpperCase(),lower:s=>s.toLowerCase(),title:s=>s.toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase()),
sentence:s=>s.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g,(m,a,b)=>a+b.toUpperCase()),
spaces:s=>s.replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n').trim(),breaks:s=>s.replace(/\s*\n+\s*/g,' ').trim()};
let tfPrev=null;
$$('[data-f]').forEach(b=>b.onclick=()=>{const t=$('#tf-t');if(!t.value)return toast('Enter some text first');tfPrev=t.value;t.value=TF[b.dataset.f](t.value)});
$('#tf-undo').onclick=()=>{if(tfPrev===null)return toast('Nothing to undo');const c=$('#tf-t').value;$('#tf-t').value=tfPrev;tfPrev=c};
$('#tf-copy').onclick=()=>$('#tf-t').value?copy($('#tf-t').value):toast('Nothing to copy');
$('#tf-dl').onclick=()=>$('#tf-t').value?dlText($('#tf-t').value,'formatted.txt'):toast('Nothing to download');
$('#tf-reset').onclick=()=>{$('#tf-t').value='';tfPrev=null};
