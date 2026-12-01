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
 <div class="how"><div><b>1.</b> Завтрашнюю дверь не открыть заранее — это сюрприз.</div><div><b>2.</b> 15 минут внутри + 5 минут в материи.</div><div><b>3.</b> Пропустила — не догоняешь. Просто открываешь сегодняшнюю.</div><div><b>4.</b> На день 5 ставишь по одной цели на каждую сферу жизни.</div></div>
 <div><div class="lbl">Дата старта</div><input type="date" id="sd" value="${todayISO()}"></div>
 <button class="btn" id="go">Начать игру</button></div>`;
 $('#go').onclick=()=>{S.start=$('#sd').value||todayISO();save();confetti();render()}}

function gameScreen(){const di=dayIndex(),done=Object.keys(S.done).length;
 const pct=Math.round(done/28*100);const t=todayISO();const m=S.mins[t]||[];
 const goalsSet=S.goals.some(g=>g.mat);
 let h=`<div class="hero"><div><div class="cap">${di<1?'Старт '+S.start.split('-').reverse().join('.'):di>28?'Игра пройдена':'Неделя '+(weekOf(Math.min(di,28))+1)+' · '+G.weeks[weekOf(Math.min(di,28))].t}</div><div class="big">${String(Math.max(0,Math.min(di,28))).padStart(2,'0')}<small>/28</small></div></div><div class="muted" style="text-align:right">открыто ${done}<br>из 28</div></div>
 <div class="bar"><i style="width:${pct}%"></i></div>`;
 if(goalsSet&&di>=1&&di<=28){h+=`<div class="card"><div class="k" style="color:var(--gold)">Минимумы сегодня · в материи</div><div class="mins">${G.spheres.map((s,i)=>S.goals[i].min?`<button class="chip ${m[i]?'on':''}" data-m="${i}">${s}</button>`:'').join('')}</div></div>`}
 G.weeks.forEach((w,wi)=>{h+=`<div class="wk"><b>${w.n} · ${w.t}</b><span>${w.s}</span></div><div class="grid">`;
  for(let k=1;k<=7;k++){const n=wi*7+k;const open=ALL||n<=di;const cls=['door',S.done[n]?'done':'',open?'open':'lock',n===di&&!S.done[n]?'today':''].join(' ');h+=`<div class="${cls}" data-d="${n}">${n}</div>`}
  h+='</div>'});
 app.innerHTML=h;
 app.querySelectorAll('.door').forEach(d=>d.onclick=()=>{const n=+d.dataset.d;if(ALL||n<=dayIndex())openDay(n);else{const k=n-dayIndex();toast('Откроется через '+k+' '+(k==1?'день':k<5?'дня':'дней'))}});
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;S.mins[t]=S.mins[t]||[];S.mins[t][i]=!S.mins[t][i];save();b.classList.toggle('on');if(S.mins[t].filter(Boolean).length===S.goals.filter(g=>g.min).length)toast('Все минимумы ✓')})}

function openDay(n){const d=G.days[n-1],w=G.weeks[weekOf(n)];$('#nav').classList.add('hide');
 app.innerHTML=`<button class="back" id="bk">← все двери</button>
 <div class="cap">Неделя ${w.n} · ${w.t}</div><div class="dn">${String(n).padStart(2,'0')}</div><h2>${d.t}</h2>
 <div class="card in"><div class="k">Внутри · 15 минут</div><p>${d.in}</p><textarea id="ans" placeholder="${esc(d.q)}">${esc(S.ans[n])}</textarea></div>
 ${d.goals?`<button class="btn ghost" id="tog">Открыть «Цели»</button>`:''}
 <div class="card out"><div class="k">В материи · 5 минут</div><p>${d.out}</p></div>
 <div class="check ${S.out[n]?'on':''}" id="oc"><i></i>Ход в материи сделан</div>
 <div class="lbl">Доказательство дня</div><input type="text" id="ev" placeholder="Что сегодня изменилось, даже мелочь" value="${esc(S.ev[n])}">
 <div style="height:16px"></div>
 <button class="btn" id="dn">${S.done[n]?'Дверь закрыта ✓':'Готово — закрыть дверь'}</button>`;
 scrollTo(0,0);
 const keep=()=>{S.ans[n]=$('#ans').value;S.ev[n]=$('#ev').value;save()};
 $('#ans').oninput=keep;$('#ev').oninput=keep;
 $('#oc').onclick=()=>{S.out[n]=!S.out[n];save();$('#oc').classList.toggle('on')};
 $('#bk').onclick=()=>{keep();render()};
 if(d.goals)$('#tog').onclick=()=>{keep();setTab('goals')};
 $('#dn').onclick=()=>{keep();if(!S.done[n]){S.done[n]=todayISO();if(S.ev[n])S.bank.unshift({d:n,t:S.ev[n]});save();confetti();toast(n===28?'Ты прошла игру!':d.week?'Неделя закрыта!':'День '+n+' ✓')}setTimeout(render,900)}}

function goalsScreen(){let h=`<div class="cap">Одна цель на сферу · обязательная</div><h1 style="margin:6px 0 4px">Цели месяца</h1>
 <p class="muted">В материи — то, что можно посчитать или сфотографировать. Внутри — кем я становлюсь. 4 шага по неделям и минимум на 2–5 минут в день.</p>`;
 G.spheres.forEach((s,i)=>{const g=S.goals[i];h+=`<div class="g"><h3>${s}<span>${g.p||0}%</span></h3>
  <input type="text" data-f="mat" data-i="${i}" placeholder="В материи: результат к дню 28" value="${esc(g.mat)}">
  <input type="text" data-f="inn" data-i="${i}" placeholder="Внутри: кем я становлюсь" value="${esc(g.inn)}">
  <div class="lbl">Шаги по неделям</div>${[0,1,2,3].map(k=>`<div class="st"><b class="${g.sd[k]?'on':''}" data-s="${i}-${k}">${k+1}</b><input type="text" data-step="${i}-${k}" placeholder="Неделя ${k+1}" value="${esc(g.steps[k])}"></div>`).join('')}
  <div class="lbl">Минимум в день</div><input type="text" data-f="min" data-i="${i}" placeholder="2–5 минут, каждый день" value="${esc(g.min)}">
  <div class="lbl">Прогресс</div><input type="range" min="0" max="100" step="5" value="${g.p||0}" data-p="${i}"></div>`});
 app.innerHTML=h;
 app.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{S.goals[+e.dataset.i][e.dataset.f]=e.value;save()});
 app.querySelectorAll('[data-step]').forEach(e=>e.oninput=()=>{const[i,k]=e.dataset.step.split('-').map(Number);S.goals[i].steps[k]=e.value;save()});
 app.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{const[i,k]=e.dataset.s.split('-').map(Number);S.goals[i].sd[k]=!S.goals[i].sd[k];save();e.classList.toggle('on');if(S.goals[i].sd[k])confetti()});
 app.querySelectorAll('[data-p]').forEach(e=>e.oninput=()=>{const i=+e.dataset.p;S.goals[i].p=+e.value;save();e.closest('.g').querySelector('h3 span').textContent=e.value+'%'})}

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
