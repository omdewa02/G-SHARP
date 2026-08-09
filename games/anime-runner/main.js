const canvas=document.getElementById('game');const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height;let speed=2,score=0,level=1,tick=0;
let player={x:50,y:H-40,w:18,h:30,vy:0,ground:H-40,onGround:true,duck:false};
let obstacles=[];function spawnObs(){let h=20+Math.random()*30;obstacles.push({x:W+10,w:12,h:h,y:H-20-h,passed:false});}
setInterval(()=>{spawnObs();},1500-Math.min(900,(level-1)*100));
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp') jump(); if(e.key==='ArrowDown') player.duck=true});window.addEventListener('keyup',e=>{if(e.key==='ArrowDown') player.duck=false});
function jump(){if(player.onGround){player.vy=-6;player.onGround=false;playSfx(900,80);}}
function playSfx(freq,dur,vol=0.04){try{const a=new (window.AudioContext||window.webkitAudioContext)();const o=a.createOscillator();const g=a.createGain();o.type='sawtooth';o.frequency.value=freq;g.gain.value=vol;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>{o.stop();a.close()},dur);}catch(e){}
}
function update(){tick++; score+=0.02*speed; if(score>level*200){level++; speed+=0.5}
 // player physics
 player.vy+=0.3; player.y+=player.vy; if(player.y>=player.ground){player.y=player.ground;player.vy=0;player.onGround=true}
 // update obstacles
 for(let i=obstacles.length-1;i>=0;i--){let o=obstacles[i]; o.x-=speed; if(!o.passed && o.x+o.w<player.x){score+=10;o.passed=true} if(o.x+o.w< -20) obstacles.splice(i,1);}
 // collisions
 for(let o of obstacles){let px=player.x,py=player.y+(player.duck?player.h/2:0),pw=player.w,ph=player.duck?player.h/2:player.h; if(px<pw && rectColl({x:px,y:py,w:pw,h:ph},o)){ // hit
 score=Math.max(0,Math.floor(score-20)); playSfx(200,200); // knockback
 player.vy=-4; player.y=Math.max(0,player.y-10);}}
}
function rectColl(a,b){return a.x<b.x+b.w && a.x+a.w>b.x && a.y<b.y+b.h && a.y+a.h>b.y}
function draw(){ctx.clearRect(0,0,W,H);
 // ground
 ctx.fillStyle='#6b4'; ctx.fillRect(0,H-20,W,20);
 // player (simple pirate sprite)
 ctx.fillStyle='#fff'; if(player.duck) ctx.fillRect(player.x,player.y+player.h/2,player.w,player.h/2); else ctx.fillRect(player.x,player.y,player.w,player.h);
 // obstacles
 ctx.fillStyle='#532'; obstacles.forEach(o=>ctx.fillRect(o.x,o.y,o.w,o.h));
 // hud
 ctx.fillStyle='#fff'; ctx.font='12px monospace'; ctx.fillText('Score: '+Math.floor(score),8,14); ctx.fillText('Level: '+level,130,14);
}
function loop(){update();draw();requestAnimationFrame(loop);} loop();
