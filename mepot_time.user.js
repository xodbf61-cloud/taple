// ==UserScript==
// @name         메팟 남은 보스 시간
// @namespace    mepot-time
// @version      1.1
// @updateURL    https://raw.githubusercontent.com/xodbf61-cloud/taple/main/mepot_time.user.js
// @downloadURL  https://raw.githubusercontent.com/xodbf61-cloud/taple/main/mepot_time.user.js
// @description  메팟에 체크한 보스를 남은 보스 시간 페이지로 복사해 넘긴다 (메팟 기록은 읽기만 함)
// @match        https://me-pot.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==
(()=>{
'use strict';
const PAGE='https://claude.ai/artifact/C43gDCbooGqKEYdciWkWEW';
const CH=['쌀포풍','윙포풍','박쥐포풍','상어포풍','활포풍','토끼포풍','우치포풍'];
const B=['스우','데미안','루시드','윌','더스크','진힐라','듄켈','가엔슬','세렌','칼로스','대적자','카링','흉성','벨로나','림보','힐데','발드릭스','유피테르','검은마법사'];
const code=()=>{
  const s=JSON.parse(localStorage.getItem('bsd.v4')),w=s.wsum;
  return 'mp-'+w.k.slice(2).replace(/-/g,'')+'-'+CH.map(n=>{
    const a=((s.chars||[]).find(c=>c.name===n)||{}).alias,r=w.b.find(c=>c.n===n||(a&&c.n===a)),t=Array(B.length).fill('0');
    if(r)for(const x of r.x){const i=B.indexOf(x[0]),d='EHCNZ'.indexOf(x[1]);if(i>=0&&d>=0)t[i]=(d+1+(x[3]?5:0)).toString(11)}
    return t.join('');
  }).join('-');
};
const b=document.createElement('button');
b.type='button';b.id='mp-time';b.textContent='남은 보스 시간';
b.style.cssText='position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9999;min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#a92a14;color:#fff;font:600 15px sans-serif;box-shadow:0 2px 8px #0006;cursor:pointer';
b.onclick=()=>{
  let c;try{c=code()}catch(e){b.textContent='메팟 기록을 못 읽었어요';setTimeout(()=>{b.textContent='남은 보스 시간'},2500);return}
  const t=document.createElement('textarea');t.value=c;t.readOnly=true;t.style.cssText='position:fixed;top:0;opacity:0';document.body.append(t);t.select();t.setSelectionRange(0,c.length);document.execCommand('copy');t.remove();
  b.textContent='복사했어요. 열린 화면에 붙여넣기';setTimeout(()=>{b.textContent='남은 보스 시간'},4000);
  window.open(PAGE,'_blank');
};
document.body.append(b);
})();
