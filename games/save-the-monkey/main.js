const canvas=document.getElementById('game');const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height;
let left=false,right=false;window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=true;if(e.key==='ArrowRight'||e.key==='d')right=true});window.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=false;if(e.key==='ArrowRight'||e.key==='d')right=false});
const player={x:W/2-20,y:H-30,w:40,h:12,spd:4}
let bananas=[],score=0,misses=0,level=1,tick=0;
function spawnBanana(){bananas.push({x:20+Math.random()*(W-40),y:-10,spd:1.5+level*0.4})}
setInterval(()=>{spawnBanana();},1200-Math.min(800,level*120));
function playSfx(freq,dur,vol=0.04){try{const a=new (window.AudioContext||window.webkitAudioContext)();const o=a.createOscillator();const g=a.createGain();o.type='triangle';o.frequency.value=freq;g.gain.value=vol;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>{o.stop();a.close()},dur);}catch(e){}
}
function update(){tick++; if(left)player.x-=player.spd;if(right)player.x+=player.spd;player.x=Math.max(0,Math.min(W-player.w,player.x));
 bananas.forEach(b=>b.y+=b.spd); 
 for(let i=bananas.length-1;i>=0;i--){let b=bananas[i]; if(b.y>H){misses++;bananas.splice(i,1);playSfx(120,80); if(misses>=3){reset();return;}}else if(b.y+8>player.y && b.x>player.x-8 && b.x<player.x+player.w+8){score+=5;bananas.splice(i,1);playSfx(800,80); if(score%50===0){level++;}}}
}
function reset(){score=0;misses=0;level=1;bananas=[]}
function draw(){ctx.clearRect(0,0,W,H); // monkey as simple shape
 ctx.fillStyle='#964B00'; ctx.fillRect(player.x,player.y,player.w,player.h); ctx.fillStyle='#ff0'; bananas.forEach(b=>{ctx.fillRect(b.x,b.y,8,8)});
 ctx.fillStyle='#fff'; ctx.font='12px monospace'; ctx.fillText('Score: '+score,8,14); ctx.fillText('Misses: '+misses,120,14); ctx.fillText('Level: '+level,220,14);
}
function loop(){update();draw();requestAnimationFrame(loop);} loop();
