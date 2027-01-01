// 공식 병 이름 사전: kcd.txt(KCD-9 코드|이름, 통계분류포털 원문 그대로)에서 찾는다. learn.html 과 search.html 이 같이 쓴다.
const KCD=(()=>{let T;const n=s=>s.toLowerCase().replace(/[^0-9a-z가-힣]/g,'');
const F5=['S07','S12','S22.0','S22.1','S32','S72'],F10=[...F5,'S02.0','S02.1','S02.7','S22.2','S42.0','S42.1','S42.7','S52.7','S62.0','S62.1','S62.4','S62.7','S82.0','S82.7','S92.1','S92.2','S92.7'],FA=['S02','S07','S12','S22','S32','S42','S52','S62','S72','S82','S92','T02','T08','T10','T12','T14.2'];
const load=()=>T||(T=fetch('kcd.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(parse).catch(e=>{T=0;throw e}));
const parse=t=>t.trim().split(/\r?\n/).map(l=>{const i=l.indexOf('|');return[l.slice(0,i),l.slice(i+1),n(l.slice(i+1))]});
// 흔한 말 → 공식 이름에 쓰는 말
const S=[['등뼈','흉추'],['허리뼈','요추'],['목뼈','경추'],['갈비뼈','늑골'],['가슴뼈','흉골'],['빗장뼈','쇄골'],['어깨뼈','견갑골'],['위팔뼈','상완골'],['위팔','상완'],['노뼈','요골'],['자뼈','척골'],['넙다리뼈','대퇴골'],['허벅지','대퇴','넙다리'],['종아리뼈','비골'],['정강이뼈','경골'],['종아리','아래다리'],['정강이','아래다리','경골'],['무릎뼈','슬개골'],['꼬리뼈','미추','미골'],['엉덩이뼈','골반','장골'],['엉덩이','고관절','둔부'],['고관절','엉덩이'],['광대뼈','관골','협골','상악골'],['턱뼈','하악골','상악골'],['손배뼈','주상골'],['발뒤꿈치','종골'],['뒤꿈치','종골'],['복사뼈','복사'],['발등','중족골','발'],['손등','중수골','손'],['콩팥','신장','신'],['쓸개','담낭'],['지라','비장'],['창자','장'],['허파','폐'],['이자','췌장'],['밥통','위'],['부러짐','골절'],['부러진','골절'],['부러','골절'],['삠','염좌'],['삔','염좌'],['빠짐','탈구'],['빠진','탈구'],['찢어짐','열린상처','파열'],['찢어진','열린상처','파열'],['베임','열린상처'],['베인','열린상처'],['멍','타박상','표재성손상'],['타박상','타박상','표재성손상'],['데임','화상'],['잘림','절단'],['잘린','절단'],['금','골절'],['암','악성신생물','암종'],['양성종양','양성신생물'],['종양','신생물'],['상피내암','제자리암종','상피내'],['제자리암','제자리암종'],['혹','신생물','낭종'],['물혹','낭종','낭'],['고름','농양'],['막힘','폐쇄','폐색'],['좁아짐','협착'],['풍','졸중'],['돌','결석'],['짓무름','미란'],['헐음','미란','궤양'],['물림','교상'],['파열','손상']];
const END=/^(.+?)(골절|탈구|염좌|화상|동상|절단|파열|손상|상처|타박상|부러짐|부러|삠|삔|암|종양|결석|협착|폐쇄|낭종|농양|궤양|감염|마비|중독|물혹|혹)$/;
const alt=w=>[w,...S.filter(x=>x[0]==w).flatMap(x=>x.slice(1))];
const cut=w=>{const m=w.match(END);return m?[m[1],m[2]]:[w]};
const code=q=>{const m=q.toUpperCase().match(/(?:^|[^A-Z])([A-Z])[\s-]?(\d\d)(?:\.?(\d))?/);return m?m[1]+m[2]+(m[3]?'.'+m[3]:''):''};
function find(D,q,ws){const c=code(q);if(c){const l=D.filter(r=>r[0]==c||c.length==3&&r[0].startsWith(c));return l.length||c.length==3?l:D.filter(r=>r[0]==c.slice(0,3))}
 const w=(ws||q.split(/[\s,.?!~]+/)).map(n).filter(x=>x.length>1||S.some(y=>y[0]==x));if(!w.length)return[];
 const go=w=>D.map(r=>{let s=0;for(const x of w){const i=alt(x).findIndex(a=>r[2].includes(a));if(i<0)return;s+=i?1:0;if(alt(x).some(a=>r[2].startsWith(a)))s-=3}return[s+r[2].length/8+(r[0].length==3?-1:0)+(/기타|상세불명/.test(r[1])?2:0)+(/^[V-Y]/.test(r[0])?9:0),r]}).filter(Boolean).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const a=go(w);return a.length?a:go(w.flatMap(cut))}
const inF=(c,l)=>l.some(x=>c.startsWith(x))?1:l.some(x=>x.startsWith(c))?-1:0,W=v=>v<0?'점 뒤 번호까지 있어야 압니다':v?'<b class="vy">됨</b>':'<b class="vn">안 됨</b>';
// 다쳤을 때 코드(S·T)에서 표로 정해지는 것만 보인다
function hurt(c){const o=[],f=c.startsWith('S02.5')?-2:inF(c,FA);
 if(f==-2)o.push(['골절 진단비','이가 부러진 것(S02.5)입니다. "치아파절 제외"라고 적힌 특약에서는 <b class="vn">안 됨</b>']);
 else if(f)o.push(['골절 진단비',`골절진단비 ${W(f)}<br>5대골절 ${W(inF(c,F5))}<br>10대골절 ${W(inF(c,F10))} (메리츠 표)`]);
 if(c.startsWith('S09.9'))o.push(['골절 진단비','<b>KB 간편보험</b> 골절 표에는 <b class="vy">있음</b>, <b>메리츠</b> 골절 표에는 <b class="vn">없음</b>. KB도 다쳐서 골절로 진단받아야 나옵니다.']);
 if(/^(T2[0-9]|T3[0-2]|L59)/.test(c))o.push(['화상 진단비','메리츠 화상 분류표에 있는 코드입니다. <b>깊은 2도(심재성 2도) 이상</b>이어야 나옵니다.']);
 if(/^S(06|26|27|36|37)/.test(c))o.push(['중대한 특정상해','메리츠, KB 표에 <b class="vy">있음</b>. 특약 조건은 증권에서 확인하세요.']);
 return o}
// 카드 표 Q 에서 코드 c 에 가장 가까운 카드 이름: 같은 코드 → 앞 세 자리 묶음 카드 → 넷째 자리가 가까운 카드
// 끝자리 숫자가 가까워도 다른 병인 것은 이름을 적어 둔다
const NEAR={'R09.0':'기도 막힘(음식이 목에 걸림)','R09.2':'호흡부전','H26.0':'백내장','H26.2':'백내장','H26.8':'백내장','H26.9':'백내장','C92.4':'급성골수성백혈병','C92.5':'급성골수성백혈병','C92.6':'급성골수성백혈병','C92.8':'급성골수성백혈병','M46.2':'추간판염','S82.1':'정강이뼈 골절(경골 골절)','S63.3':'손목 염좌(손목 삠)','H35.0':'황반변성','K59.3':'변비','L73.1':'모낭염','R06.4':'호흡곤란(숨참)','R06.5':'호흡곤란(숨참)','S43.4':'어깨 탈구','S32.3':'골반 골절','S32.4':'골반 골절','M65.0':'힘줄집염(건초염)','S83.0':'무릎뼈 탈구(반복)'};
function near(Q,c){if(NEAR[c]&&Q.some(r=>r[0]==NEAR[c]))return NEAR[c];const b=c.slice(0,3),g=k=>k==c?0:k.length<5?1:2+Math.abs((c[4]||0)-k[4]);
 return([...Q.filter(r=>r[4].slice(0,3)==b)].sort((x,y)=>g(x[4])-g(y[4]))[0]||Q.find(r=>r[1].split(' ').includes(b))||[])[0]}
const row=r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`;
// box 에 채운다. o: {q,w,ins,card(코드)→카드 이름,btn(이름)→단추,none 없을 때 글}
async function show(box,o){box.dataset.q=o.q;let D;try{D=await load()}catch{box.innerHTML=o.none||'';return}if(box.dataset.q!=o.q)return;
 const l=find(D,o.q,o.w),t=l.slice(0,12);if(!t.length){box.innerHTML=o.none||'';return}
 box.innerHTML=`<h3>공식 병 이름 사전</h3><p>${l.length>12?`${l.length}개 가운데 12개입니다. 부위나 코드를 더 적으면 줄어듭니다.`:`${l.length}개를 찾았습니다.`} 누르면 어떤 특약에 들어가는지 나옵니다.</p>`+t.map((r,i)=>{const c=r[0],h=hurt(c),x=[...h,...o.ins(c,r[1],'').filter(y=>!h.length||!/^골절/.test(y[0]))],k=o.card(c);return`<details${t.length==1?' open':''}><summary><b>${c}</b><span>${r[1]}</span></summary><dl>${x.length?x.map(row).join(''):row(['특약','이 코드로 정리한 줄이 없습니다. 안 나온다는 뜻은 아닙니다. '+(/^[ST]/.test(c)?'상해수술비와 후유장해는 ':'')+'증권과 약관에서 확인하세요.'])}${k?row(['비슷한 병 설명',o.btn(k)]):''}</dl></details>`}).join('')
 +'<cite>병 이름과 코드 출처: 국가데이터처, 2025년, 공공누리 제3유형, \'제9차 한국표준질병ㆍ사인분류(KCD-9) DB Masterfile\', <a href="https://kssc.mods.go.kr" target="_blank" rel="noopener">통계분류포털</a></cite>'}
const CSS='.kcd{margin-top:22px;overflow-wrap:anywhere}.kcd h3{margin:0 0 4px;font-size:19px}.kcd>p{margin:0 0 10px;color:#5b6570;font-size:16px}.kcd details{border-top:1px solid #dfe4e8}.kcd summary{display:flex;gap:12px;align-items:baseline;min-height:48px;padding:12px 0;cursor:pointer;list-style:none}.kcd summary::-webkit-details-marker{display:none}.kcd summary b{flex:none;min-width:56px}.kcd dl{margin:0 0 14px;padding:4px 16px;background:#f4f7f9;border-radius:12px}.kcd dl>div{padding:10px 0}.kcd dt{font-weight:700}.kcd dd{margin:4px 0 0}.kcd cite{display:block;margin-top:14px;font-style:normal;font-size:14px;color:#5b6570}.kcd cite a{color:inherit}';
return{load,parse,find,hurt,near,show,CSS}})();
if(typeof document!='undefined'&&document.head){const s=document.createElement('style');s.textContent=KCD.CSS;document.head.append(s)}
if(typeof module!='undefined')module.exports=KCD;
