(()=>{
const G=window.GAME, KEY='igra28';
const $=s=>document.querySelector(s), app=$('#app');
const blankGoals=()=>G.spheres.map(()=>({mat:'',inn:'',min:'',steps:['','','',''],sd:[0,0,0,0],p:0}));
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=Object.assign({start:null,name:'',anchor:'',A:{},B:{},done:{},ans:{},out:{},goals:blankGoals(),mins:{},bank:[],mo:{},it:{},wins:{},sl:{},ch:{},one:{},bed:{},frames:{},safe:false,iam:'',money:{},joy:{},cur:'zł'},S||{});
let saveOK=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saveOK=true}catch(e){saveOK=false;if(!save.w){save.w=1;setTimeout(()=>toast('Записи не сохраняются в этом браузере. Сохрани копию во вкладке «Копилка»'),300)}}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const UA=navigator.userAgent||'';
const INAPP=/Instagram|FBAN|FBAV|FB_IAB|Telegram|TelegramBot|Line\/|MicroMessenger|TikTok|Snapchat|wv\)/i.test(UA);
const STANDALONE=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const CLAUDE=location.hostname.endsWith('claude.ai')||location.hostname.endsWith('claudeusercontent.com');
function warnBox(){
 if(CLAUDE)return '';
 if(INAPP)return `<div class="warn hard"><b>Открой игру в Safari или Chrome</b>Сейчас она открыта внутри Instagram или Telegram. Такой браузер может стереть твои записи. Нажми ⋯ или «Поделиться» → «Открыть в браузере», а там поставь игру на экран телефона.</div>`;
 if(!STANDALONE)return `<div class="warn"><b>Поставь игру на экран телефона</b>Открывай её всегда с иконки — тогда записи надёжно хранятся. iPhone: Safari → «Поделиться» → «На экран Домой». Android: меню ⋮ → «Добавить на главный экран». Важно: на iPhone игра с иконки и игра в Safari хранят записи отдельно — выбери одно место.</div>`;
 return ''}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const todayISO=()=>iso(new Date());
let ALL=false;try{ALL=new URLSearchParams(location.search).has('all')}catch(e){}
function dayIndex(){if(!S.start)return 0;const a=new Date(S.start+'T00:00:00'),b=new Date(todayISO()+'T00:00:00');return Math.floor((b-a)/864e5)+1}
const lvlOf=n=>Math.floor((n-1)/7);
const mTot=()=>{let o=0,m=0;Object.values(S.money||{}).forEach(x=>{o+=+x.o||0;m+=+x.m||0});return {o,m}};
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
const CURS=['zł','$','€'];
const cur=()=>S.cur||'zł';
const curPick=()=>`<div class="mins cur">${CURS.map(c=>`<button class="chip ${cur()===c?'on':''}" data-cur="${c}">${c}</button>`).join('')}</div>`;
const bindCur=()=>app.querySelectorAll('[data-cur]').forEach(b=>b.onclick=()=>{S.cur=b.dataset.cur;save();app.querySelectorAll('[data-cur]').forEach(x=>x.classList.toggle('on',x===b))});
const keysGot=()=>G.days.map((d,i)=>d.key&&S.done[i+1]?1:0).filter(Boolean).length;
let tab='game';

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),1800)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('#cf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#FF7A5C','#FFC93C','#2FE0B0','#5CC8FF','#FF4FA3','#B49CFF'];
 const P=Array.from({length:130},()=>({x:innerWidth/2,y:innerHeight*.4,vx:(Math.random()-.5)*15,vy:Math.random()*-15-4,r:Math.random()*7+3,c:cols[Math.random()*6|0],a:Math.random()*6}));
 let f=0;(function run(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);x.restore()});if(++f<95)requestAnimationFrame(run);else x.clearRect(0,0,c.width,c.height)})()}

function setTab(t){tab=t;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));render();scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>setTab(b.dataset.t));

function sliders(obj,pre){return G.stats.map(s=>`<div class="sl"><div class="slh"><b style="color:${s.c}">${s.n}</b><span id="${pre}v-${s.k}">${obj[s.k]||5}</span></div><small>${s.d}</small><input type="range" min="1" max="10" value="${obj[s.k]||5}" data-${pre}="${s.k}" style="accent-color:${s.c}" aria-label="${s.n}"></div>`).join('')}
function bindSliders(obj,pre){app.querySelectorAll(`[data-${pre}]`).forEach(e=>{if(!obj[e.dataset[pre]])obj[e.dataset[pre]]=+e.value;e.oninput=()=>{obj[e.dataset[pre]]=+e.value;$(`#${pre}v-${e.dataset[pre]}`).textContent=e.value;save()}})}

