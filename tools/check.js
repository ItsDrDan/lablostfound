/* Lab Lost & Found! checks (no browser): node tools/check.js [boards per scene, course and skill]
   Every clue must have a findable piece, no second piece that also fits, and text for every wrong tap. */
const path=require('path'),R=path.join(__dirname,'..');const P=require(R+'/gear.js'),A=require(R+'/art.js'),S=require(R+'/scenes.js'),L=require(R+'/labs.js'),L3=require(R+'/labs3b.js'),U=require(R+'/setups.js');
const N=+process.argv[2]||60;let bad=0,boards=0,taps=0;const seen={},fail=m=>{if(++bad<40)console.log('✗ '+m)};
for(const id in P.G){const g=P.G[id];if(!A.item(id,{}))fail('no picture: '+id);for(const k of['name','look','fact'])if(!g[k])fail(id+' has no '+k);if(g.look.toLowerCase().includes(g.name.toLowerCase()))fail(id+': the hint gives away the name');g.uses.forEach(u=>[].concat(u[1]||[],u[2]||[]).forEach(x=>P.G[x]||fail(id+' names unknown piece '+x)))}
for(const z in P.HAZ)if(!A.item(z,{}))fail('no picture: '+z);
P.PAIRS.forEach(p=>{if(!P.G[p[0]]||!P.G[p[1]]||(!p.lab&&p.length<5))fail('look-alike pair '+p.slice(0,2))});
for(const course of['1A','3A','3B'])for(const type of Object.keys(P.TYPES)){if(type==='lab'||type==='fault')continue;const all=P.bank(type,course);seen[course+type]=new Set();
 for(const sc of S.order)for(let n=0;n<N;n++){const seed=[course,type,sc,n].join(),r=P.rng(seed);let ks=P.shuf(all,r);
  const scene=S.all[sc];if(type==='haz')ks=P.hazMix(ks,4+n%3,scene);ks=P.expand(ks,r);
  const cl=P.pickClues(ks,type==='kit'||type==='haz'?1:6,scene);if(!cl.length){fail(seed+' no clues');continue}
  const b=P.board({scene,clues:cl,course,seed:r(),fill:36});if(!b){fail(seed+' no board');continue}boards++;
  if(cl.length<(type==='kit'||type==='haz'?1:type==='waste'&&course==='3A'?3:/waste|read/.test(type)?5:6))fail(seed+' only '+cl.length+' clues');
  const slots=b.items.map(q=>q.slot);if(new Set(slots).size!==slots.length)fail(seed+' two pieces in one place');
  b.items.forEach(q=>{const s=scene.slots[q.slot];if(q.w>s.w+1||q.h>s.h+1)fail(seed+' '+q.id+' too big for its place')});
  /* readings: one copy fits, all copies differ by at least half a small line, and the numbers add up */
  if(type==='read')cl.forEach(c=>{const t=c.rd,same=b.items.map(q=>P.readOf(q.id)).filter(q=>q&&q.inst===t.inst).map(q=>q.n);if(same.length<3)fail(seed+' '+c.key+' has only '+same.length+' copies');same.forEach((v,i)=>same.forEach((w,j)=>{if(i<j&&Math.abs(v-w)<5)fail(seed+' '+c.key+' copies too close: '+v+' '+w)}));if(t.st&&t.st+t.ch!==t.n)fail(seed+' bad sum');if(t.n<t.R.lo||t.n>t.R.hi)fail(seed+' out of range');if(b.items.some(q=>q.id===t.R.base||(q.lay&&P.readOf(q.id))))fail(seed+' plain copy in the room');[c.text,c.say,c.tip].forEach(x=>{if(!x||/undefined|NaN|null/.test(x))fail(seed+' text: '+x)});if(!A.closeUp(t.inst,t.n,{mark:1}).includes('</svg>'))fail('no close-up')});
  cl.forEach(c=>{if(type==='haz')c.ok.forEach(o=>seen[course+type].add('haz|'+o));else seen[course+type].add(c.key);
   const hit=P.hits(b,c);if(hit.length<(c.n||1))fail(seed+' '+c.key+': '+hit.length+' correct pieces');if((type==='haz'||type==='kit')&&hit.length!==c.ok.length)fail(seed+' '+c.key+': counts '+hit.length);
   (c.avoid||[]).forEach(a=>{if(b.items.some(q=>q.id===a))fail(seed+' '+c.key+': '+a+' would also fit')});
   if(type!=='haz'&&b.items.some(q=>P.HAZ[q.id]))fail(seed+' hazard in a normal room');
   b.items.forEach(q=>{if(c.ok.includes(q.id))return;const w=P.wrong(q.id,c);taps++;if(!w||w.length<20||/undefined|null/.test(w))fail(seed+' '+c.key+' wrong tap on '+q.id+': '+w)})})}
 all.forEach(k=>{if(!seen[course+type].has(k)){const c=P.clue(k);const ok=S.order.some(sc=>{const cl=P.pickClues([k],1,S.all[sc]);return cl.length&&P.board({scene:S.all[sc],clues:cl,course,seed:1,fill:30})});if(!ok)fail(course+' '+k+' can never appear')}});
 console.log(course,type.padEnd(6),String(all.length).padStart(4),'clues')}
