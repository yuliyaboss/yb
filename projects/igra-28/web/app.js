(()=>{
const G=window.GAME, KEY='igra28';
const $=s=>document.querySelector(s), app=$('#app');
const blankGoals=()=>G.spheres.map(()=>({mat:'',inn:'',min:'',steps:['','','',''],sd:[0,0,0,0],p:0}));
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=S||{start:null,done:{},ans:{},ev:{},out:{},goals:blankGoals(),mins:{},bank:[]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const todayISO=()=>iso(new Date());
const ALL=new URLSearchParams(location.search).has('all');
function dayIndex(){if(!S.start)return 0;const a=new Date(S.start+'T00:00:00'),b=new Date(todayISO()+'T00:00:00');return Math.floor((b-a)/864e5)+1}
const weekOf=n=>Math.floor((n-1)/7);
let tab='game';

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1600)}
function confetti(){const c=$('#cf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#FF2D95','#7B2CFF','#F5C46B','#fff'];
 const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight*.4,vx:(Math.random()-.5)*14,vy:Math.random()*-14-4,r:Math.random()*6+3,c:cols[Math.random()*4|0],a:Math.random()*6}));
 let f=0;(function run(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);x.restore()});if(++f<90)requestAnimationFrame(run);else x.clearRect(0,0,c.width,c.height)})()}

function setTab(t){tab=t;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));render();scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>setTab(b.dataset.t));

function startScreen(){$('#nav').classList.add('hide');
 app.innerHTML=`<div class="start"><div class="cap">Игра · 15 минут в день</div><div class="logo">28</div>
 <p class="lead">Каждый день открывается одна дверь. Внутри — задание для души и ход в материи. Через 28 дней оглянись.</p>
 <div class="how"><div><b>Утро, 3 мин.</b> Стань ею: тело, любовь и благодарность, зеркало. Сначала состояние, потом действия.</div><div><b>Если — то.</b> Заранее решаешь, что сделаешь, когда захочется слиться.</div><div><b>Задание дня + ход в материи</b> до обеда. Сделала — празднуешь.</div><div><b>Вечер.</b> 3 победы дня и засыпаешь в кадре, где всё уже сбылось.</div><div><b>Завтрашнюю дверь не открыть.</b> Пропустила — не догоняешь, открываешь сегодняшнюю.</div></div>
 <div><div class="lbl">Мой якорь · утро делаю сразу после…</div><input type="text" id="an" placeholder="кофе / душа / того, как отвела детей"></div>
 <div><div class="lbl">Дата старта</div><input type="date" id="sd" value="${todayISO()}"></div>
 <button class="btn" id="go">Начать игру</button></div>`;
 $('#go').onclick=()=>{S.start=$('#sd').value||todayISO();S.anchor=$('#an').value.trim();save();confetti();render()}}

