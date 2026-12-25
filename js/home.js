import {$,$$,calm} from './shop.js';import {paint,setSize} from './page.js';import {FL,SIZES,FOOT,eur} from './data.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),N=FL.length,hero=$('.hero'),sh=$$('.sh');let cur=0,lock=0;
// думата се вдига, обувката пада върху нея, после идват текстовете
if(!calm){hero.classList.add('intro');requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('go')));setTimeout(()=>hero.classList.remove('intro','go'),1500)}
function show(d){if(Date.now()<lock)return;lock=Date.now()+520;const i=(cur+d+N)%N,a=sh[cur],b=sh[i],f=FL[i];sh.forEach(e=>e.classList.remove('out','l'));
  b.style.transition='none';b.classList.toggle('l',d<0);void b.offsetWidth;b.style.transition='';a.classList.remove('on');a.classList.add('out');a.classList.toggle('l',d>0);b.classList.remove('l');b.classList.add('on');cur=i;
  hero.style.setProperty('--c',f.c);$$('.say').forEach((e,j)=>e.classList.toggle('on',j===i));$$('.sht').forEach((e,j)=>e.classList.toggle('on',j===i));const y=$('.hero .buy');y.dataset.m=f.id;$('.cost',y).textContent=eur(f.p);paint()}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.go)));
let sx=null,sy;hero.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-sy))show(d<0?1:-1);sx=null});
// трите чифта вървят през улицата със скрола: всяка крачка е едно повдигане
const wk=$('.walk'),rd=$('.road'),ft=$$('.feet>div'),bg=$$('.big',wk);let q=false;
function step(){q=false;const r=wk.getBoundingClientRect();if(calm||r.bottom<-50||r.top>innerHeight+50)return;const p=clamp(-r.top/(r.height-innerHeight)),W=innerWidth,hold=x=>{const i=Math.min(N-2,Math.floor(x)),f=clamp((x-i-.28)/.44+.0);return i+f*f*(3-2*f)},x=hold(p*(N-1)*.9999);
  rd.style.transform=`translate3d(${-x*W}px,0,0)`;ft.forEach((e,i)=>{const d=i-x,s=Math.sin(d*Math.PI*3);e.style.transform=`translate3d(${d*W*1.25}px,${-Math.abs(s)*5}vh,0) rotate(${(-s*9).toFixed(2)}deg)`;bg[i].style.transform=`translate3d(${d*W*.3}px,0,0)`})}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(step)}},{passive:true});addEventListener('resize',step);step();
// номер по дължина на стъпалото
const mm=$('#mm'),keep=$('#keep');let no=41;
function calc(){const v=+mm.value,i=FOOT.findIndex(x=>x>=v),t=(v/10).toFixed(1).replace('.',',')+' см';no=i<0?0:SIZES[i];mm.setAttribute('aria-valuetext',t);$('#mmo').textContent=t;$('#no').textContent=no||'45+';$('#nt').textContent=!no?'Толкова голям номер нямаме.':v<240?'Най-малкият ни номер. Може да ти е голям.':`Стига до ${(FOOT[i]/10).toFixed(1).replace('.',',')} см стъпало.`;keep.textContent=no?`Запомни ${no} за всички модели`:'Нямаме твоя номер';keep.setAttribute('aria-disabled',!no);$('.rul').style.setProperty('--v',v/300)}
mm.addEventListener('input',calc);calc();
keep.addEventListener('click',()=>{if(!no)return;setSize(no);keep.textContent=`Номер ${no} е избран навсякъде`;$('#live').textContent=keep.textContent});
