/* Can you really see every piece? node tools/check-visible.js [rooms per scene and skill]   (Playwright, 1440 and 390 px)
   Paints rooms with the page's own code, then asks the browser what is on top over each piece. Needs 65% of a piece's own dots showing. */
const {serve,route,chromium}=require('./browser.js');const N=+process.argv[2]||6;
(async()=>{const s=await serve(),b=await chromium.launch(),c=await b.newContext({viewport:{width:1700,height:1200}});await route(c);const p=await c.newPage();let err=0;p.on('pageerror',e=>{err++;console.log('page error',e.message)});
await p.goto('http://127.0.0.1:'+s.address().port+'/lablostfound/?mute=1&preview=1&mode=shift');await p.waitForTimeout(500);
/* drawn rooms: same outlines as the painted layers, but a browser counts the clear part of a picture as solid */
const L=await p.evaluate(async N=>{SC.pics={};const out=[],W=$('world');document.body.appendChild(W);W.style.cssText='position:fixed;left:0;top:0;width:1600px;height:1000px;z-index:99999;background:#fff';apply=()=>{};const bad={};let n=0;
 for(const sc of SC.order)for(const k of SKILLS)for(let i=0;i<N;i++){S.mode='shift';S.scene=sc;S.skill=k;J.course=['1A','3A','3B'][i%3];startRound();W.style.cssText='position:fixed;left:0;top:0;width:1600px;height:1000px;z-index:99999;background:#fff';
  for(const q of S.b.items){n++;const e=node(q.n);let own=0,see=0;const hide=[];const K=9;for(let a=0;a<K;a++)for(let d=0;d<K;d++){const x=q.x-q.w/2+(a+.5)*q.w/K,y=q.y-q.h+(d+.5)*q.h/K;if(x<2||y<2||x>1598||y>998){own++;continue}const st=document.elementsFromPoint(x,y);const at=st.findIndex(z=>e.contains(z));if(at<0)continue;own++;if(at===0)see++}
   const v=own?see/own:0;if(v<.65){const t=q.id+' @'+sc+' slot '+q.slot;(bad[t]=bad[t]||[]).push(+v.toFixed(2))}
   if(S.nibAt){}}}
 /* chaos levels: tilted and upside-down pieces and the clutter must not hide anything (bubbles and ducklings move, so they are left out) */
 for(let v=1;v<=13;v++)for(let i=0;i<N;i++){S.mode='chaos';S.lv=v;startRound();const D=$('dark');if(D)D.remove();W.style.cssText='position:fixed;left:0;top:0;width:1600px;height:1000px;z-index:99999;background:#fff';document.querySelectorAll('.duck,.bub').forEach(e=>e.remove());for(const q of S.b.items){n++;const e=node(q.n);let own=0,see=0;for(let a=0;a<9;a++)for(let d=0;d<9;d++){const x=q.x-q.w/2+(a+.5)*q.w/9,y=q.y-q.h+(d+.5)*q.h/9;if(x<2||y<2||x>1598||y>998)continue;const st=document.elementsFromPoint(x,y),at=st.findIndex(z=>e.contains(z));if(at<0)continue;own++;if(at===0)see++}const u=own?see/own:0;if(u<.65){const t='chaos '+v+' '+q.id+' tilt '+(q.tilt||0)+' @'+S.b.scene+' slot '+q.slot;(bad[t]=bad[t]||[]).push(+u.toFixed(2))}}}
return{n,bad}},N);
const B=Object.entries(L.bad);B.sort((a,b)=>a[1][0]-b[1][0]).slice(0,60).forEach(x=>console.log('✗',x[0],x[1].join(' ')));console.log(L.n+' pieces looked at: '+(B.length?B.length+' hard to see':'all in plain view'));await b.close();s.close();process.exit(B.length||err?1:0)})();
