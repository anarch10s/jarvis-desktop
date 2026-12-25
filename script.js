const $=id=>document.getElementById(id);
const els=[...document.querySelectorAll('[data-en]')];const russian=new Map(els.map(e=>[e,e.textContent]));
let lang='ru',view='flow';
const views={
 flow:{image:'visual-flow.png',ru:'«Покажи схему Jarvis»',en:'“Show a Jarvis workflow”'},
 chart:{image:'visual-chart.png',ru:'«Построй график: январь 12; февраль 18; март 25»',en:'“Show a trend: January 12; February 18; March 25”'},
 system:{image:'visual-system.png',ru:'«Покажи состояние компьютера»',en:'“System dashboard”'},
 checklist:{image:'visual-checklist.png',ru:'«Создай чек-лист: подготовить; проверить; отправить»',en:'“Make a checklist: prepare; review; send”'}
};
function setView(v){view=v;const data=views[v];$('visualImage').src=data.image;$('visualCommand').textContent=data[lang];$('visualPanel').setAttribute('aria-labelledby','tab-'+v);document.querySelectorAll('[data-view]').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.view===v));b.tabIndex=b.dataset.view===v?0:-1})}
function setLanguage(l){lang=l;document.documentElement.lang=l;for(const e of els)e.textContent=l==='en'?e.dataset.en:russian.get(e);$('lang').textContent=l==='ru'?'EN':'RU';$('lang').setAttribute('aria-label',l==='ru'?'Switch to English':'Переключить на русский');document.title=l==='ru'?'JARVIS Desktop — голос, действие, контроль':'JARVIS Desktop — voice, action, control';try{localStorage.setItem('jarvis_language',l)}catch{};setView(view)}
$('lang').addEventListener('click',()=>setLanguage(lang==='ru'?'en':'ru'));
document.querySelectorAll('[data-view]').forEach(b=>{b.addEventListener('click',()=>setView(b.dataset.view));b.addEventListener('keydown',e=>{const keys=Object.keys(views);if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const k=keys.indexOf(view);const i=e.key==='Home'?0:e.key==='End'?keys.length-1:(k+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+keys.length)%keys.length;setView(keys[i]);$('tab-'+keys[i]).focus()})});
const releaseBase='https://github.com/anarch10s/jarvis-desktop/releases/download/v1.1.1/';
document.querySelectorAll('[data-edition]').forEach(el=>{el.href=releaseBase+'Jarvis-Setup-1.1.1-'+el.dataset.edition+'.exe'});
try{const saved=localStorage.getItem('jarvis_language');if(saved==='en'||saved==='ru')lang=saved}catch{}
setLanguage(lang);
