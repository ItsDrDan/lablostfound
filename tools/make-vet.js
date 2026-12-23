#!/usr/bin/env node
/* Builds vet.html (Dr. Dan's vetting checklist): every mode, room and clue with its answer and a link that opens it. Run: node tools/make-vet.js */
const fs=require('fs'),path=require('path'),P=require('../gear.js'),S=require('../scenes.js'),L=require('../labs.js'),L3=require('../labs3b.js'),U=require('../setups.js');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');let n=0;
const item=(q,key,label,note)=>{n++;return `<li><label><input type="checkbox" data-k="${esc(key)}"><span><a href="./?mute=1&amp;preview=1&amp;${esc(q)}" target="_blank" rel="noopener">${esc(label)}</a>${note?`<small>${note}</small>`:''}</span></label></li>`};
const sec=(h,items,open)=>`<details${open?' open':''}><summary>${esc(h)} <i>(${items.length})</i></summary><ol>${items.join('')}</ol></details>`;
const M={school:['🎓 Gear School','8 lessons: read the cards, find them by name, then by job.'],shift:['🔎 Stockroom Shift','9 skills in 4 rooms, up to 3 stars each.'],daily:['📅 Daily Scene','Same 8 slips for everyone in the course today.'],check:['📝 Skill Check','2 rooms, 12 slips, one tap each, no hints.'],labs:['🧪 Lab Day','One set per experiment.'],build:['🔧 Build It','Find the pieces, then put them together in order.'],safety:['🦺 Lab Safety','Emergencies, hazard hunt, what’s wrong here?, waste.'],chaos:['🌪️ Chaos Shift','10 levels, then endless random ones.'],class:['📽️ Class Hunt','Teams on the projector. Nothing is saved.'],rush:['⏱️ Rush Hour','Optional 2-minute clock.']};
const body=[],cx=x=>x&&x.c?x.c.split(' ')[0]:'1A',ALL=['1A','3A','3B'],uni=f=>[...new Set(ALL.flatMap(f))],at=(t,k)=>ALL.find(c=>P.bank(t,c).includes(k));
body.push(sec('Modes',['3A','1A','3B'].flatMap(c=>Object.keys(M).map(m=>item(`course=${c}&mode=${m}`,'m-'+c+m,`${M[m][0]} (CHEM ${c})`,M[m][1]))),1));
for(const c of['1A','3B'])body.push(sec('Lessons, CHEM '+c,P.FAMS.map((f,i)=>item(`course=${c}&mode=school&lesson=${i+1}`,'l-'+(c==='1A'?'':c)+f[0],`${i+1}. ${f[1]}`,P.ids(c).filter(x=>P.G[x].fam===f[0]).map(x=>esc(P.G[x].name)).join(' · '))),1));
body.push(sec('Rooms',S.order.map(s=>item(`course=1A&skill=mix&scene=${s}`,'r-'+s,S.all[s].name,esc(S.all[s].blurb))),1));
body.push('<h2>New in version 1.3: CHEM 3B</h2>');
const nm=i=>esc(P.def(i).name);
for(const c of['3B','3A','1A'])for(const l of(c==='3A'&&body.push('<h2>Lab sets, setups and safety</h2>'),L.LABS[c]))body.push(sec(`🧪 CHEM ${c} · ${l.id==='fire'?'':l.id+' '}${l.name}`,[item(`course=${c}&lab=${l.id}`,'lab-'+c+l.id,'Open this lab set',esc(l.k)+(l.ppe.length?' <b>Wear:</b> '+l.ppe.map(nm).join(', '):''))].concat(L.labKeys(c,l.id,a=>a).map(k=>{const q=P.clue(k);return item(`course=${c}&lab=${l.id}`,k,q.text,'<b>'+q.ok.map(nm).join(', ')+'</b> · '+q.say)}))));
body.push(sec('🧐 What’s wrong here?',P.bank('fault').map(k=>{const q=P.clue(k);return item(`course=${cx(U.X[k.split('|')[1]])}&try=${encodeURIComponent(k)}`,k,U.X[k.split('|')[1]].name+': '+q.title,esc(q.say))}),1));
body.push(sec('🔧 Build It',U.builds().map(b=>item(`course=${cx(U.X[b])}&setup=${b}`,'b-'+b,U.X[b].name,'<b>Order:</b> '+U.X[b].steps.map((s,i)=>(i+1)+'. '+esc(s[1])).join(' · ')+(U.X[b].decoys?'<br><b>Traps:</b> '+U.X[b].decoys.map(d=>esc(d[1])).join(' · '):''))),1));
body.push(sec('🌪️ Chaos levels',L.CHAOS.map((c,i)=>item('course=1A&level='+(i+1),'c-'+i,`Level ${i+1}: ${c.name}`,esc(c.say))),1));
body.push('<h2>Every clue and its answer</h2><p class="lead">Tap one to see it in a room.</p>');
for(const t of Object.keys(P.TYPES)){if(/^(shape|name|lab|fault)$/.test(t))continue;body.push(sec(P.TYPES[t].icon+' '+P.TYPES[t].label,uni(c=>P.bank(t,c)).map(k=>{const c=P.clue(k),d=P.def(c.ok[0]);if(t==='read')return item(`course=1A&try=${encodeURIComponent(k)}`,k,P.CASES[k.split('|')[1]][1],'Example: '+esc(c.text)+'<br><b>'+esc(d.name)+'</b> · '+c.say+'<br>Hint: '+esc(c.tip)+'<br>Wrong copies: '+c.bring.map(b=>P.wrong(b,c)).join(' ')+'<br><i>The numbers are new every time.</i>');return t==='haz'?item(`course=1A&try=${encodeURIComponent(k)}`,k,d.name,'What to do: '+d.fix):item(`course=${at(t,k)}&try=${encodeURIComponent(k)}`,k,c.text,'<b>'+c.ok.map(i=>esc(P.def(i).name)).join(', ')+'</b>'+(c.say?' · '+c.say:t==='twin'?' · '+esc(P.PAIRS[c.pair][2]):''))})))}
body.push(sec('📜 Names and facts',uni(c=>P.ids(c)).map(i=>item('course='+cx(P.G[i])+'&try='+encodeURIComponent('name|'+i),'name|'+i,P.G[i].name+(P.G[i].c?' (CHEM '+P.G[i].c.replace(' ',' and ')+' only)':''),esc(P.G[i].fact)+'<br>Hint: '+esc(P.G[i].look)+'.'))));
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Lab Lost &amp; Found! · vetting checklist</title><style>
html{touch-action:manipulation}body{font:16px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#1f2a33;background:#f6f8fb;margin:0;padding:16px}main{max-width:860px;margin:auto}
h1{font-size:22px;margin:0 0 4px}h2{font-size:18px;margin:18px 0 0}p.lead{margin:0 0 12px;color:#4c5a65}details,section{background:#fff;border:1px solid #dde4ec;border-radius:14px;padding:6px 14px;margin:10px 0}summary{font-weight:800;font-size:17px;min-height:44px;display:flex;align-items:center;gap:6px;cursor:pointer}summary i{font-weight:400;color:#5b6873}
ol{list-style:none;margin:0;padding:0}li{border-top:1px solid #eef2f6}label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer}
input{width:22px;height:22px;flex:none;margin-top:2px}a{font-weight:700;color:#3b4bc4}small{display:block;color:#5b6873;font-size:14px}li.done a{color:#3f7a4b}
.bar{position:sticky;top:0;background:#f6f8fb;padding:8px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.bar b{font-size:18px}button{min-height:44px;border-radius:10px;border:2px solid #cfd8e2;background:#fff;font-weight:700;padding:6px 12px;cursor:pointer}
textarea{width:100%;box-sizing:border-box;min-height:120px;font:inherit;border:2px solid #cfd8e2;border-radius:10px;padding:8px}
</style></head><body><main><h1>🔬 Lab Lost &amp; Found! · vetting checklist</h1>
<p class="lead">Every mode, lesson, room and clue, with its answer and a link straight to it. Tick each one when it looks right. Ticks and notes stay in this browser only. Links open muted in a new tab.</p>
<div class="bar"><b id="cnt"></b><button type="button" id="clr">Clear ticks</button><a href="ready.html?example=1">🧪 Lab Readiness report</a><a href="./">← Back to the game</a></div>
${body.join('\n')}
<section><h2>Notes</h2><textarea id="notes" aria-label="Notes" placeholder="Anything to change: piece, clue, wording…"></textarea></section></main>
<script>const K='itsdrdan-lablostfound-vet';let s={};try{s=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const bx=[...document.querySelectorAll('input[data-k]')],nt=document.getElementById('notes'),save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}},up=()=>{bx.forEach(b=>b.closest('li').classList.toggle('done',b.checked));document.getElementById('cnt').textContent=bx.filter(b=>b.checked).length+' of '+bx.length+' checked'};
bx.forEach(b=>{b.checked=!!s[b.dataset.k];b.onchange=()=>{s[b.dataset.k]=b.checked;save();up()}});nt.value=s.notes||'';nt.oninput=()=>{s.notes=nt.value;save()};
document.getElementById('clr').onclick=()=>{const t=s.notes;s={};if(t)s.notes=t;save();bx.forEach(b=>b.checked=false);up()};up();</script></body></html>
`;fs.writeFileSync(path.join(__dirname,'../vet.html'),html);console.log('vet.html:',n,'links');
