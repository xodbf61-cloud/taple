// ==UserScript==
// @name         보스 배율 모아보기
// @namespace    maplescouter-boss
// @version      3.1
// @updateURL    https://raw.githubusercontent.com/xodbf61-cloud/taple/main/boss_auto.user.js
// @downloadURL  https://raw.githubusercontent.com/xodbf61-cloud/taple/main/boss_auto.user.js
// @description  7캐릭 보스 배율을 새 창에 모아보기 (가호 5, 윈브·나워·스커는 보석)
// @match        https://maplescouter.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// @inject-into  auto
// ==/UserScript==
(()=>{
'use strict';
if(window.top!==window.self)return;
const WNAME='myboss-win',WIN=window.name===WNAME||location.hash==='#mybosswin',URL_='/ko/sitemap#mybosswin';
// 닉네임, 직업, 줄임말, 보석 [일반 환산, 헥사 환산, 배율, 세렌 보정] (환산은 12/25, 윈브·스커 배율은 12/28에 잰 비율). 이미 끼고 있으면 곱하지 않는다
const CH=[['쌀포풍','섀도어','섀도어'],['윙포풍','윈드브레이커','윈브',[1.0778,1.0795,1.202,.999]],['박쥐포풍','나이트워커','나워',[1.082,1.08,1.211]],['토끼포풍','렌','렌'],['활포풍','보우마스터','보마'],['상어포풍','스트라이커','스커',[1.094,1.096,1.242]],['우치포풍','호영','호영']];
const MOB=/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
// 폰에서는 사이트 화면과 광고를 숨기고 이 화면만 문서처럼 보여준다 (사파리 스크롤·터치 문제 방지)
const phone=v=>{
  if(!MOB)return;
  if(!document.getElementById('br-on-css')){
    const s=document.createElement('style');s.id='br-on-css';
    s.textContent=`html.br-on,html.br-on body{overflow:auto!important;overflow-x:hidden!important;height:auto!important;max-height:none!important;position:static!important;margin:0!important;padding:0!important;width:100%!important;pointer-events:auto!important;touch-action:auto!important;background:#1a1a1a!important;transform:none!important}html.br-on body>*:not(#myboss):not(.br-on-hold){display:none!important}html.br-on #myboss{display:block!important;position:static!important;inset:auto!important;width:100%!important;max-width:none!important;min-width:0!important;height:auto!important;min-height:100vh!important;margin:0!important;padding:8px 0 90px!important;border:0!important;box-sizing:border-box!important;overflow:visible!important;background:#1a1a1a!important;opacity:1!important;transform:none!important;pointer-events:auto!important}html:not(.br-on) #myboss{display:none!important}`;
    document.head.append(s);
  }
  if(v){phone.y=scrollY;document.documentElement.classList.add('br-on');scrollTo(0,0);}
  else{document.documentElement.classList.remove('br-on');if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);scrollTo(0,phone.y||0);}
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
  const h=document.createElement('div');h.className='br-on-hold';h.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
  f.style.cssText='position:absolute;left:0;top:0;width:1400px;height:1000px;border:0';h.append(f);document.body.append(h);return h;
};
// 창이 열릴 때 사이트 스타일 파일을 못 받았으면, 정상으로 열린 페이지의 스타일을 다시 붙인다
const cssOk=()=>{const t=document.createElement('div');t.className='flex flex-wrap';t.style.cssText='position:absolute;visibility:hidden';document.body.append(t);const ok=getComputedStyle(t).flexWrap==='wrap';t.remove();const b=document.getElementById('myboss');if(b)b.classList.toggle('br-raw',!ok);return ok;};
const fixCss=d=>{
  try{
    if(cssOk())return;
    d.documentElement.className.split(/\s+/).filter(Boolean).forEach(c=>document.documentElement.classList.add(c));
    if(d.documentElement.dataset.theme)document.documentElement.dataset.theme=d.documentElement.dataset.theme;
    d.querySelectorAll('link[rel="stylesheet"]').forEach(l=>{const n=document.createElement('link');n.rel='stylesheet';n.href=l.href;n.onload=cssOk;document.head.append(n);});
  }catch(e){}
};
const main=()=>{
if(document.getElementById('myboss')){phone(true);return;}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const store=()=>{const o=JSON.parse(localStorage.getItem('character-store'));return o.state?o.state.searchResult:o.searchResult;};
const COL={'불가능':['#52525b','#fff'],'파티 최소컷':['#7c2d12','#fdba74'],'파티격 가능':['#1e3a8a','#93c5fd'],'솔플 최소컷':['#7c2d12','#fdba74'],'솔플 가능':['#14532d','#86efac'],'솔플 여유컷':['#7f1d1d','#fca5a5']};
const SHOW=['파티 최소컷','파티격 가능','솔플 최소컷','솔플 가능'];
const DIF={Extreme:'익스트림',Hard:'하드',Chaos:'카오스',Normal:'노말',Easy:'이지',Destiny:'데스티니',Champion:'챔피언'};
const relabel=(r,lim)=>r>=2?'솔플 여유컷':r>=1.1?'솔플 가능':r>=.9?'솔플 최소컷':lim>1&&r*lim>=(lim>=6?1.6:1.1)?'파티격 가능':lim>1&&r*lim>=.9?'파티 최소컷':'불가능';
const fmtR=r=>(r*100>=100?(r*100).toFixed(1):(r*100).toFixed(2))+'%';
const fmtT=(r,min)=>{const s=Math.round(min*60/r),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h}시간 ${m}분`:m?`${m}분 ${s%60}초`:`${s}초`;};
const n0=v=>Math.round(v).toLocaleString();
const data={};let queue=[],cur=null,stop=false,all=false,step='',t0=0,tAll=0,done=0,total=0,styles={};

const tipOf=async(d,w,b)=>{
  b.dispatchEvent(new w.PointerEvent('pointermove',{bubbles:true,pointerType:'mouse'}));
  let c=null;
  for(let i=0;i<14&&!c;i++){await sleep(25);const id=b.getAttribute('aria-describedby'),x=id&&d.getElementById(id);c=x&&x.closest('[data-slot=tooltip-content]');}
  let h='';
  if(c){const k=c.cloneNode(true);k.querySelectorAll('[role=tooltip]').forEach(e=>{const p=e.parentElement;e.remove();if(p&&p!==k&&!p.children.length&&!p.textContent.trim())p.remove();});k.querySelectorAll('[data-slot=tooltip-arrow]').forEach(e=>e.remove());h=k.innerHTML;}
  b.dispatchEvent(new w.PointerEvent('pointerout',{bubbles:true,pointerType:'mouse',relatedTarget:d.body}));
  return h;
};
const gridOf=d=>{const i=d.querySelector('main img[src*="bossIcon"]');let g=i;while(g&&g.parentElement&&!(/flex-wrap/.test(g.className)&&g.children.length>4))g=g.parentElement;return g&&/flex-wrap/.test(g.className)?g:null;};

async function load(ch,fresh){
  const [name,,,gem0]=ch;let gem=gem0;
  step='1/3 페이지 불러오기';
  const f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:-3000px;top:0;width:1400px;height:1000px;border:0';
  f.src='/ko/result?name='+encodeURIComponent(name)+'&preset=00000';
  const fh=hold(f);
  try{
    let d,g,sig='',same=0;
    const ready=async()=>{
      sig='';same=0;
      for(let i=0;i<90;i++){
        if(stop)throw new Error('취소');
        await sleep(500);
        try{d=f.contentDocument;if(!d||!d.body)continue;
          const q=store();if(!JSON.stringify(q.userApiData).includes(`"character_name":"${name}"`))continue;
          if(!new RegExp('Lv\\.\\d+\\s*'+name).test(d.body.innerText))continue;
          g=gridOf(d);if(!g)continue;
          const s=g.innerText;same=s===sig?same+1:0;sig=s;
          if(same>=2)return;
        }catch(e){}
      }
      throw new Error('시간 초과. 사이트에 사람 확인 창이 떠 있는지 봐주세요');
    };
    await ready();fixCss(d);
    if(fresh){
      step='사이트 정보 갱신 중';
      const hd=[...d.querySelectorAll('main *')].filter(e=>new RegExp('^Lv\\.\\d+\\s*'+name).test(e.textContent.trim())).pop();
      let p=hd,b=null;for(let i=0;i<4&&p&&!b;i++){b=p.querySelector('button');p=p.parentElement;}
      if(b){b.click();await sleep(2500);await ready();}
    }
    step='2/3 보스컷 읽기';
    if(gem&&(store().userEquipData||[]).some(e=>String(e&&e.iconUrl||'').includes('KEMHJOJD')))gem=null;
    // 보석 효과는 고정 배율 대신 지금 효율로 계산한다 (보공 65, 공 30, 9레벨당 LUK 1, 기본 스탯 10·공 3. 보석을 낀 캐릭터를 읽으면 so-gem의 잠재를 쓴다)
    if(gem)try{const q=store(),e=q.calculatedData.specEfficiency,N=v=>+v||0;let o={bd:65,ap:30,ig:[],lk:1};try{const t=JSON.parse(localStorage.getItem('so-gem')||'null');if(t&&t.ap>=0&&t.bd>=0&&Array.isArray(t.ig))o=t;}catch(_){}
      const x0=N(e.igreff1_380)/(.038+3.8*N(e.igreff1_380));let x1=x0;o.ig.forEach(v=>{x1*=1-v/100;});
      const lv=+(q.userApiData.info||{}).character_level||285,fm=(1+o.bd*N(e.dmgeff1))*(1+o.ap*N(e.atkPereff1))*(1-3.8*x1)/(1-3.8*x0)*(1+(10+(name==='박쥐포풍'?o.lk*Math.floor(lv/9):0))*N(e.mainStateff1)+10*(N(e.subStateff1)+N(e.ssubStateff1))+3*N(e.atkeff1));
      if(fm>1&&fm<2){const h=Math.pow(fm,.415);gem=[h,h,fm*1.0014,.997];}}catch(_){}
    const c=store().calculatedData,min=(c.bossCutsOpts&&c.bossCutsOpts.bossTime)||20,cuts=c.bossCuts||[],w=f.contentWindow,cards=[];
    for(const x of g.children){
      const img=x.querySelector('img[src*="bossIcon"]');if(!img)continue;
      const src=img.getAttribute('src'),dif=src.split('/').pop().split('_')[0].toLowerCase();
      const pc=[...x.querySelectorAll('div')].find(e=>!e.children.length&&/^[\d,.]+%$/.test(e.textContent.trim()));if(!pc)continue;
      const shown=parseFloat(pc.textContent.replace(/,/g,''))/100;
      const cut=cuts.filter(z=>z.difficulty.toLowerCase()===dif).sort((a,b)=>Math.abs(a.clearRate-shown)-Math.abs(b.clearRate-shown))[0];
      if(!cut||Math.abs(cut.clearRate-shown)>.002*Math.max(1,shown))continue;
      const lab=[...x.querySelectorAll('div')].find(e=>!e.children.length&&COL[e.textContent.trim()]),was=lab?lab.textContent.trim():cut.analytics;
      if(lab&&!styles[was])styles[was]=lab.getAttribute('style')||'';
      const r=cut.clearRate*(gem?gem[2]*(cut.boss==='세렌'?gem[3]||.9925:1):1),label=gem&&cut.analytics!=='입장 불가능'?relabel(r,cut.isPartyLimit):was;
      cards.push({x,src,lab,pc,r,label,stat:cut.bossStat*(gem?gem[1]:1),was,boss:(DIF[cut.difficulty]||cut.difficulty)+' '+cut.boss,time:fmtT(r,min)});
    }
    if(!cards.length)throw new Error('보스 카드를 찾지 못했어요');
    let k=0;const want=cards.filter(z=>SHOW.includes(z.label));
    for(const z of cards){
      const src=z.x.firstElementChild||z.x,bs=[...z.x.querySelectorAll('button[data-slot="tooltip-trigger"]')],tips=[];
      z.marks=bs.filter(b=>!b.querySelector('img')).map(b=>b.textContent.trim()).filter(Boolean);
      if(want.includes(z)){
        step=`3/3 설명창 읽기 ${++k}/${want.length}`;
        for(const b of bs){if(stop)throw new Error('취소');tips.push(await tipOf(d,w,b));}
      }
      z.lab&&z.lab.setAttribute('data-br','lab');z.pc.setAttribute('data-br','pc');
      const st=[...z.x.querySelectorAll('div')].find(e=>!e.children.length&&/^\d{1,3}(,\d{3})+$/.test(e.textContent.trim()));st&&st.setAttribute('data-br','st');
      const n=src.cloneNode(true);n.querySelectorAll('.mst-time').forEach(e=>e.remove());
      n.querySelectorAll('button[data-slot="tooltip-trigger"]').forEach((b,i)=>b.setAttribute('data-tip',i));
      z.html=n.outerHTML;z.tips=tips;delete z.x;delete z.lab;delete z.pc;
    }
    data[name]={cards,gen:c.boss380_stat*(gem?gem[0]:1),hexa:c.boss380_hexaStat*(gem?gem[1]:1),at:new Date()};
  }finally{fh.remove();}
}

// 익검만: 하이퍼스탯 3번 프리셋으로 바꾼 배율
const king={};
async function loadKing(ch){
  const [name,,,gem]=ch;step='하이퍼스탯 3번으로 불러오기';
  const f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:-3000px;top:0;width:1400px;height:1000px;border:0';
  f.src='/ko/result?name='+encodeURIComponent(name)+'&preset=03000';
  const fh=hold(f);
  try{
    let sig='',same=0;
    for(let i=0;i<90;i++){
      if(stop)throw new Error('취소');
      await sleep(500);
      try{
        const q=store(),u=q.userApiData;
        if(!JSON.stringify(u).includes(`"character_name":"${name}"`)||u.original_preset!=='03000')continue;
        const c=q.calculatedData,k=(c.bossCuts||[]).find(b=>b.difficulty==='Extreme'&&b.boss.replace(/ /g,'')==='검은마법사');
        if(!k)continue;
        const s=c.boss380_hexaStat+'/'+k.clearRate;same=s===sig?same+1:0;sig=s;
        if(same<2)continue;
        const g=gem&&!(q.userEquipData||[]).some(e=>String(e&&e.iconUrl||'').includes('KEMHJOJD'))?gem:null;
        king[name]={r:k.clearRate*(g?g[2]:1),hexa:c.boss380_hexaStat*(g?g[1]:1),gem:!!gem,at:new Date()};
        return;
      }catch(e){}
    }
    throw new Error('시간 초과. 사이트에 사람 확인 창이 떠 있는지 봐주세요');
  }finally{fh.remove();}
}
const inKing=c=>(cur&&cur.king&&cur.c===c)||queue.some(q=>q.king&&q.c===c);
const addKing=L=>{L.forEach(c=>{if(!inKing(c)){queue.push({c,king:true});total++;}});drawTop();run();};
const drawKing=()=>{
  const L=CH.filter(c=>king[c[0]]);if(!L.length)return;
  const s=el('section'),h=el('div');h.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px';
  h.innerHTML='<b style="font-size:15px;color:#ff8a3d">익검 배율</b><span style="color:#aaa">하이퍼스탯 3번 기준, 윈브·나워·스커는 보석 낀 값</span>';
  h.append(btn('지우기','br-s',()=>{Object.keys(king).forEach(k=>delete king[k]);draw();}));s.append(h);
  const t=el('table');t.style.cssText='border-collapse:collapse;font-size:13px';
  [...L].sort((a,b)=>(king[b[0]].r||0)-(king[a[0]].r||0)).forEach(c=>{
    const K=king[c[0]],tr=el('tr'),td=(x,y)=>{const e=el('td');e.style.cssText='padding:4px 14px 4px 0;border-bottom:1px solid #333;'+(y||'');e.textContent=x;tr.append(e);return e;};
    td(c[2],'font-weight:700');
    if(K.err)td('⚠ '+K.err,'color:#f87171');else td(fmtR(K.r),'font-weight:700;color:#93c5fd;text-align:right');
    td(K.hexa?'헥사 '+n0(K.hexa):'','color:#aaa');td(K.at?K.at.toTimeString().slice(0,5):'','color:#777');
    td('').append(btn('↻','br-s',()=>addKing([c]),'이 캐릭터 익검만 다시 조회'));t.append(tr);
  });
  s.append(t);body.append(s);
};
const box=el('div');box.id='myboss';
box.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#1a1a1a;color:#fff;font-size:12px;font-family:Pretendard,"Malgun Gothic",sans-serif';
const css=el('style');css.textContent='#myboss.br-raw section>div.flex{display:flex;flex-wrap:wrap;gap:4px}#myboss.br-raw .br-card{width:72px}#myboss.br-raw .br-card>div,#myboss.br-raw .br-card>div>div{display:flex;flex-direction:column;align-items:center;gap:4px;position:relative}#myboss.br-raw .br-card button{background:transparent;border:0;padding:0;color:inherit}#myboss.br-raw .br-card img{width:56px;height:56px}#myboss.br-raw [data-br]{font-size:11px;font-weight:600;line-height:1.35;white-space:nowrap}#myboss.br-raw [data-br=lab]{padding:0 2px;border-radius:4px}#myboss .br-card:has(.mst-time) .br-time{display:none}#myboss button.br-b{padding:4px 10px;border-radius:999px;border:1px solid #ff6a00;color:#ff8a3d;font-size:12px;font-weight:700;cursor:pointer;background:transparent}#myboss button.br-b.on{background:#ff6a00;color:#fff}#myboss button.br-s{border:1px solid #555;border-radius:8px;padding:3px 8px;color:#ddd;font-size:12px;cursor:pointer;background:#262626}';
const top=el('div'),prog=el('div'),body=el('div'),tip=el('div','bg-popover text-popover-foreground w-fit rounded-md px-3 py-1.5 text-xs');
top.style.cssText=''+(MOB?'':'position:sticky;top:0;')+'z-index:50;background:#1a1a1a;padding:10px 12px 8px;border-bottom:1px solid #333;display:flex;flex-wrap:wrap;gap:6px;align-items:center';
prog.style.cssText='flex:0 0 100%;color:#aaa;min-height:16px;line-height:1.5';
body.style.cssText='padding:12px;display:flex;flex-direction:column;gap:18px';
tip.style.cssText='position:fixed;z-index:100;display:none;pointer-events:none;max-width:420px';
box.append(css,top,body,tip);document.body.append(box);
if(WIN)document.title='보스 배율 모아보기';if(MOB)phone(true);else document.documentElement.style.overflow='hidden';

const clock=ms=>{const s=Math.floor(ms/1000);return s>=60?`${Math.floor(s/60)}분 ${s%60}초`:s+'초';};
let msg='보고 싶은 캐릭터를 눌러주세요.';
const drawProg=()=>{
  if(!cur){prog.textContent=msg;prog.style.color='#aaa';return;}
  const on=Date.now()-t0,slow=on>50000;
  prog.style.color=slow?'#f87171':'#aaa';
  prog.textContent=`${'■'.repeat(done)}${'□'.repeat(Math.max(0,total-done))} ${done}/${total} · ${cur.c[2]}${cur.king?' 익검':''}: ${step} (현재 ${clock(on)}) · 전체 ${clock(Date.now()-tAll)}`+(queue.length?` · 다음 예약: ${queue.map(q=>q.c[2]+(q.king?' 익검':'')).join(' → ')}`:'')+(slow?' ⚠ 오래 걸려요. 사이트에 사람 확인 창이 떠 있는지 봐주세요':'');
};
setInterval(()=>cur&&drawProg(),500);
const btn=(t,cls,fn,title)=>{const b=el('button',cls);b.type='button';b.textContent=t;b.onclick=fn;if(title)b.title=title;return b;};
const add=(c,fresh)=>{
  const i=queue.findIndex(q=>q.c===c&&!q.king);
  if(i>=0&&fresh)queue[i].fresh=true;
  else if(i>=0){queue.splice(i,1);total--;}
  else if(i<0&&!(cur&&!cur.king&&cur.c===c)){queue.push({c,fresh});total++;}
  drawTop();run();
};
async function run(){
  if(cur)return;
  const keep=localStorage.getItem('character-store'),bad=[];
  tAll=Date.now();done=0;total=queue.length;stop=false;
  while(queue.length&&!stop){
    cur=queue.shift();t0=Date.now();step='';drawTop();
    try{if(cur.king)await loadKing(cur.c);else{await load(cur.c,cur.fresh);delete data[cur.c[0]].err;}}
    catch(e){if(!stop){bad.push(cur.c[2]);if(cur.king)king[cur.c[0]]={err:e.message};else data[cur.c[0]]={...(data[cur.c[0]]||{cards:[]}),err:e.message};}}
    done++;draw();
  }
  if(stop)queue=[];
  cur=null;
  try{if(keep)localStorage.setItem('character-store',keep);}catch(e){}
  msg=(stop?'취소했어요':bad.length?bad.join(', ')+' 실패':'조회 끝')+` · 전체 ${clock(Date.now()-tAll)}`;
  drawTop();draw();
}
function drawTop(){
  top.innerHTML='';
  CH.forEach(c=>top.append(btn(c[2],'br-b'+((cur&&!cur.king&&cur.c===c)||queue.some(q=>q.c===c&&!q.king)?' on':''),()=>add(c,!!data[c[0]]&&!queue.some(q=>q.c===c&&!q.king)?false:undefined),c[0])));
  top.append(btn('모든 캐릭터','br-b',()=>{CH.forEach(c=>{if(!(cur&&!cur.king&&cur.c===c)&&!queue.some(q=>q.c===c&&!q.king)){queue.push({c});total++;}});drawTop();run();}));
  top.append(btn('↻ 모두 최신 정보로','br-b',()=>{CH.forEach(c=>{const q=queue.find(z=>z.c===c&&!z.king);if(q)q.fresh=true;else if(!(cur&&!cur.king&&cur.c===c&&cur.fresh)){queue.push({c,fresh:true});total++;}});drawTop();run();},'스펙업한 뒤에 누르면 7캐릭 정보를 새로 받아와요'));
  top.append(btn('익검만 (하이퍼 3)','br-b'+((cur&&cur.king)||queue.some(q=>q.king)?' on':''),()=>addKing(CH),'하이퍼스탯을 3번으로 바꾼 익스트림 검은마법사 배율만 7캐릭 조회해요'));
  if(cur)top.append(btn('✖ 취소','br-s',()=>{stop=true;}));
  const l=el('label');l.style.cssText='display:flex;gap:4px;align-items:center;cursor:pointer;color:#ccc';const i=el('input');i.type='checkbox';i.checked=all;i.onchange=()=>{all=i.checked;draw();};l.append(i,'여유컷·불가능도 보기');
  top.append(l,btn('📊 시트용 복사','br-s',copy),btn('이미지 저장','br-s',save),btn('닫기','br-s',()=>{if(WIN)window.close();else if(MOB)phone(false);else{box.style.display='none';document.documentElement.style.overflow='';}}),prog);
  drawProg();
}
const vis=D=>D.cards.filter(z=>all||SHOW.includes(z.label));
function draw(){
  tip.style.display='none';body.innerHTML='';cssOk();drawKing();
  CH.filter(c=>data[c[0]]).forEach(c=>{
    const D=data[c[0]],s=el('section'),h=el('div');
    h.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px';
    h.innerHTML=`<b style="font-size:15px;color:#ff8a3d">${c[2]}</b><span style="color:#999">${c[0]}</span>`+(D.hexa?`<span>보스380 일반 <b>${n0(D.gen)}</b></span><span>헥사 <b style="color:#93c5fd">${n0(D.hexa)}</b></span>${c[3]?'<span style="color:#aaa">보석 낀 값</span>':''}<span style="color:#777">${D.at.toTimeString().slice(0,5)}</span>`:'');
    h.append(btn('↻ 최신 정보로','br-s',()=>add(c,true),'사이트의 캐릭터 정보까지 새로 받아와요'));
    s.append(h);
    if(D.err){const e=el('div');e.style.cssText='color:#f87171;margin-bottom:6px';e.textContent='⚠ 조회 실패: '+D.err;s.append(e);}
    const g=el('div','flex flex-wrap gap-1');
    vis(D).forEach(z=>{
      const n=el('div','br-card',z.html);
      const L=n.querySelector('[data-br=lab]'),P=n.querySelector('[data-br=pc]'),S=n.querySelector('[data-br=st]');
      if(L){L.textContent=z.label;if(z.label!==z.was){const y=styles[z.label];if(y)L.setAttribute('style',y);else{const k=COL[z.label];if(k){L.style.backgroundColor=k[0];L.style.color=k[1];}}}}
      if(S)S.textContent=n0(z.stat);
      if(P){P.textContent=fmtR(z.r);const t=el('div','br-time');t.style.cssText='font-size:11px;color:#a1a1aa;white-space:nowrap';t.textContent='⏱\uFE0E '+z.time;P.after(t);}
      n.querySelectorAll('[data-tip]').forEach(b=>{
        const q=z.tips[+b.dataset.tip];if(!q)return;
        b.onmouseenter=()=>{tip.innerHTML=q;tip.style.display='block';const r=b.getBoundingClientRect(),w=tip.offsetWidth,H=tip.offsetHeight;tip.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';tip.style.top=(r.bottom+H+8>innerHeight&&r.top-H-6>0?r.top-H-6:Math.max(6,Math.min(r.bottom+4,innerHeight-H-6)))+'px';};
        b.onmouseleave=()=>{tip.style.display='none';};
      });
      g.append(n);
    });
    if(!g.children.length&&!D.err)g.append(el('div','','보여줄 보스가 없어요.'));
    s.append(g);body.append(s);
  });
}
const flash=t=>{msg=t;if(!cur)drawProg();};
async function copy(){
  const L=[['캐릭터','일반 환산','헥사 환산','보스','표시','기준 환산','배율','클리어 시간','마크']];
  CH.filter(c=>data[c[0]]&&data[c[0]].hexa).forEach(c=>{const D=data[c[0]];vis(D).forEach(z=>L.push([c[2],Math.round(D.gen),Math.round(D.hexa),z.boss,z.label,Math.round(z.stat),fmtR(z.r),z.time,z.marks.join(' ')]));});
  if(L.length<2)return flash('먼저 캐릭터를 조회해 주세요.');
  try{await navigator.clipboard.writeText(L.map(r=>r.join('\t')).join('\n'));flash('복사했어요. 시트의 빈 칸에서 Ctrl+V 하세요.');}catch(e){flash('복사가 막혔어요: '+e.message);}
}
async function save(){
  const list=CH.filter(c=>data[c[0]]&&data[c[0]].hexa);if(!list.length)return flash('먼저 캐릭터를 조회해 주세요.');
  const W=76,H=132,N=10,rows=list.map(c=>Math.max(1,Math.ceil(vis(data[c[0]]).length/N))),cv=document.createElement('canvas'),K=2;
  cv.width=(N*W+20)*K;cv.height=(rows.reduce((a,r)=>a+r*H+38,0)+10)*K;
  const x=cv.getContext('2d');x.scale(K,K);x.fillStyle='#1a1a1a';x.fillRect(0,0,cv.width,cv.height);
  const F='Pretendard,"Malgun Gothic",sans-serif',im=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u;});
  let y=10;
  for(let a=0;a<list.length;a++){
    const c=list[a],D=data[c[0]];
    x.textAlign='left';x.font='700 15px '+F;x.fillStyle='#ff8a3d';x.fillText(c[2],10,y+16);
    x.font='12px '+F;x.fillStyle='#ddd';x.fillText(`일반 ${n0(D.gen)}   헥사 ${n0(D.hexa)}${c[3]?'   (보석)':''}`,80,y+16);y+=28;
    const v=vis(D);
    for(let i=0;i<v.length;i++){
      const z=v[i],X=10+i%N*W,Y=y+Math.floor(i/N)*H,p=await im(z.src),k=COL[z.label]||['#444','#fff'];
      x.fillStyle='#171717';x.strokeStyle='#444';x.beginPath();x.roundRect(X,Y,W-4,H-6,8);x.fill();x.stroke();
      if(p)x.drawImage(p,X+8,Y+6,56,56);
      x.textAlign='center';const m=X+(W-4)/2;
      z.marks.forEach((q,j)=>{x.fillStyle='#e11d48';x.beginPath();x.arc(X+9,Y+10+j*17,8,0,7);x.fill();x.strokeStyle='#fff';x.stroke();x.fillStyle='#fff';x.font='700 8px '+F;x.fillText(q,X+9,Y+13+j*17);});
      x.fillStyle=k[0];x.beginPath();x.roundRect(X+6,Y+66,W-16,14,3);x.fill();
      x.fillStyle=k[1];x.font='600 10px '+F;x.fillText(z.label,m,Y+77);
      x.fillStyle='#ccc';x.font='600 11px '+F;x.fillText(n0(z.stat),m,Y+92);
      x.fillStyle='#fff';x.fillText(fmtR(z.r),m,Y+106);
      x.fillStyle='#a1a1aa';x.font='10px '+F;x.fillText(z.time,m,Y+120);
    }
    y+=rows[a]*H+10;
  }
  const b=await new Promise(r=>cv.toBlob(r,'image/png')),l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='boss_rates.png';l.click();flash('이미지를 저장했어요.');
}
(MOB?window:box).addEventListener('scroll',()=>{tip.style.display='none';});
if(MOB)box.addEventListener('click',e=>{const b=e.target.closest('[data-tip]');tip.style.display='none';if(b&&b.onmouseenter)b.onmouseenter();});
drawTop();
};
const openWin=()=>{
  const w=Math.min(900,screen.availWidth),h=Math.min(950,screen.availHeight);
  const p=window.open(URL_,WNAME,`popup=yes,width=${w},height=${h},left=${(screen.availLeft||0)+screen.availWidth-w},top=${screen.availTop||0}`);
  if(p)p.focus();return !!p;
};
const byHash=()=>{
  if(WIN||location.hash!=='#myboss')return;
  if(MOB){main();return;}
  history.replaceState(history.state,'',location.pathname+location.search);
  if(openWin()||document.getElementById('myboss-ask'))return;
  const n=document.createElement('button');n.id='myboss-ask';n.type='button';n.textContent='팝업이 차단됐어요. 여기를 누르면 보스 배율 창이 열려요';
  n.style.cssText='position:fixed;left:50%;top:180px;transform:translateX(-50%);z-index:2147483647;padding:14px 22px;border-radius:12px;background:#ff6a00;color:#fff;font-size:15px;font-weight:700;cursor:pointer';
  n.onclick=()=>{if(openWin())n.remove();};document.body.append(n);
};
if(WIN){window.name=WNAME;setTimeout(main,1200);return;}
window.addEventListener('hashchange',byHash);
byHash();
if(window.name!=='so-win')setInterval(()=>{
  if(MOB)handle();
  if(document.getElementById('myboss-btn'))return;
  const n=document.createElement('button');n.id='myboss-btn';if(MOB)n.className='mp-btn';n.type='button';n.textContent='보스 배율';
  n.style.cssText='pointer-events:auto;position:fixed;left:'+(MOB?'12px;bottom:calc(84px + env(safe-area-inset-bottom));padding:10px 16px;font-size:14px':'16px;bottom:60px;padding:8px 14px;font-size:13px;cursor:pointer')+';z-index:2147483000;border-radius:999px;border:0;background:#ff6a00;color:#fff;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.4)';
  n.onclick=()=>{if(MOB){main();return;}if(!openWin())alert('팝업이 차단됐어요. 주소창 오른쪽에서 maplescouter.com 팝업을 허용해 주세요.');};document.body.append(n);
},1500);
})();
