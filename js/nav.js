// Menu do topo: no celular vira um botão (hambúrguer) que abre a lista de páginas.
{
const head=document.querySelector('header'),nav=head&&head.querySelector('nav');
if(nav){
 nav.id=nav.id||'menu';
 const b=document.createElement('button');
 b.className='burger';b.type='button';
 b.setAttribute('aria-controls',nav.id);b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menu');
 b.innerHTML='<span></span><span></span><span></span>';
 nav.before(b);
 const set=open=>{head.classList.toggle('open',open);b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')};
 b.addEventListener('click',()=>set(!head.classList.contains('open')));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){set(false);b.focus()}});
 document.addEventListener('click',e=>{if(!head.contains(e.target))set(false)});
}
}
