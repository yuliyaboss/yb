// Игра · 30 дней — сборка PDF (A5). Запуск: node igra.js
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'),path=require('path');const D=__dirname;
const T=require('./tasks.js');
const L=n=>Array.from({length:n},()=>'<i class="ln"></i>').join('');
let pn=0;
const page=(inner,cls='')=>`<section class="pg ${cls}">${inner}</section>`;

const cover=page(`<div class="cap">Игра · 15 минут в день</div><div class="big">30<span>дней</span></div><div class="grad"></div>
<p class="cl">Каждый день одно задание. Через месяц оглянись — и не узнай свою жизнь.</p>
<div class="sign"><div><i></i>старт</div><div><i></i>финиш</div></div>`,'dark');

const rules=page(`<div class="cap">Как играть</div><h2>Правила</h2>
<ol class="rl">
<li><b>Одно задание в день.</b> Не заглядывай вперёд: завтрашнее — сюрприз.</li>
<li><b>15 минут.</b> Таймер. Не идеально, а сделано.</li>
<li><b>Не бью себя.</b> Пропустила — не догоняю, делаю сегодняшнее.</li>
<li><b>Вечером — одна строка.</b> «Доказательство дня»: что сегодня изменилось, даже мелочь.</li>
<li><b>Честно.</b> Пишу как есть, а не как красиво.</li>
</ol>
<h3>Путь</h3>
<div class="path"><div><em>0</em><b>Точка «до»</b></div>${T.weeks.map((w,i)=>`<div><em>${i+1}</em><b>${w.t}</b><small>${w.s}</small></div>`).join('')}<div><em>30</em><b>Оглянуться</b></div></div>`);

const day0=page(`<div class="cap">День 0 · старт</div><h2>${T.day0.t}</h2>
<ol class="st">${T.day0.d.map(x=>`<li>${x}</li>`).join('')}</ol><p class="why">${T.day0.w}</p>
<table class="mt"><tr><th>Замер</th><th>День 0</th></tr>${T.metrics.map(m=>`<tr><td>${m}</td><td></td></tr>`).join('')}</table>
<h3>Как я живу сейчас</h3><div class="ans"></div>`);

const weekPage=(w,i)=>page(`<div class="cap">${w.n}</div><div class="wk">${i+1}</div><h1>${w.t}</h1><p class="cl">${w.s}</p>`,'dark wkp');

const field=t=>{
 if(t.two) return `<div class="tw"><span>${t.two[0]}</span><span>${t.two[1]}</span>${Array.from({length:t.l},()=>'<i class="ln"></i><i class="ln"></i>').join('')}</div>`;
 if(t.three) return `<div class="th">${t.three.map(x=>`<div><span>${x}</span>${L(3)}</div>`).join('')}</div>${L(t.l-3)}`;
 if(t.nums) return `<div class="nm">${Array.from({length:t.l},(_,i)=>`<div><em>${i+1}</em><i></i><small>дата</small><i class="s"></i></div>`).join('')}</div>`;
 return `<div class="ans"></div>`;
};
const day=(t,n,wk)=>page(`<div class="dh"><div><div class="cap">${T.weeks[wk].n} · ${T.weeks[wk].t}</div><div class="dn">${String(n).padStart(2,'0')}<small>/30</small></div></div><div class="dt">дата ____________</div></div>
<h2>${t.t}</h2><ol class="st">${t.d.map(x=>`<li>${x}</li>`).join('')}</ol><p class="why">${t.w}</p>
${t.final?`<table class="mt cmp"><tr><th>Замер</th><th>День 0</th><th>День 30</th></tr>${T.metrics.map(m=>`<tr><td>${m}</td><td></td><td></td></tr>`).join('')}</table><h3>Что изменилось · я оглянулась</h3><div class="ans"></div>`:field(t)+(t.two||t.three||t.nums?'<div class="ans"></div>':'')}
<div class="ev"><div class="f"><span>Доказательство дня</span><i></i></div><div class="cks"><b><i class="bx"></i>Сделала</b><b><i class="bx"></i>Не била себя</b><b><i class="bx"></i>Кайф был</b></div></div>`,'dp');

let body=cover+rules+day0;
T.days.forEach((t,i)=>{const wk=i<7?0:i<14?1:i<21?2:3;if([0,7,14,21].includes(i))body+=weekPage(T.weeks[wk],wk);body+=day(t,i+1,wk);});

