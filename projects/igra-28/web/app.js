(()=>{
const G=window.GAME, KEY='igra28';
const $=s=>document.querySelector(s), app=$('#app');
const blankGoals=()=>G.spheres.map(()=>({mat:'',inn:'',min:'',steps:['','','',''],sd:[0,0,0,0],p:0}));
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=Object.assign({start:null,name:'',anchor:'',A:{},B:{},done:{},ans:{},out:{},goals:blankGoals(),mins:{},bank:[],mo:{},it:{},wins:{},sl:{},ch:{},one:{},bed:{},frames:{},safe:false,iam:'',money:{},joy:{}},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const todayISO=()=>iso(new Date());
let ALL=false;try{ALL=new URLSearchParams(location.search).has('all')}catch(e){}
function dayIndex(){if(!S.start)return 0;const a=new Date(S.start+'T00:00:00'),b=new Date(todayISO()+'T00:00:00');return Math.floor((b-a)/864e5)+1}
const lvlOf=n=>Math.floor((n-1)/7);
const mTot=()=>{let o=0,m=0;Object.values(S.money||{}).forEach(x=>{o+=+x.o||0;m+=+x.m||0});return {o,m}};
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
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
 <p class="lead">${G.story}</p>
 <div class="keys big">${G.password.map((k,i)=>`<div class="kk" style="--c:${G.levels[i].c}"><span>🔒</span><small>Ключ ${i+1}</small></div>`).join('')}</div>
 <div class="card"><div class="k" style="color:var(--sun)">Создай персонажа</div>
  <div class="lbl">Имя в игре</div><input type="text" id="nm" placeholder="Как тебя зовут в этой игре">
  <div class="lbl">Мой якорь · утро делаю сразу после…</div><input type="text" id="an" placeholder="кофе / душа / того, как отвела детей">
  <div class="lbl">Дата старта</div><input type="date" id="sd" value="${todayISO()}"></div>
 <div class="card"><div class="k" style="color:var(--coral)">Точка А · шкалы персонажа сейчас</div><p class="muted">Честно, от 1 до 10. Через 28 дней отметишь снова.</p>${sliders(S.A,'a')}</div>
 <button class="btn" id="go">Родиться в игре</button></div>`;
 bindSliders(S.A,'a');
 $('#go').onclick=()=>{S.start=$('#sd').value||todayISO();S.name=$('#nm').value.trim();S.anchor=$('#an').value.trim();save();confetti();render()}}

// ---------- главный экран ----------
function statPct(k){const t=G.days.filter(d=>d.s.includes(k));const d=t.filter(x=>S.done[G.days.indexOf(x)+1]).length;const p=d/t.length*100;if(k!=='abund')return Math.round(p);const {o,m}=mTot();const real=Math.min(100,o/28*60+(m>0?40:0));return Math.round((p+real)/2)}
function gameScreen(){const di=dayIndex(),done=Object.keys(S.done).length,lv=lvlOf(Math.max(1,Math.min(di,28)));const t=todayISO();const m=S.mins[t]||[];
 let h=`<div class="hero"><div><div class="cap" style="color:${G.levels[lv].c}">${di<1?'Старт '+S.start.split('-').reverse().join('.'):di>28?'Игра пройдена':'Уровень '+(lv+1)+' · '+G.levels[lv].t}</div><div class="big">${String(Math.max(0,Math.min(di,28))).padStart(2,'0')}<small>/28</small></div>${S.name?`<div class="who">${esc(S.name)}</div>`:''}</div>
 <div class="keys">${G.password.map((k,i)=>{const got=S.done[[7,14,21,27][i]];return `<div class="kk ${got?'got':''}" style="--c:${G.levels[i].c}" title="${got?k:'Ключ '+(i+1)}"><span>${got?'🔑':'🔒'}</span></div>`}).join('')}</div></div>`;
 if(di>=2&&di<=28){let st=0;for(let k=di;k>=1;k--){if(S.done[k])st++;else if(k!==di)break}
  const missY=!S.done[di-1],missTwo=missY&&di>=3&&!S.done[di-2];
  h+=missY?`<div class="warn ${missTwo?'hard':''}"><b>${missTwo?'Два дня мимо. Сегодня возвращаемся.':'Вчера дверь не закрыта.'}</b>Не догоняй. Закрой сегодняшнюю, хотя бы минимальный день — 2 минуты. Два пропуска подряд не делаем.</div>`:`<div class="streak">🔥 Серия: <b>${st}</b> ${st%10==1&&st!==11?'день':st%10>=2&&st%10<=4&&(st<12||st>14)?'дня':'дней'} подряд</div>`}
 h+=`<div class="card stats"><div class="k" style="color:var(--sun)">Персонаж</div>${G.stats.map(s=>{const p=statPct(s.k);return `<div class="st"><span>${s.n}</span><div class="sb"><i style="width:${Math.max(p,3)}%;background:${s.c}"></i></div><em>${p}%</em></div>`}).join('')}</div>`;
 {const {o,m}=mTot();h+=`<div class="card money"><div class="k" style="color:var(--pink)">Поток · обмен</div><div class="mt"><div><b>${fmt(o)}</b><span>раз поделилась своим</span></div><div><b>${fmt(m)}</b><span>пришло, zł</span></div></div><p class="muted" style="margin-top:8px">Деньги — следствие радости и дара, а не гонка.</p></div>`}
 if(di>=1&&di<=28)h+=`<div class="card"><div class="k" style="color:var(--mint)">Минимумы сегодня · в материи</div><div class="mins">${S.goals.some(g=>g.min)?'':'<span class="muted">Впиши минимум в день во вкладке «Цели» — здесь появятся кнопки.</span>'}${G.spheres.map((s,i)=>S.goals[i].min?`<button class="chip ${m[i]?'on':''}" data-m="${i}">${s}</button>`:'').join('')}</div></div>`;
 const inv=G.days.map((d,i)=>d.item&&S.done[i+1]?{n:d.item,d:i+1}:null).filter(Boolean);
 if(inv.length)h+=`<div class="card"><div class="k" style="color:var(--sky)">Инвентарь</div><div class="inv">${inv.map(x=>`<button class="it" data-od="${x.d}">✦ ${esc(x.n)}</button>`).join('')}</div></div>`;
 h+=mapBlock();
 G.levels.forEach((L,li)=>{h+=`<div class="lv" style="--c:${L.c}"><b>${L.n} · ${L.t}</b><span>${L.img}</span></div><div class="grid">`;
  for(let k=1;k<=7;k++){const n=li*7+k;const open=ALL||n<=di;const cls=['door',S.done[n]?'done':'',open?'open':'lock',n===di&&!S.done[n]?'today':''].join(' ');h+=`<button class="${cls}" style="--c:${L.c}" data-d="${n}" aria-label="День ${n}">${G.days[n-1].key?'<i class="kd">🔑</i>':''}${n}</button>`}
  h+='</div>'});
 app.innerHTML=h;
 app.querySelectorAll('.door').forEach(d=>d.onclick=()=>{const n=+d.dataset.d;if(ALL||n<=dayIndex())openDay(n);else{const k=n-dayIndex();toast('Откроется через '+k+' '+(k==1?'день':k<5?'дня':'дней'))}});
 app.querySelectorAll('[data-od]').forEach(b=>b.onclick=()=>openDay(+b.dataset.od));
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;S.mins[t]=S.mins[t]||[];S.mins[t][i]=!S.mins[t][i];save();b.classList.toggle('on');if(S.mins[t].filter(Boolean).length===S.goals.filter(g=>g.min).length)toast('Все минимумы ✓')})}

// ---------- день ----------
function openDay(n){const d=G.days[n-1],L=G.levels[lvlOf(n)];$('#nav').classList.add('hide');
 const mo=S.mo[n]||[],wn=S.wins[n]||['','',''];
 const iam=S.iam?esc(S.iam):'Я та, кто… (впиши во вкладке «Цели»)';
 const tags=d.s.map(k=>G.stats.find(s=>s.k===k)).map(s=>`<span class="tag" style="--c:${s.c}">+ ${s.n}</span>`).join('');
 app.innerHTML=`<button class="back" id="bk">← все двери</button>
 <div class="cap" style="color:${L.c}">Уровень ${L.n} · ${L.t}</div><div class="dn" style="--c:${L.c}">${String(n).padStart(2,'0')}</div><h2>${d.t}</h2><div class="tags">${tags}${d.item?`<span class="tag" style="--c:var(--sky)">✦ ${esc(d.item)}</span>`:''}${d.key?`<span class="tag" style="--c:var(--sun)">🔑 ключ</span>`:''}</div>
 <div class="card" style="--c:var(--coral)"><div class="k" style="color:var(--coral)">Утро · стать · 3 минуты${S.anchor?` · после: ${esc(S.anchor)}`:''}</div>
  ${[['Тело','5-4-3-2-1 — встала. Дыхание 4·4·8 шесть раз или 30 прыжков. 2 минуты дневного света. Телефон — после утра.'],['Любовь и благодарность','Рука на сердце: «Я любимый ребёнок Бога. Показывай любовь — я готова принимать». Поблагодари за главную цель, будто она уже сбылась.'],['Зеркало','Глаза в глаза: «Какая же я охуенная» — и пять себе. Твоя фраза: '+iam]].map((x,i)=>`<div class="check sm ${mo[i]?'on':''}" data-mo="${i}" role="button" tabindex="0"><i></i><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}
  <div class="lbl">Моё одно главное сегодня</div><input type="text" id="one" placeholder="Одно дело, после которого остальное проще" value="${esc(S.one[n])}">
  <div class="lbl">Если сегодня… то я…</div><input type="text" id="it" placeholder="Если захочу отложить — 5-4-3-2-1 и первые 2 минуты" value="${esc(S.it[n])}"></div>
 <div class="card in" style="--c:${L.c}"><div class="k" style="color:${L.c}">Внутри · 10–15 минут</div><p>${d.in}</p>${d.final?finalBlock():''}<textarea id="ans" placeholder="${esc(d.q)}">${esc(S.ans[n])}</textarea></div>
 ${d.goals?`<button class="btn ghost" id="tog">Открыть «Цели»</button>`:''}
 <div class="card out"><div class="k" style="color:var(--mint)">В материи · 5 минут · до обеда</div><p>${d.out}</p></div>
 <div class="check ${S.out[n]?'on':''}" id="oc" role="button" tabindex="0"><i></i>Ход сделан — и я это отпраздновала</div>
 <div class="card"><div class="k" style="color:var(--sun)">Вечер · 3 победы дня</div><p class="muted" style="margin-bottom:6px">Смотри назад, а не на разрыв до цели. Одна — про изобилие, которое ты сегодня заметила.</p>
  ${[0,1,2].map(i=>`<input type="text" data-w="${i}" placeholder="Победа ${i+1}" value="${esc(wn[i])}" style="margin:4px 0">`).join('')}
  <div class="lbl">Обмен дня</div><div class="mrow"><label>Поделилась своим<input type="number" inputmode="numeric" min="0" id="mo-o" value="${esc((S.money[n]||{}).o)}" placeholder="0"></label><label>Пришло, zł · подарки тоже<input type="number" inputmode="decimal" min="0" id="mo-m" value="${esc((S.money[n]||{}).m)}" placeholder="0"></label></div>
  ${[['joy','Без надрыва','Сегодня я делала из радости, не предавая себя.'],['ch','«Измени!»','Ловила старую себя и возвращалась в новую.'],['bed','Легла до 23:00','Сон — топливо для всего остального.'],['sl','Засыпаю в кадре','Последняя мысль дня — сцена, где всё уже сбылось.']].map(x=>`<div class="check sm ${S[x[0]][n]?'on':''}" data-ev="${x[0]}" role="button" tabindex="0"><i></i><div><b>${x[1]}</b><small>${x[2]}</small></div></div>`).join('')}</div>
 <button class="btn" id="dn">${S.done[n]?'Дверь закрыта ✓':d.key?'Закрыть дверь и забрать ключ':'Готово — закрыть дверь'}</button>
 ${S.done[n]?'':`<button class="btn ghost" id="mn" style="margin-top:10px">Нет сил — минимальный день</button><p class="muted" style="text-align:center;margin-top:6px">Минимум: 6 вдохов 4·4·8 и одна победа. Засчитывается. Ты остаёшься в игре.</p>`}`;
 scrollTo(0,0);
 const keep=()=>{S.money[n]={o:$('#mo-o').value,m:$('#mo-m').value};S.ans[n]=$('#ans').value;S.it[n]=$('#it').value;S.one[n]=$('#one').value;S.wins[n]=[...app.querySelectorAll('[data-w]')].map(e=>e.value);save()};
 app.querySelectorAll('input[type=text],input[type=number],textarea').forEach(e=>e.addEventListener('input',keep));
 const tog=(el,fn)=>{el.onclick=fn;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}}};
 app.querySelectorAll('[data-mo]').forEach(e=>tog(e,()=>{const i=+e.dataset.mo;S.mo[n]=S.mo[n]||[];S.mo[n][i]=!S.mo[n][i];save();e.classList.toggle('on')}));
 app.querySelectorAll('[data-ev]').forEach(e=>tog(e,()=>{const k=e.dataset.ev;S[k][n]=!S[k][n];save();e.classList.toggle('on')}));
 tog($('#oc'),()=>{S.out[n]=!S.out[n];save();$('#oc').classList.toggle('on');if(S.out[n]){confetti();toast('Да! Я это сделала')}});
 if(d.final)bindFinal();
 $('#bk').onclick=()=>{keep();render()};
 if(d.goals)$('#tog').onclick=()=>{keep();setTab('goals')};
 const close=(min)=>{S.done[n]=todayISO();if(min){S.minDay=S.minDay||{};S.minDay[n]=1}(S.wins[n]||[]).filter(Boolean).forEach(t=>S.bank.unshift({d:n,t}));save();confetti();
  if(d.key){const ki=[7,14,21,27].indexOf(n);toast('🔑 Ключ '+(ki+1)+': '+G.password[ki])}else toast(min?'Минимум засчитан. Ты в игре':n===28?'Ты прошла игру!':'День '+n+' ✓');setTimeout(render,1300)};
 $('#dn').onclick=()=>{keep();if(!S.done[n])close(false);else render()};
 if($('#mn'))$('#mn').onclick=()=>{keep();if(!(S.wins[n]||[]).filter(Boolean).length){toast('Впиши одну победу');$('[data-w="0"]').focus();return}close(true)}}

// ---------- финал: шкалы Б, пароль, сейф ----------
function finalBlock(){return `<div class="fin"><div class="lbl">Точка Б · шкалы персонажа сейчас</div>${sliders(S.B,'b')}
 <div class="lbl">Пароль · 4 ключа</div><input type="text" id="pw" placeholder="Я любима. Я…" autocomplete="off"><button class="btn" id="pwb" style="margin-top:8px">Открыть сейф</button><div id="safe">${S.safe?safeHtml():''}</div></div>`}
function safeHtml(){const rows=G.stats.map(s=>{const a=S.A[s.k]||0,b=S.B[s.k]||0,dv=b-a;return `<div class="ab"><span style="color:${s.c}">${s.n}</span><em>${a}</em><i>→</i><em>${b}</em><b class="${dv>0?'up':''}">${dv>0?'+':''}${dv}</b></div>`}).join('');
 const inv=G.days.map((d,i)=>d.item&&S.done[i+1]?d.item:null).filter(Boolean);
 return `<div class="safe"><div class="k" style="color:var(--sun)">🔓 Сейф открыт</div><p class="lead" style="font-size:16px">${G.password.join('. ')}.</p>${rows}
 <div class="lbl">Мои артефакты</div><div class="inv">${inv.map(x=>`<span class="it">✦ ${esc(x)}</span>`).join('')||'<span class="muted">—</span>'}</div>
 <div class="lbl">Дней в радости, без надрыва</div><div class="bigsm">${Object.values(S.joy).filter(Boolean).length}</div><div class="lbl">Пришло за игру</div><div class="bigsm">${fmt(mTot().m)} zł</div><p class="muted">поделилась своим: ${fmt(mTot().o)} раз</p><div class="lbl">Доказательств в копилке</div><div class="bigsm">${S.bank.length}</div></div>`}
function bindFinal(){bindSliders(S.B,'b');$('#pwb').onclick=()=>{const v=$('#pw').value.toUpperCase().replace(/Ё/g,'Е');const ok=['ЛЮБИМА','ЗНАЮ','СВОБОДНА','ДЕЙСТВУЮ'].every(w=>v.includes(w));
 if(!ok){toast('Не тот пароль. Посмотри ключи на главном экране');return}if(keysGot()<4){toast('Собраны не все ключи: '+keysGot()+' из 4')}S.safe=true;save();$('#safe').innerHTML=safeHtml();confetti()}}

// ---------- путь: схема игры ----------
function pathScreen(){const A=S.A;
 let h=`<div class="cap">Почему в таком порядке</div><h1 style="margin:6px 0 4px">Путь игры</h1>
 <p class="muted">Каждый уровень — топливо для следующего. Без опоры не слышно истинного. Без истинного цели чужие. Без расчистки нет энергии. Без всего этого действие идёт через надрыв. Деньги здесь — следствие: опора, свой дар и радость превращаются в обмен. Если где-то начинается гонка — возвращайся на уровень 1.</p>
 <div class="ab-wrap"><div class="pt"><b>Точка А</b>${G.stats.map(s=>`<span><i style="background:${s.c}"></i>${s.n}: ${A[s.k]||'—'}</span>`).join('')}</div></div>`;
 G.levels.forEach((L,i)=>{const got=S.done[[7,14,21,27][i]];h+=`<div class="pl" style="--c:${L.c}"><div class="plh"><em>${L.n}</em><div><b>${L.t}</b><small>${L.img} · дни ${i*7+1}–${i*7+7}</small></div><span>${got?'🔑':'🔒'} ${got?L.key:'ключ '+L.n}</span></div>
  <p><b>Зачем.</b> ${L.why}</p><p class="tale">${L.tale}</p><p><b>Что получишь.</b> ${L.gets}</p></div>${i<3?'<div class="arrow">↓</div>':''}`});
 h+=`<div class="pl" style="--c:var(--sun)"><div class="plh"><em>Б</em><div><b>Точка Б · сейф</b><small>день 28</small></div></div><ul class="oc">${G.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul></div>`;
 app.innerHTML=h}

// ---------- цели + кадр ----------
const STYLES={'Кино':'cinematic film still, 35mm, soft natural light, shallow depth of field','Old money':'quiet luxury, old money aesthetic, warm muted tones, elegant and timeless','Глянец':'high-end fashion magazine editorial, polished lighting','Тёплый вечер':'golden hour, warm cozy light, candid moment'};
let sampler=null;try{window.claude&&window.claude.use&&window.claude.use('sample').then(x=>{sampler=x;document.querySelectorAll('.ai-up').forEach(b=>b.hidden=!x)}).catch(()=>{})}catch(e){}
function buildPrompt(desc,style,mat){return `Edit image 1 and keep it a real photograph. Keep the exact face, identity, age, skin tone and features of the woman from image 1 — she must be instantly recognizable. Photorealistic scene: ${desc||mat}. Her goal is already achieved and she feels it: calm, confident, joyful. Style: ${STYLES[style]||STYLES['Кино']}. Natural skin texture, realistic hands, believable details. Format: vertical 4:5.
Negative: no text, no logos, no extra fingers, no plastic skin, no cartoon, no face change, no distortion.`}
function frameBlock(i){const f=S.frames[i]||{};
 return `<div class="fr"><div class="lbl" style="margin-top:12px">Кадр цели · фото для карты</div>
 ${f.img?`<img class="frimg" src="${f.img}" alt="Кадр цели ${esc(G.spheres[i])}">`:''}
 <textarea data-fd="${i}" placeholder="Опиши сцену, где цель уже сбылась: где ты, что на тебе, что вокруг, что чувствуешь" style="min-height:80px">${esc(f.desc)}</textarea>
 <div class="mins">${Object.keys(STYLES).map(k=>`<button class="chip ${(f.style||'Кино')===k?'on':''}" data-fs="${i}" data-v="${k}">${k}</button>`).join('')}</div>
 <div class="row" style="margin-top:10px"><button class="btn ghost" data-fp="${i}">Собрать промпт</button><button class="btn ghost ai-up" data-fa="${i}" ${sampler?'':'hidden'}>Усилить с Claude</button></div>
 <div class="pr ${f.prompt?'':'hide'}" id="pr${i}"><pre>${esc(f.prompt)}</pre><button class="btn" data-fc="${i}">Скопировать промпт</button>
 <p class="muted" style="margin-top:8px">1. Открой Gemini, ChatGPT или Syntx.<br>2. Прикрепи своё селфи при дневном свете — это фото 1.<br>3. Вставь промпт. Готовый кадр загрузи сюда.</p></div>
 <label class="btn ghost up">${f.img?'Заменить кадр':'Загрузить готовый кадр'}<input type="file" accept="image/*" data-fu="${i}" hidden></label></div>`}
function resize(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=720,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
function goalsScreen(){let h=`<div class="cap" style="color:var(--sun)">Одна цель на сферу · обязательная</div><h1 style="margin:6px 0 4px">Цели месяца</h1>
 <p class="muted">Ставишь на день 13 — когда уже знаешь своё. В материи — то, что можно посчитать или сфотографировать. Внутри — кем я становлюсь.</p>
 <div class="g"><h3>Моя фраза</h3><input type="text" id="iam" placeholder="Я та, кто… (в настоящем времени)" value="${esc(S.iam)}"><p class="muted" style="margin-top:6px">Говоришь у зеркала каждое утро. Повторение переписывает подсознание.</p></div>`;
 G.spheres.forEach((s,i)=>{const g=S.goals[i];h+=`<div class="g"><h3>${s}<span>${g.p||0}%</span></h3>
  <input type="text" data-f="mat" data-i="${i}" placeholder="В материи: результат к дню 28" value="${esc(g.mat)}">
  <input type="text" data-f="inn" data-i="${i}" placeholder="Внутри: кем я становлюсь" value="${esc(g.inn)}">
  ${frameBlock(i)}
  <div class="lbl">Шаги по неделям</div>${[0,1,2,3].map(k=>`<div class="stp"><b class="${g.sd[k]?'on':''}" data-s="${i}-${k}">${k+1}</b><input type="text" data-step="${i}-${k}" placeholder="Неделя ${k+1}" value="${esc(g.steps[k])}"></div>`).join('')}
  <div class="lbl">Минимум в день</div><input type="text" data-f="min" data-i="${i}" placeholder="2–5 минут, каждый день" value="${esc(g.min)}">
  <div class="lbl">Прогресс</div><input type="range" min="0" max="100" step="5" value="${g.p||0}" data-p="${i}" aria-label="Прогресс ${s}"></div>`});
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

// ---------- копилка ----------
function bankScreen(){let h=`<div class="cap" style="color:var(--mint)">Что появилось в материи</div><h1 style="margin:6px 0 4px">Копилка</h1>
 <p class="muted">Деньги, вещи, сделанное, новые люди, закрытое. Победы дней падают сюда сами.</p>
 <div class="row" style="margin:14px 0"><input type="text" id="nb" placeholder="Что появилось?"><button class="btn" id="ab" style="width:auto;padding:12px 18px" aria-label="Добавить">+</button></div>`;
 h+=S.bank.length?S.bank.map(b=>`<div class="item"><em>день ${b.d||'—'}</em><div>${esc(b.t)}</div></div>`).join(''):'<p class="muted">Пока пусто. Первое доказательство появится скоро.</p>';
 app.innerHTML=h;
 $('#ab').onclick=()=>{const v=$('#nb').value.trim();if(!v)return;S.bank.unshift({d:Math.max(1,Math.min(dayIndex(),28)),t:v});save();confetti();render()}}

function render(){if(!S.start)return startScreen();$('#nav').classList.remove('hide');
 if(tab==='goals')goalsScreen();else if(tab==='bank')bankScreen();else if(tab==='path')pathScreen();else gameScreen()}
render();
if('serviceWorker' in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('claude.ai'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
