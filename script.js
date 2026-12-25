const $=id=>document.getElementById(id);
const els=[...document.querySelectorAll('[data-en]')],russian=new Map(els.map(e=>[e,e.textContent]));
let lang='ru',view='flow';
const views={
 flow:{image:'visual-flow.png',ru:'«Покажи схему: команда, распознавание, действие, результат»',en:'“Show a workflow: command, recognition, action, result”',alt:'Flowchart in AERON Studio'},
 chart:{image:'visual-chart.png',ru:'«Построй график: январь 12, февраль 18, март 25»',en:'“Show a chart: January 12, February 18, March 25”',alt:'Chart in AERON Studio'},
 system:{image:'visual-system.png',ru:'«Покажи состояние компьютера»',en:'“Show my system dashboard”',alt:'System dashboard in AERON Studio'},
 checklist:{image:'visual-checklist.png',ru:'«Создай чек-лист: подготовить, проверить, отправить»',en:'“Create a checklist: prepare, review, send”',alt:'Checklist in AERON Studio'}
};
function setView(v){if(!views[v])return;view=v;const d=views[v],img=$('visualImage');if(img.getAttribute('src')!==d.image)img.src=d.image;img.alt=d.alt;$('visualCommand').textContent=d[lang];$('visualPanel').setAttribute('aria-labelledby','tab-'+v);document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===v;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1})}
function setLanguage(l){lang=l;document.documentElement.lang=l;for(const e of els)e.textContent=l==='en'?e.dataset.en:russian.get(e);$('lang').textContent=l==='ru'?'EN':'RU';$('lang').setAttribute('aria-label',l==='ru'?'Switch to English':'Переключить на русский');document.title=l==='ru'?'AERON Desktop — твой ПК слушает тебя':'AERON Desktop — your PC, your voice';try{localStorage.setItem('jarvis_language',l)}catch{}setView(view)}
$('lang').addEventListener('click',()=>setLanguage(lang==='ru'?'en':'ru'));
document.querySelectorAll('[data-view]').forEach(b=>{b.addEventListener('click',()=>setView(b.dataset.view));b.addEventListener('keydown',e=>{const keys=Object.keys(views);if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const k=keys.indexOf(view),i=e.key==='Home'?0:e.key==='End'?keys.length-1:(k+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+keys.length)%keys.length;setView(keys[i]);$('tab-'+keys[i]).focus()})});
try{const saved=localStorage.getItem('jarvis_language');if(saved==='en'||saved==='ru')lang=saved}catch{}setLanguage(lang);const preview=document.querySelector('.product-shot')
document.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-skin]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 preview.src=b.dataset.skin+'.webp'
 document.documentElement.dataset.theme=b.dataset.skin;sync()
})
const nucleus=$('nucleus'),ctx=nucleus.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let frame,last=0,inView=false
function render(ts){
 if(!motion.matches&&inView&&!document.hidden)frame=requestAnimationFrame(render)
 if(ts&&ts-last<40)return
 last=ts;ctx.clearRect(0,0,420,420)
 const red=document.documentElement.dataset.theme==='ultron',t=ts/1800
 for(let k=0;k<40;k++){
  const phase=k*Math.PI/20
  ctx.beginPath()
  for(let j=0;j<=120;j++){
   const a=j*Math.PI/60,r=129+20*Math.sin(a*(red?6:3)+t)+26*Math.sin(phase+a*2-t)+10*Math.cos(phase*2-4*a+t)
   ctx.lineTo(210+r*Math.cos(a),210+r*Math.sin(a))
  }
  ctx.strokeStyle='hsla('+(red?354:202+k*.4)+',95%,'+(58+15*Math.cos(phase))+'%,.55)';ctx.stroke()
 }
}
function sync(){cancelAnimationFrame(frame);if(inView&&!document.hidden)render(0)}
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync()}).observe(nucleus)
document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync)

const clipDialog=document.querySelector('#player'),clipVideo=clipDialog.querySelector('video')
document.querySelector('#demo').onclick=()=>{clipDialog.showModal();clipVideo.play().catch(()=>{})}
document.querySelector('#stopDemo').onclick=()=>{clipVideo.pause();clipDialog.close()}
clipDialog.onclose=()=>{clipVideo.pause();clipVideo.currentTime=0}