/* lab sets: every slip must be able to come up, with one right answer */
for(const course of['3A','1A','3B'])for(const l of L.LABS[course]){const mine=l.gear.map(g=>g[0]),pool=P.ids(course).concat(mine),all=L.labKeys(course,l.id,a=>a),got=new Set();
 for(const sc of S.order)for(let n=0;n<N;n++){const seed=['lab',course,l.id,sc,n].join(),r=P.rng(seed),scene=S.all[sc],cl=P.pickClues(L.labKeys(course,l.id,a=>P.shuf(a,r)),8,scene);if(cl.length<6)fail(seed+' only '+cl.length+' slips');const b=P.board({scene,clues:cl,course,seed:r(),fill:28,pool});if(!b){fail(seed+' no board');continue}boards++;
  cl.forEach(c=>{got.add(c.key);if(!P.hits(b,c).length)fail(seed+' '+c.key+' has no piece');(c.avoid||[]).forEach(a=>{if(b.items.some(q=>q.id===a))fail(seed+' '+c.key+': '+a+' would also fit')});b.items.forEach(q=>{if(c.ok.includes(q.id))return;const w=P.wrong(q.id,c);taps++;if(!w||w.length<20||/undefined|null/.test(w))fail(seed+' '+c.key+' wrong tap on '+q.id+': '+w)})})}
 all.forEach(k=>{if(!got.has(k))fail(k+' never came up')});if(l.build&&!U.X[l.build])fail(l.id+' build '+l.build);console.log(course,'lab',l.id.padEnd(5),String(all.length).padStart(3),'slips')}
/* chaos levels: 1 to 40 all make a full room */
for(let v=1;v<=40;v++){const c=L.chaos(v);for(const sc of S.order)for(let n=0;n<4;n++){const r=P.rng('chaos'+v+sc+n),scene=S.all[sc],ks=c.haz?P.hazMix(P.shuf(P.bank('haz','1A'),r),c.haz,scene):P.shuf([].concat(...c.types.map(t=>P.bank(t,'1A'))),r),cl=P.pickClues(P.expand(ks,r),c.haz?1:c.n,scene),b=cl.length&&P.board({scene,clues:cl,course:'1A',seed:r(),fill:c.fill});if(!b||(!c.haz&&cl.length<c.n))fail('chaos '+v+' '+sc);else boards++}}
/* setups: pictures, mistakes and build steps */
let ft=0;for(const id of U.ids){const x=U.X[id];for(const f of ['ok'].concat(Object.keys(x.faults||{}))){const q=U.items(id,f);if(q.length<4)fail(id+' '+f+' has few parts');q.forEach(i=>{const d=P.def(i.id);if(!d||!d.name||!d.look||i.svg==null||/NaN|undefined/.test(i.svg+d.name+d.look))fail(id+' '+f+' '+i.id)})}
 if(!x.steps)continue;const all=x.steps.concat(x.decoys||[]);all.forEach(s=>{if(s[0][0]!=='!'&&!P.G[s[0]])fail(id+' step picture '+s[0]);if(!s[1]||!(s[3]||s[2]))fail(id+' step text '+s[1])});x.steps.forEach((s,i)=>{if(!(s[5]>=1)||(i&&s[5]<x.steps[i-1][5]))fail(id+' step order '+s[1]);if(s[5]>1&&!s[4])fail(id+' no "not yet" reason: '+s[1])})}
P.bank('fault').forEach(k=>{const c=P.clue(k),p=k.split('|'),q=U.items(p[1],p[2]);ft++;if(q.filter(i=>c.ok.includes(i.id)).length!==c.ok.length||!c.ok.length)fail(k+' mistake is not in the picture');q.forEach(i=>{if(!c.ok.includes(i.id)){const w=P.wrong(i.id,c);if(!w||/undefined|null/.test(w))fail(k+' wrong tap '+i.id)}})});console.log(ft,'mistake pictures,',U.builds().length,'builds');
for(const c of ['3A','1A','3B']){const w=P.bank('waste',c),n=new Set(w.map(k=>P.clue(k).id)).size;console.log(c,'waste:',w.length,'slips,',n,'containers');if(w.length<12||n!==(c==='3A'?3:5))fail('waste list for '+c)}
/* waste stays with its class: CHEM 3A never sees the two organic containers; and every other wording of a lab slip asks for the same piece */
for(const k of P.bank('waste','3A').concat(P.bank('name','3A'),P.bank('use','3A'),P.bank('twin','3A'),P.bank('lab','3A')))if(P.clue(k).ok.concat(P.clue(k).avoid).some(i=>i==='wHal'||i==='wNon'))fail('organic waste in CHEM 3A: '+k);
{const SCN=require('../scenes.js');for(const k of P.bank('waste','3A').concat(P.bank('use','3A').slice(0,40)))for(const s of SCN.order){const cl=P.pickClues([k],1,SCN.all[s]);if(!cl.length)continue;const b=P.board({scene:SCN.all[s],clues:cl,course:'3A',seed:k+s,fill:40});if(b&&b.items.some(q=>q.id==='wHal'||q.id==='wNon'))fail('organic container in a CHEM 3A room: '+k)}}
{const LB=require('../labs.js');require('../labs3b.js');let w=0;for(const c of ['3A','1A','3B'])for(const k of P.bank('lab',c)){const b=P.clue(k);for(const v of LB.words(c,k)){const q=P.clue(v);w++;if(!q||!q.text||!q.say||q.ok.join()!==b.ok.join())fail('lab wording '+v)}}console.log(w,'lab wordings')}
/* every "gather the pieces" set must fit in at least one room, or the game quietly shows other slips instead */
{const SCN=require('../scenes.js');for(const k of P.KITS){const n=SCN.order.filter(s=>{for(let i=0;i<12;i++){const cl=P.pickClues(['kit|'+k.id],1,SCN.all[s]);if(cl.length&&P.board({scene:SCN.all[s],clues:cl,course:(k.c||'3A').slice(0,2),seed:'kit'+i,fill:26}))return true}return false});if(!n.length)fail('kit '+k.id+' fits in no room')}}
console.log(`${boards} rooms, ${taps} wrong taps checked: ${bad?bad+' problems':'all good'}`);process.exit(bad?1:0);
