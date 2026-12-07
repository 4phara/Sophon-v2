/* Public edition: never contacts a private computer. */
(()=>{const original=window.fetch.bind(window);const reply=(data,status=200)=>Promise.resolve(new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}}));const unavailable='Equipo privado no conectado a esta edición web';
window.SOPHON_PUBLIC=true;
window.fetch=(input,init)=>{const u=new URL(typeof input==='string'?input:input.url||String(input),location.href);if(u.origin!==location.origin)return original(input,init);const p=u.pathname.replace(/^.*?(?=\/sophon-(?:sentinel|restored|vault)\/)/,'');
if(p==='/sophon-sentinel/astra')return original(new URL('./astra-data.json',location.href),{cache:'no-store',signal:AbortSignal.timeout(10000)}).then(async r=>{if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();for(const k of ['neo','fireballs','moon','solar','news','planets']){const q=data[k];if(q?.checked&&Date.now()-q.checked>86400000)q.error='Muestra anterior a 24 horas';}return reply(data)}).catch(()=>reply(Object.fromEntries(['neo','fireballs','moon','solar','news','planets'].map(k=>[k,{error:'Fuente pública pendiente de actualización',data:[]}]))));
if(p==='/sophon-sentinel/autobot/activity')return Promise.resolve(new Response(null,{status:204}));
if(p==='/sophon-sentinel/autobot')return reply({status:'NO DISPONIBLE',mode:unavailable,result:null});
if(p==='/sophon-sentinel/security')return reply({status:'NO DISPONIBLE',error:unavailable});
if(p==='/sophon-sentinel/intelligence/network')return reply({status:'NO DISPONIBLE',devices:[]});
if(p==='/sophon-vault/data'||p==='/sophon-sentinel/system'||p==='/sophon-restored/system')return reply({error:unavailable},503);
return original(input,init)};
document.addEventListener('DOMContentLoaded',()=>{const el=document.createElement('span');el.textContent='SOPHON · WEB';el.style.cssText='position:fixed;top:max(10px,env(safe-area-inset-top));left:12px;z-index:9;color:#a89bb8;opacity:.65;font:9px system-ui;letter-spacing:2px;pointer-events:none';document.body.append(el);});
})();