function gameScreen(){const di=dayIndex(),done=Object.keys(S.done).length;
 const pct=Math.round(done/28*100);const t=todayISO();const m=S.mins[t]||[];
 const goalsSet=S.goals.some(g=>g.mat);
 let h=`<div class="hero"><div><div class="cap">${di<1?'Старт '+S.start.split('-').reverse().join('.'):di>28?'Игра пройдена':'Неделя '+(weekOf(Math.min(di,28))+1)+' · '+G.weeks[weekOf(Math.min(di,28))].t}</div><div class="big">${String(Math.max(0,Math.min(di,28))).padStart(2,'0')}<small>/28</small></div></div><div class="muted" style="text-align:right">открыто ${done}<br>из 28</div></div>
 <div class="bar"><i style="width:${pct}%"></i></div>`;
 if(di>=2&&di<=28){let st=0;for(let k=di;k>=1;k--){if(S.done[k])st++;else if(k!==di)break}
  const missY=!S.done[di-1],missTwo=missY&&di>=3&&!S.done[di-2];
  h+=missY?`<div class="warn ${missTwo?'hard':''}"><b>${missTwo?'Два дня мимо. Сегодня возвращаемся.':'Вчера дверь не закрыта.'}</b>Не догоняй. Закрой сегодняшнюю, хотя бы минимальный день — 2 минуты. Два пропуска подряд не делаем.</div>`:`<div class="streak">Серия: <b>${st}</b> ${st%10==1&&st!==11?'день':st%10>=2&&st%10<=4&&(st<12||st>14)?'дня':'дней'} подряд</div>`}
 if(di>=1&&di<=28){h+=`<div class="card"><div class="k" style="color:var(--gold)">Минимумы сегодня · в материи</div><div class="mins">${S.goals.some(g=>g.min)?'':'<span class="muted">Впиши минимум в день во вкладке «Цели» — здесь появятся кнопки.</span>'}${G.spheres.map((s,i)=>S.goals[i].min?`<button class="chip ${m[i]?'on':''}" data-m="${i}">${s}</button>`:'').join('')}</div></div>`}
 h+=mapBlock();
 G.weeks.forEach((w,wi)=>{h+=`<div class="wk"><b>${w.n} · ${w.t}</b><span>${w.s}</span></div><div class="grid">`;
  for(let k=1;k<=7;k++){const n=wi*7+k;const open=ALL||n<=di;const cls=['door',S.done[n]?'done':'',open?'open':'lock',n===di&&!S.done[n]?'today':''].join(' ');h+=`<div class="${cls}" data-d="${n}">${n}</div>`}
  h+='</div>'});
 app.innerHTML=h;
 app.querySelectorAll('.door').forEach(d=>d.onclick=()=>{const n=+d.dataset.d;if(ALL||n<=dayIndex())openDay(n);else{const k=n-dayIndex();toast('Откроется через '+k+' '+(k==1?'день':k<5?'дня':'дней'))}});
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;S.mins[t]=S.mins[t]||[];S.mins[t][i]=!S.mins[t][i];save();b.classList.toggle('on');if(S.mins[t].filter(Boolean).length===S.goals.filter(g=>g.min).length)toast('Все минимумы ✓')})}

