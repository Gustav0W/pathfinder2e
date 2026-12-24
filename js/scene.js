/* Cena do topo da página inicial: dragõezinhos em pixel art (desenho original) e folhas caindo.
   Tudo decorativo: fica atrás do conteúdo, não recebe clique e para quando o sistema pede menos movimento. */
(function(){
const scene=document.getElementById('scene');
if(!scene)return;

/* Dragão olhando para a direita, numa grade de 18x10 pixels.
   B corpo, L barriga, E olho, H chifre, F fogo. As asas ficam em dois quadros que se alternam. */
const BODY=[
'..............HH..',
'.............BBBB.',
'............BBEBBB',
'...........BBBBBBF',
'B.........BBBB....',
'BB.....BBBBBB.....',
'.BBBBBBBLLLBB.....',
'...BBBBBLLLB......',
'......B...B.......',
'..................'];
const WING_UP=[
'.......W..........',
'......WW..........',
'.....WWW..........',
'....WWWW..........',
'.....WWW..........'];
const WING_DOWN=[
'..................','..................','..................','..................','..................','..................',
'.......WWW........',
'......WWWW........',
'.......WW.........'];
const PAL={B:'#f28b6c',L:'#f3c79a',E:'#1b1e21',H:'#e8c46a',F:'#ffd27a',W:'#b5543f'};
const px=(rows)=>rows.map((r,y)=>[...r].map((c,x)=>PAL[c]?`<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"/>`:'').join('')).join('');
const dragon=`<svg viewBox="0 0 18 10" shape-rendering="crispEdges">${px(BODY)}<g class="wu">${px(WING_UP)}</g><g class="wd">${px(WING_DOWN)}</g></svg>`;

/* Três dragões em alturas, tamanhos e velocidades diferentes. */
const D=[{top:2,size:3.4,dur:46,delay:-8},{top:80,size:2.4,dur:64,delay:-38},{top:44,size:1.6,dur:82,delay:-60}];
D.forEach((d,i)=>{
 const el=document.createElement('div');
 el.className='dragon d'+i;
 el.style.cssText=`top:${d.top}%;width:${18*d.size}px;animation-duration:${d.dur}s;animation-delay:${d.delay}s`;
 el.innerHTML=`<div class="bob" style="animation-delay:${i*-1.3}s">${dragon}</div>`;
 scene.appendChild(el);
});

/* Folhas: poucas, em três cores, cada uma com tempo e balanço próprios. */
const COLORS=['#8ccc88','#e8c46a','#f28b6c','#8ccc88','#b9d98a'];
const leaf=c=>`<svg viewBox="0 0 20 20"><path d="M3 17C3 8 8 3 17 3c0 9-5 14-14 14z" fill="${c}"/><path d="M3 17L13 7" stroke="#1b1e21" stroke-opacity=".35" stroke-width="1.2"/></svg>`;
const N=window.matchMedia('(max-width:700px)').matches?7:14;
for(let i=0;i<N;i++){
 const el=document.createElement('div');
 el.className='leaf';
 const s=10+((i*7)%9);
 el.style.cssText=`left:${(i*137)%100}%;width:${s}px;height:${s}px;animation-duration:${11+(i*5)%9}s,${3+(i%4)}s;animation-delay:${-(i*2.3)%14}s,${-(i*.7)}s`;
 el.innerHTML=leaf(COLORS[i%COLORS.length]);
 scene.appendChild(el);
}
})();

/* Linha de árvores em silhueta no pé da cena: um plano de morros ao fundo e pinheiros na frente. */
(function(){
const scene=document.getElementById('scene');
if(!scene)return;
let far='M0 140V96';
for(let x=0;x<=1200;x+=60)far+=` Q${x+30} ${70+((x*13)%30)} ${x+60} ${92+((x*7)%14)}`;
far+=' V140Z';
let pines='';
for(let x=-10,i=0;x<1220;i++){
 const w=26+((i*17)%22),h=48+((i*29)%46);
 pines+=`M${x} 140L${x+w/2} ${140-h}L${x+w} 140Z`;
 x+=w*0.62;
}
const svg=`<svg class="trees" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true"><path d="${far}" fill="#2c3833" opacity=".9"/><path d="${pines}" fill="#1c2421"/></svg>`;
scene.insertAdjacentHTML('beforeend',svg);
})();