// ---------- старт: рождение персонажа ----------
function startScreen(){$('#nav').classList.add('hide');
 app.innerHTML=`<div class="start"><div class="cap">Игра · 28 дней · 4 уровня</div><div class="logo">28</div>
 ${warnBox()}<p class="lead">${G.story}</p>
 <div class="keys big">${G.password.map((k,i)=>`<div class="kk" style="--c:${G.levels[i].c}"><span>🔒</span><small>Ключ ${i+1}</small></div>`).join('')}</div>
 <div class="card"><div class="k" style="color:var(--sun)">Создай персонажа</div>
  <div class="lbl">Как тебя зовут в игре</div><input type="text" id="nm" placeholder="Например, Julienne">
  <div class="lbl">После чего ты будешь делать утреннюю настройку</div><input type="text" id="an" placeholder="Например: после кофе, после душа">
  <div class="lbl">В какой валюте считать деньги</div>${curPick()}
  <div class="lbl">Когда начинаешь</div><input type="date" id="sd" value="${todayISO()}"></div>
 <div class="card"><div class="k" style="color:var(--coral)">Где ты сейчас · точка А</div><p class="muted">Оцени честно, от 1 до 10. В последний день оценишь ещё раз и увидишь разницу.</p>${sliders(S.A,'a')}</div>
 <button class="btn" id="go">Начать игру</button>
 <label class="btn ghost up">У меня есть копия — восстановить<input type="file" accept=".json,application/json,text/plain" id="bkLoad" hidden></label><button id="bkSave" hidden></button></div>`;
 bindSliders(S.A,'a');bindCur();bindBackup();
 $('#go').onclick=()=>{S.start=$('#sd').value||todayISO();S.name=$('#nm').value.trim();S.anchor=$('#an').value.trim();save();confetti();render()}}

