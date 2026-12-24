// 인터넷이 되면 항상 새 파일을 쓰고, 안 되거나 4초 넘게 걸리면 저장해 둔 화면을 보여 준다.
const C='thejun-1',P=['./','search.html','answers.html','tools.html','learn.html','binder.html','dollar.html','guide.html','manifest.webmanifest','icon-192.png',...'bd_body bd_all bd_pk bd_up bd_lo bd_hand bd_bed cath hsct vent cool stent cabg abl pace tavi lysis pull coil clip crani evd emb tace rfa ecmo crrt iabp eye ear lung gut liver kidney uterus thyroid knee spine skin radio brain heart tooth shoulder hand foot blood germ hip sugar cell throat artery robot target immune beam drip gene knee2 vein breast baby epi stone pros ustone skull mind rib scope wrist'.split(' ').map(x=>'surg/'+x+'.webp')],U=p=>new URL(p,registration.scope).href,L=new Set(P.map(U));
const OFF='<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>THE JUN</title><body style="font:17px/1.6 sans-serif;padding:32px 20px;word-break:keep-all"><b>인터넷이 필요한 화면입니다.</b><p>수술비 검색, 면책사유, 계산기는 인터넷 없이도 열립니다.</p>';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([...L].map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('thejun-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(u.host=='cdn.jsdelivr.net'){e.respondWith(caches.open(C).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x})));return}
 if(u.origin!=location.origin)return;
 const k=(u.origin+u.pathname).replace(/index\.html$/,'');
 if(!L.has(k)){if(r.mode=='navigate')e.respondWith(fetch(r).catch(()=>new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}})));return}
 const net=fetch(k,{cache:'no-cache'}).then(async x=>{if(!x.ok)throw 0;await(await caches.open(C)).put(k,x.clone());return x});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(k);if(!old)return net.catch(()=>new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),4000))])})())});
