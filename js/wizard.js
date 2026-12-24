/* Maguinho em pixel art (desenho original) no topo da página de magias.
   Fica sentado numa pedra fumando cachimbo: a cada tragada solta fumaça, e de vez em quando sai fogo.
   É só decoração: não recebe clique e fica parado quando o sistema pede menos movimento. */
(function(){
const box=document.getElementById('wiz');
if(!box)return;

/* Grade de 26x27, olhando para a esquerda.
   H chapéu, h brilho do chapéu, S estrela, K pele, N nariz, E olho, W barba, w sombra da barba,
   R manto, r sombra do manto, P cachimbo, O brasa, B bota, G pedra, g sombra da pedra. */
const ART=[
'...............H..........',
'..............HH..........',
'.............HHh..........',
'.............HHh..........',
'............HHSHh.........',
'...........HHHHHh.........',
'..........HHHHHHHh........',
'.........HHHHSHHHHh.......',
'......hHHHHHHHHHHHHHHh....',
'.........KKKKKKKW.........',
'.........KEKKKKWW.........',
'........NKKKKKWWWW........',
'.....PPPWWWWWWWWWWR.......',
'..POOP.wWWWWWWWWRRRR......',
'..PPPPKKwWWWWWWRRRRRR.....',
'...PP.KRRwWWWWRRRRRRRr....',
'.......RRRwWWRRRRRRRRr....',
'........RRRRwRRRRRRRRr....',
'.........RRRRRRRRRRRRr....',
'.....RRRRRRRRRRRRRRRRr....',
'....RRRRRRRRRRRRRRRRRr....',
'...BRRRRRRRrrGGGGGGGGGg...',
'..BBB.RRRr..GGGGGGGGGGGg..',
'..BBBB.....GGGGGGGGGGGGgg.',
'...........GGGGGGGGGGGGgg.',
'..........gGGGGGGGGGGGggg.',
'..........gggggggggggggg..'];
const PAL={H:'#7a5cc4',h:'#b9a2f0',S:'#e8c46a',K:'#f3c79a',N:'#e0a07c',E:'#1b1e21',W:'#eef0f2',w:'#c3c9ce',R:'#4b6fb5',r:'#36508a',P:'#8a5a3b',O:'#ff8a4c',B:'#3a2e2a',G:'#6b7278',g:'#4f555a'};
box.innerHTML=`<svg viewBox="0 0 26 27" shape-rendering="crispEdges">${ART.map((row,y)=>[...row].map((c,x)=>PAL[c]?`<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"${c==='O'?' class="ember"':''}/>`:'').join('')).join('')}</svg>`;

if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

/* Partículas: quadradinhos que saem da boca (fumaça ou fogo) ou da brasa do cachimbo. */
const MOUTH=[7.5,11.6],BOWL=[3.5,12.5];
const spawn=(cls,[x,y],dx,dy,size,dur,delay,color)=>{
 const p=document.createElement('i');
 p.className=cls;
 p.style.cssText=`left:calc(var(--p)*${x});top:calc(var(--p)*${y});width:calc(var(--p)*${size});height:calc(var(--p)*${size});--dx:calc(var(--p)*${dx});--dy:calc(var(--p)*${dy});animation-duration:${dur}s;animation-delay:${delay}s${color?`;background:${color}`:''}`;
 p.addEventListener('animationend',()=>p.remove());
 box.appendChild(p);
};
const r=(a,b)=>a+Math.random()*(b-a);

const smoke=()=>{for(let i=0;i<6;i++)spawn('puff',MOUTH,r(-9,-4),r(-12,-7),r(1.6,2.8),r(2.4,3.2),i*.16)};
const fire=()=>{
 box.classList.add('surpresa');
 const C=['#ffe08a','#ffd27a','#ff8a4c','#f25c3c'];
 for(let i=0;i<40;i++)spawn('flame',MOUTH,r(-30,-10),r(-4,2),r(1.3,2.6),r(.5,.8),i*.02,C[i%C.length]);
 setTimeout(()=>{for(let i=0;i<3;i++)spawn('puff dark',[MOUTH[0]-6,MOUTH[1]-1],r(-6,-2),r(-9,-6),r(1.4,2.4),r(2.2,3),i*.2)},700);
 setTimeout(()=>box.classList.remove('surpresa'),1400);
};

let n=0;
const cycle=()=>{
 if(document.hidden)return;
 box.classList.add('traga');
 setTimeout(()=>{box.classList.remove('traga');(++n%3===0?fire:smoke)()},1100);
};
setTimeout(cycle,900);
setInterval(cycle,4200);
setInterval(()=>{if(!document.hidden)spawn('puff wisp',BOWL,r(-1.5,1.5),r(-8,-5),.8,r(2.6,3.4),0)},1300);
})();