// ---------- главный экран ----------
function statPct(k){const t=G.days.filter(d=>d.s.includes(k));const d=t.filter(x=>S.done[G.days.indexOf(x)+1]).length;const p=d/t.length*100;if(k!=='abund')return Math.round(p);const {o,m}=mTot();const real=Math.min(100,o/28*60+(m>0?40:0));return Math.round((p+real)/2)}
function gameScreen(){const di=dayIndex(),done=Object.keys(S.done).length,lv=lvlOf(Math.max(1,Math.min(di,28)));const t=todayISO();const m=S.mins[t]||[];
 let h=`<div class="hero"><div><div class="cap" style="color:${G.levels[lv].c}">${di<1?'Старт '+S.start.split('-').reverse().join('.'):di>28?'Игра пройдена':'Уровень '+(lv+1)+' · '+G.levels[lv].t}</div><div class="big">${String(Math.max(0,Math.min(di,28))).padStart(2,'0')}<small>/28</small></div>${S.name?`<div class="who">${esc(S.name)}</div>`:''}</div>
 <div class="keys">${G.password.map((k,i)=>{const got=S.done[[7,14,21,27][i]];return `<div class="kk ${got?'got':''}" style="--c:${G.levels[i].c}" title="${got?k:'Ключ '+(i+1)}"><span>${got?'🔑':'🔒'}</span></div>`}).join('')}</div></div>`;
 h+=warnBox();
 if(di>=7&&(!S.lastBackup||(new Date(todayISO())-new Date(S.lastBackup))/864e5>=7))h+=`<div class="warn" style="border-color:var(--sky);background:rgba(92,200,255,.12)"><b>Сохрани копию записей</b>Раз в неделю нажимай «Сохранить копию» во вкладке «Копилка». Это 5 секунд, и твои записи точно не пропадут.</div>`;
 if(di>=2&&di<=28){let st=0;for(let k=di;k>=1;k--){if(S.done[k])st++;else if(k!==di)break}
  const missY=!S.done[di-1],missTwo=missY&&di>=3&&!S.done[di-2];
  h+=missY?`<div class="warn ${missTwo?'hard':''}"><b>${missTwo?'Два дня пропущено. Сегодня возвращаемся.':'Вчерашний день остался открытым.'}</b>Догонять не нужно. Просто закрой сегодняшний день, хотя бы по минимуму — это 2 минуты. Главное — не пропускать два дня подряд.</div>`:`<div class="streak">🔥 Ты в игре <b>${st}</b> ${st%10==1&&st!==11?'день':st%10>=2&&st%10<=4&&(st<12||st>14)?'дня':'дней'} подряд</div>`}
 h+=`<div class="card stats"><div class="k" style="color:var(--sun)">Твой персонаж растёт</div>${G.stats.map(s=>{const p=statPct(s.k);return `<div class="st"><span>${s.n}</span><div class="sb"><i style="width:${Math.max(p,3)}%;background:${s.c}"></i></div><em>${p}%</em></div>`}).join('')}</div>`;
 {const {o,m}=mTot();h+=`<div class="card money"><div class="k" style="color:var(--pink)">Обмен</div><div class="mt"><div><b>${fmt(o)}</b><span>раз рассказала о своём деле</span></div><div><b>${fmt(m)} ${cur()}</b><span>пришло за игру</span></div></div><p class="muted" style="margin-top:8px">Деньги приходят как ответ на твой дар и радость. Это не гонка.</p></div>`}
 if(di>=1&&di<=28)h+=`<div class="card"><div class="k" style="color:var(--mint)">Маленькие шаги к целям сегодня</div><div class="mins">${S.goals.some(g=>g.min)?'':'<span class="muted">На 14-й день ты впишешь во вкладке «Цели» маленькие ежедневные действия, и здесь появятся кнопки, чтобы их отмечать.</span>'}${G.spheres.map((s,i)=>S.goals[i].min?`<button class="chip ${m[i]?'on':''}" data-m="${i}">${s}</button>`:'').join('')}</div></div>`;
 const inv=G.days.map((d,i)=>d.item&&S.done[i+1]?{n:d.item,d:i+1}:null).filter(Boolean);
 if(inv.length)h+=`<div class="card"><div class="k" style="color:var(--sky)">Что ты уже собрала</div><div class="inv">${inv.map(x=>`<button class="it" data-od="${x.d}">✦ ${esc(x.n)}</button>`).join('')}</div></div>`;
 h+=mapBlock();
 G.levels.forEach((L,li)=>{h+=`<div class="lv" style="--c:${L.c}"><b>${L.n} · ${L.t}</b><span>${L.img}</span></div><div class="grid">`;
  for(let k=1;k<=7;k++){const n=li*7+k;const open=ALL||n<=di;const cls=['door',S.done[n]?'done':'',open?'open':'lock',n===di&&!S.done[n]?'today':''].join(' ');h+=`<button class="${cls}" style="--c:${L.c}" data-d="${n}" aria-label="День ${n}">${G.days[n-1].key?'<i class="kd">🔑</i>':''}${n}</button>`}
  h+='</div>'});
 app.innerHTML=h;
 app.querySelectorAll('.door').forEach(d=>d.onclick=()=>{const n=+d.dataset.d;if(ALL||n<=dayIndex())openDay(n);else{const k=n-dayIndex();toast('Откроется через '+k+' '+(k==1?'день':k<5?'дня':'дней'))}});
 app.querySelectorAll('[data-od]').forEach(b=>b.onclick=()=>openDay(+b.dataset.od));
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;S.mins[t]=S.mins[t]||[];S.mins[t][i]=!S.mins[t][i];save();b.classList.toggle('on');if(S.mins[t].filter(Boolean).length===S.goals.filter(g=>g.min).length)toast('Все маленькие шаги сделаны ✓')})}

