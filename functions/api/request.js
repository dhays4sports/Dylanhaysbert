import {attribution} from '../../dh26/attribution.js';
import {questions,methods,windows,campaigns,experiences,summarize} from '../../dh26/journeys.js';
const counts=new Map();
const reply=status=>Response.json({ok:status===200},{status,headers:{'Cache-Control':'no-store'}});
const has=(object,k)=>typeof k==='string'&&Object.hasOwn(object,k);
export async function onRequest({request,env}) {
 if(request.method!=='POST')return reply(405);
 const url=new URL(request.url);
 if(!['dylanhaysbert.com','www.dylanhaysbert.com'].includes(url.hostname)||request.headers.get('origin')!==url.origin||url.protocol!=='https:')return reply(403);
 if(!env.DH_INTAKE_SEND)return reply(503);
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
 const subject=(urgent?'[Time sensitive] ':'')+'DylanHaysbert.com | '+campaigns[key].title+' | '+experiences[mode];
 const text=[subject,'','Name: '+customer,'Reach at: '+reach,...summarize(p).map(row=>row.join(': ')),'Entry: '+source,'Acquisition code: '+tag.code,
 ...(tag.source?['Tagged channel: '+tag.source+' / '+tag.medium,'Campaign: '+tag.campaign,'Creative: '+tag.creative,'Advertised path: '+tag.topic+' / '+tag.journey]:[]),
 'Requested path: '+key+' / '+mode,'Permission version: DH-01','','The visitor selected permission for '+methods[method].toLowerCase()+' follow-up about this request only.','Request ID: '+p.id].join('\n');
 try{
  const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.DH_INTAKE_SEND,'Content-Type':'application/json','Idempotency-Key':'dh-request-'+p.id},body:JSON.stringify({from:'Dylan Haysbert Website <leads@notify.dylanhaysbert.com>',to:['dylan.vtam@farmersagency.com'],subject,text,...(method==='email'?{reply_to:reach}:{})})});
  if(result.ok&&(await result.json()).id)return reply(200);
 }catch{}
 return reply(502)
}
