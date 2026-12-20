"use strict";
function rnGo(){const a=Math.ceil(+$('#rn-min').value),b=Math.floor(+$('#rn-max').value),n=Math.floor(+$('#rn-n').value),u=$('#rn-u').checked;
 if(![a,b,n].every(Number.isFinite)||a>b||n<1||n>1000)return toast('Check: min ≤ max, and count 1–1000');
 if(u&&n>b-a+1)return toast('Not enough unique numbers in that range');
 const r=[],s=new Set();while(r.length<n){const x=a+Math.floor(Math.random()*(b-a+1));if(u){if(s.has(x))continue;s.add(x)}r.push(x)}
 $('#rn-out').style.fontSize=n==1?'44px':'20px';$('#rn-out').textContent=r.join(', ')}
$('#rn-go').onclick=rnGo;
$('#rn-copy').onclick=()=>$('#rn-out').textContent?copy($('#rn-out').textContent):toast('Generate a number first');
$('#rn-reset').onclick=()=>{$('#rn-min').value=1;$('#rn-max').value=100;$('#rn-n').value=1;$('#rn-u').checked=false;$('#rn-out').textContent=''};
rnGo();
