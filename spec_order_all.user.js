// ==UserScript==
// @name         전캐릭 통합 스펙업 순서
// @namespace    maplescouter-allspec
// @version      1.17.0
// @updateURL    https://raw.githubusercontent.com/xodbf61-cloud/taple/main/spec_order_all.user.js
// @downloadURL  https://raw.githubusercontent.com/xodbf61-cloud/taple/main/spec_order_all.user.js
// @description  7캐릭 스펙업 순서를 100억당 최종뎀 순으로 모아보기
// @match        https://maplescouter.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// @inject-into  page
// ==/UserScript==
(()=>{
'use strict';
if(window.top!==window.self)return;
const WIN=window.name==='so-win'||location.hash==='#allspecwin';
if(WIN)window.name='so-win';
const URL_='/ko/spec-order?name='+encodeURIComponent('쌀포풍')+'&preset=00000#allspecwin';
const MOB=/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
// 폰에서는 사이트 화면과 광고를 숨기고 이 화면만 문서처럼 보여준다 (사파리 스크롤·터치 문제 방지)
const phone=v=>{
  if(!MOB)return;
  if(!document.getElementById('so-on-css')){
    const s=document.createElement('style');s.id='so-on-css';
    s.textContent=`html.so-on,html.so-on body{overflow:auto!important;overflow-x:hidden!important;height:auto!important;max-height:none!important;position:static!important;margin:0!important;padding:0!important;width:100%!important;pointer-events:auto!important;touch-action:auto!important;background:#1a1a1a!important;transform:none!important}html.so-on body>*:not(#so-all):not(.so-on-hold){display:none!important}html.so-on #so-all{display:block!important;position:static!important;inset:auto!important;width:100%!important;max-width:none!important;min-width:0!important;height:auto!important;min-height:100vh!important;margin:0!important;padding:8px 0 90px!important;border:0!important;box-sizing:border-box!important;overflow:visible!important;background:#1a1a1a!important;opacity:1!important;transform:none!important;pointer-events:auto!important}html:not(.so-on) #so-all{display:none!important}`;
    document.head.append(s);
  }
  if(v){phone.y=scrollY;document.documentElement.classList.add('so-on');scrollTo(0,0);}
  else{document.documentElement.classList.remove('so-on');if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);scrollTo(0,phone.y||0);}
};
// 폰: 왼쪽 가장자리의 얇은 손잡이를 누르면 버튼이 5초만 보인다 (두 스크립트가 같이 씀)
const handle=()=>{
  if(document.getElementById('mp-handle'))return;
  if(!document.getElementById('mp-css')){const s=document.createElement('style');s.id='mp-css';s.textContent='html:not(.mp-show) .mp-btn{display:none!important}html.mp-show #mp-handle{display:none!important}';document.head.append(s);}
  const h=document.createElement('button');h.id='mp-handle';h.type='button';h.setAttribute('aria-label','보스 배율, 스펙업 버튼 보기');
  h.style.cssText='pointer-events:auto;position:fixed;left:0;bottom:calc(120px + env(safe-area-inset-bottom));z-index:2147483000;width:12px;height:52px;padding:0;border:0;border-radius:0 8px 8px 0;background:#ff6a00;opacity:.45';
  h.onclick=()=>{const c=document.documentElement.classList;c.add('mp-show');setTimeout(()=>c.remove('mp-show'),5000);};
  document.body.append(h);
};
const hold=f=>{
  if(!MOB){document.body.append(f);return f;}
  const h=document.createElement('div');h.className='so-on-hold';h.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
  f.style.cssText='position:absolute;left:0;top:0;width:1400px;height:1000px;border:0';h.append(f);document.body.append(h);return h;
};
// 창이 열릴 때 사이트 스타일 파일을 못 받았으면, 정상으로 열린 페이지의 스타일을 다시 붙인다
const fixCss=d=>{
  try{
    const t=document.createElement('div');t.className='flex flex-wrap';t.style.cssText='position:absolute;visibility:hidden';document.body.append(t);
    const ok=getComputedStyle(t).flexWrap==='wrap';t.remove();if(ok)return;
    d.documentElement.className.split(/\s+/).filter(Boolean).forEach(c=>document.documentElement.classList.add(c));
    if(d.documentElement.dataset.theme)document.documentElement.dataset.theme=d.documentElement.dataset.theme;
    d.querySelectorAll('link[rel="stylesheet"]').forEach(l=>{const n=document.createElement('link');n.rel='stylesheet';n.href=l.href;document.head.append(n);});
  }catch(e){}
};
const main=async()=>{
const CH=[['쌀포풍','섀도어','섀도어',0,'LUK'],['윙포풍','윈드브레이커','윈브',1.0795,'DEX'],['박쥐포풍','나이트워커','나워',1.08,'LUK'],['토끼포풍','렌','렌',0,'STR'],['상어포풍','스트라이커','스커',1.096,'STR'],['우치포풍','호영','호영',0,'LUK'],['활포풍','보우마스터','보마',0,'DEX']];
// 전체 불러오기에서 빼는 캐릭터 (이름 옆 불러오기로는 볼 수 있음)
const ALL=CH.filter(c=>c[2]!=='보마');
// 보석(블루 젬)을 실제로 끼고 있으면 사이트 값에 이미 들어 있으므로 추정 배율을 곱하지 않는다
const GEMH=Object.fromEntries(CH.map(c=>[c[0],c[3]]));
const wearsGem=eq=>(eq||[]).some(e=>String(e&&e.iconUrl||'').includes('KEMHJOJD'));
const ID='so-all';
if(location.hostname!=='maplescouter.com'){alert('환산주스탯(maplescouter.com)을 연 상태에서 눌러 주세요.');return;}
const old=document.getElementById(ID);
if(old){old.style.display=old.style.display==='none'?'flex':'none';return;}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fkey=e=>Object.keys(e).find(k=>k.startsWith('__reactFiber'));
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const HR='<hr class="border-gray-med my-2 w-full">';
const sp=(c,v)=>`<span class="text-text-${c}-low text-xs font-semibold dark:text-${c}-300">${v}</span>`;
const ln=h=>`<div class="text-xs font-medium">${h}</div>`;
const mkTip=(ch,p,map)=>{
  const s=p.item,cd=p.calcData||{},k=ch[3]||1,n=k>1?' <span style="opacity:.7;font-size:11px">(보석 추정)</span>':'';
  let h=`<div class="flex flex-col items-center"><div style="font-weight:700;color:#ff8a3d;margin-bottom:6px">${ch[2]} · ${ch[0]}</div><span class="text-xs font-medium">${esc(s[0])}</span>${HR}`;
  const lv=s[10]||(s[1]&&!String(s[0]).includes('(')?s[1]:'');
  if(lv)h+=`<span class="text-xs font-medium">${esc(lv)} 레벨</span>${HR}`;
  h+=ln('100억 당 최종뎀 '+sp('blue',(s[7]*100).toFixed(3)+'%')+' 효율');
  if(s[9]&&p.viewCard!==false){
    const q=Number(s[8]),g=q===1?cd.boss380_stat:map&&map[String(q)],ok=p.viewStat&&typeof g==='number',d=ok?Math.round((g-cd.boss380_hexaStat)*k):0;
    h+=HR+ln(`기운 ${sp('green',s[3])}개, 조각 ${sp('yellow',s[4])}개 필요`)+(ok?ln('강화 시 헥환 : '+sp('blue',Math.round(g*k))+n):'');
    h+=HR+ln('현재 강화 대비(누적)')+ln(`기운 ${sp('green',s[5])}개, 조각 ${sp('yellow',s[6])}개 필요`)+(ok?ln('헥환 '+sp('blue',(d>0?'+':'')+d)):'');
  }
  return h+'</div>';
};
const isMap=v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length>5&&Object.keys(v).slice(0,5).every(k=>/^(0\.\d+|1)$/.test(k));
const findMap=d=>{
  let t=d.querySelector('main');t=t[fkey(t)];while(t.return)t=t.return;
  const st=[t];
  while(st.length){
    const f=st.pop();let h=f.memoizedState,c=0;
    while(h&&typeof h==='object'&&c++<40){if(isMap(h.memoizedState))return h.memoizedState;h=h.next;}
    if(f.child)st.push(f.child);if(f.sibling)st.push(f.sibling);
  }
  return null;
};
const rootOf=d=>[...d.querySelectorAll('main div')].filter(e=>e.children.length>=4&&e.firstElementChild.textContent.startsWith('스펙업 순서 추천')).pop();
const readCell=c=>{
  let item=null,tip=null;
  const inEl=e=>{if(!e||tip)return;if(Array.isArray(e)){e.forEach(inEl);return;}if(e.$$typeof){if(typeof e.type==='function'&&e.props&&e.props.item&&'calcData' in e.props){tip=e;return;}inEl(e.props&&e.props.children);}};
  const walk=(f,n)=>{while(f&&n<30){const p=f.memoizedProps;if(p){if(!item&&p.item&&p.cycle)item=p.item;if(!tip&&typeof f.type!=='string')inEl(p.children);}if(item&&tip)return;walk(f.child,n+1);f=f.sibling;}};
  walk(c[fkey(c)].child,0);
  if(!item)return null;
  return {item,tp:tip?tip.props:{item},html:c.firstElementChild.outerHTML,btn:c.children.length>1?c.children[1].textContent:''};
};
const MGD=[['마이스터링','마이링'],['가디언 엔젤 링','가엔링'],['데이브레이크 펜던트','데브펜']];
const lowMgd=async ch=>{
  for(let i=0;i<10;i++){
    try{
      const o=JSON.parse(localStorage.getItem('character-store')),q=o.state?o.state.searchResult:o.searchResult;
      if(JSON.stringify(q.userApiData).includes(`"character_name":"${ch[0]}"`)){
        const out=[];
        q.userEquipData.forEach(e=>{
          const m=MGD.find(x=>e.name.includes(x[0]));if(!m)return;
          let p=0;(e.potential_option_1||[]).forEach(t=>{const v=String(t).match(/^(STR|DEX|INT|LUK|올스탯)\s*[:+ ]+\s*(\d+)%/);if(v&&(v[1]===ch[4]||v[1]==='올스탯'))p+=+v[2];});
          if(p<27)out.push([m[0],m[1],p]);
        });
        return out;
      }
    }catch(e){}
    await sleep(500);
  }
  return null;
};
const AUC_AT='12/27 01시';
// 옥션 매물. 칠흑은 스탯별(잠 30%, 에디 합 13% 이상, 가위 5 이상), 에테르넬은 아이템별(잠 33%, 장갑은 크뎀 16%, 모자는 쿨감 포함, 가위 7 이상)
// [가격(억, W는 10% 더한 값), 현재 별, 주스탯(추옵+작), 추옵 올스탯%, 공격력(작+추옵+에디), 주스탯%, 올스탯%, 설명, 부스탯, 부스탯%, 모자 쿨감, W 여부]
const AUC_C={LUK:{
"커맨더 포스 이어링":[[253,0,24,4,0,29,14,"작0/7 추24/4 에디8+5",0,0,0,1],[385,18,113,5,28,47,0,"작완 추113/5 에디14+0",36,0,0,1],[542,22,104,5,6,38,5,"작1/7 추102/5 에디8+5",39,0,0,1]],
"고통의 근원":[[308,18,0,5,0,38,5,"작0/6 추0/5 에디8+5",25,0,0,1],[660,22,71,6,33,44,0,"작완 추70/6 에디14+0",1,0,0,1],[847,22,92,5,27,36,11,"작완 추88/5 에디6+11",56,0,0,1]],
"거대한 공포":[[248,0,0,0,0,38,5,"작0/3 추0/0 에디8+5",0,0,0,1],[435,21,0,0,0,38,5,"작0/3 추0/0 에디8+5",0,0,0,1],[600,22,0,0,13,44,0,"작완 추0/0 에디14+0",0,0,0,0],[627,22,0,0,13,32,11,"작완 추0/0 에디8+5",0,0,0,1],[803,22,3,0,14,42,6,"작완 추0/0 에디12+6",1,0,0,1]],
"몽환의 벨트":[[330,0,0,0,5,38,9,"작0/4 추0/0 에디14+0",44,0,0,1],[416,0,134,5,2,47,0,"작1/4 추132/5 에디14+0",3,0,0,1]],
"루즈 컨트롤 머신 마크":[[198,0,0,0,0,44,0,"작0/6 추0/0 에디14+0",45,0,0,1],[209,0,20,4,0,44,0,"작0/6 추20/4 에디14+0",0,0,0,1],[410,22,125,0,25,41,5,"작완 추125/0 에디8+5",20,0,0,0],[473,22,79,5,27,47,0,"작완 추79/5 에디14+0",0,0,0,1]],
"마력이 깃든 안대":[[239,0,54,6,0,38,5,"작0/4 추54/6 에디8+5",25,0,0,1],[574,22,79,5,20,41,5,"작완 추79/5 에디8+5",45,0,0,1]]
},DEX:{
"커맨더 포스 이어링":[[200,0,44,3,5,38,5,"작0/7 추44/3 에디8+5",0,0,0,0],[308,0,104,6,6,47,0,"작1/7 추102/6 에디14+0",37,0,0,1],[597,22,126,0,18,35,9,"작0/7 추126/0 에디14+0",36,0,0,1],[715,22,90,6,29,47,0,"작완 추90/6 에디14+0",0,0,0,1]],
"고통의 근원":[[281,17,81,5,26,44,0,"작완 추81/5 에디14+0",20,0,0,1],[500,22,63,7,26,32,11,"작완 추63/7 에디8+5",20,0,0,0]],
"거대한 공포":[[224,0,0,0,0,38,5,"작0/3 추0/0 에디8+5",0,0,0,1],[231,0,0,0,0,29,14,"작0/3 추0/0 에디8+5",0,0,0,1],[307,14,0,0,14,47,0,"작완 추0/0 에디14+0",1,0,0,1],[418,21,0,0,0,38,5,"작0/3 추0/0 에디8+5",0,0,0,1]],
"몽환의 벨트":[[220,0,44,4,0,38,5,"작0/4 추44/4 에디8+5",30,0,0,1],[274,0,79,5,0,38,5,"작0/4 추79/5 에디8+5",24,0,0,1],[710,22,76,6,10,47,0,"작1/4 추74/6 에디14+0",2,0,0,1]],
"루즈 컨트롤 머신 마크":[[176,0,54,0,5,38,5,"작0/6 추54/0 에디8+5",20,0,0,1],[380,22,54,6,25,44,0,"작완 추54/6 에디14+0",30,0,0,0],[407,22,83,5,25,35,9,"작완 추83/5 에디14+0",0,6,0,1],[498,22,96,5,27,41,5,"작완 추90/5 에디8+5",0,0,0,1]],
"마력이 깃든 안대":[[220,0,40,0,0,38,5,"작0/4 추40/0 에디8+5",15,0,0,1],[231,10,82,5,17,38,5,"작완 추79/5 에디8+5",59,0,0,1],[470,12,100,5,0,44,5,"작0/4 추100/5 에디8+5",30,0,0,0],[473,22,51,6,17,35,9,"작완 추50/6 에디14+0",2,6,0,1],[605,22,74,5,16,47,0,"작완 추74/5 에디14+0",0,0,0,1]]
},STR:{
"커맨더 포스 이어링":[[270,0,30,0,5,44,0,"작0/7 추30/0 에디14+0",30,0,0,0],[275,0,55,0,5,44,0,"작0/7 추55/0 에디14+0",30,0,0,1],[385,18,131,4,35,44,0,"작완 추110/4 에디14+0",0,0,0,1],[479,22,36,0,0,38,5,"작0/7 추36/0 에디8+5",55,0,0,0],[517,22,96,6,29,38,5,"작완 추96/6 에디8+5",24,0,0,1],[660,22,115,6,36,41,5,"작완 추96/6 에디8+5",32,0,0,1],[902,22,87,6,54,47,0,"작완 추66/6 에디14+0",30,0,0,1]],
"고통의 근원":[[259,0,0,0,0,29,14,"작0/6 추0/0 에디8+5",61,0,0,1],[341,0,70,6,0,47,0,"작0/6 추70/6 에디14+0",25,0,0,1],[429,18,70,6,25,41,5,"작완 추70/6 에디8+5",0,0,0,1],[570,22,45,5,0,29,14,"작0/6 추45/5 에디8+5",0,0,0,0],[665,22,85,4,33,38,5,"작완 추79/4 에디8+5",8,0,0,1]],
"거대한 공포":[[244,0,0,0,0,32,11,"작0/3 추0/0 에디8+5",0,6,0,1],[247,17,0,0,0,38,5,"작0/3 추0/0 에디8+5",0,0,0,1],[330,0,1,0,13,41,5,"작완 추0/0 에디8+5",1,0,0,1],[450,17,0,0,12,38,10,"작완 추0/0 에디8+10",0,0,0,0],[627,22,0,0,12,38,5,"작완 추0/0 에디8+5",0,0,0,1],[834,22,1,0,14,41,5,"작완 추0/0 에디8+5",3,0,0,1]],
"몽환의 벨트":[[285,0,44,3,0,44,0,"작0/4 추44/3 에디14+0",0,0,0,0],[380,18,79,6,30,38,5,"작완 추79/6 에디8+5",24,0,0,0]],
"루즈 컨트롤 머신 마크":[[220,0,25,0,4,38,5,"작0/6 추25/0 에디8+5",25,0,0,1],[421,22,67,5,31,29,14,"작완 추65/5 에디8+5",1,6,0,1],[490,22,79,6,38,38,5,"작완 추79/6 에디8+5",25,0,0,1],[572,22,84,6,40,35,9,"작완 추84/6 에디14+0",0,0,0,1]],
"마력이 깃든 안대":[[264,0,50,0,0,38,5,"작0/4 추50/0 에디8+5",25,0,0,1],[330,18,66,7,16,44,0,"작완 추66/7 에디14+0",0,0,0,1],[396,18,85,6,19,47,0,"작완 추79/6 에디14+0",2,0,0,1],[470,22,30,0,0,29,14,"작0/4 추30/0 에디8+5",0,0,0,0],[524,22,75,5,5,44,0,"작0/4 추75/5 에디14+0",30,0,0,1],[627,22,80,6,21,41,5,"작완 추74/6 에디8+5",20,0,0,1]]
}};
const AUC_E={
"에테르넬 시프반다나":[[99,19,107,6,0,7,13,"작0/12 추107/6 에디7+6",0,13,2,1],[121,18,234,6,1,39,10,"작완 추114/6 에디16+0",72,0,0,1],[143,18,234,6,1,19,13,"작완 추114/6 에디9+6",0,0,2,1],[154,18,232,6,24,30,16,"작완 추121/6 에디7+6",52,0,0,1],[190,18,227,6,1,9,6,"작완 추107/6 에디9+6",0,0,3,0],[297,18,217,5,29,17,7,"작완 추107/5 에디7+7",1,0,3,1],[418,21,247,4,7,36,0,"작완 추137/4 에디16+0",37,0,2,1],[489,21,255,4,1,16,7,"작완 추135/4 에디16+0",35,0,3,1],[500,18,257,5,1,16,0,"작완 추137/5 에디16+0",42,0,4,0],[550,22,220,6,7,42,6,"작완 추100/6 에디9+6",0,0,0,1],[693,21,225,6,24,7,6,"작완 추114/6 에디7+6",44,0,4,1],[825,22,136,6,85,23,13,"작완 추118/6 에디0+13",50,0,2,1],[880,22,227,7,18,7,6,"작완 추107/7 에디7+6",0,0,4,1]],
"에테르넬 시프케이프":[[275,18,168,5,5,38,9,"작완 추107/5 에디5+9",38,0,0,1],[340,17,185,6,7,42,6,"작완 추114/6 에디9+6",45,7,0,1],[748,22,190,6,7,35,13,"작완 추118/6 에디12+3",37,0,0,1]],
"에테르넬 시프팬츠":[[275,12,175,6,1,47,0,"작완 추95/6 에디14+0",28,0,0,1],[385,19,189,6,7,33,14,"작완 추118/6 에디7+7",2,0,0,1],[581,21,192,6,10,30,17,"작완 추130/6 에디7+7",39,0,0,1],[671,22,248,0,7,33,13,"작완 추172/0 에디0+13",41,0,0,1],[792,22,216,6,7,39,10,"작완 추144/6 에디16+0",4,0,0,1]],
"에테르넬 시프슈즈":[[341,0,117,5,11,49,0,"작1/8 추114/5 에디16+0",43,0,0,1],[363,18,42,0,0,47,0,"작0/8 추42/0 에디14+0",0,0,0,1],[413,19,186,6,7,33,14,"작완 추114/6 에디7+7",43,0,0,1],[457,18,202,5,7,36,13,"작완 추130/5 에디0+13",29,0,0,1],[704,22,187,6,1,40,6,"작완 추107/6 에디7+6",0,0,0,1]],
"에테르넬 시프셔츠":[[391,15,256,0,7,49,0,"작완 추184/0 에디16+0",38,0,0,1],[484,19,202,6,7,42,7,"작완 추130/6 에디16+0",28,0,0,1],[517,18,203,6,1,30,20,"작완 추123/6 에디17+0",28,0,0,1],[715,22,166,6,12,49,0,"작완 추95/6 에디16+0",38,0,0,1],[748,22,183,6,13,40,7,"작완 추107/6 에디7+7",35,0,0,1],[770,18,148,5,50,43,6,"작완 추130/5 에디7+6",56,0,0,1]],
"에테르넬 시프글러브":[[289,18,72,6,0,7,7,"작0/8 추72/6 에디7+7",28,0,0,1],[330,12,149,6,28,9,6,"작7/8 추149/6 에디9+6",42,10,0,1],[402,18,100,5,32,23,0,"작완 추100/5 에디23+0",28,0,0,1],[525,21,130,5,34,12,3,"작완 추130/5 에디12+3",1,0,0,1],[599,21,107,7,47,16,0,"작완 추107/7 에디16+0",0,0,0,1]],
"에테르넬 시프숄더":[[237,0,0,0,0,38,9,"작0/2 추0/0 에디5+9",0,0,0,1],[351,18,5,0,7,49,0,"작완 추0/0 에디16+0",2,0,0,1],[495,18,2,0,23,40,6,"작1/2 추0/0 에디7+6",4,0,0,1],[648,22,0,0,0,33,13,"작0/2 추0/0 에디0+13",0,0,0,1],[748,22,0,0,0,32,16,"작0/2 추0/0 에디9+6",0,0,0,1]],
"에테르넬 아처햇":[[88,0,0,3,6,33,13,"작0/12 추0/3 에디0+13",0,0,0,1],[115,18,203,6,1,17,6,"작완 추83/6 에디7+6",35,0,2,1],[127,18,239,6,1,49,0,"작완 추119/6 에디16+0",0,0,0,1],[190,18,222,6,6,41,9,"작완 추102/6 에디5+9",42,0,0,0],[220,0,72,0,0,17,6,"작0/12 추72/0 에디7+6",0,0,3,1],[281,18,220,6,7,22,16,"작완 추107/6 에디9+6",35,0,2,1],[281,18,227,6,16,16,10,"작완 추107/6 에디16+0",0,0,3,1],[286,18,217,6,23,43,6,"작완 추97/6 에디7+6",49,0,0,1],[330,18,239,4,12,24,7,"작완 추126/4 에디14+7",2,0,3,1],[374,21,227,5,6,28,7,"작완 추107/5 에디18+0",35,0,2,1],[572,22,262,6,1,36,0,"작완 추142/6 에디16+0",35,0,2,1],[611,22,227,6,6,46,7,"작완 추107/6 에디7+7",0,0,0,1],[611,22,247,5,7,23,13,"작완 추137/5 에디0+13",6,0,2,1],[616,21,269,5,1,12,3,"작완 추149/5 에디12+3",0,0,4,1],[677,22,250,5,7,26,0,"작완 추137/5 에디16+0",48,0,3,1],[700,21,234,6,7,16,6,"작완 추123/6 에디16+6",38,0,4,0],[710,21,247,5,7,29,13,"작완 추137/5 에디16+6",36,0,2,1]],
"에테르넬 아처케이프":[[281,0,1,6,6,45,3,"작1/8 추0/6 에디12+3",3,0,0,1],[317,18,166,7,7,39,7,"작완 추95/7 에디13+0",36,0,0,1],[506,18,205,5,1,42,10,"작완 추125/5 에디16+0",0,0,0,1],[660,22,191,6,5,40,6,"작완 추118/6 에디7+6",38,0,0,0],[792,22,210,5,7,43,7,"작완 추137/5 에디7+7",2,0,0,1]],
"에테르넬 아처후드":[[308,18,184,4,7,37,10,"작완 추114/4 에디14+0",79,0,0,1],[330,18,178,5,12,33,14,"작완 추107/5 에디7+7",36,0,0,1],[770,22,215,6,16,23,23,"작완 추135/6 에디0+13",0,0,0,1],[880,18,190,6,7,43,13,"작완 추116/6 에디7+13",32,0,0,1]],
"에테르넬 아처팬츠":[[302,18,166,6,7,40,7,"작완 추95/6 에디7+7",0,7,0,1],[383,18,187,6,1,33,16,"작완 추107/6 에디10+6",42,0,0,1],[638,22,191,5,7,23,23,"작완 추119/5 에디0+13",0,0,0,1],[770,21,229,6,16,23,23,"작완 추149/6 에디0+13",35,0,0,1],[922,22,229,6,1,52,0,"작완 추149/6 에디16+0",42,0,0,0]],
"에테르넬 아처슈즈":[[297,0,0,0,5,47,0,"작0/8 추0/0 에디14+0",28,0,0,1],[330,0,70,0,17,40,6,"작0/8 추70/0 에디7+6",42,0,0,1],[495,18,215,5,7,40,7,"작완 추142/5 에디14+0",36,0,0,1],[750,22,199,5,7,32,16,"작완 추126/5 에디9+6",43,0,0,0]],
"에테르넬 아처글러브":[[286,18,0,0,0,7,6,"작0/8 추0/0 에디7+6",36,0,0,1],[297,18,167,0,32,9,6,"작완 추167/0 에디9+6",42,0,0,1],[374,18,107,6,47,9,6,"작완 추107/6 에디9+6",0,0,0,1],[396,18,95,6,32,10,10,"작완 추95/6 에디10+3",60,0,0,1],[780,21,123,6,34,27,0,"작완 추121/6 에디17+0",2,0,0,0]],
"에테르넬 아처숄더":[[261,0,4,0,6,37,10,"작1/2 추0/0 에디14+0",3,0,0,1],[501,20,0,0,0,42,6,"작0/2 추0/0 에디9+6",0,0,0,1],[913,22,0,0,0,45,6,"작0/2 추0/0 에디9+6",0,0,0,1]],
"에테르넬 나이트헬름":[[77,18,234,6,1,7,13,"작완 추114/6 에디7+6",0,0,2,1],[87,12,108,4,23,26,20,"작완 추90/4 에디0+13",20,0,0,1],[99,18,237,6,7,17,7,"작완 추126/6 에디7+7",62,0,2,1],[110,0,149,0,0,16,0,"작0/12 추149/0 에디16+0",35,0,3,1],[132,12,208,7,7,10,20,"작완 추95/7 에디0+13",0,0,2,1],[144,18,230,6,7,7,6,"작완 추114/6 에디7+6",61,0,3,1],[149,18,215,5,23,37,10,"작완 추95/5 에디14+0",0,0,0,1],[187,18,228,6,7,47,7,"작완 추114/6 에디14+7",2,0,0,1],[198,19,223,6,25,7,7,"작완 추121/6 에디7+7",60,0,3,1],[286,18,218,6,13,13,23,"작완 추107/6 에디0+13",3,7,2,1],[336,18,285,0,1,29,0,"작완 추165/0 에디16+0",28,0,3,1],[372,18,230,6,7,7,7,"작완 추114/6 에디7+7",36,10,4,1],[396,21,246,4,1,19,16,"작완 추126/4 에디9+6",0,0,2,1],[440,18,207,5,7,7,13,"작완 추95/5 에디7+13",35,0,4,1],[572,22,269,4,1,35,3,"작완 추149/4 에디12+3",35,0,2,1],[684,22,224,6,7,26,0,"작완 추112/6 에디16+0",29,0,3,1],[700,22,122,5,12,62,0,"작2/12 추118/5 에디23+0",39,0,0,0],[825,22,276,0,1,16,6,"작완 추156/0 에디16+6",28,0,4,1]],
"에테르넬 나이트팬츠":[[253,18,111,6,22,37,10,"작완 추95/6 에디14+0",15,0,0,1],[495,21,180,6,6,37,10,"작완 추100/6 에디14+0",0,0,0,1],[529,21,236,5,1,40,7,"작완 추156/5 에디7+7",35,0,0,1],[671,22,137,5,23,32,16,"작완 추126/5 에디9+6",9,7,0,1]],
"에테르넬 나이트슈즈":[[297,0,71,0,5,33,13,"작0/8 추71/0 에디0+13",0,0,0,1],[330,12,217,0,7,35,13,"작완 추144/0 에디9+6",81,0,0,1],[374,18,178,6,7,30,17,"작완 추107/6 에디7+7",37,0,0,1],[451,18,201,6,7,32,16,"작완 추130/6 에디9+6",3,0,0,1],[737,21,227,5,7,33,16,"작완 추156/5 에디10+6",1,0,0,1]],
"에테르넬 나이트케이프":[[299,18,187,6,1,40,6,"작완 추107/6 에디7+6",0,0,0,1],[308,18,190,5,5,33,13,"작완 추119/5 에디0+13",64,0,0,1],[341,18,234,0,13,35,13,"작완 추161/0 에디9+6",44,0,0,1],[380,18,216,5,7,30,17,"작완 추144/5 에디7+7",42,0,0,0],[704,22,192,5,1,33,13,"작완 추112/5 에디0+13",42,0,0,1],[733,22,182,7,1,40,7,"작완 추102/7 에디7+7",0,0,0,1]],
"에테르넬 나이트아머":[[370,18,164,6,1,33,14,"작완 추84/6 에디7+7",42,0,0,0],[440,19,194,6,1,35,13,"작완 추114/6 에디9+6",0,0,0,1],[473,12,214,6,7,32,16,"작완 추142/6 에디9+6",29,0,0,1],[550,21,228,0,12,40,7,"작완 추156/0 에디14+0",45,0,0,1],[718,22,188,6,7,30,17,"작완 추118/6 에디7+7",36,7,0,1]],
"에테르넬 나이트글러브":[[281,18,112,5,32,9,6,"작완 추112/5 에디9+6",42,0,0,1],[341,18,103,5,54,9,6,"작완 추102/5 에디9+6",42,0,0,1],[356,19,105,6,34,10,6,"작완 추102/6 에디10+6",44,0,0,1],[462,18,142,5,32,23,0,"작완 추142/5 에디23+0",35,0,0,1],[500,21,103,6,32,9,6,"작완 추102/6 에디9+6",0,0,0,1]],
"에테르넬 나이트숄더":[[249,0,0,0,0,33,13,"작0/2 추0/0 에디7+6",0,0,0,1],[320,12,1,0,0,43,7,"작1/2 추0/0 에디7+7",2,0,0,0],[369,0,0,0,0,29,20,"작0/2 추0/0 에디16+0",0,0,0,1],[495,21,0,0,0,43,6,"작0/2 추0/0 에디10+6",0,0,0,1],[506,0,8,0,12,40,10,"작완 추0/0 에디17+0",5,0,0,1],[913,22,2,0,21,42,6,"작1/2 추0/0 에디9+6",0,0,0,1]],
"에테르넬 파이렛햇":[[98,18,250,6,1,18,9,"작완 추130/6 에디5+9",35,0,2,1],[105,0,89,0,7,33,13,"작6/12 추35/0 에디0+13",1,0,0,1],[297,18,269,0,1,16,7,"작완 추149/0 에디16+0",0,0,3,1],[369,18,221,5,7,30,13,"작완 추107/5 에디7+13",1,0,2,1],[385,17,217,4,7,9,12,"작완 추107/4 에디9+12",4,0,4,1],[462,21,230,7,7,13,20,"작완 추119/7 에디0+13",0,0,2,1],[528,22,227,6,7,17,13,"작완 추114/6 에디7+6",2,0,2,1],[550,21,208,6,9,19,6,"작완 추102/6 에디9+6",45,0,3,1],[660,21,170,0,41,39,19,"작완 추156/0 에디0+19",73,0,0,1],[825,22,254,5,7,27,13,"작완 추142/5 에디7+13",42,0,2,1],[850,22,236,6,18,30,16,"작완 추116/6 에디7+6",0,0,0,0]],
"에테르넬 파이렛팬츠":[[250,18,181,6,12,40,7,"작완 추107/6 에디7+7",0,0,0,0],[330,18,222,4,1,32,16,"작완 추142/4 에디9+6",35,0,0,1],[567,18,167,5,22,42,10,"작완 추156/5 에디16+0",48,0,0,1],[726,22,169,6,13,35,13,"작완 추107/6 에디9+6",8,0,0,1]],
"에테르넬 파이렛케이프":[[307,0,0,4,5,39,10,"작0/8 추0/4 에디16+0",0,0,0,1],[363,18,229,0,1,49,0,"작완 추149/0 에디16+0",0,0,0,1],[594,21,213,5,7,49,0,"작완 추142/5 에디16+0",28,0,0,1],[759,22,187,5,5,39,10,"작완 추107/5 에디16+0",0,0,0,1]],
"에테르넬 파이렛슈즈":[[385,0,0,0,0,32,16,"작0/8 추0/0 에디9+6",35,0,0,1],[462,18,187,4,1,40,6,"작완 추107/4 에디7+6",0,0,0,1],[770,21,203,5,16,42,6,"작완 추123/5 에디9+6",28,0,0,1]],
"에테르넬 파이렛코트":[[375,19,186,6,7,40,7,"작완 추114/6 에디7+7",1,0,0,0],[430,18,183,6,7,50,0,"작완 추107/6 에디14+0",41,0,0,0],[847,22,204,5,7,42,6,"작완 추130/5 에디9+6",35,0,0,1]],
"에테르넬 파이렛글러브":[[275,18,84,6,37,10,6,"작완 추84/6 에디10+6",42,0,0,1],[315,18,116,5,51,14,0,"작완 추114/5 에디14+0",43,0,0,0],[484,18,144,4,32,7,14,"작완 추144/4 에디7+7",42,0,0,1],[528,21,156,0,32,16,0,"작완 추156/0 에디16+0",102,0,0,1],[599,21,137,5,34,0,13,"작완 추137/5 에디0+13",35,0,0,1]],
"에테르넬 파이렛숄더":[[253,12,3,0,6,43,6,"작1/2 추0/0 에디10+6",1,0,0,1],[605,0,8,0,27,52,0,"작완 추0/0 에디16+0",4,0,0,1],[803,22,0,0,17,33,13,"작0/2 추0/0 에디7+6",0,0,0,1]]
};
// 컴플리트 언더컨트롤: 스탯+잠재(30%는 에디 에픽 2줄, 33%는 에디 레전 2줄), 가위 5 이상
const AUC_U={
"LUK30":[[292,0,0,0,0,27,11,"작0/10 추0/0 에디6+2",0,0,0,1],[430,18,30,0,94,38,5,"작완 추0/0 에디8+5",30,0,0,0],[440,10,30,0,98,36,11,"작완 추0/0 에디6+11",30,0,0,0],[495,0,30,0,98,36,12,"작완 추0/0 에디12+6",30,0,0,1],[704,21,30,0,97,30,11,"작완 추0/0 에디0+11",30,0,0,1]],
"LUK33":[[446,0,0,0,0,41,5,"작0/10 추0/0 에디8+5",0,0,0,1],[490,18,30,0,96,41,5,"작완 추0/0 에디8+5",30,0,0,1],[495,18,30,0,98,41,5,"작완 추0/0 에디8+5",30,0,0,1],[680,18,30,0,95,45,6,"작완 추0/0 에디12+6",30,0,0,0]],
"DEX30":[[336,18,30,0,93,40,0,"작완 추0/0 에디10+0",30,0,0,1],[347,18,30,0,99,24,16,"작완 추0/0 에디0+10",30,0,0,1],[538,18,30,0,95,27,20,"작완 추0/0 에디6+11",30,0,0,1],[566,18,30,0,95,29,19,"작완 추0/0 에디8+10",30,0,0,1]],
"DEX33":[[429,0,0,0,0,41,5,"작0/10 추0/0 에디8+5",0,0,0,1],[495,18,30,0,95,41,5,"작완 추0/0 에디8+5",30,0,0,1],[576,18,30,0,95,40,9,"작완 추0/0 에디16+0",30,0,0,1],[710,18,30,0,95,45,6,"작완 추0/0 에디12+6",30,0,0,1]],
"STR30":[[319,0,0,0,0,29,9,"작0/10 추0/0 에디8+0",0,0,0,1],[406,18,30,0,94,36,6,"작완 추0/0 에디6+6",30,0,0,0],[420,18,30,0,98,38,5,"작완 추0/0 에디8+5",30,0,0,0],[484,18,30,0,109,29,14,"작완 추0/0 에디8+5",30,0,0,0],[526,18,30,0,112,38,6,"작완 추0/0 에디14+0",30,0,0,1]],
"STR33":[[464,18,30,0,96,47,0,"작완 추0/0 에디14+0",30,0,0,0],[682,18,30,0,111,38,9,"작완 추0/0 에디14+0",30,0,0,1]]
};
// 미트라의 분노 공 30% + 에디 공 21%, 가위 4 이상: [가격(억, W 포함), W 여부]
const AUC_M={'도적':[605,1],'궁수':[450,0],'전사':[485,0],'해적':[535,0]};
// 샤타 기준 강화비(억): [18>19, 19>21, 21>22]. 추천 목록에 값이 있으면 그 값을 먼저 쓴다
// 새 시세는 파일을 바꾸지 않고 이 브라우저(so-auc)에 저장한다. 열쇠: C|LUK|장비, E|장비, U|LUK30, M|도적 / 값: {at, l}
const AUC_BASE=JSON.stringify([AUC_C,AUC_E,AUC_U,AUC_M]);
let AUC_D={};
const aucOk=(k,v)=>{
  if(!v||typeof v.at!=='string'||v.at.length>20||!Array.isArray(v.l))return false;
  const p=k.split('|'),num=x=>typeof x==='number'&&isFinite(x)&&x>=0;
  if(p[0]==='M')return p.length===2&&!!AUC_M[p[1]]&&v.l.length===2&&v.l.every(num)&&v.l[0]>0;
  if(!(p[0]==='C'&&p.length===3&&AUC_C[p[1]]||p[0]==='E'&&p.length===2&&p[1].startsWith('에테르넬 ')||p[0]==='U'&&p.length===2&&AUC_U[p[1]]))return false;
  return v.l.length<=40&&v.l.every(e=>Array.isArray(e)&&e.length===12&&e.every((x,i)=>i===7?typeof x==='string'&&x.length<80:num(x))&&e[0]>0);
};
const aucSaved=()=>{try{const o=JSON.parse(localStorage.getItem('so-auc')||'{}');return Object.fromEntries(Object.entries(o).filter(([k,v])=>aucOk(k,v)));}catch(e){return {};}};
const aucLoad=()=>{
  const [c,e,u,m]=JSON.parse(AUC_BASE),put=(t,b)=>{Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,b);};
  put(AUC_C,c);put(AUC_E,e);put(AUC_U,u);put(AUC_M,m);AUC_D={};
  Object.entries(aucSaved()).forEach(([k,v])=>{const p=k.split('|');({C:()=>{AUC_C[p[1]][p[2]]=v.l;},E:()=>{AUC_E[p[1]]=v.l;},U:()=>{AUC_U[p[1]]=v.l;},M:()=>{AUC_M[p[1]]=v.l;}})[p[0]]();AUC_D[k]=v.at;});
};
const aucAt=k=>AUC_D[k]||AUC_AT;
// 붙여넣은 글에서 맞는 항목만 기존 저장값에 더한다. 넣은 개수를 돌려준다
const aucAdd=t=>{
  const i=t.indexOf('{'),j=t.lastIndexOf('}');if(i<0||j<i)throw new Error('시세 글이 아니에요');
  let o;try{o=JSON.parse(t.slice(i,j+1));}catch(e){throw new Error('글이 중간에 잘린 것 같아요. 전체를 다시 복사해 주세요');}
  const ok=Object.entries(o).filter(([k,v])=>aucOk(k,v));if(!ok.length)throw new Error('넣을 수 있는 시세가 없어요');
  localStorage.setItem('so-auc',JSON.stringify({...aucSaved(),...Object.fromEntries(ok)}));localStorage.setItem('so-auc-t',Date.now());aucLoad();
  return [ok.length,Object.keys(o).length-ok.length];
};
aucLoad();
// 깃허브에 올린 시세(auction.json)가 이 기기 것보다 새로우면 받아서 넣는다. 넣었으면 시각 글을 돌려준다
const AUC_URL='https://raw.githubusercontent.com/xodbf61-cloud/taple/main/auction.json';
const aucPull=async()=>{
  try{
    const q=await fetch(AUC_URL,{cache:'no-store',credentials:'omit'});if(!q.ok)return '';
    const o=await q.json();
    if(!(typeof o.t==='number'&&o.t>(+localStorage.getItem('so-auc-t')||0)&&o.t<Date.now()+864e5)||typeof o.at!=='string'||o.at.length>20||!o.out||typeof o.out!=='object')return '';
    const ok=Object.entries(o.out).filter(([k,v])=>aucOk(k,v));if(!ok.length)return '';
    localStorage.setItem('so-auc',JSON.stringify({...aucSaved(),...Object.fromEntries(ok)}));localStorage.setItem('so-auc-t',o.t);aucLoad();return o.at;
  }catch(e){return '';}
};
const S_CO={'커맨더 포스 이어링':[25,76.3,88.7],'고통의 근원':[31,93.5,120.5],'거대한 공포':[38.1,115.2,142.4],'몽환의 벨트':[37.4,113.3,140],'루즈 컨트롤 머신 마크':[16.5,50.3,60],'마력이 깃든 안대':[24.7,74.7,92]};
const S_ST={130:7,140:9,150:11,160:13,200:15,250:17};
const S_AT={130:[7,8,9,10,11,12,14],140:[8,9,10,11,12,13,15],150:[9,10,11,12,13,14,16],160:[10,11,12,13,14,15,17],200:[12,13,14,15,16,17,19],250:[14,15,16,17,18,19,21]};
const KEY={STR:'str',DEX:'dex',LUK:'luk',INT:'int'};
const N=v=>+v||0;
const effOf=c=>{const e=c.specEfficiency||{};return {m:N(e.mainStateff1),p:N(e.mainStatPereff1),abs:N(e.mainStatAbseff1),sub:N(e.subStateff1)+N(e.ssubStateff1),s1:Math.max(N(e.subStateff1),N(e.ssubStateff1)),sp:N(e.subStatPereff1),two:N(e.ssubStateff1)>0,a:N(e.atkeff1),al:N(e.allStatEff),ap:N(e.atkPereff1),bd:N(e.dmgeff1),cd:N(e.cridmgeff1),ig:N(e.igreff1_380)||N(e.igreff1),igm:v=>{const k=e['igreffminus'+v+'_380'];return v?(k!=null?N(k):-v*(N(e.igreff1_380)||N(e.igreff1))):0;}};};
// 보석 효과를 고정 배율 대신 그 캐릭터의 지금 효율로 계산한다. 잠재는 보석을 낀 캐릭터를 읽을 때마다 so-gem에 새로 적는다
const GEM0={bd:65,ap:30,ig:[],lk:1};
const gemOpt=()=>{try{const g=JSON.parse(localStorage.getItem('so-gem')||'null');if(g&&g.ap>=0&&g.bd>=0&&Array.isArray(g.ig))return g;}catch(e){}return GEM0;};
const gemRead=eq=>{try{const g=(eq||[]).find(e=>String(e&&e.iconUrl||'').includes('KEMHJOJD'));if(!g)return;const o={bd:0,ap:0,ig:[],lk:0};
  [...(g.potential_option_1||[]),...(g.additional_potential_option_1||[])].filter(Boolean).forEach(t=>{const m=/([+\d.]+)%/.exec(t),v=m?parseFloat(m[1]):0;if(/데미지/.test(t)&&!/크리티컬/.test(t))o.bd+=v;else if(/^공격력/.test(t))o.ap+=v;else if(/방어율 무시/.test(t))o.ig.push(v);else if(/9레벨 당 LUK \+(\d)/.test(t))o.lk+=+RegExp.$1;});
  if(o.ap||o.bd)localStorage.setItem('so-gem',JSON.stringify(o));}catch(e){}};
const gemMul=(e,main,lv)=>{const g=gemOpt(),x0=e.ig/(.038+3.8*e.ig);let x=x0;g.ig.forEach(v=>{x*=1-v/100;});
  return (1+g.bd*e.bd)*(1+g.ap*e.ap)*(1-3.8*x)/(1-3.8*x0)*(1+(10+(main==='LUK'?g.lk*Math.floor((+lv||285)/9):0))*e.m+10*e.sub+3*e.a);};
const starGain=(e,lv,a,b)=>{
  lv=Math.floor(lv/10)*10;if(!S_ST[lv]||b>22)return null;
  let g=0;for(let i=a+1;i<=b;i++)g+=i<=15?(i<=5?2:3)*(e.m+e.sub):S_ST[lv]*(e.m+e.sub)+S_AT[lv][i-16]*e.a;
  return g;
};
const ARC=['소멸의 여로','츄츄 아일랜드','레헬른','아르카나','모라스','에스페라'],AUT=['세르니움','아르크스','오디움','도원경','아르테리아','카르시온'];
const gainOf=(it,x,ch)=>{
  const n=String(it[0]),e=x.e,k=KEY[ch[4]];let m;
  if(it[9])return null;
  if(ARC.includes(n))return 100*e.abs;
  if(AUT.includes(n))return (it[1]===1?500:200)*e.abs;
  if((m=n.match(/^추가스펙\((.+)\)$/)))return x.custom[m[1]]==null?null:x.custom[m[1]]/100;
  if((m=n.match(/^스타포스\((.+) (\d+)>(\d+)\)$/))){
    const q=x.eq.find(z=>z.name===m[1]);return q&&q.slot!=='무기'?starGain(e,N(q.baseOption.base_equipment_level),+m[2],+m[3]):null;
  }
  if((m=n.match(/^작\((.+) (주흔15%|프악공마|프악공|프악마)\)$/))){
    const q=x.eq.find(z=>z.name===m[1]),u=q&&N(q.scroll_upgrade);if(!u)return null;
    const c=q.etcOption||{},att=m[2]==='주흔15%'?(q.slot==='장갑'?4*u:N(c.attack_power)?1:0):4*u,st=m[2]==='주흔15%'&&q.slot!=='장갑'?10*u:0;
    return Math.max(0,(st-N(c[k]))*e.m+(att-N(c.attack_power))*e.a);
  }
  if((m=n.match(/^추옵\((.+) (\d+)\/(\d+)%\)$/))){
    const q=x.eq.find(z=>z.name===m[1]);if(!q)return null;const c=q.addOption||{};
    return Math.max(0,(+m[2]-N(c[k]))*e.m+(+m[3]-N(c.all_stat))*e.al-N(c.attack_power)*e.a);
  }
  return null;
};
const pct=(l,st)=>{let a=0,b=0;(l||[]).forEach(t=>{const v=String(t).match(/^(STR|DEX|INT|LUK|올스탯)\s*[:+ ]+\s*(\d+)%/);if(!v)return;if(v[1]===st)a+=+v[2];else if(v[1]==='올스탯')b+=+v[2];});return [a,b];};
const flatAtt=l=>(l||[]).reduce((s,t)=>{const v=String(t).match(/^공격력\s*\+\s*(\d+)$/);return s+(v?+v[1]:0);},0);
const SUBK={STR:['dex','str'],DEX:['str','luk'],LUK:['dex','str'],INT:['luk','dex']};
const statVal=(e,lv,s,main,al,att,p,pa,sf,sp)=>N(sf)*e.s1+N(sp)*e.sp+starGain(e,lv,0,s)+main*e.m+(al+pa)*e.al+att*e.a+p*e.p;
// 메멘토 브론즈 에디셔널 큐브: 에픽 첫 줄 4%/올2%/공11 각 1/25, 둘째·셋째 줄 2%/공10 각 4.2383%, 이탈(4%/올2%/공11) 각 0.016%, 레어>에픽 0.4%
const CUBE=['루즈 컨트롤 머신 마크','마력이 깃든 안대','커맨더 포스 이어링','몽환의 벨트','고통의 근원','거대한 공포'];
const cubeIn=(cells,x,ch,low)=>{
  const out=cells.slice(),e=x.e,E=1/25,R=.996/23.5,T=.004/25;x.cg={};
  const T1=[[E,4*e.p,1,1],[E,2*e.al,1,0],[E,11*e.a,1,1]],T2=[[R,2*e.p,1,0],[R,10*e.a,1,1],[T,4*e.p,1,1],[T,2*e.al,1,0],[T,11*e.a,1,1]];
  const pad=t=>[...t,[1-t.reduce((a,b)=>a+b[0],0),0,0,0]],L1=pad(T1),L2=pad(T2);
  for(const q of x.eq){
    if(!CUBE.includes(q.name)&&!MGD.some(m=>q.name.includes(m[0])))continue;
    if(low&&low.some(m=>q.name.includes(m[0])))continue;
    const gr=q.additional_potential_grade,lv=N(q.baseOption.base_equipment_level);
    if((gr!=='레어'&&gr!=='에픽')||lv>200)continue;
    const op=q.additional_potential_option_1||[];let use=0,big=0,now=0;
    op.forEach(t=>{const [m,a]=pct([t],ch[4]),f=flatAtt([t]);if(m>=2||a>=2||f>=10)use++;if(m>=4||f>=10)big++;now+=m*e.p+a*e.al+f*e.a;});
    if(use>=2&&big)continue;
    let P=0,G=0;
    for(const a of L1)for(const b of L2)for(const c of L2){
      const v=a[1]+b[1]+c[1];if(a[2]+b[2]+c[2]<2||!(a[3]+b[3]+c[3])||v<=now)continue;
      const p=a[0]*b[0]*c[0];P+=p;G+=p*(v-now);
    }
    if(!P)continue;
    const g=G/P,n=1/P+(gr==='레어'?249:0),fee=20*lv*lv/1e8,cost=n*fee,f=g/cost*100;
    x.cg[q.name]=g;
    const tip=`<div class="flex flex-col items-center"><div style="font-weight:700;color:#ff8a3d;margin-bottom:6px">${ch[2]} · ${ch[0]}</div><span class="text-xs font-medium">에디 에픽 2줄: ${esc(q.name)}</span>${HR}`+ln('메멘토 브론즈 큐브 평균 '+sp('yellow',Math.round(n)+'개'))+ln('재설정 수수료 '+sp('yellow',cost.toFixed(2)+'억'))+ln('뜰 확률 '+(P*100).toFixed(2)+'%'+(gr==='레어'?' (레어>에픽 평균 250개 포함)':''))+`<div class="text-xs" style="opacity:.8;text-align:center;margin-top:2px">지금: ${esc(gr)} ${esc(op.join(', '))}</div>${HR}`+ln('평균 최종뎀 '+sp('green','+'+(g*100).toFixed(3)+'%'))+ln('100억 당 최종뎀 '+sp('blue',(f*100).toFixed(3)+'%')+' 효율')+`<div class="text-xs" style="opacity:.6;margin-top:4px">큐브값 0, 수수료만 계산 · 사용 후 30일 거래 제한</div></div>`;
    const cell={item:[`에디큐브(${q.name})`,2,q.iconUrl||'',0,0,0,0,f,1,'',''],name:ch[0],id:ch[0]+'cube'+q.name,tip,swap:true,cube:true,n,cost,g,html:`<div class="relative"><div class="bg-surface-gray-surface-0 relative flex size-14 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg outline-1 outline-offset-[-1px] border-outline-gray-med border"><div class="inline-block"><img class="z-0 h-[35px] w-[35px] rounded-[6px] object-contain" src="${esc(q.iconUrl||'')}"></div><div class="bg-surface-dark-dark-1 text-text-gray-white absolute right-1 bottom-1 flex h-4 items-center justify-center rounded px-1 text-xs font-medium">${Math.round(n)}개</div></div></div>`};
    let i=0;while(i<out.length&&out[i].item[7]>=f)i++;
    out.splice(i,0,cell);
  }
  return out;
};
// 22성 추천을 옥션 매물 교체로 바꾸기. 비용은 매물값+강화비, 상승량은 그 시점의 지금 장비와 비교
const swapIn=(cells,x,ch)=>{
  const tb={...AUC_C[ch[4]],...AUC_E};
  const cool=l=>(l||[]).reduce((t,z)=>{const m=String(z).match(/재사용 대기시간\D*(\d+)초/);return t+(m?+m[1]:0);},0);
  let out=cells.slice();
  for(const [nm,ls0] of Object.entries(tb)){
    const has=out.find(c=>c.item[0]===`스타포스(${nm} 21>22)`),q=x.eq.find(z=>z.name===nm);
    if(!q)continue;
    const cd=cool(q.potential_option_1),ls=ls0.filter(l=>N(l[10])>=cd);if(!ls.length)continue;
    const add=pct(q.additional_potential_option_1,ch[4]);if(add[0]+add[1]>=13)continue;
    const lv=N(q.baseOption.base_equipment_level),k=KEY[ch[4]],pp=pct(q.potential_option_1,ch[4]),ex=q.addOption||{},up=q.etcOption||{};
    const v0=statVal(x.e,lv,N(q.starforce),N(ex[k])+N(up[k]),N(ex.all_stat),N(ex.attack_power)+N(up.attack_power)+flatAtt(q.additional_potential_option_1),pp[0]+add[0],pp[1]+add[1],
      SUBK[ch[4]].slice(0,x.e.two?2:1).reduce((t,z)=>t+N(ex[z])+N(up[z]),0),pct(q.potential_option_1,SUBK[ch[4]][0].toUpperCase())[0]+pct(q.additional_potential_option_1,SUBK[ch[4]][0].toUpperCase())[0]);
    const mine=out.filter(c=>c.item[0].includes(`(${nm} `)&&c!==has),cost={},co=S_CO[nm]||(/신발|장갑|망토/.test(q.slot)?[39.3,120.6,134.2]:[37.2,114.4,125.5]);
    cost[19]=[18,co[0]];cost[21]=[19,co[1]];cost[22]=[21,co[2]];cost[20]=[19,co[1]*.45];
    [has,...mine].filter(Boolean).forEach(c=>{const m=c.item[0].match(/(\d+)>(\d+)\)$/);if(m)cost[m[2]]=[+m[1],starGain(x.e,lv,+m[1],+m[2])/c.item[7]*100];});
    const toStar=(a,b)=>{if(a===20&&b>=21)return co[1]*.55+(b===22?cost[22][1]:0);let t=0,s=b;while(s>a){if(cost[s]){t+=cost[s][1];s=cost[s][0];}else if(s<=18){t+=({250:16,200:13,160:12}[lv]||13)*(s===18?1:.35);s--;if(s<=15)break;}else return null;}return t;};
    const best=base=>{let b=null;for(const l of ls)for(const s of [18,19,20,21,22]){if(s<l[1]||(s===20&&l[1]!==20))continue;const t=toStar(l[1],s);if(t==null)continue;const c=l[0]+t,g=statVal(x.e,lv,s,l[2],l[3],l[4],l[5],l[6],l[8],l[9])-v0-base;if(g>0&&(!b||g/c*100>b.f))b={f:g/c*100,g,c,s,l};}return b;};
    let r=null,keep=[],base=(x.cg&&x.cg[nm])||0;
    const st=mine.slice().sort((a,b)=>b.item[7]-a.item[7]);
    for(let i=0;i<=st.length;i++){
      const t=best(base);
      if(t&&(i===st.length||t.f>=st[i].item[7])&&!st.slice(i).some(z=>z.item[0].startsWith('스타포스'))){r=t;keep=st.slice(0,i);break;}
      if(i<st.length)base+=gainOf(st[i].item,x,ch)||0;
    }
    if(!r)continue;
    out=out.filter(c=>c!==has&&(!mine.includes(c)||keep.includes(c)));
    const it=[`교체(${nm})`,r.s,q.iconUrl||'',0,0,0,0,r.f,1,'',''];
    const l=r.l;
    let tip=`<div class="flex flex-col items-center"><div style="font-weight:700;color:#ff8a3d;margin-bottom:6px">${ch[2]} · ${ch[0]}</div><span class="text-xs font-medium">옥션 교체: ${esc(nm)}</span>${HR}`+ln(`★${l[1]} ${l[11]?'W ':''}매물 ${sp('yellow',l[0]+'억')}${l[11]?'(+10% 포함)':''}${r.s>l[1]?` 사서 ★${r.s}까지`:' 그대로 사용'}`)+ln(`총 ${sp('yellow',Math.round(r.c)+'억')}`)+`<div class="text-xs" style="opacity:.8;text-align:center;margin-top:2px">${esc(l[7].replace('작완','작 완료,').replace(/^작(\d)/,'작 $1').replace(/ 추(\S+)/,' 추옵 $1,').replace(/에디(\d+)\+(\d+)/,`에디 ${ch[4]} $1 + 올 $2`).replace(/ (STR|DEX|LUK) 0 \+/,'').replace(' + 올 0','')+(l[10]?`, 쿨감 ${l[10]}초`:''))}</div>${HR}`+ln('100억 당 최종뎀 '+sp('blue',(r.f*100).toFixed(3)+'%')+' 효율')+(has?ln('원래 22성 효율 '+(has.item[7]*100).toFixed(3)+'%'):'');
    tip+=`<div class="text-xs" style="opacity:.6;margin-top:4px">옥션 ${aucAt(AUC_C[ch[4]][nm]?'C|'+ch[4]+'|'+nm:'E|'+nm)} 최저가 기준</div></div>`;
    const cell={item:it,name:ch[0],id:ch[0]+'swap'+nm,tip,swap:true,g:r.g,html:`<div class="relative"><div class="bg-surface-gray-surface-0 relative flex size-14 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg outline-1 outline-offset-[-1px] border-outline-gray-med border"><div class="inline-block"><img class="z-0 h-[35px] w-[35px] rounded-[6px] object-contain" src="${esc(q.iconUrl||'')}"></div><div class="bg-surface-dark-dark-1 text-text-gray-white absolute right-1 bottom-1 flex h-4 w-6 items-center justify-center rounded px-1 text-xs font-medium">${r.s}</div></div></div>`};
    let i=0;keep.forEach(c=>{i=Math.max(i,out.indexOf(c)+1);});
    while(i<out.length&&out[i].item[7]>=r.f)i++;
    out.splice(i,0,cell);
  }
  return out;
};
// 미트라 51, 언컨 33(에디 레전 2줄): 항상 보이는 항목. 지금 엠블렘·하트와 비교하고 칠흑 세트 한 칸을 더한다
const BSET=/^(루즈 컨트롤 머신 마크|마력이 깃든 안대|블랙 하트|컴플리트 언더컨트롤|몽환의 벨트|고통의 근원|창세의 뱃지|커맨더 포스 이어링|거대한 공포|저주받은 .*마도서|미트라의 분노.*)$/;
const SETB={2:[10,10,'bd',10],3:[10,10,'ig',10],4:[15,15,'cd',5],5:[15,15,'bd',10],6:[15,15,'ig',10],7:[15,15,'cd',5],8:[15,15,'bd',10],9:[15,15,'cd',5],10:[20,20,'bd',10]};
const JOB={'쌀포풍':'도적','윙포풍':'궁수','박쥐포풍':'도적','토끼포풍':'전사','상어포풍':'해적','활포풍':'궁수','우치포풍':'도적'};
const sumOpt=(l,re)=>(l||[]).reduce((t,z)=>{const m=String(z).match(re);return t+(m?+m[1]:0);},0);
const fixIn=(cells,x,ch)=>{
  const e=x.e,k=KEY[ch[4]],sk=SUBK[ch[4]][0];let out=cells.slice();
  const setOf=n=>{const b=SETB[n];return b?[b[0]*(e.m+e.sub)+b[1]*e.a+b[3]*e[b[2]],`칠흑 ${n}세트: 올스탯 ${b[0]}, 공 ${b[1]}, ${b[2]==='bd'?'보공':b[2]==='ig'?'방무':'크뎀'} ${b[3]}%`]:[0,''];};
  const cnt=x.eq.filter(q=>BSET.test(q.name)).length;
  const em=x.eq.find(q=>q.slot==='엠블렘'),ht=x.eq.find(q=>q.slot==='기계 심장');
  const mk=(nm,lab,icon,bd,g,c,rows,extra)=>({item:[nm,bd,icon||'',0,0,0,0,g/c*100,1,'',''],name:ch[0],id:ch[0]+nm,swap:true,fix:true,g,cost:c,lab,
    tip:`<div class="flex flex-col items-center"><div style="font-weight:700;color:#ff8a3d;margin-bottom:6px">${ch[2]} · ${ch[0]}</div><span class="text-xs font-medium">${esc(nm)}</span>${HR}`+rows.filter(Boolean).map(ln).join('')+HR+ln('최종뎀 '+sp('green','+'+(g*100).toFixed(3)+'%'))+ln('100억 당 최종뎀 '+sp('blue',(g/c*1e4).toFixed(3)+'%')+' 효율')+(extra||'')+`<div class="text-xs" style="opacity:.6;margin-top:4px">옥션 ${aucAt(nm.startsWith('미트라')?'M|'+JOB[ch[0]]:'U|'+ch[4]+nm.replace(/\D/g,''))} 최저가 기준</div></div>`,
    html:`<div class="relative"><div class="bg-surface-gray-surface-0 relative flex size-14 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg outline-1 outline-offset-[-1px] border-outline-gray-med border"><div class="inline-block"><img class="z-0 h-[35px] w-[35px] rounded-[6px] object-contain" src="${esc(icon||'')}"></div><div class="bg-surface-dark-dark-1 text-text-gray-white absolute right-1 bottom-1 flex h-4 items-center justify-center rounded px-1 text-xs font-medium">${bd}</div></div></div>`});
  const put=c=>{let i=0;while(i<out.length&&out[i].item[7]>=c.item[7])i++;out.splice(i,0,c);};
  const mitra=n=>{
    if(!em)return null;
    const po=em.potential_option_1,ad=em.additional_potential_option_1,has=/^미트라/.test(em.name),AP=/^공격력\s*[:+ ]+\s*(\d+)%/,now=sumOpt(po,AP)+sumOpt(ad,AP);
    if(now>=51)return null;
    const all=[...(po||[]),...(ad||[])],ig=all.reduce((t,z)=>{const v=sumOpt([z],/방어율 무시\s*[:+ ]+\s*(\d+)%/);return t+(v?e.igm(v):0);},0),dm=sumOpt(all,/^(?:보스 몬스터 데미지|데미지)\s*[:+ ]+\s*(\d+)%/),p=pct(all,ch[4]),b=em.baseOption||{};
    let g=(51-now)*e.ap+ig-dm*e.bd-p[0]*e.p-p[1]*e.al-flatAtt(all)*e.a,st='';
    if(!has){g+=(40-N(b[k]))*e.m+(40-N(b[sk]))*e.sub+(5-N(b.attack_power))*e.a;const z=setOf(n+1);g+=z[0];st=z[1];}
    if(!(g>0))return null;
    const [c,w]=AUC_M[JOB[ch[0]]];
    return mk('미트라 51','미트라',em.item_icon||em.iconUrl,'51%',g,c,[`${JOB[ch[0]]} 미트라 공 30% + 에디 공 21%`,`${w?'W ':''}매물 ${sp('yellow',c+'억')}${w?' (+10% 포함)':''}`,`지금 엠블렘 공 ${now}%`,ig?'지금 방무 잠재가 빠지는 것까지 계산':'',st]);
  };
  const uncon=(t,n)=>{
    if(!ht||/컴플리트 언더컨트롤/.test(ht.name))return null;
    const b=ht.baseOption||{},o=ht.etcOption||{},lv=N(b.base_equipment_level),all=[...(ht.potential_option_1||[]),...(ht.additional_potential_option_1||[])],p=pct(all,ch[4]),FL=new RegExp('^(?:'+ch[4]+'|올스탯)\\s*[:+ ]+\\s*(\\d+)$');
    const v0=N(starGain(e,lv,0,N(ht.starforce)))+(N(b[k])+N(o[k])+all.reduce((q,z)=>q+sumOpt([z],FL),0))*e.m+(N(b[sk])+N(o[sk]))*e.sub+(N(b.attack_power)+N(o.attack_power)+flatAtt(all))*e.a+p[0]*e.p+p[1]*e.al;
    const ig0=N(b.ignore_monster_armor),igG=(1-.7/(1-ig0/100))*100*e.ig,z=setOf(n+1),co=S_CO['거대한 공포'];
    const up=(a,s)=>{let c=0,q=a;while(q<s){if(q<15){c+=13*.35;q=15;continue;}c+=q<16?13*.35:q<17?13*.35:q<18?13:q===18?co[0]:q===19?co[1]*.45:q===20?co[1]*.55:co[2];q++;}return c;};
    const mine=out.filter(c=>/^(스타포스|작|추옵)\(/.test(c.item[0])&&c.item[0].includes('('+ht.name+' ')).sort((a,b)=>b.item[7]-a.item[7]);
    const best=base=>{let r=null;for(const l of AUC_U[ch[4]+t]||[])for(const s of [18,19,20,21,22]){if(s<l[1])continue;const c=l[0]+up(l[1],s),g=25*(e.m+e.sub)+15*e.a+l[2]*e.m+l[8]*e.sub+l[4]*e.a+l[5]*e.p+l[6]*e.al+l[9]*e.sp+starGain(e,200,0,s)-v0+igG+z[0]-base;if(g>0&&(!r||g/c>r.g/r.c))r={g,c,s,l};}return r;};
    let r=null,base=0,keep=0;
    for(let i=0;i<=mine.length;i++){const q=best(base);if(q&&(i===mine.length||q.g/q.c*100>=mine[i].item[7])){r=q;keep=i;break;}if(i<mine.length)base+=gainOf(mine[i].item,x,ch)||0;}
    if(!r)return null;
    const l=r.l,c=mk('언컨 '+t+'%','언컨','https://avatar.maplestory.nexon.com/ItemIcon/KEJFJHHE.png',r.s+'성',r.g,r.c,[`컴플리트 언더컨트롤 ${ch[4]} ${t}% + 에디 ${t==='30'?'에픽':'레전'} 2줄`,`★${l[1]} ${l[11]?'W ':''}매물 ${sp('yellow',l[0]+'억')}${l[11]?' (+10% 포함)':''}${r.s>l[1]?` 사서 ★${r.s}까지`:''}`,`총 ${sp('yellow',Math.round(r.c)+'억')} (강화비는 샤타 기준)`,esc(l[7].replace(/^작완/,'작 완료').replace(' 추0/0','')),`지금 하트: ${esc(ht.name)} ★${N(ht.starforce)}`,z[1]]);
    c.drop=mine.slice(keep);c.ht=ht.name;return c;
  };
  let n=cnt,m=mitra(n),u=['33'].map(t=>uncon(t,n)).filter(Boolean).sort((a,b)=>b.item[7]-a.item[7]);
  const adds=m&&!/^미트라/.test(em.name);
  if(m&&u[0]&&adds){if(m.item[7]>=u[0].item[7])u=['33'].map(t=>uncon(t,n+1)).filter(Boolean).sort((a,b)=>b.item[7]-a.item[7]);else m=mitra(n+1);}
  if(u[0])out=out.filter(c=>!u[0].drop.includes(c));
  if(u[1]){u[1].alt=u[0];u[1].tip=u[1].tip.replace(/<\/div>$/,`<div class="text-xs" style="opacity:.8">둘 중 효율이 좋은 ${u[0].item[0]}만 누적에 들어가요</div></div>`);}
  u.forEach(put);if(m)put(m);
  return out;
};
const lines=(cells,x,ch)=>{
  const km=Object.keys(x.map||{}).map(Number).sort((a,b)=>a-b),h=x.base,k0=km[0],a=km.length>1&&k0<1?Math.log(x.map[String(km[km.length-1])]/x.map[String(k0)])/Math.log(km[km.length-1]/k0):.4;
  let q=km.length?k0*Math.pow(h/x.map[String(k0)],1/a):0,M=1,bad=false;const gem=ch[3]||1,V=()=>h*gem*Math.pow(M,a);x.vf=m=>h*gem*Math.pow(m,a);
  let vis=true;
  const one=c=>{
    let g=c.swap?c.g:null;const it=c.item;
    if(it[9]&&!/^hexaStat/.test(it[9])){const n=Number(it[8]);if(q&&n){g=n/q-1;q=Math.max(q,n);if(g<0)g=0;}else if(!q&&x.pw>0&&it[7]>0&&it[4]>0)g=it[7]*x.pw*it[4]/1e6;}
    else if(!c.swap)g=gainOf(it,x,ch);
    c.g1=g;const b=V();if(c.alt||!vis){c.d=g==null?null:x.vf(M*(1+g))-b;c.sum=b-h*gem;c.tot=b;if(g==null)bad=true;return;}if(g!=null)M*=1+g;else bad=true;
    c.d=g==null?null:V()-b;c.sum=V()-h*gem;c.tot=V();
  };
  cells.forEach(c=>{
    const m0=M;bad=false;vis=c.vis!==false;
    if(!c.sub){one(c);c.gv=bad?null:c.alt?(1+c.g)/(1+c.alt.g)-1:M/m0-1;return;}
    const b=V();c.sub.forEach(one);c.gv=bad?null:M/m0-1;c.d=V()-b;c.sum=V()-h*gem;c.tot=V();
  });
};
// 작업 하나의 평균 비용(억): 코어=조각x조각 가격, 큐브=수수료, 교체=매물값+강화비, 나머지=상승량/효율
const costOf=(c,price)=>{
  if(c.cube||c.fix)return c.cost;
  if(c.sub){const l=c.sub.map(z=>costOf(z,price));if(l.length&&l.every(v=>v!=null))return l.reduce((a,b)=>a+b,0);}
  const it=c.item;
  if(it[9])return price>0&&it[4]>0?it[4]*price/1e4:null;
  const g=c.swap?c.g:c.sub?c.gv:c.g1!=null?c.g1:c.gv;
  return g!=null&&g>0&&it[7]>0?g/it[7]*100:null;
};
// 작업 하나에 드는 기운(k=3), 조각(k=4) 개수
const needOf=(c,k)=>c.sub?c.sub.reduce((a,z)=>a+needOf(z,k),0):c.item&&c.item[9]?N(c.item[k]):0;
const won=v=>{
  if(v==null)return '?';
  if(v<.9995)return (Math.round(v*1e4)||1).toLocaleString()+'만';
  if(v<9.95)return v.toFixed(1).replace(/\.0$/,'')+'억';
  return v<9999.5?Math.round(v).toLocaleString()+'억':(v/1e4).toFixed(2)+'조';
};
// 화면에 놓인 순서대로 여기까지의 누적 비용을 적어 둔다
const stamp=(list,priceOf)=>{
  const R={t:0,miss:0},C={};
  const put=(c,v,n)=>{
    const k=C[n]=C[n]||{t:0,miss:0};
    if(v==null){R.miss++;k.miss++;}else{R.t+=v;k.t+=v;}
    c.ex=v;c.ca=[R.t,R.miss];c.cc=[k.t,k.miss];
  };
  list.forEach(c=>{
    const p=priceOf(c.name),v=costOf(c,p);
    if(c.alt){const k=C[c.name]||{t:0,miss:0};c.ex=v;c.ca=[R.t,R.miss];c.cc=[k.t,k.miss];return;}
    if(!c.sub){put(c,v,c.name);return;}
    const l=c.sub.map(z=>costOf(z,p));
    if(l.length&&l.every(z=>z!=null)){c.sub.forEach((z,i)=>put(z,l[i],c.name));c.ex=v;c.ca=[R.t,R.miss];c.cc=[C[c.name].t,C[c.name].miss];}
    else{put(c,v,c.name);c.sub.forEach((z,i)=>{z.ex=l[i];z.ca=c.ca;z.cc=c.cc;});}
  });
};
const costTip=c=>{
  if(!c.ca)return '';
  const f=a=>won(a[0])+(a[1]?` <span style="opacity:.7;font-size:11px;font-weight:500">(+계산 불가 ${a[1]}개)</span>`:''),who=(CH.find(x=>x[0]===c.name)||[])[2]||'';
  return `<div class="flex flex-col items-center">${HR}`+ln('이 작업 기댓값 '+(c.ex==null?'계산 불가':sp('yellow',won(c.ex))))+ln('여기까지 '+who+' 누적 '+sp('yellow',f(c.cc)))+ln('전 캐릭 합계 '+sp('yellow',f(c.ca)))+'</div>';
};
const more=c=>{
  const n=v=>(v>=0?'+':'')+Math.round(v).toLocaleString();
  return `<div class="flex flex-col items-center">${HR}`+ln('이번 강화 '+(c.d==null?'환산 계산 불가':'헥환 '+sp('green',n(c.d))))+ln('여기까지 누적 헥환 '+sp('green',n(c.sum)))+ln('→ '+sp('yellow',Math.round(c.tot).toLocaleString()))+'<div class="text-xs" style="opacity:.6">장비+헥사 추정값</div></div>';
};
// 보스 목표: [사이트 이름, 난이도, 줄임말, 3인(40%) 여부]
const BOSS=[['스우','Extreme','익스우',0],['흉성','Normal','노흉',0],['칼로스','Chaos','카칼',0],['벨로나','Normal','노벨',0],['림보','Normal','노림',1],['발드릭스','Normal','노발',1],['유피테르','Normal','노유피',1],['세렌','Extreme','익세',1],['검은 마법사','Extreme','익검마',1],['카링','Hard','하카링',0],['대적자','Hard','하드 대적자',1],['흉성','Hard','하흉',1],['림보','Hard','하림',1],['벨로나','Hard','하벨',1],['발드릭스','Hard','하발',1],['유피테르','Hard','하유피',1],['칼로스','Extreme','익칼',1],['대적자','Extreme','익대적자',1],['카링','Extreme','익카링',1],['림보','Extreme','익림',1],['발드릭스','Extreme','익발',1]];
// 파티 간소화: 솔플(110%), 광휘가 나오는 보스 파티, 새 던전이 12마리에 들어오는 파티만 남긴다
// [난이도, 줄임말, 결정석(억, 2026-10-22), 물욕템 예전 값(파티 인원 수 판단에만 씀, 금액은 DROPS로 계산), 종류, 솔플 기준%(없으면 110)] g=광휘, n=새 던전(익세는 하세렌보다 2억 넘게 더 벌어서 같이 넣음), 종류가 없으면 솔플만
// 물욕템 시세(억): 메이플증권(mitemprice.kr) 본서버 최저가. 깃허브 drops.json이 더 새로우면 받아서 쓴다. 상자류·조각류는 메소캐라 값으로 고정
const DP0={"루컨마":16.5,"언컨":140,"안대":36.5,"가엔링":0.1256,"트와마크":0.03,"몽벨":40,"마도서":41,"에스텔라":0.026,"거공":41,"데브펜":0.07,"고근":50.99,"커포":15.5,"미트라":28.2,"해머얼굴":41.4,"해머눈":164.8,"해머귀고리":556.69,"해머훈장":388,"해머벨트":29.9,"생마석":4.444,"신마석":15.777,"소울1":0.15,"소울2":0.38,"소울3":0.3311,"소울4":13,"에테상자":0.0889,"욕망상자":7,"맹세상자":7,"갈망상자":7,"핏빛원혼":376,"불멸":525.56,"악몽":418.89,"속삭임":404,"맹세":514,"창뱃":133.33,"광기상자":5.54,"홍옥":0.392,"흑옥":1.42,"백옥":2.838,"생명반지":6.409,"에리온":0.00321,"의지조각":0.0025,"의지":0.005,"잔재":0.5543,"젬스톤거울":0.0024,"젬스톤미트라":0.0077},DP_AT='1/1';
let DP={...DP0},dpAt=DP_AT;
// 보스별 드롭(메소캐라 추정 확률 %, 드롭 337%+그리드 20%+기본 24% 기준). 숫자만=드롭률 적용, !=드롭률 미적용, '=개수'=확정(파티원과 나눔), '*개수'=확정(개인), 칠흑=칠흑 장신구 7종 평균
const DROPS={"하스우":["루컨마 .58","홍옥 6.5"],"익스우":["언컨 1.8","루컨마 2.6","백옥 6.5"],"하데미안":["안대 .48","홍옥 6.5"],"하루시드":["몽벨 .46","홍옥 6.5","트와마크 11.8"],"하윌":["마도서 .65","홍옥 6.5","트와마크 11.8","젬스톤거울 =1"],"카엔슬":["흑옥 6.5","가엔링 25"],"카더스크":["거공 .53","흑옥 6.5","에스텔라 11.8"],"하듄켈":["커포 .53","흑옥 6.5","에스텔라 11.8"],"하진힐라":["고근 .48","흑옥 6.5","데브펜 11.8"],"노세렌":["흑옥 6.5","데브펜 4.8"],"하세렌":["미트라 3","백옥 6.5","데브펜 11.8","젬스톤미트라 =1"],"익세":["해머얼굴 !.9","미트라 7.8","백옥 6.5","데브펜 11.8","젬스톤미트라 =1","에리온 =30"],"이칼":["백옥 6.5"],"노칼":["생마석 2.3","백옥 6.5","의지조각 =3"],"카칼":["에테상자 !2","생마석 15.2","생명반지 6.5","의지 =5"],"익칼":["해머눈 !1","에테상자 !2","생마석 15.2","생명반지 6.5","의지 =14","에리온 =180"],"이대적":["백옥 6.5"],"노대적":["소울1 2.3","생마석 9.2","백옥 6.5","의지조각 =4"],"하대적":["불멸 .48","소울1 4.6","에테상자 !2","생마석 15.2","생명반지 6.5","의지 =6","에리온 =30"],"익대적":["해머훈장 !1","불멸 .72","소울1 6.9","에테상자 !2","생마석 15.2","생명반지 6.5","의지 =16","에리온 =240"],"이카링":["백옥 6.5","의지조각 =1"],"노카링":["소울1 2.3","생마석 9.2","백옥 6.5","칠흑 0.92","의지조각 =5"],"하카링":["소울1 4.6","에테상자 !2","신마석 1.4","생명반지 6.5","칠흑 1.8","의지 =7","에리온 =60"],"익카링":["소울1 6.9","해머귀고리 !1","에테상자 !2","신마석 1.8","생명반지 6.5","칠흑 1.8","의지 =18","에리온 =480"],"노흉":["소울2 2.3","생마석 9.2","백옥 6.5","칠흑 0.92","의지조각 =6"],"하흉":["악몽 .48","소울2 4.6","에테상자 !2","신마석 1.4","생명반지 6.5","칠흑 1.8","의지 =18","에리온 =90"],"이벨":["백옥 6.5"],"노벨":["소울2 2.3","생마석 9.2","백옥 6.5","칠흑 0.92","잔재 *1"],"하벨":["핏빛원혼 .48","소울2 4.6","광기상자 !1","신마석 1.4","생명반지 6.5","칠흑 1.8","잔재 *2","에리온 =100"],"노림":["소울3 2.3","신마석 .92","생명반지 6.5","칠흑 0.92","잔재 *1"],"하림":["속삭임 .48","소울3 4.6","욕망상자 !1","신마석 1.4","생명반지 6.5","칠흑 1.8","에리온 =60","잔재 *2"],"익림":["속삭임 .72","소울3 6.9","욕망상자 !1","신마석 1.8","생명반지 6.5","칠흑 1.8","에리온 =60","잔재 *5"],"노발":["소울3 2.3","신마석 .92","생명반지 6.5","칠흑 0.92","잔재 *1"],"하발":["맹세 .48","소울3 4.6","맹세상자 !1","신마석 1.4","생명반지 6.5","칠흑 1.8","에리온 =120","잔재 *2"],"익발":["맹세 .72","소울3 6.9","맹세상자 !1","신마석 1.8","생명반지 6.5","칠흑 1.8","에리온 =120","잔재 *5"],"노유피":["소울4 2.3","신마석 .92","생명반지 6.5","칠흑 0.92","잔재 *1","에리온 =45"],"하유피":["소울4 4.6","신마석 1.4","생명반지 6.5","칠흑 1.8","갈망상자 !1","잔재 *2","에리온 =360"],"하검마":["창뱃 .96","백옥 6.5"],"익검마":["해머벨트 !1.5","창뱃 4.6","백옥 6.5"]};
const DROP=(1+3.25+.44)/(1+3.37+.44);
const dpOf=k=>k==='칠흑'?['루컨마','안대','몽벨','마도서','거공','커포','고근'].reduce((a,q)=>a+DP[q],0)/7:DP[k]||0;
const ivOf=(nm,n)=>(DROPS[nm]||[]).reduce((a,e)=>{const [k,q]=e.split(' '),v=+q.replace(/[!=*]/,''),c=dpOf(k);return a+(q[0]==='*'?c*v:q[0]==='='?c*v/n:c*v/100*(q[0]==='!'?1:DROP)/n);},0);
const dpOk=o=>o&&typeof o.t==='number'&&o.t<Date.now()+864e5&&typeof o.at==='string'&&o.at.length<20&&o.price&&typeof o.price==='object';
const dpUse=o=>{Object.keys(DP0).forEach(k=>{const v=o.price[k];if(typeof v==='number'&&isFinite(v)&&v>=0&&v<1e4)DP[k]=v;});dpAt=o.at;};
try{const o=JSON.parse(localStorage.getItem('so-drop')||'null');if(dpOk(o)&&o.t>1798796584652)dpUse(o);}catch(e){}
const dpPull=async()=>{try{const q=await fetch('https://raw.githubusercontent.com/xodbf61-cloud/taple/main/drops.json',{cache:'no-store',credentials:'omit'});if(!q.ok)return;const o=await q.json();if(!dpOk(o))return;dpUse(o);localStorage.setItem('so-drop',JSON.stringify(o));}catch(e){}};
const DUN={
'스우':[['Hard','하스우',.489,[.10]],['Extreme','익스우',5.45,[2.70,1.35],'n']],'데미안':[['Hard','하데미안',.464,[.17]]],'루시드':[['Hard','하루시드',.597,[.18]]],'윌':[['Hard','하윌',.732,[.26]]],
'가디언 엔젤 슬라임':[['Chaos','카엔슬',.713,[.11]]],'더스크':[['Chaos','카더스크',.663,[.27]]],'듄켈':[['Hard','하듄켈',.896,[.16]]],'진 힐라':[['Hard','하진힐라',1,[.30]]],
'세렌':[['Normal','노세렌',1.67,[.1]],['Hard','하세렌',3.02,[.95]],['Extreme','익세',18.4,[2.6,1.3,.87],'n']],
'칼로스':[['Easy','이칼',2.38,[.16]],['Normal','노칼',4.79,[.26]],['Chaos','카칼',12.3,[1]],['Extreme','익칼',41.04,[2.9]]],
'대적자':[['Easy','이대적',2.61,[.16]],['Normal','노대적',5.32,[.54]],['Hard','하대적',13.9,[2.9,1.64,1.25],'g'],['Extreme','익대적',47.12,[8,4.2,2.9],'g']],
'카링':[['Easy','이카링',3.2,[.17]],['Normal','노카링',5.93,[.83],'',115],['Hard','하카링',15.6,[1.35]],['Extreme','익카링',48.45,[7]]],
'흉성':[['Normal','노흉',5.76,[.84,.42],'n'],['Hard','하흉',26.78,[3.25,1.63,1.08],'g']],
'벨로나':[['Easy','이벨',3.96,[.16]],['Normal','노벨',8.24,[1.37]],['Hard','하벨',29.5,[4.1,2.55,2.05],'g']],
'림보':[['Normal','노림',9.95,[1.4,.95,.82],'n'],['Hard','하림',23.85,[4.1,2.6,2.12],'g'],['Extreme','익림',75,[8,4.5,3.5],'g']],
'발드릭스':[['Normal','노발',13.2,[1.33,.95,.82],'n'],['Hard','하발',30.78,[4.6,2.9,2.3],'g'],['Extreme','익발',96,[8,4.5,3.5],'g']],
'유피테르':[['Normal','노유피',15.6,[1.7,1.13,.94],'n'],['Hard','하유피',53.87,[5,3.2,2.5],'g']]};
// 검은 마법사는 월간이라 12마리에 안 세고 주 단위(÷4.345)로만 더한다
const DUN_M=[['Hard','하검마',4.65,1.27],['Extreme','익검마',56.8,6]];
let simp={g:1,n:1,s:1},srt='cost';
const nsp=t=>String(t).replace(/\s/g,'');
const dunOf=(x,gm)=>{
  const cut=(b,d)=>(x.cuts||[]).find(z=>nsp(z.boss)===nsp(b)&&z.difficulty===d),rate=q=>q&&q.analytics!=='입장 불가능'&&q.clearRate>0?q.clearRate*gm*100:0;
  const out=Object.entries(DUN).map(([b,l])=>l.map(([d,n,p,it,k,solo])=>{const q=cut(b,d),z=BOSS.find(z=>nsp(z[0])===nsp(b)&&z[1]===d);return {b,n,p,it:it.map((_,i)=>ivOf(n,i+1)),iv:[1,2,3].map(c=>ivOf(n,c)),k,pt:z?(z[3]?3:2):1,solo:solo||110,r:q?rate(q):p<1.1?1e6:0,lim:q?q.isPartyLimit:1};}));
  return {w:out,m:DUN_M.map(([d,n,p])=>({b:'검은 마법사',n,p:p+ivOf(n,1),kp:p,r:rate(d==='Extreme'&&x.king||cut('검은 마법사',d))}))};
};
// 지금 상승량(로그 L)에서 가장 돈이 되는 12마리. 켜 둔 종류의 파티만 쓴다
// full: 보스 목표 순. BOSS에 있는 파티(2인 60%, 허용된 보스는 3인 40%)를 전부 쓴다
const lineUp=(D,L,full)=>{
  const M=Math.exp(L)*(1+1e-9),can=(o,t)=>o.r*M>=t,w=[];
  D.w.forEach(l=>{let b=null;l.forEach(o=>{
    const ns=[];if(can(o,o.solo))ns.push([1,o.solo]);
    if(full){if(o.pt>1&&can(o,60))ns.push([2,60]);if(o.pt>2&&can(o,40)&&o.lim>=3)ns.push([3,40]);}
    else if(o.k&&simp[o.k]){if(can(o,60)&&o.lim>=2)ns.push([2,60]);if(o.it.length>2&&can(o,40)&&o.lim>=3)ns.push([3,40]);}
    ns.forEach(([n,t])=>{const v=o.p/n+(full?o.iv[n-1]:o.it[n-1]||0);if(!b||v>b.v)b={o,t,v,n};});
  });if(b)w.push(b);}); // 같은 보스에서는 기댓값이 높은 쪽. 하드 3인이 노말 솔플보다 적으면 노말 솔플 (사용자 기준 2027-01-01)
  // 카엔슬은 안 가는 보스라 제일 먼저 빼고, 윌은 데미안보다 먼저 뺀다 (사용자 우선순위)
  const dm=w.find(c=>c.o.b==='데미안'),pr=c=>c.o.b==='가디언 엔젤 슬라임'?-1:c.o.b==='윌'&&dm?Math.min(c.v,dm.v-1e-4):c.v;
  w.sort((a,b)=>pr(b)-pr(a));
  const m=D.m.map(o=>{const t=[110,...(full&&o.n==='익검마'?[60,40]:[])].find(t=>can(o,t));const z={60:2,40:3}[t]||1;return t&&{...o,t,p:o.p/z,kp:o.kp/z};}).filter(Boolean).pop(),all=w.slice(0,12);
  return {l:all,m,v:all.reduce((a,c)=>a+c.v,0)+(m?m.p/4.345:0),kv:all.reduce((a,c)=>a+c.o.p/c.n,0)+(m?m.kp/4.345:0)};
};
const upName=c=>c.o.n+' '+(LVN[c.t]||'솔플');
const lineDiff=(a,b)=>{
  const A=new Map(a.l.map(c=>[c.o.b,c])),B=new Map(b.l.map(c=>[c.o.b,c]));
  const inn=b.l.filter(c=>!A.has(c.o.b)),out=a.l.filter(c=>!B.has(c.o.b)),up=b.l.filter(c=>A.has(c.o.b)&&upName(A.get(c.o.b))!==upName(c)).map(c=>[A.get(c.o.b),c]);
  if(b.m&&(!a.m||a.m.n!==b.m.n||a.m.t!==b.m.t))up.push([a.m?{o:a.m,t:a.m.t}:null,{o:b.m,t:b.m.t}]);
  return {inn,out,up,d:b.v-a.v,dk:b.kv-a.kv};
};
const GEMD={'윈브':1.202,'나워':1.211,'스커':1.242},gmOf=(x,j)=>x.worn?1:GEMD[j]?x.gf?x.gf*1.0014:GEMD[j]:1,LVN={40:'3인',60:'2인',110:'솔플'};
const DPS=2.5e-5;
const chainKey=(c,sw)=>{
  const n=String(c.item[0]);if(c.item[9])return c.item[9];if(c.ht)return '장비:'+c.ht;
  const m=n.match(/^(스타포스|추옵|작|교체|에디큐브)\((.+?)(?: (?:\d+>\d+|\d+\/\d+%|주흔15%|프악공마|프악공|프악마))?\)$/);
  if(!m)return n;return sw.has(m[2])?'장비:'+m[2]:m[1]+':'+m[2];
};
// 목표 상승량(로그)을 채우는 최소 비용 조합. 같은 코어/장비는 앞 단계부터
const planner=(chains,max)=>{
  const S=Math.ceil(max/DPS)+1;let best=new Float64Array(S).fill(Infinity);best[0]=0;const pick=[];
  chains.forEach(ch=>{
    const nb=best.slice(),pk=new Uint8Array(S);let g=0,w=0;
    ch.forEach((c,i)=>{
      g+=c.lg;w+=c.w;const k=Math.floor(g/DPS+1e-9);
      for(let s=0;s<S;s++){const b=best[s];if(b===Infinity)continue;const t=Math.min(S-1,s+k),v=b+w;if(v<nb[t]-1e-9){nb[t]=v;pk[t]=i+1;}}
    });
    pick.push([best,pk,ch]);best=nb;
  });
  return need=>{
    let s=-1,v=Infinity;for(let i=Math.min(S-1,Math.ceil(need/DPS-1e-9));i<S;i++)if(best[i]<v){v=best[i];s=i;}
    if(s<0)return null;
    const out=[];let cur=v;
    for(let j=pick.length-1;j>=0;j--){
      const [pv,pk,ch]=pick[j],n=pk[s];if(!n)continue;
      let g=0,w=0;for(let i=0;i<n;i++){g+=ch[i].lg;w+=ch[i].w;out.push(ch[i]);}
      const k=Math.floor(g/DPS+1e-9);cur-=w;
      if(s===pick[j][0].length-1){let q=-1,d=1e-6*(1+Math.abs(cur));for(let i=Math.max(0,s-k);i<=s;i++)if(Math.abs(pv[i]-cur)<d){q=i;break;}s=q;}else s-=k;
      if(s<0)return null;
    }
    return {w:v,list:out};
  };
};
const bossPlan=(list,cap,easy)=>{
  const st=list.map(({ch,x,cells,price,weight})=>{
    const sw=new Set(cells.filter(c=>c.swap&&!c.cube).map(c=>c.fix?c.ht:c.item[0].slice(3,-1)).filter(Boolean)),mp=new Map(),gm=gmOf(x,ch[2]);
    cells.forEach((c,i)=>{
      let gv=c.gv;if(gv==null&&/^hexaStat/.test(c.item[9]||'')&&price>0)gv=c.item[7]*(weight||1)*c.item[4]*price/1e6;
      if(gv==null||!(c.item[7]>0)||gv<=0)return;
      const w=c.cube||c.fix?c.cost:gv/c.item[7]*100,o={c,i,lg:Math.log(1+gv),g:gv,w,m:costOf(c,price)??w},k=chainKey(c,sw);
      if(!mp.has(k))mp.set(k,[]);mp.get(k).push(o);
    });
    const rates=BOSS.map(b=>{const q=(b[2]==='익검마'&&x.king)||(x.cuts||[]).find(z=>z.boss===b[0]&&z.difficulty===b[1]);return q&&q.analytics!=='입장 불가능'&&q.clearRate>0?{n:b[2],r:q.clearRate*gm*100,lv:[40,60,110].filter(t=>t!==40||(b[3]&&q.isPartyLimit>=3))}:null;}).filter(Boolean);
    return {ch,x,rates,chains:[...mp.values()],L:0,M:1,D:dunOf(x,gm)};
  });
  const next=s=>{
    let need=Infinity;s.rates.forEach(b=>b.lv.forEach(t=>{const f=Math.log(t/b.r)-s.L;if(f>1e-9&&f<need)need=f;}));
    if(easy){
      // 12마리 수익이 실제로 늘어나는 첫 단계를 찾는다. 솔플만 보기를 꺼 두면 솔플로 바뀌는 단계는 건너뛴다
      need=Infinity;const now=lineUp(s.D,s.L),fs=[];
      [...s.D.w.flat(),...s.D.m].forEach(o=>{if(o.r>0&&o.r<1e6)(o.k&&simp[o.k]?[40,60,o.solo]:[o.solo||110]).forEach(t=>{const f=Math.log(t/o.r)-s.L;if(f>1e-9)fs.push(f);});});
      for(const f of fs.sort((a,b)=>a-b)){const q=lineDiff(now,lineUp(s.D,s.L+f+1e-7)),got=[...q.inn,...q.up.map(u=>u[1])];if(q.d>.05&&got.some(c=>simp.s||c.t<110)){need=f+1e-7;break;}}
    }
    s.nx=null;if(need===Infinity)return;
    const all=s.chains.reduce((a,c)=>a+c.reduce((p,q)=>p+q.lg,0),0);if(need>all)return;
    const r=planner(s.chains,need+DPS)(need);if(r)s.nx=r;
  };
  st.forEach(next);
  const out=[];let tot=0;
  while(out.length<cap){
    let b=null;st.forEach(s=>{if(s.nx&&(!b||s.nx.w<b.nx.w))b=s;});if(!b)break;
    const L0=b.L,l=b.nx.list,used=new Set(l),cost=l.reduce((a,o)=>a+o.m,0);
    const v0=b.x.vf(b.M),cells=l.sort((p,q)=>q.c.item[7]-p.c.item[7]||p.i-q.i).map(o=>{const p=b.x.vf(b.M);b.M*=1+o.g;b.L+=o.lg;const v=b.x.vf(b.M);return {...o.c,alt:null,d:v-p,sum:v-b.x.vf(1),tot:v};});
    tot+=cost;b.sum=(b.sum||0)+cost;
    const hit=[];b.rates.forEach(q=>{const up=q.lv.filter(t=>q.r*Math.exp(L0)<t-1e-6&&q.r*Math.exp(b.L)>=t-1e-6);if(up.length)hit.push({n:q.n,t:up[up.length-1],a:q.r*Math.exp(L0),b:q.r*Math.exp(b.L)});});
    const lu=lineUp(b.D,b.L,!easy),sw=lineDiff(lineUp(b.D,L0,!easy),lu);sw.lu=lu;
    if(easy){hit.length=0;[...sw.inn,...sw.up.map(u=>u[1])].forEach(c=>hit.push({n:c.o.n,t:c.t,a:c.o.r*Math.exp(L0),b:c.o.r*Math.exp(b.L)}));}
    out.push({ch:b.ch,hit,sw,cells,cost,tot,own:b.sum,dv:b.x.vf(b.M)-b.x.vf(1),v:b.x.vf(b.M)});
    b.chains=b.chains.map(c=>c.filter(o=>!used.has(o))).filter(c=>c.length);next(b);
  }
  return {goals:out,rest:st.map(s=>({ch:s.ch,done:!s.nx})),base:st.map(s=>({ch:s.ch,l:lineUp(s.D,0,!easy)}))};
};
// 전 캐릭 수익: 안 불러온 캐릭터는 이 브라우저에서 마지막으로 읽은 배율(so-last)을, 그것도 없으면 보마만 2026-12-31 배율을 쓴다
const BM0={cuts:Object.entries({'스우|Hard':4168,'스우|Extreme':74.4,'데미안|Hard':3121,'루시드|Hard':788,'윌|Hard':1624,'더스크|Chaos':1367,'듄켈|Hard':1297,'진 힐라|Hard':1134,'세렌|Hard':318,'칼로스|Easy':508,'칼로스|Normal':169.6,'대적자|Easy':400,'대적자|Normal':135.1,'카링|Easy':256.7,'카링|Normal':60.3,'흉성|Normal':70.8,'벨로나|Easy':218.9,'벨로나|Normal':37.8}).map(([k,v])=>({boss:k.split('|')[0],difficulty:k.split('|')[1],clearRate:v/100,isPartyLimit:6})),worn:1};
const lastSave=(name,x)=>{try{const o=JSON.parse(localStorage.getItem('so-last')||'{}'),f=c=>c&&{boss:c.boss,difficulty:c.difficulty,clearRate:c.clearRate,analytics:c.analytics,isPartyLimit:c.isPartyLimit};if(!(x.cuts||[]).length)return;o[name]={cuts:x.cuts.map(f),king:f(x.king)||null,worn:x.worn,gf:x.gf};localStorage.setItem('so-last',JSON.stringify(o));}catch(e){}};
const allInc=full=>{
  let o={};try{o=JSON.parse(localStorage.getItem('so-last')||'{}')||{};}catch(e){}
  const m=new Map(),miss=[],past=[];
  CH.forEach(c=>{
    const D=data[c[0]],now=D&&D.x&&(D.x.cuts||[]).length,x=now?D.x:o[c[0]]||(c[2]==='보마'?BM0:null);
    if(!x){miss.push(c[2]);return;}if(!now)past.push(c[2]);
    try{m.set(c[0],lineUp(dunOf(x,gmOf(x,c[2])),0,full));}catch(e){miss.push(c[2]);}
  });
  return {m,miss,past,sum:()=>[...m.values()].reduce((a,l)=>[a[0]+l.kv,a[1]+l.v],[0,0])};
};
// 회수 빠른 순: 캐릭터 안의 단계 순서는 지키고, 앞에서부터 몇 단계를 묶었을 때 회수(비용/늘어난 수익)가 가장 짧은 묶음부터 놓는다
const byPay=goals=>{
  const q=new Map();goals.forEach(g=>{const k=g.ch[0];if(!q.has(k))q.set(k,[]);q.get(k).push(g);});
  const out=[];let tot=0;
  for(;;){
    let b=null;
    q.forEach((l,key)=>{let c=0,d=0;l.forEach((g,i)=>{c+=g.cost;d+=g.sw.d;const w=d<.05?Infinity:c/d;if(!b||w<b.w||(w===Infinity&&b.w===Infinity&&!i&&g.cost<b.c))b={key,n:i+1,w,c};});});
    if(!b)return out;
    const l=q.get(b.key),t=l.splice(0,b.n);if(!l.length)q.delete(b.key);
    t.forEach((g,i)=>{tot+=g.cost;out.push({...g,tot,grp:b.n>1&&b.w<Infinity&&i<b.n-1?{w:b.w,to:t[b.n-1].hit.map(h=>h.n+' '+(LVN[h.t]||'솔플')).join(', ')}:null});});
  }
};
const data={};
let core={M:1,S:1,R:1,G:1},on={},rec=true,noMgd=true,cubeOn=true,mode='eff',auc={},open=new Set();
CH.forEach(c=>{on[c[0]]=1;auc[c[0]]=0;});
// 종류: 스타포스 S, 추옵 F, 작 W, 심볼 Y, 헥사스탯 H, 익셉·시드링·소울 X, 미트라·언컨 U, 직접 넣은 추가스펙 E
const KINDS=[['S','스타포스'],['F','추옵'],['W','작'],['Q','에디 큐브'],['Y','심볼'],['X','익셉·시드링·소울'],['U','미트라·언컨'],['E','추가스펙']];
let kind={S:1,F:1,W:1,Y:1,H:1,X:1,U:1,E:1};
try{const o=JSON.parse(localStorage.getItem('so-set')||'null');if(o){Object.assign(core,o.core);Object.assign(on,o.on);Object.assign(auc,o.auc);rec=o.rec!==false;noMgd=o.noMgd!==false;cubeOn=o.cubeOn!==false;Object.assign(kind,o.kind);Object.assign(simp,o.simp);if(o.srt==='pay')srt='pay';}}catch(e){}
const kindOf=c=>{const n=String(c.item[0]);if(c.fix)return 'U';if(c.cube||(c.swap&&!c.fix))return '';if(/^hexaStat/.test(c.item[9]||''))return 'H';if(c.item[9])return '';return n.startsWith('스타포스(')?'S':n.startsWith('추옵(')?'F':n.startsWith('작(')?'W':n.startsWith('추가스펙(')?'E':ARC.includes(n)||AUT.includes(n)?'Y':'X';};
const show=c=>{const k=kindOf(c);if(k&&!kind[k])return false;const q=coreOf(c.item);return !q||!!core[q];};
const keepSet=()=>{try{localStorage.setItem('so-set',JSON.stringify({kind,core,on,auc,rec,noMgd,cubeOn,simp,srt}));}catch(e){}};
const coreOf=i=>{const k=i[9]||'';return /^hexaStat/.test(k)?'':k.startsWith('mastery')?'M':k.startsWith('skill')?'S':k.startsWith('rein')?'R':k.startsWith('general')?'G':'';};

// 목록이 정말 이 캐릭터 것인지: 저장소의 캐릭터 이름과, 목록에 나온 장비를 실제로 끼고 있는지 확인
const mine=(name,grid)=>{
  try{
    const o=JSON.parse(localStorage.getItem('character-store')),q=o.state?o.state.searchResult:o.searchResult;
    if(!JSON.stringify(q.userApiData).includes(`"character_name":"${name}"`))return false;
    const has=new Set(q.userEquipData.map(e=>e.name));
    return [...grid.children].every(c=>{
      const x=readCell(c),m=x&&String(x.item[0]).match(/^(?:스타포스|추옵|작)\((.+) (?:\d+>\d+|\d+\/\d+%|주흔15%|프악공마|프악공|프악마)\)$/);
      return !m||has.has(m[1]);
    });
  }catch(e){return false;}
};
// 넥슨 자료 상태: 넥슨에 확인한 시각(at)과 다시 확인할 수 있는 시각(next, 30초 뒤). 새 자료가 없으면 same
const nexon=name=>{
  try{
    const o=JSON.parse(localStorage.getItem('character-store')),s=o.state||o,q=s.searchResult;
    if(!JSON.stringify(q.userApiData).includes(`"character_name":"${name}"`)||!q.nexonCache)return null;
    const n=Date.parse(q.nexonCache.force_available_at)||0;
    return {at:n?new Date(n-30000).toISOString():q.nexonCache.fetched_at,next:n,same:!!q.nexonCache.unchanged,busy:!!s.isLoading};
  }catch(e){return null;}
};
async function load(ch,force){
  const [name,job]=ch;
  // ask: 0 아직 안 누름, 1 누르고 기다리는 중, 2 끝남
  let ask=force?0:2,from='',t0=0,stale=false,same0=false;
  // 앞 캐릭터 자료가 남아 있으면 느린 기기에서 그 목록이 섞이므로 먼저 비운다 (끝나면 원래 값으로 되돌림)
  try{localStorage.removeItem('character-store');}catch(e){}
  const f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:-3000px;top:0;width:1400px;height:900px;border:0';
  f.src='/ko/spec-order?name='+encodeURIComponent(name)+'&preset=00000';
  const fh=hold(f);
  try{
    let prev='',same=0,g=null,d=null,wait=0;
    for(let i=0;i<60;i++){
      await sleep(700);
      try{d=f.contentDocument;}catch(e){d=null;}
      if(!d||!d.body)continue;
      if(/대기열에 있습니다|Waiting Room/.test(d.body.innerText+d.title)){if(++wait<900)i--;if(!(wait%15)||wait===1){status=ch[2]+': 사이트가 붐벼서 대기열에서 기다리는 중';draw();}continue;}
      try{const e=JSON.parse(localStorage.getItem('character-store')).state.error;if(e&&i>2)throw new Error('SITE');}catch(e){if(e.message==='SITE')throw new Error('사이트 응답 오류');}
      if(ask<2){
        const nx=nexon(name);
        if(ask===0){
          const v=nx&&!nx.busy?d.querySelector('svg.lucide-refresh-ccw'):null,b=v&&v.closest('button');
          if(nx&&!nx.busy&&Date.now()<nx.next)ask=2;                       // 방금 받은 자료(30초 이내)
          else if(b&&!b.disabled){from=nx.at;t0=Date.now();ask=1;b.click();continue;}
          else if(i>20){ask=2;stale=true;}
          else continue;
        }else if(nx&&!nx.busy&&nx.at!==from){ask=2;same0=nx.same;prev='';same=0;i=0;}
        else if(Date.now()-t0>20000){ask=2;stale=true;prev='';same=0;i=0;}
        else continue;
      }
      const j=(d.body.innerText.match(/직업 : ([^\n]+)/)||[])[1];
      const r=rootOf(d);
      if(!r||!j||j.trim()!==job)continue;
      g=r.lastElementChild;
      const sig=g.children.length+'|'+[...g.children].slice(0,12).map(x=>x.textContent).join();
      same=sig===prev&&g.children.length>5?same+1:0;prev=sig;
      if(same>=2&&mine(name,g))break;
      g=null;
    }
    if(!g)throw new Error('시간 초과');
    fixCss(d);
    const t=d.body.innerText,num=re=>(t.match(re)||[])[1]||'?';
    const A=[...g.children].map(readCell).filter(Boolean);
    const low=await lowMgd(ch);
    let map=null;
    // 코어별 환산표는 코어 칸에 커서를 올려야 생긴다. 한 칸에서 안 나오면 다른 코어 칸으로도 해 본다
    const hs=[...g.children].filter(c=>{const z=readCell(c);return z&&z.item[9]&&c.querySelector('button');}).slice(0,4);
    if(hs.length){
      for(let k=0;k<12&&!map;k++){
        const b=hs[Math.floor(k/3)%hs.length].querySelector('button');
        b.dispatchEvent(new f.contentWindow.PointerEvent('pointermove',{bubbles:true,pointerType:'mouse'}));
        await sleep(500);map=findMap(d);
      }
    }
    for(let k=0;k<60;k++){
      const b=[...g.children].map(c=>c.children[1]).find(x=>x&&x.textContent==='+');
      if(!b)break;
      b.click();await sleep(40);
    }
    const B=[...g.children].map(readCell).filter(Boolean);
    let j=0;
    A.forEach((c,i)=>{
      c.id=name+i;c.name=name;
      if(c.btn!=='+'){j++;return;}
      const s=j;
      while(j<B.length&&!(B[j].item[0]===c.item[0]&&B[j].item[1]===c.item[1]))j++;
      j++;
      c.sub=B.slice(s,j).map(x=>({...x,name,id:c.id}));
    });
    let x=null;
    try{
      const o=JSON.parse(localStorage.getItem('character-store')),q=o.state?o.state.searchResult:o.searchResult;
      if(JSON.stringify(q.userApiData).includes(`"character_name":"${name}"`)){
        const custom={};
        d.querySelectorAll('main tr').forEach(tr=>{const t=[...tr.children].map(z=>z.innerText.trim());const m=(t[0]||'').match(/^추가스펙\((.+)\)$/);if(m)custom[m[1]]=parseFloat(t[2]);});
        x={eq:q.userEquipData,e:effOf(q.calculatedData),base:q.calculatedData.boss380_hexaStat,map:map?{...map}:{},custom,cuts:q.calculatedData.bossCuts||[],worn:wearsGem(q.userEquipData),frag:fragOf(q.userApiData)};
        ch[3]=x.worn?0:GEMH[name];
        if(x.worn)gemRead(x.eq);
        else if(ch[3]){const f=gemMul(x.e,ch[4],q.userApiData.info&&q.userApiData.info.character_level);if(f>1&&f<2){x.gf=f;const km=Object.keys(x.map).map(Number).sort((a,b)=>a-b),k0=km[0],a=km.length>1&&k0<1?Math.log(x.map[String(km[km.length-1])]/x.map[String(k0)])/Math.log(km[km.length-1]/k0):.415;ch[3]=Math.pow(f,a);}}
      }
    }catch(e){}
    A.forEach(c=>{c.mgd=!!(low&&low.some(x=>c.item[0].includes(x[0])));});
    A.forEach(c=>[c,...(c.sub||[])].forEach(x=>{x.tip=mkTip(ch,x.tp,map);delete x.tp;}));
    data[name]={cells:A,x,low,price:num(/현재 적용중 가격 : ([\d.,]+)/),weight:num(/현재 가중치 : ([\d.]+)/),at:new Date(),nx:(nexon(name)||{}).at,stale,same:same0};
  }finally{fh.remove();}
  if(data[name].x){status=ch[2]+': 익검 배율을 하이퍼스탯 3번으로 읽는 중';draw();data[name].x.king=await loadKing(name);lastSave(name,data[name].x);}
}
// 익검만 하이퍼스탯 3번 프리셋으로 바꾼 배율. 못 읽으면 null (지금 켜 둔 하이퍼스탯 배율을 그대로 쓴다)
async function loadKing(name){
  try{localStorage.removeItem('character-store');}catch(e){}
  const f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:-3000px;top:0;width:1400px;height:900px;border:0';
  f.src='/ko/result?name='+encodeURIComponent(name)+'&preset=03000';
  const fh=hold(f);
  try{
    let sig='',same=0;
    for(let i=0;i<80;i++){
      await sleep(500);
      try{
        const o=JSON.parse(localStorage.getItem('character-store')),s=o.state||o,q=s.searchResult,u=q.userApiData;
        if(s.error&&i>4)return null;
        if(s.isLoading||u.original_preset!=='03000'||!JSON.stringify(u).includes(`"character_name":"${name}"`))continue;
        const k=(q.calculatedData.bossCuts||[]).find(b=>b.difficulty==='Extreme'&&b.boss.replace(/ /g,'')==='검은마법사');
        if(!k)continue;
        const g=String(k.clearRate);same=g===sig?same+1:0;sig=g;
        if(same>=2)return {...k};
      }catch(e){}
    }
    return null;
  }finally{fh.remove();}
}

const box=el('div');box.id=ID;
box.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;justify-content:center;align-items:flex-start;background:rgba(0,0,0,.6);overflow:auto;padding:32px 12px';
const card=el('div','bg-surface-gray-surface-0 outline-outline-gray-med inline-flex flex-col justify-start gap-6 rounded-2xl px-4 pt-4 pb-6 outline-1 outline-offset-[-1px]');
card.style.cssText='width:1000px;max-width:100%;position:relative';
const head=el('div'),bar=el('div','flex flex-wrap items-center gap-x-4 gap-y-2'),bar2=el('div','flex flex-wrap items-center gap-x-4 gap-y-2'),bar3=el('div','flex flex-wrap items-center gap-x-4 gap-y-2'),bar4=el('div','flex flex-wrap items-center gap-x-4 gap-y-2'),bar5=el('div','flex flex-wrap items-center gap-x-4 gap-y-2'),grid=el('div','ml-2 flex flex-wrap items-center gap-2'),note=el('div','text-text-gray-med text-xs');
head.style.cssText='display:flex;align-items:center;gap:8px 10px'+(MOB?';flex-wrap:wrap':'');
grid.style.rowGap='36px';
card.append(head,bar,bar2,bar4,bar3,bar5,grid,note);box.append(card);document.body.append(box);if(MOB){phone(true);card.style.borderRadius='0';}
if(WIN){box.style.background='#1a1a1a';box.style.padding='12px';document.documentElement.style.overflow='hidden';document.title='전캐릭 통합 스펙업 순서';}
const tipBox=el('div','bg-popover text-popover-foreground w-fit rounded-md px-3 py-1.5 text-xs text-balance');
tipBox.style.cssText='position:fixed;z-index:2147483600;display:none;pointer-events:none;max-width:280px';
box.append(tipBox);
box.addEventListener('click',e=>{if(!WIN&&e.target===box)box.style.display='none';});

const check=(label,val,color,fn)=>{
  const w=el('label','flex items-center gap-2 text-xs font-medium');w.style.cursor='pointer';
  const c=el('input');c.type='checkbox';c.checked=!!val;c.style.cssText=`width:16px;height:16px;accent-color:${color}`;
  c.onchange=()=>{fn(c.checked);draw();};
  w.append(c,document.createTextNode(label));return w;
};
const btn=(t,fn)=>{const b=el('button','text-text-gray-med hover:text-text-gray-high text-xs underline underline-offset-2');b.type='button';b.textContent=t;b.onclick=fn;return b;};
let status='',busy=false,baseOpen=false;

function showTip(c,node){
  tipBox.innerHTML=c.tip+costTip(c)+(c.tot?more(c):'');
  tipBox.style.display='block';
  const r=node.getBoundingClientRect(),w=tipBox.offsetWidth,h=tipBox.offsetHeight;
  tipBox.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';
  tipBox.style.top=(r.bottom+h+6>innerHeight&&r.top-h-6>0?r.top-h-6:Math.min(r.bottom+4,Math.max(6,innerHeight-h-6)))+'px';
}
const hideTip=()=>{tipBox.style.display='none';};

// 조각은 캐릭터마다 솔 야누스를 뺀 누적 2만 개까지만 쓴다. 효율 순으로 채우고, 못 넣은 코어는 그 뒤 단계도 뺀다
const FRAG_MAX=20000;
const fragOf=u=>{const h=u&&u.hexaSkill_used;return h&&h.sole_ErdaPrice>=0?Math.max(0,N(h.sole_ErdaPrice)-N(h.janus_piece)):null;};
const fragCap=(l,x)=>{
  let t=x.frag;if(t==null){x.fragTo=null;return;}
  const cut=new Set();
  l.forEach(z=>{
    const n=needOf(z,4),k=z.item[9]||z.item[0];if(!z.vis||!n||/야누스/.test(z.item[0]))return;
    if(cut.has(k)||t+n>FRAG_MAX){cut.add(k);z.vis=false;return;}t+=n;
  });
  x.fragTo=t;
};
const cellsOf=c=>{
    const D=data[c[0]];if(D.x)D.x.pw=(parseFloat(String(D.price).replace(/,/g,''))||0)*(parseFloat(D.weight)||1);let l=D.cells.filter(z=>!(noMgd&&z.mgd));
    if(D.x){D.x.cg={};if(cubeOn)l=cubeIn(l,D.x,c,noMgd?D.low:null);if(auc[c[0]])l=swapIn(l,D.x,c);if(kind.U){const f=fixIn(l,D.x,c);if(f.some(z=>z.fix))l=f.filter(z=>!/^추가스펙\((18언컨|51미트라)\)$/.test(z.item[0]));}l.forEach(z=>{z.vis=show(z);});fragCap(l,D.x);lines(l,D.x,c);return l.filter(z=>z.vis);}
    return l.filter(show);
};
function merged(){
  const q=CH.filter(c=>on[c[0]]&&data[c[0]]).map(cellsOf);
  const out=[];
  for(;;){
    let b=null;
    for(const l of q)if(l.length&&(!b||l[0].item[7]>b[0].item[7]))b=l;
    if(!b)return out;
    out.push(b.shift());
  }
}
function askAuc(){
  const w=el('div'),n=Object.keys(aucSaved()).length;
  w.style.cssText='position:fixed;inset:0;z-index:2147483601;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
  const c=el('div');c.style.cssText='width:420px;max-width:100%;padding:16px;border-radius:14px;background:#262626;color:#eee;font-size:13px;line-height:1.5;display:flex;flex-direction:column;gap:10px';
  const h=el('div');h.textContent='받은 시세 글을 전부 붙여넣고 적용을 누르세요.'+(n?` 지금 새 시세 ${n}개가 저장돼 있어요.`:' 지금은 '+AUC_AT+' 시세예요.');
  const t=el('textarea');t.id='so-auc-in';t.rows=6;t.style.cssText='width:100%;box-sizing:border-box;font-size:16px;padding:8px;border-radius:8px;border:1px solid #555;background:#171717;color:#eee';
  const m=el('div');m.style.cssText='min-height:18px;color:#fca5a5';
  const b=(x,on,fn)=>{const q=el('button');q.type='button';q.textContent=x;q.style.cssText='padding:8px 14px;border-radius:999px;font-weight:700;cursor:pointer;border:1px solid '+(on?'#ff6a00;background:#ff6a00;color:#fff':'#666;color:#ddd');q.onclick=fn;return q;};
  const row=el('div');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
  row.append(b('적용',1,()=>{try{const [a,x]=aucAdd(t.value);w.remove();status=`새 시세 ${a}개 적용`+(x?` (${x}개는 형식이 달라 뺐어요)`:'');draw();}catch(e){m.textContent=e.message;}}),b('닫기',0,()=>w.remove()));
  if(n)row.append(b('처음 시세로',0,()=>{localStorage.removeItem('so-auc');w.remove();status=AUC_AT+' 시세로 되돌림';draw();}));
  c.append(h,t,m,row);w.append(c);w.onclick=e=>{e.stopPropagation();if(e.target===w)w.remove();};box.append(w);t.focus();
}
function draw(){
  keepSet();aucLoad();
  head.innerHTML='<span class="font-semibold">전캐릭 통합 스펙업 순서 <span class="text-text-gray-med text-sm font-medium">'+(mode==='easy'?'-파티 줄이고 '+(srt==='pay'?'회수가 빠른 순':'다음 보스까지 비용이 적은 순'):mode==='boss'?(srt==='pay'?'-다음 보스 단계 회수가 빠른 순':'-다음 보스 단계까지 비용이 적은 순'):'-100억당 최종뎀 순')+' <span style="font-size:11px;opacity:.7">v1.17.0</span></span></span>';
  const st=el('span','text-text-gray-med text-xs');st.textContent=status;head.append(st);
  [['eff','효율 순'],['boss','보스 목표 순'],['easy','파티 간소화']].forEach(([k,t])=>{const b=el('button');b.type='button';b.textContent=t;b.style.cssText='padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer;border:1px solid #ff6a00;'+(mode===k?'background:#ff6a00;color:#fff':'color:#ff6a00');b.onclick=()=>{mode=k;box.scrollTop=0;draw();};head.append(b);});
  const got=c=>data[c[0]]&&!data[c[0]].err,full=ALL.every(got);
  const all=btn(full?'전체 새로고침':'전체 불러오기',()=>run(ALL,true));all.title='넥슨에서 최신 정보를 받아 다시 계산';all.style.marginLeft='auto';
  const x=btn('닫기',()=>{if(WIN)window.close();else if(MOB)phone(false);else box.style.display='none';});head.append(all,x);
  bar.innerHTML='';bar2.innerHTML='';
  CH.forEach(c=>{
    const w=el('div','flex items-center gap-1');
    w.append(check(c[2],got(c)&&on[c[0]],'#ff6a00',v=>{on[c[0]]=v;if(v&&!got(c))run([c],true);}));
    const r=btn(now===c?'불러오는 중':waitQ.includes(c)?'대기 중':data[c[0]]&&data[c[0]].err?'실패 ↻':got(c)?'↻':'불러오기',()=>run([c],true));r.title=c[2]+'만 넥슨에서 최신 정보로 갱신'+(data[c[0]]&&data[c[0]].nx?' ('+hm(data[c[0]].nx)+' 확인)':'');w.append(r);
    bar.append(w);
  });
  const gl=CH.filter(got);if(gl.length>1)bar.append(btn(gl.every(c=>on[c[0]])?'전체 해제':'전체 선택',()=>{const v=!gl.every(c=>on[c[0]]);gl.forEach(c=>on[c[0]]=v);draw();}));
  bar2.append(check('본인 스펙 추천구간 보기',rec,'#ff6a00',v=>rec=v),check('주스탯 27% 미만 마가데 빼기',noMgd,'#ff6a00',v=>noMgd=v));
  bar2.append(Object.assign(el('span','text-xs font-medium','코어')),check('마스터리 코어',core.M,'#a23bff',v=>core.M=v),check('스킬 코어',core.S,'#f5b800',v=>core.S=v),check('강화 코어',core.R,'#2b7fff',v=>core.R=v),check('공용 코어',core.G,'#12c24a',v=>core.G=v),check('헥사스탯',kind.H,'#ff6a00',v=>kind.H=v));
  bar4.innerHTML='<span class="text-xs font-medium">종류</span>';
  KINDS.forEach(([k,t])=>bar4.append(k==='Q'?check(t,cubeOn,'#8bc34a',v=>cubeOn=v):check(t,kind[k],'#ff6a00',v=>kind[k]=v)));
  const kAll=KINDS.every(([k])=>k==='Q'?cubeOn:kind[k]);
  bar4.append(btn(kAll?'전체 해제':'전체 선택',()=>{KINDS.forEach(([k])=>{if(k==='Q')cubeOn=!kAll;else kind[k]=!kAll;});draw();}));
  bar3.innerHTML='<span class="text-xs font-medium">옥션 교체</span>';
  CH.forEach(c=>bar3.append(check(c[2],auc[c[0]],'#ff6a00',v=>auc[c[0]]=v)));
  bar3.append(btn(CH.every(c=>auc[c[0]])?'전체 해제':'전체 선택',()=>{const v=!CH.every(c=>auc[c[0]]);CH.forEach(c=>auc[c[0]]=v);draw();}));
  bar3.append(btn('시세 넣기',askAuc));
  bar5.innerHTML='';bar5.style.display=mode!=='eff'?'':'none';
  if(mode!=='eff'){
    bar5.append(Object.assign(el('span','text-xs font-medium'),{textContent:'정렬'}));
    [['cost','비용 적은 순'],['pay','회수 빠른 순']].forEach(([k,t])=>{const b=el('button');b.type='button';b.textContent=t;b.style.cssText='padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;cursor:pointer;border:1px solid #2e9e4f;'+(srt===k?'background:#2e9e4f;color:#fff':'color:#4cc46f');b.onclick=()=>{srt=k;draw();};bar5.append(b);});
  }
  if(mode==='easy')bar5.append(Object.assign(el('span','text-xs font-medium'),{textContent:'볼 단계'}),check('솔플',simp.s,'#ff6a00',v=>simp.s=v),check('광휘 보스 파티',simp.g,'#ff6a00',v=>simp.g=v),check('새 던전·익세 파티',simp.n,'#ff6a00',v=>simp.n=v));
  hideTip();grid.innerHTML='';
  const fr=document.createDocumentFragment();
  const add=(c,mark)=>{
    const n=el('div','relative cursor-pointer',c.html);
    if(!rec)n.querySelectorAll('[class*="opacity-"]').forEach(e=>e.classList.remove('opacity-30','opacity-0'));
    const l=el('div');l.textContent=CH.find(x=>x[0]===c.name)[2];
    l.style.cssText='position:absolute;left:0;right:0;top:57px;text-align:center;font-size:11px;line-height:14px;font-weight:600;color:var(--text-gray-med)';
    n.append(l);
    const m=el('div');m.className='so-cost';m.textContent=won(c.ex);m.style.cssText='position:absolute;left:-6px;right:-6px;top:71px;text-align:center;font-size:11px;line-height:14px;font-weight:700;white-space:nowrap;color:#f5b800';
    n.append(m);
    if(c.swap){const w=el('div');w.textContent=c.cube?'에디':c.fix?c.lab:'교체';w.style.cssText='position:absolute;left:-4px;top:-8px;z-index:20;padding:1px 6px;border-radius:999px;background:'+(c.cube?'#3f8f1f':c.fix?'#7c3aed':'#e11d48')+';color:#fff;font-size:10px;font-weight:700';n.append(w);n.querySelectorAll('[class*="opacity-"]').forEach(e=>e.classList.remove('opacity-30'));}
    if(mark){
      const b=el('button','bg-primary-500 absolute -top-1.5 -right-1.5 z-20 flex size-5 items-center justify-center rounded-full text-xs leading-none font-bold text-white shadow-md');
      b.type='button';b.textContent=mark;
      b.onclick=e=>{e.stopPropagation();open.has(c.id)?open.delete(c.id):open.add(c.id);draw();};
      n.append(b);
    }
    if(!MOB){n.onmouseenter=()=>showTip(c,n);n.onmouseleave=hideTip;}n.onclick=()=>showTip(c,n);
    fr.append(n);
  };
  const put=c=>{
    if(c.sub&&open.has(c.id))c.sub.forEach((s,i)=>add(s,i?'':'−'));
    else add(c,c.sub?'+':'');
  };
  let noCut=[],noKing=[];const priceOf=n=>parseFloat(String(data[n].price).replace(/,/g,''))||0;
  if(mode!=='eff'){
    const easy=mode==='easy',eok=v=>(Math.round(v*10)/10).toLocaleString()+'억';
    const use=CH.filter(c=>on[c[0]]&&data[c[0]]&&data[c[0]].x);noCut=use.filter(c=>!(data[c[0]].x.cuts||[]).length);noKing=use.filter(c=>!data[c[0]].x.king);
    const P=bossPlan(use.map(c=>({ch:c,cells:cellsOf(c),x:data[c[0]].x,price:priceOf(c[0]),weight:parseFloat(data[c[0]].weight)||1})),40,easy);if(srt==='pay')P.goals=byPay(P.goals);
    const I=allInc(!easy),two=(a,b)=>`결정석 <b style="font-size:inherit">${eok(a)}</b> · 물욕템 포함 <b style="font-size:inherit">${eok(b)}</b>`,nowAll=I.sum();
    P.goals.forEach(g=>{I.m.set(g.ch[0],g.sw.lu);g.all=I.sum();});
    stamp(P.goals.flatMap(g=>g.cells),priceOf);
    if(P.base.length){
      const w=el('details');w.style.cssText='flex:0 0 100%;font-size:12px;line-height:1.6;padding:8px 12px;border-radius:10px;border:1px solid rgba(128,128,128,.35)';w.open=baseOpen;w.ontoggle=()=>{baseOpen=w.open;};
      w.innerHTML='<summary style="cursor:pointer;font-weight:700;font-size:12px">'+(easy?'지금 이 방식으로 도는':'지금 배율로 잡는')+' 12마리 <span style="font-weight:500">· 전 캐릭 주 '+two(...nowAll)+(I.miss.length?' ('+I.miss.join(', ')+' 빠짐)':'')+'</span></summary>'+P.base.map(b=>`<div style="margin-top:6px"><b style="color:#ff8a3d;font-size:12px">${b.ch[2]}</b> 주 ${two(b.l.kv,b.l.v)} <span style="opacity:.8">${b.l.l.map(upName).join(', ')}${b.l.m?' · 월 '+b.l.m.n:''}</span></div>`).join('');
      fr.append(w);
    }
    const swap=g=>{const q=g.sw,t=[];
      if(q.inn.length)t.push(`<b style="font-size:12px">${q.inn.map(upName).join(', ')}</b> 들어오고 ${q.out.length?q.out.map(c=>c.o.n).join(', ')+' 빠짐':'빠지는 보스 없음'}`);
      q.up.forEach(([a,b])=>t.push(`${a?upName(a)+' → ':''}<b style="font-size:12px">${upName(b)}</b>`));
      return `<div style="font-size:12px;margin-top:2px">${t.join(' · ')}</div>`+pay(g)+inc(g)+tail(g)+after(q);};
    const pay=g=>{const d=g.sw.d,k=g.cost/d;return d<.05?`<div style="font-size:12px;opacity:.7">주간 수익은 ${d<-.05?eok(d):'그대로'}</div>`:`<div style="font-size:12px;color:#7ddf8a">주 +${eok(d)} (결정석 ${g.sw.dk<0?'':'+'}${eok(g.sw.dk)}) · ${k<1?'1주 안에':'약 '+Math.round(k).toLocaleString()+'주면'} 회수</div>`;},
      inc=g=>`<div style="font-size:11px;line-height:1.55;opacity:.9">${g.ch[2]} 주 ${two(g.sw.lu.kv,g.sw.lu.v)}<br>전 캐릭 주 ${two(...g.all)}</div>`,
      tail=g=>g.grp&&!(g.cost/g.sw.d<g.grp.w*1.3&&g.sw.d>=.05)?`<div style="font-size:11px;opacity:.75">${g.grp.to}까지 묶으면 ${g.grp.w<1?'1주 안에':'약 '+Math.round(g.grp.w).toLocaleString()+'주면'} 회수라 먼저 나와요</div>`:'';
    // 누르면 펼쳐지는, 이 단계를 마친 뒤의 12마리 (바뀐 보스는 초록)
    const after=q=>{const nw=new Set([...q.inn,...q.up.map(u=>u[1])].map(c=>c.o.n)),nm=c=>nw.has(c.o.n)?`<b style="font-size:11px;color:#7ddf8a">${upName(c)}</b>`:upName(c);
      return `<details style="font-size:11px;line-height:1.5;margin-top:2px"><summary style="cursor:pointer;opacity:.75;font-size:11px">${nw.size?'바뀐 뒤 잡는 보스':'잡는 보스(구성 그대로)'} ${q.lu.l.length}마리</summary><div style="font-size:11px;opacity:.9;padding:2px 0 2px 12px">${q.lu.l.map(nm).join(', ')}${q.lu.m?' · 월 '+nm({o:q.lu.m,t:q.lu.m.t}):''}${!easy&&q.out.length?`<div style="font-size:11px;opacity:.75">빠짐: ${q.out.map(c=>c.o.n).join(', ')}</div>`:''}</div></details>`;};
    P.goals.forEach((g,i)=>{
      const h=el('div');h.style.cssText='flex:0 0 100%;padding:10px 12px;border-radius:10px;background:rgba(255,106,0,.12);font-size:13px;line-height:1.55;margin-top:'+(i?'10px':'0');
      h.innerHTML=`<div style="font-weight:700"><span style="color:#ff8a3d">${i+1}. ${g.ch[2]}</span> ${g.hit.map(q=>`${q.n} ${LVN[q.t]||'솔플'}`).join(', ')}</div><div style="font-size:12px;opacity:.85">${g.hit.map(q=>`${q.n} ${q.a.toFixed(1)}% → ${q.b.toFixed(1)}%`).join(' · ')}</div>${easy?swap(g):pay(g)+inc(g)+tail(g)+after(g.sw)}<div style="font-size:13px">${g.ch[2]} 누적 <b style="font-size:15px;color:#f5b800">${won(g.own)}</b> · 헥환 +${Math.round(g.dv).toLocaleString()} (${Math.round(g.v).toLocaleString()})</div><div style="font-size:11px;opacity:.7">이번 단계만 ${won(g.cost)} · 기운 ${g.cells.reduce((a,c)=>a+needOf(c,3),0).toLocaleString()}개 · 조각 ${g.cells.reduce((a,c)=>a+needOf(c,4),0).toLocaleString()}개 · 전 캐릭 합계 ${won(g.tot)}</div>`;
      fr.append(h);g.cells.forEach(put);
    });
    if(!P.goals.length)fr.append(el('div','text-xs','추천 항목만으로 갈 수 있는 다음 단계가 없어요.'));
  }else{const l=merged();stamp(l,priceOf);l.forEach(put);}
  if(!CH.some(c=>data[c[0]])){fr.textContent='';const e=el('div','text-sm','보고 싶은 캐릭터의 <b>불러오기</b>를 누르세요. 위의 <b>전체 불러오기</b>는 보마를 뺀 6캐릭을 불러와요.');e.style.cssText='flex:0 0 100%;padding:28px 12px;text-align:center;line-height:1.7';fr.append(e);}
  grid.append(fr);
  const have=CH.filter(c=>data[c[0]]&&data[c[0]].cells.length);
  const lows=have.map(c=>{const l=data[c[0]].low;return l===null?c[2]+' 확인 못 함':l.length?c[2]+' '+l.map(x=>x[1]+' '+x[2]+'%').join('·'):'';}).filter(Boolean);
  note.style.whiteSpace='pre-line';const Z=mode==='eff'?null:allInc(mode!=='easy');
  note.textContent='노란 숫자는 작업마다 드는 평균 메소예요. '+(MOB?'누르면':'커서를 올리면')+' 그 지점까지의 누적이 보여요. 스타포스는 사이트 설정(샤타, 터졌을 때 노작값 포함) 그대로, 코어는 조각값만(기운 제외)이에요. 물음표(익셉·시드링·소울 등)는 사이트에 비용이 안 나와서 누적에서 빠져요.\n'+(mode==='easy'?'솔플은 110%(노말 카링만 115%), 파티는 광휘가 나오는 보스(하드 이상 대적자·흉성·림보·벨로나·발드릭스·유피테르)와 12마리에 새로 들어오면서 낮은 보스를 밀어내는 보스(익스우·노흉·노림·노발·노유피), 그리고 하세렌보다 훨씬 더 버는 익세만 봐요. 3인 40%, 2인 60%이고 익스우와 노흉은 2인부터예요. 주간 수익은 결정석에 물욕템 기댓값(시세 메이플증권 '+dpAt+', 확률 메소캐라 추정, 전 캐릭 드롭 325%)을 더한 어림값이고, 검은마법사는 월 수익을 주로 나눴어요. 자리가 모자라면 윌을 데미안보다 먼저 빼요.\n':'')+(mode==='boss'?'주간 수익은 결정석에 물욕템 기댓값(시세 메이플증권 '+dpAt+', 확률 메소캐라 추정, 전 캐릭 드롭 325%)을 더한 어림값이고, 회수는 이번 단계 비용을 늘어난 수익으로 나눈 거예요. 검은마법사는 월 수익을 주로 나눴어요.\n':'')+(Z?'전 캐릭 수익은 위 단계부터 차례로 다 했을 때 값이고, 챌린저스 월드인 호영 수익도 들어 있어요.'+(Z.past.length?' 지금 안 불러온 캐릭은 마지막으로 읽은 배율로 넣었어요('+Z.past.join(', ')+').':'')+(Z.miss.length?' 한 번도 안 불러온 캐릭은 빠져 있어요('+Z.miss.join(', ')+').':'')+'\n':'')+(mode!=='eff'?'3인 40% · 2인 60% · 솔플 110%(하카링은 3인 없이 2인부터). 익검은 하이퍼스탯 3번 배율이에요. 윈브·나워·스커는 보석 낀 배율이고, 지금 안 끼고 있으면 추정값이에요. 심볼의 포스 효과와 소울·시드링·익셉은 계산에서 빠져 있어요.\n'+(noKing.length?'익검 하이퍼 3번을 못 읽어 지금 하이퍼스탯으로 계산: '+noKing.map(c=>c[2]).join(', ')+'\n':'')+(noCut.length?'보스 배율을 못 읽음: '+noCut.map(c=>c[2]).join(', ')+'\n':''):'')+(noMgd&&lows.length?'뺀 마가데: '+lows.join(', ')+'\n':'')+(have.some(c=>data[c[0]].x)?'조각은 야누스를 빼고 캐릭터마다 누적 '+FRAG_MAX.toLocaleString()+'개까지만 써요(지금 → 다 했을 때): '+have.filter(c=>data[c[0]].x).map(c=>{const x=data[c[0]].x;return c[2]+' '+(x.frag==null?'못 읽음(제한 없음)':x.frag.toLocaleString()+(x.fragTo==null?'':' → '+x.fragTo.toLocaleString()));}).join(', ')+'\n':'')+(have.length?'적용 중인 조각 가격(만) / 교환불가 가중치: '+have.map(c=>`${c[2]} ${data[c[0]].price}/${data[c[0]].weight}`).join(', '):'');
}
let now=null;const waitQ=[];
function hm(t){const d=new Date(t),n=new Date(),p=x=>String(x).padStart(2,'0');return (d.toDateString()===n.toDateString()?'':(d.getMonth()+1)+'/'+d.getDate()+' ')+p(d.getHours())+':'+p(d.getMinutes());}
async function run(list,force){
  // 불러오는 중에 누른 캐릭터는 차례를 기다렸다가 이어서 불러온다
  if(busy){list.forEach(c=>{if(c!==now&&!waitQ.includes(c))waitQ.push(c);});draw();return;}
  busy=true;list.forEach(c=>{on[c[0]]=true;});if(list===ALL)dpPull();
  const keep=localStorage.getItem('character-store');let bad=[],todo=list;
  for(let t=0;t<2&&todo.length;t++){
    const miss=[];
    for(let i=0;i<todo.length;i++){
      now=todo[i];status=`${todo[i][2]} ${t?'다시 ':''}${force?'최신 정보로 갱신':'불러오는'} 중 (${i+1}/${todo.length})`;draw();
      try{await load(todo[i],force);}catch(e){miss.push(todo[i]);if(!data[todo[i][0]])data[todo[i][0]]={cells:[],err:1};}
    }
    todo=miss;if(miss.length&&!t){status='사이트 응답이 늦어 잠시 뒤 다시 시도';draw();await sleep(4000);}
  }
  bad=todo.map(c=>c[2]);
  try{if(keep)localStorage.setItem('character-store',keep);}catch(e){}
  const nomap=CH.filter(c=>{const D=data[c[0]];return D&&D.x&&!Object.keys(D.x.map).length&&D.cells.some(z=>z.item[9]&&!/^hexaStat/.test(z.item[9]));}).map(c=>c[2]),old=list.filter(c=>data[c[0]]&&data[c[0]].stale&&!bad.includes(c[2])).map(c=>c[2]),nov=list.filter(c=>data[c[0]]&&data[c[0]].same).map(c=>c[2]),ats=CH.map(c=>data[c[0]]&&data[c[0]].nx).filter(Boolean).sort();
  status=(bad.length?bad.join(', ')+' 실패 · ':'')+(nomap.length?'코어 상승량은 효율로 추정'+(nomap.length<ats.length?'('+nomap.join(', ')+')':'')+' · ':'')+(old.length?old.join(', ')+' 갱신 안 됨(이전 자료) · ':'')+(ats.length?'넥슨 확인 '+hm(ats[0])+(hm(ats[0])!==hm(ats[ats.length-1])?' ~ '+hm(ats[ats.length-1]):''):new Date().toTimeString().slice(0,5)+' 기준')+(force&&nov.length?' · 새 자료 없음: '+nov.join(', '):'');
  busy=false;now=null;draw();
  if(waitQ.length)await run(waitQ.splice(0),true);
}
(MOB?window:box).addEventListener('scroll',hideTip);
if(MOB)box.addEventListener('click',e=>{if(!e.target.closest('.cursor-pointer'))hideTip();});
status='';draw();
dpPull().then(()=>draw());
aucPull().then(at=>{if(at){if(!busy)status='옥션 시세 '+at+' 것으로 갱신';draw();}});
};
const start=()=>{
  const b=document.getElementById('so-all');
  if(b&&MOB){phone(true);return;}
  if(b&&b.style.display!=='none')return;
  main().catch(e=>alert('통합 스펙업 순서 오류: '+e.message));
};
const openWin=()=>{
  if(MOB){start();return true;}
  const w=Math.min(1060,screen.availWidth),h=Math.min(950,screen.availHeight);
  const p=window.open(URL_,'so-win',`popup=yes,width=${w},height=${h},left=${(screen.availLeft||0)+screen.availWidth-w},top=${screen.availTop||0}`);
  if(p)p.focus();
  return !!p;
};
const ask=()=>{
  if(document.getElementById('so-all-ask'))return;
  const n=document.createElement('button');
  n.id='so-all-ask';n.type='button';n.textContent='팝업이 차단됐어요. 여기를 누르면 새 창이 열려요';
  n.style.cssText='position:fixed;left:50%;top:120px;transform:translateX(-50%);z-index:2147483647;padding:14px 22px;border-radius:12px;background:#ff6a00;color:#fff;font-size:15px;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.5);cursor:pointer';
  n.onclick=()=>{if(openWin())n.remove();};
  document.body.append(n);
};
const byHash=()=>{
  const win=location.hash==='#allspecwin';
  if(!win&&location.hash!=='#allspec')return;
  history.replaceState(history.state,'',location.pathname+location.search);
  if(!win&&!WIN&&!openWin())ask();
};
window.addEventListener('hashchange',byHash);
byHash();
if(WIN){setTimeout(start,1500);return;}
setInterval(()=>{
  if(MOB)handle();
  const on=MOB||/\/spec-order/.test(location.pathname),b=document.getElementById('so-all-btn');
  if(on&&!b){
    const n=document.createElement('button');
    n.id='so-all-btn';if(MOB)n.className='mp-btn';n.type='button';n.textContent='전캐릭 스펙업';
    n.style.cssText='pointer-events:auto;position:fixed;left:'+(MOB?'12px;bottom:calc(132px + env(safe-area-inset-bottom))':'16px;bottom:16px')+';z-index:2147483000;padding:8px 14px;border-radius:999px;background:#ff6a00;color:#fff;font-size:13px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.4);cursor:pointer';
    n.onclick=openWin;document.body.append(n);
  }else if(!on&&b)b.remove();
},1500);
})();
