"use strict";
const UN={Cool:['Shadow Frost Neon Cyber Storm Blaze Onyx Vortex Lunar Pixel Turbo Ghost','Wolf Hawk Viper Rider Phantom Falcon Knight Specter Drift Comet Blade Raven'],
Gamer:['Epic Toxic Rapid Savage Elite Hyper Lethal Rogue Mega Ultra Sneaky Clutch','Sniper Slayer Ninja Titan Reaper Gamer Assassin Warlord Headshot Striker Tank Pilot'],
Cute:['Fluffy Sweet Tiny Happy Sunny Cozy Bubbly Sleepy Lucky Fuzzy Dreamy Peachy','Panda Bunny Muffin Kitten Cookie Mochi Cloud Puppy Berry Pudding Duckling Bean'],
Professional:['Prime Bright Swift Keen Clear Bold Smart True Noble Apex Modern Steady','Works Studio Labs Craft Digital Design Media Pro Group Ventures Solutions Hub'],
Fantasy:['Ancient Silver Mystic Arcane Golden Ember Twilight Crimson Elder Starlit Wild Hollow','Dragon Wizard Elf Phoenix Sorcerer Griffin Paladin Druid Unicorn Warden Oracle Wyrm']};
let unList=[];
function unGen(){const st=$('#un-style').value,[a,n]=UN[st].map(s=>s.split(' ')),N=+$('#un-n').value,set=new Set();
 while(set.size<N){const sep=st=='Professional'?'':pick(['','_','.']);let s=pick(a)+sep+pick(n);if(st=='Cute'&&sep)s=s.toLowerCase();if($('#un-num').checked)s+=String(rnd(990)+10);set.add(s)}
 unList=[...set];$('#un-out').innerHTML=unList.map(s=>`<button class="chip" title="Click to copy">${s}</button>`).join('')}
$('#un-go').onclick=unGen;
$('#un-out').onclick=e=>{if(e.target.classList.contains('chip'))copy(e.target.textContent)};
$('#un-copy').onclick=()=>unList.length?copy(unList.join('\n')):toast('Generate some names first');
$('#un-dl').onclick=()=>unList.length?dlText(unList.join('\n'),'usernames.txt'):toast('Generate some names first');
$('#un-reset').onclick=()=>{$('#un-style').value='Cool';$('#un-n').value='10';$('#un-num').checked=true;unList=[];$('#un-out').innerHTML=''};
unGen();