// ---------- день ----------
function openDay(n){const d=G.days[n-1],L=G.levels[lvlOf(n)];$('#nav').classList.add('hide');
 const mo=S.mo[n]||[],wn=S.wins[n]||['','',''];
 const iam=S.iam?'Потом скажи свою фразу: «'+esc(S.iam)+'».':'Свою личную фразу ты можешь вписать во вкладке «Цели».';
 const tags=d.s.map(k=>G.stats.find(s=>s.k===k)).map(s=>`<span class="tag" style="--c:${s.c}">+ ${s.n}</span>`).join('');
 app.innerHTML=`<button class="back" id="bk">← ко всем дням</button>
 <div class="cap" style="color:${L.c}">Уровень ${L.n} · ${L.t}</div><div class="dn" style="--c:${L.c}">${String(n).padStart(2,'0')}</div><h2>${d.t}</h2><div class="tags">${tags}${d.item?`<span class="tag" style="--c:var(--sky)">✦ ${esc(d.item)}</span>`:''}${d.key?`<span class="tag" style="--c:var(--sun)">🔑 сегодня ключ</span>`:''}</div>
 <p class="muted" style="margin:8px 0 4px">Порядок дня: сначала настройся, потом задание, потом дело дня — уже из хорошего состояния. Вечером подведи итог.</p>
 <div class="card" style="--c:var(--coral)"><div class="k" style="color:var(--coral)">Шаг 1 · Настройся · 3 минуты${S.anchor?` · ${esc(S.anchor)}`:''}</div>
  ${[['Проснись телом','Посчитай 5-4-3-2-1 и вставай. Сделай 6 спокойных вдохов: вдох на 4 счёта, пауза на 4, выдох на 8. Постой 2 минуты у окна или выйди на улицу. Телефон пока не бери.'],['Почувствуй любовь','Положи руку на сердце и скажи: «Я любимая дочь Бога. Я готова принимать любовь». Поблагодари за свою главную цель так, будто она уже сбылась.'],['Улыбнись себе в зеркале','Посмотри себе в глаза, улыбнись и скажи: «Какая же я охуенная». '+iam]].map((x,i)=>`<div class="check sm ${mo[i]?'on':''}" data-mo="${i}" role="button" tabindex="0"><i></i><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}
  <div class="lbl">Самое важное сегодня</div><input type="text" id="one" placeholder="Одно дело, после которого всё остальное станет проще" value="${esc(S.one[n])}">
  <div class="lbl">План на момент, когда захочется отложить</div><p class="muted" style="margin-bottom:6px">Реши заранее, что ты сделаешь, если захочется сбежать. Тогда в этот момент не придётся уговаривать себя — просто делаешь то, что решила утром.</p><input type="text" id="it" placeholder="Когда захочу отложить, я сразу…" value="${esc(S.it[n])}"><div class="mins">${['поставлю таймер на 2 минуты и начну','сделаю самую лёгкую часть','сделаю 6 вдохов и спрошу себя, чего я боюсь'].map(x=>`<button class="chip" data-itx="${x}">${x}</button>`).join('')}</div></div>
 <div class="card in" style="--c:${L.c}"><div class="k" style="color:${L.c}">Шаг 2 · Задание дня · 10–15 минут</div><p>${d.in}</p>${d.final?finalBlock():''}<textarea id="ans" placeholder="${esc(d.q)}">${esc(S.ans[n])}</textarea></div>
 ${d.goals?`<button class="btn ghost" id="tog">Перейти во вкладку «Цели»</button>`:''}
 <div class="card out"><div class="k" style="color:var(--mint)">Шаг 3 · Дело дня · 5 минут</div><p>${d.out}</p><p class="muted" style="margin-top:6px">Сделай его до обеда, пока держится утренний настрой.</p></div>
 <div class="check ${S.out[n]?'on':''}" id="oc" role="button" tabindex="0"><i></i>${esc(d.do||'Сделала дело дня')}</div>
 <div class="card"><div class="k" style="color:var(--sun)">Шаг 4 · Вечер · 3 минуты</div><div class="lbl" style="margin-top:4px">Три хорошие вещи за сегодня</div><p class="muted" style="margin-bottom:6px">Даже маленькие. Одна из них — про то, чего у тебя сегодня было в достатке.</p>
  ${[0,1,2].map(i=>`<input type="text" data-w="${i}" placeholder="${['Сегодня у меня получилось…','Мне было приятно, когда…','Сегодня у меня было в достатке…'][i]}" value="${esc(wn[i])}" style="margin:4px 0">`).join('')}
  <div class="lbl">Обмен за сегодня</div><div class="mrow"><label>Сколько раз рассказала о своём деле<input type="number" inputmode="numeric" min="0" id="mo-o" value="${esc((S.money[n]||{}).o)}" placeholder="0"></label><label>Сколько пришло, ${cur()} (подарки тоже считаются)<input type="number" inputmode="decimal" min="0" id="mo-m" value="${esc((S.money[n]||{}).m)}" placeholder="0"></label></div>
  ${[['joy','День прошёл в радости','Я ничего не делала через силу и не предавала себя.'],['ch','Возвращалась к новой себе','Когда замечала себя прежнюю, останавливалась и вела себя по-новому.'],['bed','Легла до 23:00','Сон даёт силы на всё остальное.'],['sl','Засыпаю в своей мечте','Засыпая, представляю, что мечта уже сбылась.']].map(x=>`<div class="check sm ${S[x[0]][n]?'on':''}" data-ev="${x[0]}" role="button" tabindex="0"><i></i><div><b>${x[1]}</b><small>${x[2]}</small></div></div>`).join('')}</div>
 <button class="btn" id="dn">${S.done[n]?'День закрыт ✓':d.key?'Закрыть день и забрать ключ':'Закрыть день'}</button>
 ${S.done[n]?'':`<button class="btn ghost" id="mn" style="margin-top:10px">Нет сил — закрыть день по минимуму</button><p class="muted" style="text-align:center;margin-top:6px">Хватит 6 спокойных вдохов и одной хорошей вещи за день. Такой день тоже считается — ты остаёшься в игре.</p>`}`;
 scrollTo(0,0);
 const keep=()=>{S.money[n]={o:$('#mo-o').value,m:$('#mo-m').value};S.ans[n]=$('#ans').value;S.it[n]=$('#it').value;S.one[n]=$('#one').value;S.wins[n]=[...app.querySelectorAll('[data-w]')].map(e=>e.value);save()};
 app.querySelectorAll('input[type=text],input[type=number],textarea').forEach(e=>e.addEventListener('input',keep));
 app.querySelectorAll('[data-itx]').forEach(c=>c.onclick=()=>{$('#it').value='Когда захочу отложить, я сразу '+c.dataset.itx;keep();toast('План записан')});
 const tog=(el,fn)=>{el.onclick=fn;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}}};
 app.querySelectorAll('[data-mo]').forEach(e=>tog(e,()=>{const i=+e.dataset.mo;S.mo[n]=S.mo[n]||[];S.mo[n][i]=!S.mo[n][i];save();e.classList.toggle('on')}));
 app.querySelectorAll('[data-ev]').forEach(e=>tog(e,()=>{const k=e.dataset.ev;S[k][n]=!S[k][n];save();e.classList.toggle('on')}));
 tog($('#oc'),()=>{S.out[n]=!S.out[n];save();$('#oc').classList.toggle('on');if(S.out[n]){confetti();toast('Ура! Сделано')}});
 if(d.final)bindFinal();
 $('#bk').onclick=()=>{keep();render()};
 if(d.goals)$('#tog').onclick=()=>{keep();setTab('goals')};
 const close=(min)=>{S.done[n]=todayISO();if(min){S.minDay=S.minDay||{};S.minDay[n]=1}(S.wins[n]||[]).filter(Boolean).forEach(t=>S.bank.unshift({d:n,t}));save();confetti();
  if(d.key){const ki=[7,14,21,27].indexOf(n);toast('🔑 Ключ '+(ki+1)+': '+G.password[ki])}else toast(min?'День засчитан. Ты в игре':n===28?'Ты прошла игру!':'День '+n+' закрыт ✓');setTimeout(render,1300)};
 $('#dn').onclick=()=>{keep();if(!S.done[n])close(false);else render()};
 if($('#mn'))$('#mn').onclick=()=>{keep();if(!(S.wins[n]||[]).filter(Boolean).length){toast('Напиши хотя бы одну хорошую вещь за день');$('[data-w="0"]').focus();return}close(true)}}

// ---------- финал: шкалы Б, пароль, сейф ----------
function finalBlock(){return `<div class="fin"><div class="lbl">Где ты теперь · точка Б</div>${sliders(S.B,'b')}
 <div class="lbl">Пароль — четыре фразы-ключа</div><input type="text" id="pw" placeholder="Я любима. Я…" autocomplete="off"><button class="btn" id="pwb" style="margin-top:8px">Открыть сейф</button><div id="safe">${S.safe?safeHtml():''}</div></div>`}
function safeHtml(){const rows=G.stats.map(s=>{const a=S.A[s.k]||0,b=S.B[s.k]||0,dv=b-a;return `<div class="ab"><span style="color:${s.c}">${s.n}</span><em>${a}</em><i>→</i><em>${b}</em><b class="${dv>0?'up':''}">${dv>0?'+':''}${dv}</b></div>`}).join('');
 const inv=G.days.map((d,i)=>d.item&&S.done[i+1]?d.item:null).filter(Boolean);
 return `<div class="safe"><div class="k" style="color:var(--sun)">🔓 Сейф открыт</div><p class="lead" style="font-size:16px">${G.password.join('. ')}.</p>${rows}
 <div class="lbl">Что ты собрала за игру</div><div class="inv">${inv.map(x=>`<span class="it">✦ ${esc(x)}</span>`).join('')||'<span class="muted">—</span>'}</div>
 <div class="lbl">Дней, прожитых в радости</div><div class="bigsm">${Object.values(S.joy).filter(Boolean).length}</div><div class="lbl">Пришло за игру</div><div class="bigsm">${fmt(mTot().m)} ${cur()}</div><p class="muted">Рассказала о своём деле: ${fmt(mTot().o)} раз</p><div class="lbl">Записей в копилке</div><div class="bigsm">${S.bank.length}</div></div>`}
function bindFinal(){bindSliders(S.B,'b');$('#pwb').onclick=()=>{const v=$('#pw').value.toUpperCase().replace(/Ё/g,'Е');const ok=['ЛЮБИМА','ЗНАЮ','СВОБОДНА','ДЕЙСТВУЮ'].every(w=>v.includes(w));
 if(!ok){toast('Пароль не подошёл. Ключи видны на главном экране');return}if(keysGot()<4){toast('Пока собрано ключей: '+keysGot()+' из 4')}S.safe=true;save();$('#safe').innerHTML=safeHtml();confetti()}}

// ---------- путь: схема игры ----------
function pathScreen(){const A=S.A;
 let h=`<div class="cap">Почему в таком порядке</div><h1 style="margin:6px 0 4px">Путь игры</h1>
 <p class="muted">Каждый уровень даёт силы для следующего. Пока нет опоры, трудно услышать свои настоящие желания. Пока не знаешь своих желаний, цели получаются чужими. Пока не убрано лишнее, не хватает энергии. А без всего этого любое действие идёт через силу. Деньги здесь — не цель, а следствие: опора, твой дар и радость превращаются в обмен. Если почувствуешь, что началась гонка, вернись к первому уровню.</p>
 <div class="ab-wrap"><div class="pt"><b>Точка А</b>${G.stats.map(s=>`<span><i style="background:${s.c}"></i>${s.n}: ${A[s.k]||'—'}</span>`).join('')}</div></div>`;
 G.levels.forEach((L,i)=>{const got=S.done[[7,14,21,27][i]];h+=`<div class="pl" style="--c:${L.c}"><div class="plh"><em>${L.n}</em><div><b>${L.t}</b><small>${L.img} · дни ${i*7+1}–${i*7+7}</small></div><span>${got?'🔑':'🔒'} ${got?L.key:'ключ '+L.n}</span></div>
  <p><b>Зачем этот уровень.</b> ${L.why}</p><p class="tale">${L.tale}</p><p><b>Что у тебя будет в конце.</b> ${L.gets}</p></div>${i<3?'<div class="arrow">↓</div>':''}`});
 h+=`<div class="pl" style="--c:var(--sun)"><div class="plh"><em>Б</em><div><b>Точка Б · сейф</b><small>28-й день · что у тебя будет</small></div></div><ul class="oc">${G.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul></div>`;
 app.innerHTML=h}

// ---------- цели + кадр ----------
const STYLES={'Кино':'cinematic film still, 35mm, soft natural light, shallow depth of field','Old money':'quiet luxury, old money aesthetic, warm muted tones, elegant and timeless','Глянец':'high-end fashion magazine editorial, polished lighting','Тёплый вечер':'golden hour, warm cozy light, candid moment'};
let sampler=null;try{window.claude&&window.claude.use&&window.claude.use('sample').then(x=>{sampler=x;document.querySelectorAll('.ai-up').forEach(b=>b.hidden=!x)}).catch(()=>{})}catch(e){}
function buildPrompt(desc,style,mat){return `Edit image 1 and keep it a real photograph. Keep the exact face, identity, age, skin tone and features of the woman from image 1 — she must be instantly recognizable. Photorealistic scene: ${desc||mat}. Her goal is already achieved and she feels it: calm, confident, joyful. Style: ${STYLES[style]||STYLES['Кино']}. Natural skin texture, realistic hands, believable details. Format: vertical 4:5.
Negative: no text, no logos, no extra fingers, no plastic skin, no cartoon, no face change, no distortion.`}
function frameBlock(i){const f=S.frames[i]||{};
 return `<div class="fr"><div class="lbl" style="margin-top:12px">Картинка мечты для карты</div>
 ${f.img?`<img class="frimg" src="${f.img}" alt="Кадр цели ${esc(G.spheres[i])}">`:''}
 <textarea data-fd="${i}" placeholder="Опиши сцену, в которой цель уже сбылась: где ты, во что одета, что вокруг, что чувствуешь" style="min-height:80px">${esc(f.desc)}</textarea>
 <div class="mins">${Object.keys(STYLES).map(k=>`<button class="chip ${(f.style||'Кино')===k?'on':''}" data-fs="${i}" data-v="${k}">${k}</button>`).join('')}</div>
 <div class="row" style="margin-top:10px"><button class="btn ghost" data-fp="${i}">Собрать промпт</button><button class="btn ghost ai-up" data-fa="${i}" ${sampler?'':'hidden'}>Усилить с Claude</button></div>
 <div class="pr ${f.prompt?'':'hide'}" id="pr${i}"><pre>${esc(f.prompt)}</pre><button class="btn" data-fc="${i}">Скопировать промпт</button>
 <p class="muted" style="margin-top:8px">1. Открой Gemini, ChatGPT или Syntx.<br>2. Прикрепи своё селфи при дневном свете — это фото 1.<br>3. Вставь промпт. Готовый кадр загрузи сюда.</p></div>
 <label class="btn ghost up">${f.img?'Заменить картинку':'Загрузить готовую картинку'}<input type="file" accept="image/*" data-fu="${i}" hidden></label></div>`}
function resize(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=720,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
function goalsScreen(){let h=`<div class="cap" style="color:var(--sun)">По одной цели на каждую сферу</div><h1 style="margin:6px 0 4px">Мои цели</h1>
 <p class="muted">Цели ставятся на 13-й день, когда ты уже знаешь, чего хочешь именно ты. Результат — то, что можно посчитать или сфотографировать. Внутри — какой ты при этом становишься.</p>
 <div class="g"><h3>Моя фраза для зеркала</h3><input type="text" id="iam" placeholder="Например: Я та, кто доводит до конца" value="${esc(S.iam)}"><p class="muted" style="margin-top:6px">Эту фразу ты говоришь себе у зеркала каждое утро. Когда повторяешь её день за днём, начинаешь в неё верить.</p></div>`;
 G.spheres.forEach((s,i)=>{const g=S.goals[i];h+=`<div class="g"><h3>${s}<span>${g.p||0}%</span></h3>
  <input type="text" data-f="mat" data-i="${i}" placeholder="Результат к 28-му дню: что можно посчитать или сфотографировать" value="${esc(g.mat)}">
  <input type="text" data-f="inn" data-i="${i}" placeholder="Какой я становлюсь" value="${esc(g.inn)}">
  ${frameBlock(i)}
  <div class="lbl">Шаг на каждую неделю</div>${[0,1,2,3].map(k=>`<div class="stp"><b class="${g.sd[k]?'on':''}" data-s="${i}-${k}">${k+1}</b><input type="text" data-step="${i}-${k}" placeholder="Неделя ${k+1}" value="${esc(g.steps[k])}"></div>`).join('')}
  <div class="lbl">Маленькое действие каждый день</div><input type="text" data-f="min" data-i="${i}" placeholder="На 2–5 минут, например: одна история в соцсетях" value="${esc(g.min)}">
  <div class="lbl">Насколько я продвинулась</div><input type="range" min="0" max="100" step="5" value="${g.p||0}" data-p="${i}" aria-label="Прогресс ${s}"></div>`});
 app.innerHTML=h;
 $('#iam').oninput=e=>{S.iam=e.target.value;save()};
 app.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{S.goals[+e.dataset.i][e.dataset.f]=e.value;save()});
 app.querySelectorAll('[data-step]').forEach(e=>e.oninput=()=>{const[i,k]=e.dataset.step.split('-').map(Number);S.goals[i].steps[k]=e.value;save()});
 app.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{const[i,k]=e.dataset.s.split('-').map(Number);S.goals[i].sd[k]=!S.goals[i].sd[k];save();e.classList.toggle('on');if(S.goals[i].sd[k])confetti()});
 app.querySelectorAll('[data-p]').forEach(e=>e.oninput=()=>{const i=+e.dataset.p;S.goals[i].p=+e.value;save();e.closest('.g').querySelector('h3 span').textContent=e.value+'%'});
 const F=i=>S.frames[i]=S.frames[i]||{};
 app.querySelectorAll('[data-fd]').forEach(e=>e.oninput=()=>{F(+e.dataset.fd).desc=e.value;save()});
 app.querySelectorAll('[data-fs]').forEach(e=>e.onclick=()=>{F(+e.dataset.fs).style=e.dataset.v;save();e.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===e))});
 const show=i=>{const b=$('#pr'+i);b.classList.remove('hide');b.querySelector('pre').textContent=S.frames[i].prompt};
 app.querySelectorAll('[data-fp]').forEach(e=>e.onclick=()=>{const i=+e.dataset.fp,f=F(i);if(!f.desc&&!S.goals[i].mat){toast('Опиши сцену');return}f.prompt=buildPrompt(f.desc,f.style,S.goals[i].mat);save();show(i)});
 app.querySelectorAll('[data-fa]').forEach(e=>e.onclick=async()=>{const i=+e.dataset.fa,f=F(i);if(!sampler||(!f.desc&&!S.goals[i].mat)){toast('Опиши сцену');return}e.disabled=true;e.textContent='Claude пишет…';
  try{const r=await sampler(`Ты — арт-директор фотосессий. Напиши ОДИН промпт на английском для генерации фотореалистичного кадра в Gemini/ChatGPT по селфи пользователя (image 1). Сохрани лицо и личность женщины с image 1. Сцена (описание пользователя, по-русски): "${f.desc||S.goals[i].mat}". Цель: "${S.goals[i].mat}". Стиль: ${STYLES[f.style||'Кино']}. Цель уже сбылась — передай чувство. Добавь формат vertical 4:5 и строку Negative. Верни только промпт, без пояснений.`,{modelTier:'quick'});f.prompt=(r.text||'').trim()||buildPrompt(f.desc,f.style,S.goals[i].mat)}catch(err){f.prompt=buildPrompt(f.desc,f.style,S.goals[i].mat)}
  save();show(i);e.disabled=false;e.textContent='Усилить с Claude'});
 const sel=e=>{const pre=e.parentNode.querySelector('pre');const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Выделено — скопируй')};
 app.querySelectorAll('[data-fc]').forEach(e=>e.onclick=()=>{const t=S.frames[+e.dataset.fc].prompt;try{navigator.clipboard.writeText(t).then(()=>toast('Скопировано'),()=>sel(e))}catch(x){sel(e)}});
 app.querySelectorAll('[data-fu]').forEach(e=>e.onchange=()=>{const i=+e.dataset.fu;if(!e.files[0])return;resize(e.files[0],url=>{F(i).img=url;save();confetti();goalsScreen()})})}
function mapBlock(){const fr=G.spheres.map((s,i)=>S.frames[i]&&S.frames[i].img?{s,img:S.frames[i].img}:null).filter(Boolean);
 if(!fr.length)return '';return `<div class="card"><div class="k" style="color:var(--pink)">Моя карта</div><div class="map">${fr.map(f=>`<figure><img src="${f.img}" alt="${esc(f.s)}"><figcaption>${esc(f.s)}</figcaption></figure>`).join('')}</div></div>`}

// ---------- копия данных ----------
function backupBlock(){return `<div class="card"><div class="k" style="color:var(--sky)">Копия моих записей</div>
 <p class="muted">Записи хранятся только в этом телефоне и в этом браузере. Сохраняй копию раз в неделю — тогда при смене телефона или браузера ничего не пропадёт.</p>
 <div class="row" style="margin-top:10px"><button class="btn" id="bkSave">Сохранить копию</button><label class="btn ghost up" style="margin-top:0">Восстановить<input type="file" accept=".json,application/json,text/plain" id="bkLoad" hidden></label></div>
 <p class="muted" style="margin-top:8px">Последняя копия: ${S.lastBackup?S.lastBackup.split('-').reverse().join('.'):'ещё не делала'}</p></div>`}
function bindBackup(){const sv=$('#bkSave'),ld=$('#bkLoad');if(!sv)return;
 sv.onclick=()=>{S.lastBackup=todayISO();save();const blob=new Blob([JSON.stringify(S)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='igra-28-kopiya-'+todayISO()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1500);toast('Копия сохранена в «Файлы» / «Загрузки»');setTimeout(render,800)};
 ld.onchange=()=>{const f=ld.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!d.start)throw 0;S=Object.assign(S,d);save();confetti();toast('Записи восстановлены');setTimeout(render,900)}catch(e){toast('Это не файл копии игры')}};r.readAsText(f)}}
// ---------- копилка ----------
function bankScreen(){let h=`<div class="cap" style="color:var(--mint)">Всё хорошее, что появилось</div><h1 style="margin:6px 0 4px">Копилка</h1>
 <p class="muted">Записывай всё хорошее, что появилось в жизни: деньги, подарки, сделанные дела, новых людей. Три хорошие вещи из каждого вечера попадают сюда сами.</p>
 <div class="lbl">Валюта</div>${curPick()}<div class="row" style="margin:14px 0"><input type="text" id="nb" placeholder="Что хорошего появилось?"><button class="btn" id="ab" style="width:auto;padding:12px 18px" aria-label="Добавить">+</button></div>`;
 h+=S.bank.length?S.bank.map(b=>`<div class="item"><em>день ${b.d||'—'}</em><div>${esc(b.t)}</div></div>`).join(''):'<p class="muted">Пока пусто. Первая запись появится уже сегодня вечером.</p>';
 h+=backupBlock();
 app.innerHTML=h;
 bindCur();
 bindBackup();
 $('#ab').onclick=()=>{const v=$('#nb').value.trim();if(!v)return;S.bank.unshift({d:Math.max(1,Math.min(dayIndex(),28)),t:v});save();confetti();render()}}

function render(){if(!S.start)return startScreen();$('#nav').classList.remove('hide');
 if(tab==='goals')goalsScreen();else if(tab==='bank')bankScreen();else if(tab==='path')pathScreen();else gameScreen()}
render();
if('serviceWorker' in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('claude.ai'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
