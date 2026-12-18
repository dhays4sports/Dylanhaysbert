import {attribution} from '../../dh26/attribution.js';
import {questions,methods,windows,campaigns,experiences,summarize} from '../../dh26/journeys.js';
const counts=new Map();
const reply=status=>Response.json({ok:status===200},{status,headers:{'Cache-Control':'no-store'}});
const has=(object,k)=>typeof k==='string'&&Object.hasOwn(object,k);
export async function onRequest(context) {
 const {request,env}=context;
 if(request.method!=='POST')return reply(405);
 const url=new URL(request.url);
 if(!['dylanhaysbert.com','www.dylanhaysbert.com'].includes(url.hostname)||request.headers.get('origin')!==url.origin||url.protocol!=='https:')return reply(403);
 if(!env.DH_INTAKE_SEND&&!env.DH_AZ_NATIVE)return reply(503);
 if(!/^application\/json\b/i.test(request.headers.get('content-type')||'')||Number(request.headers.get('content-length'))>4096)return reply(400);
 let p;
 try {
  const raw=await request.text();if(raw.length>4096)return reply(400);
  p=JSON.parse(raw);
 }catch{return reply(400)}
 if(!p||p.trap!==''||p.consent!==true||typeof p.id!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(p.id))return reply(400);
 const {customer,reach,mode,key,method,source,a,slot}=p;
 if(!has(campaigns,key)||!has(experiences,mode)||!has(methods,method)||!['Partner checklist','Website'].includes(source)||!a||typeof a!=='object'||Array.isArray(a))return reply(400);
 if(slot!==null&&(method!=='call'||!has(windows,slot)))return reply(400);
 if(typeof customer!=='string'||customer.length>70||!/[\p{L}]/u.test(customer)||/[\p{C}<>\u2028\u2029]/u.test(customer)||typeof reach!=='string'||reach.length>180)return reply(400);
 if(method==='email'?!/^[^\s@<>\x00-\x1f]+@[^\s@<>\x00-\x1f]+\.[^\s@<>\x00-\x1f]+$/.test(reach):(!/^[+0-9() .-]{10,24}$/.test(reach)||!/^1?\d{10}$/.test(reach.replace(/\D/g,''))))return reply(400);
 if(campaigns[key].special&&mode!=="review")return reply(400);
 const qs=questions(key,mode,a);
 if(!a[qs[0].id]||Object.keys(a).some(k=>!qs.some(q=>q.id===k)))return reply(400);
 for(const q of qs){
  if(a[q.id]===undefined&&mode!=='value')continue;
  if(!(q.optional&&a[q.id]==='skip')&&!q.options.some(([v])=>v===a[q.id]))return reply(400);
 }
 // Best-effort per-isolate burst guard. Do not retain contact data or log the payload.
 const ip=request.headers.get('cf-connecting-ip')||'unknown',now=Date.now();
 if(counts.size>1500)for(const [key,record] of counts)if(record.until<=now)counts.delete(key);
 let record=counts.get(ip);
 if(!record||record.until<=now)record={n:0,until:now+60000};
 counts.set(ip,record);if(++record.n>5||counts.size>3000)return reply(429);
 const tag=attribution(p.acquisition);
 const urgent=key==='rush'||a.time==='urgent'||a.topic==='notice';
 p.id=p.id.toLowerCase();
 const snapshot={id:p.id,tag:tag.code,topic:key,journey:mode,method,timing:urgent?'urgent':a.time||'unknown',permission:'DH-01'};
 const native=method!=='email'&&!!env.DH_AZ_NATIVE;
 const started=await writeReceipt(env,snapshot,'pending',native?'reserve':undefined);
 if(started==='conflict')return reply(409);
 const subject=(urgent?'[Time sensitive] ':'')+'DylanHaysbert.com | '+campaigns[key].title+' | '+experiences[mode]+' | DH-'+p.id.slice(-12);
 const text=[subject,'','Name: '+customer,'Reach at: '+reach,...summarize(p).map(row=>row.join(': ')),'Entry: '+source,'Acquisition code: '+tag.code,
 ...(tag.source?['Tagged channel: '+tag.source+' / '+tag.medium,'Campaign: '+tag.campaign,'Creative: '+tag.creative,'Advertised path: '+tag.topic+' / '+tag.journey]:[]),
 'Requested path: '+key+' / '+mode,'Permission version: DH-01','','The visitor selected permission for '+methods[method].toLowerCase()+' follow-up about this request only.','Request ID: '+p.id].join('\n');
 const mail=async()=>{
 if(!env.DH_INTAKE_SEND)return 'failed';
 let outcome='uncertain';
 try{
  const result=await fetch('https://api.resend.com/emails',{signal:AbortSignal.timeout(9000),method:'POST',headers:{Authorization:'Bearer '+env.DH_INTAKE_SEND,'Content-Type':'application/json','Idempotency-Key':'dh-request-'+p.id},body:JSON.stringify({from:'Dylan Haysbert Website <leads@notify.dylanhaysbert.com>',to:['dylan.vtam@farmersagency.com'],subject,text,...(method==='email'?{reply_to:reach}:{})})});
  if(result.ok&&(await result.json()).id)outcome='accepted';
  else if(result.status>=400&&result.status<500)outcome='failed';
 }catch{}
 return outcome;
 };
 const dispatch=async()=>{
   if(!native)return undefined;
   if(started!=='send')return started==='accepted'?'accepted':undefined;
   let status='uncertain';
   try{
     const hook=new URL(env.DH_AZ_NATIVE);
     if(hook.origin!=='https://app.agencyzoom.com'||!/^\/v1\/api\/lead\/webhook\/[\w-]+$/.test(hook.pathname)||hook.search||hook.hash)throw Error();
     const [firstname,...rest]=customer.trim().split(/\s+/);
     const notes=['DylanHaysbert.com | Request ID: '+p.id,'Requested contact only: '+methods[method],...text.split('\n').slice(4,-1)].join('\n');
     const r=await fetch(hook.href,{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({firstname,...(rest.length?{lastname:rest.join(' ')}:{}),phone:reach.replace(/\D/g,'').slice(-10),notes}),signal:AbortSignal.timeout(7500)});
     if(r.ok&&(await r.json()).result==='succeeded')status='accepted';
     else if(r.status>=400&&r.status<500)status='failed';
   }catch{}
   await writeReceipt(env,snapshot,'pending',status);
   return status;
 };
 const [outcome,crm]=await Promise.all([mail(),dispatch()]);
 const finish=writeReceipt(env,snapshot,outcome);
 if(context.waitUntil)context.waitUntil(finish);else await finish;
 return reply(crm==='accepted'||outcome==='accepted'?200:502)
}

// Explicit metadata projection. Never include answers, customer name, email, phone or URL.
const encoder=new TextEncoder();
async function writeReceipt(env,record,notification,crm){
 if(!env.DH_RECEIPT_SECRET)return 'disabled';
 for(let n=0;n<(crm==='reserve'?1:2);n++){
  try{
   const stamp=String(Date.now()),body=JSON.stringify({...record,notification,crm});
   const key=await crypto.subtle.importKey('raw',encoder.encode(env.DH_RECEIPT_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
   const bytes=await crypto.subtle.sign('HMAC',key,encoder.encode(stamp+'.'+body));
   const signature=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
   const r=await fetch('https://coveragefit.com/api/lead/dylan',{method:'POST',redirect:'manual',headers:{'content-type':'application/json','x-dh-time':stamp,'x-dh-signature':signature},body,signal:AbortSignal.timeout(1700)});
   if(r.status===200){
     const result=await r.json();
     if(result.ok===true)return crm==='reserve'?(result.dispatch||'unavailable'):'saved';
   }
   if(r.status===409)return 'conflict';
   if(r.status<500)break;
  }catch{}
 }
 console.warn('DH_RECEIPT_RECONCILE',record.id,notification);
 return 'unavailable';
}
