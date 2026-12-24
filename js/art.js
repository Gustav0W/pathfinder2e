/* Brasões originais desenhados para este guia (SVG feito à mão, sem arte da Paizo ou do AoN).
   Classes usam um escudo; ancestralidades usam um medalhão redondo.
   Uso: emblem(chave, cor, tamanho, 'class' | 'anc', letraReserva) devolve uma string SVG. */
(function(){
const ROLE_COLORS={Dano:'#f28b6c',Defesa:'#7fb0e8',Magia:'#b9a2f0',Cura:'#8ccc88',Suporte:'#e8c46a','Perícias':'#5fc9c2'};

/* Ícones em uma caixa 64x64, traço escuro. "F" no começo da string = forma preenchida. */
const I={
/* ---------- classes ---------- */
fighter:'<path d="M50 12L14 48M12 40l10 10M10 52l6-6M14 12l36 36M42 50l10-10M54 52l-6-6"/><path d="M50 12l-2 8M50 12l-8 2M14 12l2 8M14 12l8 2"/>',
barbarian:'<path d="M32 8v50"/><path d="M32 14C18 10 10 22 14 36c6-4 12-6 18-6M32 14c14-4 22 8 18 22c-6-4-12-6-18-6"/>',
guardian:'<path d="M16 10h32v30c0 10-8 16-16 20c-8-4-16-10-16-20z"/><path d="M32 10v50M16 28h32"/>',
champion:'<path d="M16 14l16-6l16 6v18c0 12-10 20-16 24c-6-4-16-12-16-24z"/><path d="M32 18v26M23 27h18"/>',
ranger:'<path d="M22 8c22 10 22 38 0 48"/><path d="M22 8v48" stroke-width="2"/><path d="M12 32h42M47 26l7 6l-7 6M12 32l-4-4M12 32l-4 4"/>',
rogue:'<path d="M32 6l6 30H26z"/><path d="M20 36h24M32 36v16"/><circle cx="32" cy="56" r="3"/>',
monk:'<path d="M32 50C22 40 22 24 32 12c10 12 10 28 0 38z"/><path d="M32 50c-12 0-20-10-20-20c10 2 16 10 20 20M32 50c12 0 20-10 20-20c-10 2-16 10-20 20"/><path d="M16 56h32"/>',
swashbuckler:'<path d="M20 44L54 10"/><path d="M14 36c0 10 6 16 16 16"/><circle cx="22" cy="42" r="5"/><path d="M10 54l9-9"/>',
gunslinger:'<path d="M8 20h44v9H31l-4 21H15l4-21H8z"/><path d="M31 29c0 6-5 7-5 7M52 24h4"/>',
exemplar:'<path d="M32 6l4 20l20 6l-20 6l-4 20l-4-20l-20-6l20-6z"/><circle cx="32" cy="32" r="18" stroke-dasharray="3 5"/>',
commander:'<path d="M18 6v52"/><path d="M18 10h32l-8 10l8 10H18"/><path d="M12 58h12"/>',
cleric:'<circle cx="32" cy="32" r="10"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>',
druid:'<path d="M32 56C12 42 14 18 48 8c6 26-2 42-16 48z"/><path d="M32 56c2-14 6-30 16-48M30 40l-8-4M34 30l-8-6"/>',
bard:'<circle cx="24" cy="42" r="13"/><circle cx="24" cy="42" r="3"/><path d="M33 33l19-21M48 8l7 7M44 12l5 5"/>',
wizard:'<path d="M10 52h44"/><path d="M18 52L34 8l14 44"/><path d="M34 8c4 2 8 2 12 0"/><path d="M28 34l2 4l4 1l-3 3l1 4l-4-2l-4 2l1-4l-3-3l4-1z"/>',
sorcerer:'<path d="M32 58C18 52 16 38 26 28c0 8 4 10 6 10c-4-10 0-20 8-30c0 14 10 20 8 34c-2 8-8 14-16 16z"/>',
witch:'<path d="M12 30h40c0 14-8 24-20 24S12 44 12 30z"/><path d="M18 52l-3 6M46 52l3 6M10 30h44"/><path d="M42 6c-8 2-10 14-2 18c-6 2-12-4-10-12c1-4 6-6 12-6z"/>',
oracle:'<path d="M6 34c10-16 42-16 52 0c-10 16-42 16-52 0z"/><circle cx="32" cy="34" r="8"/><circle cx="32" cy="34" r="2" fill="currentColor"/><path d="M32 6v8M18 10l4 7M46 10l-4 7"/>',
animist:'<path d="M32 34c0-4 6-4 6 0c0 8-12 8-12 0c0-10 16-10 18 0c2 14-22 16-24 0c-2-18 28-20 32 0"/>',
necromancer:'<path d="M16 30c0-16 32-16 32 0c0 8-4 10-4 14H20c0-4-4-6-4-14z"/><circle cx="25" cy="30" r="4"/><circle cx="39" cy="30" r="4"/><path d="M26 44v8M32 44v8M38 44v8M22 52h20M30 38l2-3l2 3"/>',
psychic:'<circle cx="32" cy="32" r="6"/><path d="M21 20c-6 7-6 17 0 24M43 20c6 7 6 17 0 24M13 13c-10 11-10 27 0 38M51 13c10 11 10 27 0 38"/>',
kineticist:'<circle cx="32" cy="32" r="6"/><ellipse cx="32" cy="32" rx="24" ry="9"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-60 32 32)"/>',
summoner:'<circle cx="24" cy="32" r="14"/><circle cx="40" cy="32" r="14"/><path d="M32 26v12M26 32h12"/>',
magus:'<path d="M14 50L44 20"/><path d="M10 42l12 12M8 56l6-6"/><path d="M46 6l-8 14h10l-8 14"/>',
alchemist:'<path d="M26 8h12M28 8v16L14 50c-2 4 0 6 4 6h28c4 0 6-2 4-6L36 24V8"/><path d="M19 42h26"/><circle cx="30" cy="49" r="2"/><circle cx="37" cy="46" r="1.5"/>',
investigator:'<circle cx="26" cy="26" r="15"/><path d="M37 37l17 17"/><path d="M18 22c2-4 6-6 10-6"/>',
inventor:'<circle cx="32" cy="32" r="17" stroke-width="8" stroke-dasharray="6.6 6.7"/><circle cx="32" cy="32" r="12"/><circle cx="32" cy="32" r="4"/>',
thaumaturge:'<path d="M28 8c0-4 8-4 8 0"/><path d="M22 14h20l-4-5H26z"/><path d="M22 14v30h20V14"/><path d="M18 44h28v6H18z"/><path d="M32 38c-5-4-3-10 0-14c3 4 5 10 0 14z"/>',
runesmith:'<path d="M20 8h24l8 48H12z"/><path d="M32 16v32M32 22l8 8M32 30l-8 8"/>',
/* ---------- ancestralidades ---------- */
human:'<circle cx="32" cy="22" r="11"/><path d="M12 56c0-14 10-20 20-20s20 6 20 20"/>',
dwarf:'<path d="M10 22h36c0 6 6 8 10 8c-4 4-10 6-16 6v8h6v8H18v-8h6v-8c-8 0-14-6-14-14z"/>',
elf:'<path d="M24 56c-8-14-6-30 4-36L52 6L42 30c0 12-6 22-18 26z"/><path d="M30 46c-2-8 0-14 6-18"/>',
gnome:'<path d="M8 34C8 12 56 12 56 34z"/><path d="M24 34v18c0 4 16 4 16 0V34"/><circle cx="22" cy="24" r="3"/><circle cx="38" cy="20" r="3"/><circle cx="44" cy="28" r="2"/>',
goblin:'<path d="M20 24c0-12 24-12 24 0v14c0 10-24 10-24 0z"/><path d="M20 26L4 18l16 16M44 26l16-8l-16 16"/><circle cx="27" cy="30" r="2"/><circle cx="37" cy="30" r="2"/><path d="M27 40l2 2l2-2l2 2l2-2l2 2"/>',
halfling:'<path d="M14 28c0-14 36-14 36 0z"/><path d="M16 28c0 16 10 26 16 28c6-2 16-12 16-28"/><path d="M32 14V7"/><path d="M14 28h36"/>',
leshy:'<path d="M32 56V30"/><path d="M32 36c-12 0-18-10-16-22c12 0 16 8 16 22M32 30c10 0 18-8 16-18c-10 0-16 6-16 18"/><path d="M18 56h28"/>',
orc:'<path d="M12 24c0 26 40 26 40 0"/><path d="M22 42c-3-10-1-20 4-26c0 8 2 16 2 26M42 42c3-10 1-20-4-26c0 8-2 16-2 26"/><path d="M12 24h40"/>',
catfolk:'<path d="M16 50c-4-20-2-32 0-40l12 10h8l12-10c2 8 4 20 0 40c-8 6-24 6-32 0z"/><path d="M22 32c2-4 6-4 8 0c-2 4-6 4-8 0zM34 32c2-4 6-4 8 0c-2 4-6 4-8 0z"/><path d="M30 42l2 2l2-2"/>',
hobgoblin:'<path d="M14 40c0-22 36-22 36 0v8H40V36H24v12H14z"/><path d="M32 8v14M28 10h8"/>',
kholo:'<path d="M20 44c0-10 24-10 24 0c0 8-24 8-24 0z"/><circle cx="17" cy="30" r="5"/><circle cx="27" cy="21" r="5"/><circle cx="37" cy="21" r="5"/><circle cx="47" cy="30" r="5"/>',
kobold:'<path d="M32 6c14 0 18 30 14 40c-4 10-24 10-28 0C14 36 18 6 32 6z"/><path d="M20 30l7-4l5 6l6-6l6 4"/>',
lizardfolk:'<path d="M18 10c4 18 4 32-2 44M32 8c4 20 4 34 0 48M46 10c4 18 4 32-2 44"/>',
ratfolk:'<circle cx="18" cy="18" r="9"/><circle cx="46" cy="18" r="9"/><path d="M18 30c0-10 28-10 28 0L34 54h-4z"/><circle cx="32" cy="52" r="2" fill="currentColor"/><circle cx="26" cy="32" r="2"/><circle cx="38" cy="32" r="2"/>',
tengu:'<path d="M46 6C20 14 14 40 18 58c18-8 32-26 28-52z"/><path d="M18 58c8-16 16-30 28-52M26 40l-8-4M30 30l-8-6M36 22l-6-8"/>',
tripkee:'<path d="M10 38c0-10 10-14 22-14s22 4 22 14s-10 14-22 14s-22-4-22-14z"/><circle cx="20" cy="22" r="7"/><circle cx="44" cy="22" r="7"/><circle cx="20" cy="22" r="2" fill="currentColor"/><circle cx="44" cy="22" r="2" fill="currentColor"/><path d="M20 40c8 4 16 4 24 0"/>',
aiuvarin:'<circle cx="28" cy="24" r="11"/><path d="M38 22l14-12l-10 22"/><path d="M10 56c0-12 8-18 18-18s18 6 18 18"/>',
dromaar:'<circle cx="32" cy="22" r="11"/><path d="M27 30l-2 6M37 30l2 6"/><path d="M12 56c0-14 10-20 20-20s20 6 20 20"/>',
changeling:'<path d="M4 32c6-10 22-10 26 0c-4 10-20 10-26 0z"/><path d="M34 32c4-10 20-10 26 0c-6 10-22 10-26 0z"/><circle cx="17" cy="32" r="4" fill="currentColor"/><circle cx="47" cy="32" r="4"/>',
nephilim:'<ellipse cx="32" cy="10" rx="10" ry="4"/><path d="M30 24C20 12 8 18 6 32c8-2 14 2 24 8M34 24c10-12 22-6 24 8c-8-2-14 2-24 8"/><path d="M32 22v34"/>',
dhampir:'<path d="M18 14h28"/><path d="M23 14l4 14l3-14M34 14l3 14l4-14"/><path d="M32 34c-6 10-6 20 0 20s6-10 0-20z"/>',
dragonblood:'<path d="M4 32c12-18 44-18 56 0c-12 18-44 18-56 0z"/><path d="M32 18c-4 8-4 20 0 28c4-8 4-20 0-28z" fill="currentColor"/>',
duskwalker:'<path d="M16 8h32M16 56h32"/><path d="M20 8c0 16 12 20 12 24s-12 8-12 24M44 8c0 16-12 20-12 24s12 8 12 24"/><path d="M26 52h12"/>'
};

const hex=c=>{c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.substr(i,2),16))};
const mix=(c,t,a)=>{const x=hex(c),y=hex(t);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*a).toString(16).padStart(2,'0')).join('')};
let n=0;

