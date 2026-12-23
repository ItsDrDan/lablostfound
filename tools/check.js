/* Lab Lost & Found! checks (no browser): node tools/check.js [boards per scene, course and skill]
   Every clue must have a findable piece, no second piece that also fits, and text for every wrong tap. */
const path=require('path'),R=path.join(__dirname,'..');const P=require(R+'/gear.js'),A=require(R+'/art.js'),S=require(R+'/scenes.js');
const N=+process.argv[2]||60;let bad=0,boards=0,taps=0;const seen={},fail=m=>{if(++bad<40)console.log('✗ '+m)};
for(const id in P.G){const g=P.G[id];if(!A.item(id,{}))fail('no picture: '+id);for(const k of['name','look','fact'])if(!g[k])fail(id+' has no '+k);if(g.look.toLowerCase().includes(g.name.toLowerCase()))fail(id+': the hint gives away the name');g.uses.forEach(u=>[].concat(u[1]||[],u[2]||[]).forEach(x=>P.G[x]||fail(id+' names unknown piece '+x)))}
for(const z in P.HAZ)if(!A.item(z,{}))fail('no picture: '+z);
P.PAIRS.forEach(p=>{if(!P.G[p[0]]||!P.G[p[1]]||p.length<5)fail('look-alike pair '+p.slice(0,2))});
for(const course of['1A','3A'])for(const type of Object.keys(P.TYPES)){const all=P.bank(type,course);seen[course+type]=new Set();
 for(const sc of S.order)for(let n=0;n<N;n++){const seed=[course,type,sc,n].join(),r=P.rng(seed);let ks=P.shuf(all,r);
  const scene=S.all[sc];if(type==='haz')ks=P.hazMix(ks,4+n%3,scene);ks=P.expand(ks,r);
  const cl=P.pickClues(ks,type==='kit'||type==='haz'?1:6,scene);if(!cl.length){fail(seed+' no clues');continue}
  const b=P.board({scene,clues:cl,course,seed:r(),fill:36});if(!b){fail(seed+' no board');continue}boards++;
  if(cl.length<(type==='kit'||type==='haz'?1:/waste|read/.test(type)?5:6))fail(seed+' only '+cl.length+' clues');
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
console.log(`${boards} rooms, ${taps} wrong taps checked: ${bad?bad+' problems':'all good'}`);process.exit(bad?1:0);
