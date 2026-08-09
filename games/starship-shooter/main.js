// Simple top-down shooter
const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
const W=canvas.width,H=canvas.height;
let left=false,right=false,shoot=false,paused=false;
let bullets=[],enemies=[],explosions=[];let score=0,lives=3,level=1,tick=0;
const player={x:W/2-12,y:H-28,w:24,h:8,spd:3};
function spawnWave(){let count=5+level;for(let i=0;i<count;i++){enemies.push({x:30+i*40,y:20,spd:0.3+level*0.1,w:16,h:8,dir:1,hp:1});}}
spawnWave();
window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=true;if(e.key==='ArrowRight'||e.key==='d')right=true;if(e.code==='Space')shoot=true;if(e.key==='p')paused=!paused});
window.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=false;if(e.key==='ArrowRight'||e.key==='d')right=false;if(e.code==='Space')shoot=false});
function playSfx(freq,dur,vol=0.05){try{const a=new (window.AudioContext||window.webkitAudioContext)();const o=a.createOscillator();const g=a.createGain();o.type='square';o.frequency.value=freq;g.gain.value=vol;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>{o.stop();a.close()},dur);}catch(e){}
}
function update(){if(paused)return;tick++;
 if(left)player.x-=player.spd;if(right)player.x+=player.spd;player.x=Math.max(0,Math.min(W-player.w,player.x));
 if(shoot && tick%8===0){bullets.push({x:player.x+player.w/2-2,y:player.y-6,w:4,h:6,spd:5});playSfx(800,60);} 
 bullets.forEach(b=>b.y-=b.spd);
 bullets=bullets.filter(b=>b.y> -10);
 enemies.forEach(e=>{e.x+=e.spd*e.dir; if(e.x<0||e.x+e.w>W) e.dir*=-1; if(tick%60===0 && Math.random()<0.5) e.y+=10; if(Math.random()<0.002+level*0.001) enemies.push({x:Math.random()*(W-16),y:-10,spd:0.5+level*0.1,w:16,h:8,dir:Math.random()<0.5?-1:1,hp:1});});
 // collisions
 for(let i=enemies.length-1;i>=0;i--){for(let j=bullets.length-1;j>=0;j--){if(rectColl(enemies[i],bullets[j])){score+=10;explosions.push({x:enemies[i].x,y:enemies[i].y,t:30});enemies.splice(i,1);bullets.splice(j,1);playSfx(1200,80);break;}}}
 // enemy hits player
 for(let i=enemies.length-1;i>=0;i--){let e=enemies[i]; if(rectColl(e,player)){lives--;explosions.push({x:player.x,y:player.y,t:40});enemies.splice(i,1);playSfx(200,200); if(lives<=0){reset();return;}}}
 // update explosions
 explosions.forEach(ex=>ex.t--);explosions=explosions.filter(ex=>ex.t>0);
 // level up
 if(enemies.length===0){level++;spawnWave();}
}
function rectColl(a,b){return a.x<b.x+b.w && a.x+a.w>b.x && a.y<b.y+b.h && a.y+a.h>b.y}
function reset(){// game over
 if(score>0){}; score=0; lives=3; level=1; enemies=[]; bullets=[]; spawnWave();}
function draw(){ctx.clearRect(0,0,W,H);
 // player
 ctx.fillStyle='#0f0'; ctx.fillRect(player.x,player.y,player.w,player.h);
 // bullets
 ctx.fillStyle='#ff0'; bullets.forEach(b=>ctx.fillRect(b.x,b.y,b.w,b.h));
 // enemies
 ctx.fillStyle='#f44'; enemies.forEach(e=>ctx.fillRect(e.x,e.y,e.w,e.h));
 // explosions
 explosions.forEach(ex=>{ctx.fillStyle='rgba(255,165,0,'+ (ex.t/30) +')'; ctx.fillRect(ex.x,ex.y,16,8);});
 // HUD
 ctx.fillStyle='#fff'; ctx.font='12px monospace'; ctx.fillText('Score: '+score,8,14); ctx.fillText('Lives: '+lives,100,14); ctx.fillText('Level: '+level,180,14);
 if(paused){ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(0,H/2-24,W,48);ctx.fillStyle='#fff';ctx.fillText('PAUSED',W/2-24,H/2+4);} }
function loop(){update();draw();requestAnimationFrame(loop);} loop();
