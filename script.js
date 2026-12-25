const $=id=>document.getElementById(id);
const els=[...document.querySelectorAll('[data-en]')],russian=new Map(els.map(e=>[e,e.textContent]));
let lang='ru',view='flow';
const views={
 flow:{image:'visual-flow.png',ru:'«Покажи схему процесса»',en:'“Show a workflow”',alt:'Flowchart in Jarvis'},
 chart:{image:'visual-chart.png',ru:'«Построй график: январь 12, февраль 18, март 25»',en:'“Show a chart: January 12, February 18, March 25”',alt:'Chart in Jarvis'},
 system:{image:'visual-system.png',ru:'«Покажи состояние компьютера»',en:'“Show my system dashboard”',alt:'System dashboard in Jarvis'},
 checklist:{image:'visual-checklist.png',ru:'«Создай чек-лист: подготовить, проверить, отправить»',en:'“Create a checklist: prepare, review, send”',alt:'Checklist in Jarvis'}
};
function setView(v){if(!views[v])return;view=v;const d=views[v],img=$('visualImage');if(img.getAttribute('src')!==d.image)img.src=d.image;img.alt=d.alt;$('visualCommand').textContent=d[lang];$('visualPanel').setAttribute('aria-labelledby','tab-'+v);document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===v;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1})}
function setLanguage(l){lang=l;document.documentElement.lang=l;for(const e of els)e.textContent=l==='en'?e.dataset.en:russian.get(e);$('lang').textContent=l==='ru'?'EN':'RU';$('lang').setAttribute('aria-label',l==='ru'?'Switch to English':'Переключить на русский');document.title=l==='ru'?'JARVIS Desktop — твой ПК слушает тебя':'JARVIS Desktop — your PC, your voice';try{localStorage.setItem('jarvis_language',l)}catch{}setView(view)}
$('lang').addEventListener('click',()=>setLanguage(lang==='ru'?'en':'ru'));
document.querySelectorAll('[data-view]').forEach(b=>{b.addEventListener('click',()=>setView(b.dataset.view));b.addEventListener('keydown',e=>{const keys=Object.keys(views);if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const k=keys.indexOf(view),i=e.key==='Home'?0:e.key==='End'?keys.length-1:(k+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+keys.length)%keys.length;setView(keys[i]);$('tab-'+keys[i]).focus()})});
try{const saved=localStorage.getItem('jarvis_language');if(saved==='en'||saved==='ru')lang=saved}catch{}setLanguage(lang);