window.ROLE_COLORS=ROLE_COLORS;
window.mixColor=mix;
window.emblem=function(key,color,size,kind,letter){
 const id='em'+(++n),ink='#1b1e21',hi=mix(color,'#ffffff',.35),lo=mix(color,'#000000',.28);
 const icon=I[key]
  ?`<g transform="translate(23.2 ${kind==='class'?25.2:23.2}) scale(1.15)" fill="none" stroke="${ink}" color="${ink}" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">${I[key]}</g>`
  :`<text x="60" y="${kind==='class'?78:76}" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="46" fill="${ink}">${String(letter||key||'?').charAt(0).toUpperCase()}</text>`;
 const grad=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient></defs>`;
 if(kind==='class'){
  const p='M60 4L112 18V62C112 96 82 118 60 128C38 118 8 96 8 62V18Z';
  return `<svg class="emblem" viewBox="0 0 120 132" width="${size}" height="${Math.round(size*1.1)}" aria-hidden="true">${grad}<path d="${p}" fill="url(#${id})" stroke="${lo}" stroke-width="2"/><path d="${p}" transform="translate(9 10) scale(.85)" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width="2.4"/>${icon}</svg>`;
 }
 return `<svg class="emblem" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">${grad}<circle cx="60" cy="60" r="56" fill="url(#${id})" stroke="${lo}" stroke-width="2"/><circle cx="60" cy="60" r="47" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width="2.4" stroke-dasharray="2 5"/>${icon}</svg>`;
};

/* Cor de cada classe = cor da sua primeira função. */
window.classColor=c=>ROLE_COLORS[c.roles[0]]||'#8ccc88';

/* Cor de cada ancestralidade: escolhida pelo tema; as outras recebem uma cor estável pelo nome. */
const ANC_C={Human:'#e8c46a',Dwarf:'#f28b6c',Elf:'#5fc9c2',Gnome:'#b9a2f0',Goblin:'#8ccc88',Halfling:'#e8c46a',Leshy:'#8ccc88',Orc:'#f28b6c',Catfolk:'#e8c46a',Hobgoblin:'#7fb0e8',Kholo:'#f28b6c',Kobold:'#b9a2f0',Lizardfolk:'#5fc9c2',Ratfolk:'#7fb0e8',Tengu:'#7fb0e8',Tripkee:'#5fc9c2',Aiuvarin:'#5fc9c2',Dromaar:'#f28b6c',Changeling:'#b9a2f0',Nephilim:'#e8c46a',Dhampir:'#f08fb0',Dragonblood:'#f28b6c',Duskwalker:'#7fb0e8'};
const CYCLE=['#f28b6c','#7fb0e8','#b9a2f0','#8ccc88','#e8c46a','#5fc9c2','#f08fb0'];
window.ancColor=en=>ANC_C[en]||CYCLE[[...en].reduce((s,ch)=>s+ch.charCodeAt(0),0)%CYCLE.length];
window.ancKey=en=>en.toLowerCase();
})();

/* Retrato redondo recortado do rosto de uma imagem; mostra o brasão se a imagem faltar. */
window.faceAvatar=function(src,face,col,size,emblemHtml){
 if(!src||!face)return emblemHtml;
 return `<span class="ava" style="--acc:${col};width:${size}px;height:${size}px"><span class="face"><img src="${src}" alt="" style="width:${face[2]*100}%;transform:translate(-${face[0]*100}%,-${face[1]*100}%)" onerror="this.closest('.ava').classList.add('noimg')"></span>${emblemHtml}</span>`;
};
window.classAvatar=function(c,size){
 const col=window.classColor(c),f=(window.CLASS_FACE||{})[c.k],img=(window.CLASS_IMG||{})[c.k];
 return window.faceAvatar(img&&'img/classes/'+img,f,col,size,window.emblem(c.k,col,size,'class'));
};
