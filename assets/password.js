"use strict";
function pwGen(){const sets=[['pw-u','ABCDEFGHIJKLMNOPQRSTUVWXYZ'],['pw-l','abcdefghijklmnopqrstuvwxyz'],['pw-n','0123456789'],['pw-s','!@#$%^&*()-_=+[]{};:,.<>?']].filter(s=>$('#'+s[0]).checked).map(s=>s[1]);
 if(!sets.length){toast('Select at least one character type');return}
 const L=+$('#pw-len').value,all=sets.join('');let c=sets.map(s=>pick([...s]));
 while(c.length<L)c.push(all[rnd(all.length)]);
 for(let i=c.length-1;i>0;i--){const j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]]}
 $('#pw-o').value=c.join('');
 const bitsE=L*Math.log2(all.length),[lab,col]=bitsE<40?['Weak','#ef4444']:bitsE<60?['Fair','#f59e0b']:bitsE<80?['Good','#84cc16']:['Strong','#22c55e'];
 $('#pw-b').style.width=Math.min(100,bitsE/1.2)+'%';$('#pw-b').style.background=col;$('#pw-st').textContent=`${lab} · about ${Math.round(bitsE)} bits of entropy`}
$('#pw-go').onclick=pwGen;
$('#pw-len').oninput=e=>{$('#pw-lv').textContent=e.target.value;pwGen()};
['u','l','n','s'].forEach(k=>$('#pw-'+k).onchange=pwGen);
$('#pw-copy').onclick=()=>$('#pw-o').value&&copy($('#pw-o').value);
$('#pw-reset').onclick=()=>{$('#pw-len').value=16;$('#pw-lv').textContent=16;['u','l','n','s'].forEach(k=>$('#pw-'+k).checked=true);pwGen()};
pwGen();
