// Only registered combinations leave the browser. Never retain click IDs or raw URLs.
export const registry = Object.freeze({
  see1_01: ["instagram","organic_social","see1","01","general","review"],
  see1_02: ["instagram","organic_social","see1","02","general","review"],
  see1_03: ["instagram","organic_social","see1","03","general","review"],
  see1_04: ["instagram","organic_social","see1","04","general","review"],
  see1_05: ["instagram","organic_social","see1","05","general","review"],
  see1_06: ["instagram","organic_social","see1","06","general","review"],
  ig12_0a: ["instagram", "organic_social", "dgi12", "0a", "general", "review"],
  ig12_0b: ["instagram", "organic_social", "dgi12", "0b", "general", "review"],
  ig12_1a: ["instagram", "paid_social", "dgi12", "1a", "general", "review"],
  ig12_1b: ["instagram", "paid_social", "dgi12", "1b", "general", "review"],
  ig12_2a: ["instagram", "paid_social", "dgi12", "2a", "general", "review"],
  ig12_2b: ["instagram", "paid_social", "dgi12", "2b", "general", "review"],
  ig12_3a: ["instagram", "paid_social", "dgi12", "3a", "general", "review"],
  ig12_3b: ["instagram", "paid_social", "dgi12", "3b", "general", "review"],

  rt01_r1: ["facebook", "organic_social", "dgi01", "r1", "renewal", "value"],
  rt01_r2: ["facebook", "paid_social", "dgi01", "r2", "renewal", "review"],
  rt01_r3: ["facebook", "paid_social", "dgi01", "r3", "renewal", "review"],
  rt01_r4: ["facebook", "paid_social", "dgi01", "r4", "renewal", "review"],
  rt01_b1: ["facebook", "organic_social", "dgi01", "b1", "buyer", "value"],
  rt01_b2: ["facebook", "paid_social", "dgi01", "b2", "buyer", "review"],
  rt01_b3: ["facebook", "paid_social", "dgi01", "b3", "buyer", "review"],
  rt01_b4: ["facebook", "paid_social", "dgi01", "b4", "buyer", "review"],

  renewal_a: ['facebook','paid_social','renewal_pilot','review_a','renewal','review'],
  renewal_b: ['instagram','paid_social','renewal_pilot','review_b','renewal','review'],
  buyer_guide: ['partner','referral','buyer_guide','checklist','buyer','value'],
  condo_post: ['instagram','organic_social','condo_guide','post_a','condo','value'],
  auto_search: ['google','cpc','household_quote','search_a','bundle','quote'],
  buyer_qr: ['local','qr','buyer_guide','flyer_a','buyer','value']
});
const tags=['utm_source','utm_medium','utm_campaign','utm_content'];
export function makeLink(id){
  const row=registry[id];
  const params=new URLSearchParams(tags.map((k,i)=>[k,row[i]]));
  return 'https://dylanhaysbert.com/?'+params+'#/dylan/'+(row[4]==='general'?'':row[4]+'/')+row[5]+(id==='buyer_guide'?'/partner':'');
}
export function originCode(search,hash){
  const params=new URLSearchParams(search);
  if(!tags.some(k=>params.has(k)))return hash==='#/dylan/buyer/value/partner'?'partner_link':'unattributed';
  return Object.keys(registry).find(id=>tags.every((k,i)=>params.getAll(k).length===1&&params.get(k)===registry[id][i]))||'unrecognized';
}
export function attribution(code){
  if(typeof code==='string'&&Object.hasOwn(registry,code)){
    const [source,medium,campaign,creative,topic,journey]=registry[code];
    return {code,source,medium,campaign,creative,topic,journey};
  }
  return {code:['partner_link','unattributed'].includes(code)?code:code==null?'unattributed':'unrecognized'};
}