const css=`@page{size:148mm 210mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#14081F;--fux:#FF2D95;--vio:#7B2CFF;--mute:#8f8698;--line:#e2dbe7;--soft:#FFF4FA}
body{font-family:Manrope;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:148mm;height:210mm;padding:10mm 11mm 8mm;display:flex;flex-direction:column;page-break-after:always;position:relative;overflow:hidden;background:#fff}
.pg:before{content:'';position:absolute;left:0;top:0;width:100%;height:1.6mm;background:linear-gradient(90deg,var(--fux),var(--vio))}
.dark{background:var(--ink);color:#fff;padding:16mm 13mm}
.cap{font-size:6pt;font-weight:800;letter-spacing:.28em;text-transform:uppercase;color:var(--fux)}
h1{font-family:Unbounded;font-size:30pt;margin:3mm 0}h2{font-family:Unbounded;font-weight:800;font-size:15pt;margin:1.5mm 0 2.5mm;line-height:1.15}
h3{font-family:Unbounded;font-size:6.6pt;letter-spacing:.12em;text-transform:uppercase;margin:3.5mm 0 1mm}
.big{font-family:Unbounded;font-weight:800;font-size:110pt;line-height:.95;margin-top:30mm}.big span{display:block;font-size:26pt;color:var(--fux)}
.grad{height:16mm;width:80mm;background:linear-gradient(90deg,var(--fux),var(--vio));margin:7mm 0}
.cl{font-family:'Playfair Display';font-style:italic;font-size:13pt;line-height:1.45;color:#e9e1ef;max-width:110mm}
.sign{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:8mm;font-size:6pt;letter-spacing:.2em;text-transform:uppercase;color:#a99cb6}.sign i{display:block;border-bottom:.3mm solid #5b4a6b;height:9mm;margin-bottom:1mm}
.wkp .wk{font-family:Unbounded;font-weight:800;font-size:120pt;color:var(--fux);line-height:1;margin-top:35mm}
.rl{list-style:none;counter-reset:r;margin-top:2mm}.rl li{counter-increment:r;font-size:9pt;line-height:1.4;padding:2mm 0 2mm 9mm;position:relative;border-bottom:.3mm solid var(--line)}
.rl li:before{content:counter(r);position:absolute;left:0;font-family:Unbounded;font-weight:800;color:var(--fux)}
.path{display:flex;flex-direction:column;gap:1.5mm}.path div{display:grid;grid-template-columns:10mm 1fr;column-gap:2mm;background:var(--soft);border-radius:2mm;padding:2mm 3mm}
.path em{grid-row:1/3;font-style:normal;font-family:Unbounded;font-weight:800;color:var(--fux);font-size:12pt}.path b{font-family:Unbounded;font-size:8pt}.path small{font-size:7pt;color:#5a4d66}
.st{list-style:none;counter-reset:s}.st li{counter-increment:s;font-size:8.8pt;line-height:1.4;padding:.8mm 0 .8mm 6mm;position:relative}
.st li:before{content:counter(s);position:absolute;left:0;top:.8mm;width:4mm;height:4mm;border-radius:50%;background:var(--fux);color:#fff;font-size:6pt;font-weight:800;display:flex;align-items:center;justify-content:center}
.why{font-family:'Playfair Display';font-style:italic;font-size:9pt;color:var(--vio);margin:2mm 0 1mm;padding-left:3mm;border-left:.8mm solid var(--vio)}
.ln{display:block;border-bottom:.3mm solid var(--line);height:7mm}
.ans{flex:1;min-height:14mm;margin-top:1mm;background:repeating-linear-gradient(to bottom,transparent 0,transparent 6.7mm,#e2dbe7 6.7mm,#e2dbe7 7mm)}
.tw{display:grid;grid-template-columns:1fr 1fr;column-gap:5mm}.tw span,.th span{font-size:5.8pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin-top:2mm}
.tw .ln{height:6.4mm}.th{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm}
.nm{display:grid;grid-template-columns:1fr 1fr;column-gap:5mm}.nm div{display:grid;grid-template-columns:4mm 1fr 7mm 10mm;align-items:end;gap:1mm;height:5.9mm}
.nm em{font-style:normal;font-size:6pt;font-weight:800;color:var(--fux)}.nm i{display:block;border-bottom:.3mm solid var(--line);height:100%}.nm small{font-size:5pt;color:var(--mute)}
.dh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.35mm solid var(--ink);padding-bottom:1.5mm;margin-bottom:1mm}
.dn{font-family:Unbounded;font-weight:800;font-size:24pt;line-height:1;background:linear-gradient(90deg,var(--fux),var(--vio));-webkit-background-clip:text;color:transparent}.dn small{font-size:8pt;-webkit-text-fill-color:var(--mute)}
.dt{font-size:6pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.ev{margin-top:auto;padding-top:2mm;border-top:.35mm solid var(--ink)}
.f{display:grid;grid-template-columns:auto 1fr;gap:2mm;align-items:end;height:7mm}.f span{font-size:6pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--fux);padding-bottom:1mm}.f i{border-bottom:.3mm solid var(--line);height:100%}
.cks{display:flex;gap:5mm;margin-top:2mm;font-size:7.4pt}.cks b{font-weight:600;display:flex;align-items:center}.bx{display:inline-block;width:3.2mm;height:3.2mm;border:.3mm solid var(--ink);border-radius:.8mm;margin-right:1.5mm}
table{width:100%;border-collapse:collapse;margin-top:2mm}th{font-size:5.8pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);text-align:left;padding:1mm 1.5mm;border-bottom:.35mm solid var(--ink)}
td{font-size:7.8pt;border-bottom:.3mm solid var(--line);padding:1.3mm 1.5mm;height:6.6mm}.mt td:nth-child(n+2){width:24mm}`;

const html=`<!doctype html><html><head><meta charset="utf-8"><title>Игра · 30 дней</title><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Manrope:wght@400;600;700;800&family=Playfair+Display:ital@1&display=swap" rel="stylesheet"><style>${css}</style></head><body>${body}</body></html>`;
(async()=>{const f=path.join(D,'igra.html');fs.writeFileSync(f,html);const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const over=await p.evaluate(()=>[...document.querySelectorAll('.pg')].map((pg,i)=>{const r=pg.getBoundingClientRect();const bt=Math.max(...[...pg.querySelectorAll('*')].map(e=>e.getBoundingClientRect().bottom));return bt>r.bottom-6?i+1:null}).filter(Boolean));
console.log('pages',await p.evaluate(()=>document.querySelectorAll('.pg').length),'overflow',over);
const out=path.join(D,'..','output');fs.mkdirSync(out,{recursive:true});
await p.pdf({path:path.join(out,'Игра · 30 дней.pdf'),width:'148mm',height:'210mm',printBackground:true,preferCSSPageSize:true});
if(process.env.SHOTS){await p.setViewportSize({width:560,height:794});const ps=await p.$$('.pg');for(const i of process.env.SHOTS.split(',').map(Number))await ps[i-1].screenshot({path:path.join(D,'..','shot-'+i+'.png')});}
await b.close();})();