function openDay(n){const d=G.days[n-1],w=G.weeks[weekOf(n)];$('#nav').classList.add('hide');
 S.mo=S.mo||{};S.it=S.it||{};S.wins=S.wins||{};S.sl=S.sl||{};const mo=S.mo[n]||[],wn=S.wins[n]||['','',''];
 const iam=S.iam?esc(S.iam):'Я та, кто… (впиши во вкладке «Цели»)';
 app.innerHTML=`<button class="back" id="bk">← все двери</button>
 <div class="cap">Неделя ${w.n} · ${w.t}</div><div class="dn">${String(n).padStart(2,'0')}</div><h2>${d.t}</h2>
 <div class="card"><div class="k" style="color:var(--fux)">Утро · стать · 3 минуты${S.anchor?` · после: ${esc(S.anchor)}`:""}</div>
  ${[['Тело','5-4-3-2-1 — встала. Дыхание 4·4·8 шесть раз или 30 прыжков. 2 минуты дневного света на улице или у окна. Телефон — после утра.'],['Любовь и благодарность','1 минута: рука на сердце, дыши в сердце. Скажи: «Я любимый ребёнок Бога. Всё, давай, показывай любовь — я готова принимать». Поблагодари за главную цель так, будто она уже сбылась.'],['Зеркало','Посмотри себе в глаза, скажи фразу и «Какая же я охуенная» — и дай себе пять: '+iam]].map((x,i)=>`<div class="check sm ${mo[i]?'on':''}" data-mo="${i}"><i></i><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}
  <div class="lbl">Если сегодня… то я…</div><input type="text" id="it" placeholder="Если захочу отложить — 5-4-3-2-1 и первые 2 минуты" value="${esc(S.it[n])}"></div>
 <div class="card in"><div class="k">Внутри · 10–15 минут</div><p>${d.in}</p><textarea id="ans" placeholder="${esc(d.q)}">${esc(S.ans[n])}</textarea></div>
 ${d.goals?`<button class="btn ghost" id="tog">Открыть «Цели»</button>`:''}
 <div class="card out"><div class="k">В материи · 5 минут · до обеда</div><p>${d.out}</p></div>
 <div class="check ${S.out[n]?'on':''}" id="oc"><i></i>Ход сделан — и я это отпраздновала</div>
 <div class="card"><div class="k" style="color:var(--gold)">Вечер · 3 победы дня</div><p class="muted" style="margin-bottom:6px">Смотри назад, а не на разрыв до цели. Даже крошечные. Одна — про изобилие, которое ты сегодня заметила.</p>
  ${[0,1,2].map(i=>`<input type="text" data-w="${i}" placeholder="Победа ${i+1}" value="${esc(wn[i])}" style="margin:4px 0">`).join('')}
  <div class="check sm ${(S.ch||{})[n]?'on':''}" id="ch"><i></i><div><b>«Измени!»</b><small>Сегодня я ловила старую себя и возвращалась в новую.</small></div></div>
  <div class="check sm ${S.sl[n]?'on':''}" id="sl" style="margin-bottom:0"><i></i><div><b>Засыпаю в кадре</b><small>Последняя мысль дня — сцена, где всё уже сбылось.</small></div></div></div>
 <button class="btn" id="dn">${S.done[n]?'Дверь закрыта ✓':'Готово — закрыть дверь'}</button>
 ${S.done[n]?'':`<button class="btn ghost" id="mn" style="margin-top:10px">Нет сил — минимальный день</button><p class="muted" style="text-align:center;margin-top:6px">Минимум: 6 вдохов 4·4·8 и одна победа. Засчитывается. Ты остаёшься в игре.</p>`}`;
 scrollTo(0,0);
 const keep=()=>{S.ans[n]=$('#ans').value;S.it[n]=$('#it').value;S.wins[n]=[...app.querySelectorAll('[data-w]')].map(e=>e.value);save()};
 app.querySelectorAll('input,textarea').forEach(e=>e.oninput=keep);
 app.querySelectorAll('[data-mo]').forEach(e=>e.onclick=()=>{const i=+e.dataset.mo;S.mo[n]=S.mo[n]||[];S.mo[n][i]=!S.mo[n][i];save();e.classList.toggle('on')});
 $('#ch').onclick=()=>{S.ch=S.ch||{};S.ch[n]=!S.ch[n];save();$('#ch').classList.toggle('on')};
 $('#sl').onclick=()=>{S.sl[n]=!S.sl[n];save();$('#sl').classList.toggle('on')};
 $('#oc').onclick=()=>{S.out[n]=!S.out[n];save();$('#oc').classList.toggle('on');if(S.out[n]){confetti();toast('Да! Я это сделала')}};
 $('#bk').onclick=()=>{keep();render()};
 if($('#mn'))$('#mn').onclick=()=>{keep();const w=(S.wins[n]||[]).filter(Boolean);if(!w.length){toast('Впиши одну победу');$('[data-w="0"]').focus();return}S.done[n]=todayISO();S.minDay=S.minDay||{};S.minDay[n]=1;w.forEach(t=>S.bank.unshift({d:n,t}));save();confetti();toast('Минимум засчитан. Ты в игре');setTimeout(render,900)};
 if(d.goals)$('#tog').onclick=()=>{keep();setTab('goals')};
 $('#dn').onclick=()=>{keep();if(!S.done[n]){S.done[n]=todayISO();(S.wins[n]||[]).filter(Boolean).forEach(t=>S.bank.unshift({d:n,t}));save();confetti();toast(n===28?'Ты прошла игру!':d.week?'Неделя закрыта!':'День '+n+' ✓')}setTimeout(render,900)}}

function goalsScreen(){let h=`<div class="cap">Одна цель на сферу · обязательная</div><h1 style="margin:6px 0 4px">Цели месяца</h1>
 <p class="muted">В материи — то, что можно посчитать или сфотографировать. Внутри — кем я становлюсь. 4 шага по неделям и минимум на 2–5 минут в день.</p><div class="g"><h3>Моя фраза</h3><input type="text" id="iam" placeholder="Я та, кто… (в настоящем времени)" value="${esc(S.iam)}"><p class="muted" style="margin-top:6px">Говоришь вслух каждое утро. Привычки держатся на том, кем ты себя считаешь. Повторение каждый день переписывает подсознание.</p></div>`;
 G.spheres.forEach((s,i)=>{const g=S.goals[i];h+=`<div class="g"><h3>${s}<span>${g.p||0}%</span></h3>
  <input type="text" data-f="mat" data-i="${i}" placeholder="В материи: результат к дню 28" value="${esc(g.mat)}">
  <input type="text" data-f="inn" data-i="${i}" placeholder="Внутри: кем я становлюсь" value="${esc(g.inn)}">
  ${frameBlock(i)}
  <div class="lbl">Шаги по неделям</div>${[0,1,2,3].map(k=>`<div class="st"><b class="${g.sd[k]?'on':''}" data-s="${i}-${k}">${k+1}</b><input type="text" data-step="${i}-${k}" placeholder="Неделя ${k+1}" value="${esc(g.steps[k])}"></div>`).join('')}
  <div class="lbl">Минимум в день</div><input type="text" data-f="min" data-i="${i}" placeholder="2–5 минут, каждый день" value="${esc(g.min)}">
  <div class="lbl">Прогресс</div><input type="range" min="0" max="100" step="5" value="${g.p||0}" data-p="${i}"></div>`});
 app.innerHTML=h;
 $('#iam').oninput=e=>{S.iam=e.target.value;save()};
 app.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{S.goals[+e.dataset.i][e.dataset.f]=e.value;save()});
 app.querySelectorAll('[data-step]').forEach(e=>e.oninput=()=>{const[i,k]=e.dataset.step.split('-').map(Number);S.goals[i].steps[k]=e.value;save()});
 app.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{const[i,k]=e.dataset.s.split('-').map(Number);S.goals[i].sd[k]=!S.goals[i].sd[k];save();e.classList.toggle('on');if(S.goals[i].sd[k])confetti()});
 app.querySelectorAll('[data-p]').forEach(e=>e.oninput=()=>{const i=+e.dataset.p;S.goals[i].p=+e.value;save();e.closest('.g').querySelector('h3 span').textContent=e.value+'%'});
 bindFrames()}


// ---------- кадр цели (ИИ) ----------
const STYLES={'Кино':'cinematic film still, 35mm, soft natural light, shallow depth of field','Old money':'quiet luxury, old money aesthetic, warm muted tones, elegant and timeless','Глянец':'high-end fashion magazine editorial, polished lighting','Тёплый вечер':'golden hour, warm cozy light, candid moment'};
S.frames=S.frames||{};
let sampler=null;try{window.claude&&window.claude.use&&window.claude.use('sample').then(x=>{sampler=x;document.querySelectorAll('.ai-up').forEach(b=>b.hidden=!x)}).catch(()=>{})}catch(e){}
function buildPrompt(desc,style,mat){return `Edit image 1 and keep it a real photograph. Keep the exact face, identity, age, skin tone and features of the woman from image 1 — she must be instantly recognizable. Photorealistic scene: ${desc||mat}. Her goal is already achieved and she feels it: calm, confident, joyful. Style: ${STYLES[style]||STYLES['Кино']}. Natural skin texture, realistic hands, believable details. Format: vertical 4:5.
Negative: no text, no logos, no extra fingers, no plastic skin, no cartoon, no face change, no distortion.`}
function frameBlock(i){const f=S.frames[i]||{};const g=S.goals[i];
 return `<div class="fr"><div class="lbl" style="margin-top:12px">Кадр цели · фото для карты</div>
 ${f.img?`<img class="frimg" src="${f.img}" alt="Кадр цели ${esc(G.spheres[i])}">`:''}
 <textarea data-fd="${i}" placeholder="Опиши сцену, где цель уже сбылась: где ты, что на тебе, что вокруг, что чувствуешь" style="min-height:80px">${esc(f.desc)}</textarea>
 <div class="mins">${Object.keys(STYLES).map(k=>`<button class="chip ${(f.style||'Кино')===k?'on':''}" data-fs="${i}" data-v="${k}">${k}</button>`).join('')}</div>
 <div class="row" style="margin-top:10px"><button class="btn ghost" data-fp="${i}">Собрать промпт</button><button class="btn ghost ai-up" data-fa="${i}" ${sampler?'':'hidden'}>Усилить с Claude</button></div>
 <div class="pr ${f.prompt?'':'hide'}" id="pr${i}"><pre>${esc(f.prompt)}</pre><button class="btn" data-fc="${i}">Скопировать промпт</button>
 <p class="muted" style="margin-top:8px">1. Открой Gemini, ChatGPT или Syntx.<br>2. Прикрепи своё селфи при дневном свете — это фото 1.<br>3. Вставь промпт. Готовый кадр загрузи сюда.</p></div>
 <label class="btn ghost up">${f.img?'Заменить кадр':'Загрузить готовый кадр'}<input type="file" accept="image/*" data-fu="${i}" hidden></label></div>`}
function resize(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=720,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
function bindFrames(){const F=i=>S.frames[i]=S.frames[i]||{};
 app.querySelectorAll('[data-fd]').forEach(e=>e.oninput=()=>{F(+e.dataset.fd).desc=e.value;save()});
 app.querySelectorAll('[data-fs]').forEach(e=>e.onclick=()=>{F(+e.dataset.fs).style=e.dataset.v;save();e.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===e))});
 const show=i=>{const b=$('#pr'+i);b.classList.remove('hide');b.querySelector('pre').textContent=S.frames[i].prompt};
 app.querySelectorAll('[data-fp]').forEach(e=>e.onclick=()=>{const i=+e.dataset.fp,f=F(i);if(!f.desc&&!S.goals[i].mat){toast('Опиши сцену');return}f.prompt=buildPrompt(f.desc,f.style,S.goals[i].mat);save();show(i)});
 app.querySelectorAll('[data-fa]').forEach(e=>e.onclick=async()=>{const i=+e.dataset.fa,f=F(i);if(!sampler||(!f.desc&&!S.goals[i].mat)){toast('Опиши сцену');return}e.disabled=true;e.textContent='Claude пишет…';
  try{const r=await sampler(`Ты — арт-директор фотосессий. Напиши ОДИН промпт на английском для генерации фотореалистичного кадра в Gemini/ChatGPT по селфи пользователя (image 1). Сохрани лицо и личность женщины с image 1. Сцена (описание пользователя, по-русски): "${f.desc||S.goals[i].mat}". Цель: "${S.goals[i].mat}". Стиль: ${STYLES[f.style||'Кино']}. Цель уже сбылась — передай чувство. Добавь формат vertical 4:5 и строку Negative. Верни только промпт, без пояснений.`,{modelTier:'quick'});f.prompt=(r.text||'').trim()||buildPrompt(f.desc,f.style,S.goals[i].mat)}catch(err){f.prompt=buildPrompt(f.desc,f.style,S.goals[i].mat)}
  save();show(i);e.disabled=false;e.textContent='Усилить с Claude'});
 app.querySelectorAll('[data-fc]').forEach(e=>e.onclick=()=>{const t=S.frames[+e.dataset.fc].prompt;try{navigator.clipboard.writeText(t).then(()=>toast('Скопировано'),()=>sel(e))}catch(x){sel(e)}});
 function sel(e){const pre=e.parentNode.querySelector('pre');const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Выделено — скопируй')}
 app.querySelectorAll('[data-fu]').forEach(e=>e.onchange=()=>{const i=+e.dataset.fu;if(!e.files[0])return;resize(e.files[0],url=>{F(i).img=url;save();confetti();goalsScreen()})})}
function mapBlock(){const fr=G.spheres.map((s,i)=>S.frames[i]&&S.frames[i].img?{s,img:S.frames[i].img}:null).filter(Boolean);
 if(!fr.length)return '';return `<div class="card"><div class="k" style="color:var(--fux)">Моя карта</div><div class="map">${fr.map(f=>`<figure><img src="${f.img}" alt="${esc(f.s)}"><figcaption>${esc(f.s)}</figcaption></figure>`).join('')}</div></div>`}

function bankScreen(){let h=`<div class="cap">Что появилось в материи</div><h1 style="margin:6px 0 4px">Копилка</h1>
 <p class="muted">Деньги, вещи, сделанное, новые люди, закрытое. Всё, что можно потрогать.</p>
 <div class="row" style="margin:14px 0"><input type="text" id="nb" placeholder="Что появилось?"><button class="btn" id="ab" style="width:auto;padding:12px 18px">+</button></div>`;
 h+=S.bank.length?S.bank.map((b,i)=>`<div class="item"><em>день ${b.d||'—'}</em><div>${esc(b.t)}</div></div>`).join(''):'<p class="muted">Пока пусто. Первое доказательство появится скоро.</p>';
 app.innerHTML=h;
 $('#ab').onclick=()=>{const v=$('#nb').value.trim();if(!v)return;S.bank.unshift({d:Math.max(1,Math.min(dayIndex(),28)),t:v});save();confetti();render()}}

function render(){if(!S.start)return startScreen();$('#nav').classList.remove('hide');
 if(tab==='goals')goalsScreen();else if(tab==='bank')bankScreen();else gameScreen()}
render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
