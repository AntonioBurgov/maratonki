import {$,$$} from './shop.js';import {BRAND,SIZES} from './data.js';
// Номерът се избира веднъж и важи за всички модели
const K=BRAND.key+'-size';export let size=0;try{const v=+localStorage.getItem(K);if(SIZES.includes(v))size=v}catch{}
export const paint=()=>{$$('.pack input').forEach(i=>i.checked=+i.value===size);$$('.buy').forEach(b=>{const t=$('[data-add]',b);t.dataset.add=size?b.dataset.m+'-'+size:'';t.setAttribute('aria-disabled',!size);t.textContent=size?'Добави номер '+size:'Избери номер'})};
export const setSize=v=>{size=v;try{localStorage.setItem(K,v)}catch{}paint()};
document.addEventListener('change',e=>{if(e.target.matches('.pack input'))setSize(+e.target.value)});
document.addEventListener('click',e=>{const b=e.target.closest('.buy [data-add=""]');if(b){const p=$('.pack',b.parentNode);$('input',p).focus();p.classList.remove('nudge');void p.offsetWidth;p.classList.add('nudge');$('#live').textContent='Първо избери номер.'}});
paint();
// страница на модел: другите ъгли
const an=$$('.ang button'),vw=$$('.vw>div');an.forEach((b,i)=>b.addEventListener('click',()=>{an.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));vw.forEach((x,j)=>x.classList.toggle('on',i===j))}));
