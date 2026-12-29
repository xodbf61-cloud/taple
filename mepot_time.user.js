// ==UserScript==
// @name         메팟 남은 보스 시간
// @namespace    mepot-time
// @version      1.2
// @updateURL    https://raw.githubusercontent.com/xodbf61-cloud/taple/main/mepot_time.user.js
// @downloadURL  https://raw.githubusercontent.com/xodbf61-cloud/taple/main/mepot_time.user.js
// @description  메팟에서 보스를 체크할 때마다 남은 보스 시간을 바로 보여준다 (메팟 기록은 읽기만 함)
// @match        https://me-pot.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==
(()=>{
'use strict';
if(document.getElementById('mp-time'))return;
const PAGE='https://claude.ai/artifact/C43gDCbooGqKEYdciWkWEW';
// 직업, 파티 인원(메팟 파티에 없을 때), 배율(2026-12-29, 윈브·나워·스커는 보석, 호영은 선추)
const D={
"쌀포풍":{"j":"섀도어","p":{"세렌":3,"대적자":3,"카링":3,"림보":3,"칼로스":2,"벨로나":2},"r":{"흉성H":35.3,"대적자H":48.4,"발드릭스N":48.1,"카링H":50.8,"세렌E":53.0,"검은마법사E":63.8,"림보N":67.0,"칼로스C":80.3,"벨로나N":93.0,"카링N":149.1,"흉성N":159.9,"스우E":191.2,"대적자N":308.3,"칼로스N":391.1,"벨로나Z":501.8,"카링Z":589.7,"세렌H":734.4,"진힐라H":2671.6,"듄켈H":3054.7,"더스크C":3218.8,"가엔슬C":2660.1,"윌H":3823.9,"루시드H":1828.9,"데미안H":7350.4,"스우H":9816.8}},
"윙포풍":{"j":"윈브","p":{"세렌":3,"림보":3,"벨로나":2},"r":{"세렌E":40.8,"림보N":48.5,"칼로스C":58.0,"벨로나N":70.8,"카링N":107.4,"흉성N":121.9,"스우E":133.2,"대적자N":234.4,"칼로스N":293.7,"벨로나Z":377.3,"카링Z":450.0,"세렌H":571.2,"대적자Z":689.0,"칼로스Z":873.5,"진힐라H":1968.3,"듄켈H":2250.5,"더스크C":2371.5,"가엔슬C":1959.9,"윌H":2817.3,"루시드H":1368.1,"데미안H":5415.4,"스우H":7232.6}},
"박쥐포풍":{"j":"나워","p":{"세렌":3,"림보":3,"벨로나":2},"r":{"세렌E":43.8,"림보N":51.1,"칼로스C":60.4,"벨로나N":75.6,"카링N":113.0,"흉성N":130.8,"스우E":142.5,"대적자N":250.7,"칼로스N":311.1,"벨로나Z":402.4,"카링Z":480.6,"세렌H":609.1,"대적자Z":735.1,"칼로스Z":922.9,"진힐라H":2100.6,"듄켈H":2401.7,"더스크C":2530.8,"가엔슬C":2091.5,"윌H":3006.5,"루시드H":1449.9,"데미안H":5779.2,"스우H":7718.5}},
"토끼포풍":{"j":"렌","p":{"세렌":3,"림보":3,"벨로나":2},"r":{"카링H":36.6,"세렌E":42.4,"림보N":47.8,"칼로스C":56.7,"벨로나N":72.0,"카링N":107.3,"흉성N":124.6,"스우E":134.7,"대적자N":242.0,"칼로스N":297.2,"벨로나Z":390.5,"카링Z":465.0,"세렌H":590.5,"대적자Z":709.8,"진힐라H":2109.3,"듄켈H":2411.8,"더스크C":2541.3,"가엔슬C":2100.2,"윌H":3019.1,"루시드H":1457.6,"데미안H":5803.3,"스우H":7750.6}},
"상어포풍":{"j":"스커","p":{},"r":{"카링N":44.5,"흉성N":52.1,"스우E":55.0,"대적자N":99.6,"칼로스N":123.9,"벨로나Z":159.4,"카링Z":189.7,"세렌H":239.3,"대적자Z":288.7,"칼로스Z":370.7,"세렌N":570.7,"진힐라H":855.7,"듄켈H":978.4,"더스크C":1030.9,"가엔슬C":852.0,"윌H":1224.7,"루시드H":593.2,"데미안H":2354.2,"스우H":3144.2}},
"활포풍":{"j":"보마","p":{"스우":2,"흉성":2},"r":{"벨로나N":37.8,"카링N":60.3,"흉성N":70.8,"스우E":74.4,"대적자N":135.1,"칼로스N":169.6,"벨로나Z":218.9,"카링Z":256.7,"세렌H":318.3,"대적자Z":399.8,"칼로스Z":507.9,"세렌N":759.7,"진힐라H":1134.4,"듄켈H":1297.0,"더스크C":1366.7,"가엔슬C":1129.5,"윌H":1623.6,"루시드H":788.5,"데미안H":3120.9,"스우H":4168.2}},
"우치포풍":{"j":"호영","p":{},"r":{"카링N":36.1,"흉성N":42.1,"스우E":45.6,"힐데E":54.8,"대적자N":80.7,"칼로스N":100.5,"힐데H":114.8,"벨로나Z":129.0,"카링Z":152.9,"세렌H":190.3,"대적자Z":233.7,"칼로스Z":294.5,"세렌N":451.9,"힐데N":593.5,"진힐라H":718.6,"듄켈H":821.7,"더스크C":865.8,"가엔슬C":698.4,"윌H":1028.6,"루시드H":492.5,"데미안H":1977.2,"스우H":2640.6}}
};
const CH=['쌀포풍','윙포풍','박쥐포풍','상어포풍','활포풍','토끼포풍','우치포풍'];
const B=['스우','데미안','루시드','윌','더스크','진힐라','듄켈','가엔슬','세렌','칼로스','대적자','카링','흉성','벨로나','림보','힐데','발드릭스','유피테르','검은마법사'];
const NM={스우E:'익스우',스우H:'하스우',세렌E:'익세',세렌H:'하세',칼로스C:'카칼',칼로스N:'노칼',칼로스Z:'이지칼',대적자H:'하대',대적자N:'노대적자',카링H:'하카링',카링N:'노카링',흉성N:'노흉',흉성H:'하흉',벨로나N:'노벨',림보N:'노림',림보H:'하림',힐데H:'하드 힐데',발드릭스N:'노발드'};
const nm=(b,d)=>NM[b+d]||({E:'익스 ',N:'노말 ',Z:'이지'}[d]||'')+b;
const hm=m=>{m=Math.round(m);const h=Math.floor(m/60);return h?h+'시간'+(m%60?' '+m%60+'분':''):m+'분'};
const read=()=>JSON.parse(localStorage.getItem('bsd.v4'));
const find=(s,n)=>{const c=(s.chars||[]).find(c=>c.name===n)||{};return {id:c.id,x:((s.wsum.b||[]).find(b=>b.n===n||(c.alias&&b.n===c.alias))||{}).x||[]}};
// 인원: 메팟 파티에 있으면 그 인원, 벨로나는 묶음 파티여도 2인
const size=(s,id,n,b)=>{if(b!=='벨로나')for(const p of s.bundles||[])if((p.items||[]).some(i=>i.c===id&&i.b===b))return 1+(p.members||[]).length+(+p.open||0);return D[n].p[b]||1};
const calc=()=>{const s=read();let sum=0,cnt=0;const out=[];
  for(const n of CH){const c=find(s,n),L=[];let t=0;
    for(const [b,d,,done] of c.x){if(done)continue;const k=size(s,c.id,n,b),r=D[n].r[b+d],m=r?(k>1?2400:2200)/(r*k):null;t+=m||0;cnt++;L.push({t:nm(b,d),k,m})}
    L.sort((p,q)=>(q.m??99)-(p.m??99));sum+=t;if(c.x.length)out.push({j:D[n].j,t,L})}
  return {sum,cnt,out}};
const code=()=>{const s=read();return 'mp-'+s.wsum.k.slice(2).replace(/-/g,'')+'-'+CH.map(n=>{const t=Array(B.length).fill('0');
  for(const x of find(s,n).x){const i=B.indexOf(x[0]),d='EHCNZ'.indexOf(x[1]);if(i>=0&&d>=0)t[i]=(d+1+(x[3]?5:0)).toString(11)}return t.join('')}).join('-')};
const mk=(t,css,x)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(x!=null)e.textContent=x;return e};
const box=mk('div','position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;max-width:min(460px,calc(100vw - 24px));font:13px/1.45 sans-serif;color:#f1f0ee');box.id='mp-time';
const pan=mk('div','max-height:62vh;overflow:auto;margin-bottom:6px;padding:4px 12px 8px;border:1px solid #3a3d48;border-radius:10px;background:#1f2128;box-shadow:0 4px 16px #0008');
const btn=mk('button','min-height:36px;padding:0 14px;border:1px solid #3a3d48;border-radius:18px;background:#1f2128;color:#f1f0ee;font:700 13px sans-serif;cursor:pointer;box-shadow:0 2px 8px #0006');btn.type='button';
let open=false;try{open=localStorage.getItem('mp-time-open')==='1'}catch(e){}
box.append(pan,btn);document.body.append(box);
const draw=()=>{let r;pan.hidden=!open;btn.setAttribute('aria-expanded',open);
  try{r=calc()}catch(e){btn.textContent='남은 시간을 못 읽었어요';pan.hidden=true;return}
  btn.textContent=r.cnt?'남은 시간 '+hm(r.sum)+' · '+r.cnt+'개':'이번 주 보스 끝';
  if(!open)return;pan.textContent='';
  for(const c of r.out){if(!c.L.length)continue;const w=mk('div','padding:6px 0;border-bottom:1px solid #31343e');w.append(mk('b','margin-right:8px',c.j+' '+hm(c.t)));
    for(const x of c.L)w.append(mk('span','display:inline-block;margin-right:9px;color:#c9c8d0',x.t+(x.k>1?' '+x.k+'인':'')+' '+(x.m==null?'?':x.m.toFixed(1))));pan.append(w)}
  const cp=mk('button','margin-top:8px;padding:6px 0;border:0;background:none;color:#a09fa8;font:12px sans-serif;text-decoration:underline;cursor:pointer','남은 보스 시간 페이지로 옮기기');cp.type='button';
  cp.onclick=()=>{const t=mk('textarea','position:fixed;top:0;opacity:0');t.value=code();t.readOnly=true;document.body.append(t);t.select();t.setSelectionRange(0,t.value.length);document.execCommand('copy');t.remove();cp.textContent='복사했어요. 열린 화면에 붙여넣으세요';window.open(PAGE,'_blank')};
  pan.append(cp)};
btn.onclick=()=>{open=!open;try{localStorage.setItem('mp-time-open',open?'1':'0')}catch(e){}draw()};
// 메팟 기록이 바뀌면 바로 다시 계산
let was='';const look=()=>{const s=localStorage.getItem('bsd.v4')||'';if(s!==was){was=s;draw()}};
look();setInterval(look,700);
})();
