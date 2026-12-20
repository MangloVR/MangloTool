"use strict";
const UC={Length:{mm:.001,cm:.01,m:1,km:1e3,in:.0254,ft:.3048,yd:.9144,mi:1609.344},Weight:{mg:1e-6,g:1e-3,kg:1,t:1e3,oz:.028349523125,lb:.45359237},Temperature:{'°C':1,'°F':1,K:1}};
const DEF={Length:['m','ft'],Weight:['kg','lb'],Temperature:['°C','°F']};
const toC={'°C':v=>v,'°F':v=>(v-32)*5/9,K:v=>v-273.15},fromC={'°C':v=>v,'°F':v=>v*9/5+32,K:v=>v+273.15};
function ucFill(){const c=$('#uc-c').value,o=Object.keys(UC[c]).map(u=>`<option>${u}</option>`).join('');
 $('#uc-a').innerHTML=o;$('#uc-b').innerHTML=o;$('#uc-a').value=DEF[c][0];$('#uc-b').value=DEF[c][1];ucRun()}
function ucRun(){const c=$('#uc-c').value,a=$('#uc-a').value,b=$('#uc-b').value,v=parseFloat($('#uc-v').value);
 if(isNaN(v)){$('#uc-r').value='';$('#uc-n').textContent='';return}
 const r=c=='Temperature'?fromC[b](toC[a](v)):v*UC[c][a]/UC[c][b],s=String(parseFloat(r.toPrecision(10)));
 $('#uc-r').value=s;$('#uc-n').textContent=`${v} ${a} = ${s} ${b}`}
$('#uc-c').onchange=ucFill;['uc-v','uc-a','uc-b'].forEach(i=>$('#'+i).oninput=ucRun);
$('#uc-sw').onclick=()=>{const a=$('#uc-a').value;$('#uc-a').value=$('#uc-b').value;$('#uc-b').value=a;ucRun()};
$('#uc-copy').onclick=()=>$('#uc-r').value?copy($('#uc-r').value):toast('Enter a value first');
$('#uc-reset').onclick=()=>{$('#uc-c').value='Length';$('#uc-v').value=1;ucFill()};
ucFill();
