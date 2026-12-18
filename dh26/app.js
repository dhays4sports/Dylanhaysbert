import {originCode} from './attribution.js?v=see1';
const acquisition=originCode(location.search,location.hash);
import {agencies,questions,checklist,methods,windows,experiences,campaigns,summarize} from "./journeys.js?v=2";
'use strict';
const el=id=>document.getElementById(id);
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${artwork[name]}</svg>`;
const main=el('main'), modal=el('modal');
let agency='dylan',profile=agencies.dylan,state=null;
const link=(path='',owner=agency)=>'#/'+owner+(path?'/'+path:'');
const paths=Object.keys(campaigns).filter(k=>!campaigns[k].special),modes=Object.keys(experiences);
const button=(label,act,cl='plain')=>`<button type="button" class="${cl}" data-act="${act}">${label}</button>`;
const avatar=()=>profile.photo?'<img class="portrait" src="/dh26/assets/dylan.jpg" alt="Dylan Haysbert">':`<span class="portrait monogram">${icon('UsersRound',26)}</span>`;
const logo=()=>`<a class="logo" href="${link()}"><img src="/dh26/assets/mark.svg" alt="" width="40" height="40"><span>${profile.brand}<small>${'Insurance Producer'}</small></span></a>`;
function agent(){return `<div class="byline">${avatar()}<div><strong>${profile.name}</strong><span>${profile.legal}</span><span>${profile.credentials}</span></div></div>`;}
function options(mode='review',labels=false){return paths.map(k=>{let c=campaigns[k];return `<a class="option" href="${link(k+'/'+mode)}"><span class="option-ico">${icon(c.icon,21)}</span><span>${labels?c.title:c.navigation}${labels?'<small>'+c.blurb+'</small>':''}</span></a>`}).join('')}
function other(){return '<div class="other"><span>Also available</span><a href="#/dylan/life/review">Life</a><a href="#/dylan/business/review">Business</a><a href="#/dylan/rental/review">Rental property</a></div>'}
function navigation(){return `<button class="drop-trigger" data-act="coverage" aria-expanded="false" aria-controls="coverage-list">Coverage ${icon('ChevronDown',16)}</button><a href="${link('how')}">How it works</a><a href="${link('about')}">About ${profile.photo?'Dylan':'us'}</a><button data-act="partners">For partners</button>`;}
function chrome(quiet=false){
 el('mast').innerHTML=`<div class="nav limit ${quiet?'compact':''}">${logo()}${quiet?'':`<nav aria-label="Site navigation">${navigation()}<div id="coverage-list" hidden>${options('review')}${other()}</div></nav>`}<div class="actions">${button(icon('Phone',18)+'<span>Contact '+profile.first+'</span>','contact','contact-nav')}${quiet?'<a class="plain home-return" href="'+link()+'">Home</a>':'<a href="'+link('quote')+'" class="btn small">Get a quote</a>'+button(icon('Menu',26)+'<span class="sr">Open menu</span>','menu','mobile-toggle')}</div></div>`;
 el('mast').querySelector('.contact-nav').setAttribute('aria-label','Contact '+profile.first);
 el('foot').innerHTML=`<div class="foot-inner limit"><div><strong>${profile.name}</strong><p>${profile.legal}<br>${profile.credentials}</p></div><div><p><a href="tel:+14083276377">408-FARMERS · (408) 327-6377</a><br><a href="mailto:dylan.vtam@farmersagency.com">dylan.vtam@farmersagency.com</a><br>Coverage, pricing and availability require an agency review.</p></div><div class="foot-nav">${button('Privacy','privacy')}<a href="/about/">About Dylan</a></div></div>`;
}
function home(scroll){
 chrome();document.title=profile.brand+' | California home and auto insurance';
 main.innerHTML=`<section class="hero"><div class="hero-content"><span class="location">${icon('MapPin',18)}${profile.location}</span>
 <h1>California insurance,<br>made personal.</h1>
 <p>${profile.photo?'I’m Dylan. I’ll help you compare home and auto coverage, from your first set of keys to your next renewal.':'Our team can help you compare home and auto coverage, from your first set of keys to your next renewal.'}</p>
 <div class="hero-actions"><a class="btn" href="${link('quote')}">Get a quote</a><a class="btn glass" href="${link('review')}">Review my coverage</a></div></div></section>
 <section id="coverage" class="limit choices"><div class="section-title"><h2>What brings you here?</h2><a class="text" href="${link('value')}">${icon('ListChecks',21)} Build a personal checklist</a></div>
 <div class="grid">${paths.map(key=>{let c=campaigns[key];return `<a class="tile" href="${link(key+'/review')}"><img src="/dh26/assets/${c.picture}.webp" alt="" loading="eager"><div><span>${icon(c.icon,23)}</span><h3>${c.title}</h3></div></a>`}).join('')}</div></section>
 <section class="wash" id="how"><div class="limit steps"><div class="guide"><h2>How it works</h2><p>Start with a question, a quote request or a checklist. You choose when to speak with someone.</p></div><div class="step"><span>${icon('MessageSquareText',23)}</span><h3>Tell us what changed</h3><p>Pick the situation that sounds closest. A few answers help shape your review.</p></div><div class="step"><span>${icon('ClipboardCheck',23)}</span><h3>See what to compare</h3><p>Get a checklist without sharing contact details, or go straight to a quote request.</p></div><div class="step"><span>${icon('PhoneCall',23)}</span><h3>Choose a next step</h3><p>If you want a conversation, choose text, phone or email. Share policy details with your producer later.</p></div></div></section>
 <section class="limit about" id="about"><div class="profile-block">${avatar()}<div><h2>${profile.photo?'Hi, I’m Dylan.':'Meet the team'}</h2><p>${profile.legal}</p></div></div><div class="about-body"><p>I work with California households through the Virginia Tam Insurance Agency in Fremont. If your current coverage still makes sense, I’ll tell you. If I see something worth a closer look, I’ll explain why.</p>${button('Contact '+profile.first,'contact','text')}<span class="license">${profile.credentials}</span></div></section>`;
 if(scroll)requestAnimationFrame(()=>el(scroll)?.scrollIntoView({block:'start'}));
}
function dialog(title,body){
 modal.innerHTML=`<div class="modal-top"><h2 id="modal-title">${title}</h2>${button(icon('X',22)+'<span class="sr">Close</span>','close','close')}</div>${body}`;
 if(!modal.open)modal.showModal();
}
function direct(){return '<div class="direct"><a class="btn" href="tel:+14083276377">Call (408) 327-6377</a><a class="text" href="sms:+14083276377">Text 408-FARMERS</a><a class="text" href="mailto:dylan.vtam@farmersagency.com">Email Dylan</a></div>'}
function showPanel(action){
 if(action==='privacy')dialog('About your information','<p>You can read or print your checklist without sharing contact details. Answers stay in this page until you send a request or leave the journey.</p><p>When you request contact, your name, chosen contact details, answers, contact preference, permission and a campaign label go to Dylan Haysbert at Virginia Tam Insurance Agency, Inc. to respond to your request and understand how people find this service. CoverageFit records a request ID, campaign label, requested service, timing, contact preference, permission version and processing status for follow-up and reporting. Your name and contact details stay out of this ledger. For phone and text requests, the agency also uses AgencyZoom to store and assign your request to its team. This site uses Cloudflare for hosting and Resend for email delivery. These providers process information to provide their services.</p><p>Leave out policy numbers, payment details and sensitive personal information. To ask about your information or stop follow-up, contact <a class="text" href="mailto:dylan.vtam@farmersagency.com">dylan.vtam@farmersagency.com</a></p>');
 if(action==='contact')dialog('Contact Dylan',agent()+'<p>Choose how you’d like to reach me. For a time-sensitive request, please call.</p>'+direct()+'<p>Sending a message does not bind or change coverage.</p>');
 if(action==='partners')dialog('Realtors and lenders','<p>Share this checklist with a buyer so they can prepare for closing and contact me directly if they want help.</p><a class="btn full" href="'+link('buyer/value/partner')+'">Open the buyer checklist</a><p>For a question about a closing, get in touch directly.</p>'+direct());
 if(action==='menu')dia
}
function pick(mode){
 chrome(true);const titles={quote:'What would you like a quote for?',review:'What changed?',value:'Which checklist would help you most?'};
 document.title=experiences[mode]+' | '+profile.brand;
 main.innerHTML=`<div class="work chooser"><section class="intake"><span class="kicker">${experiences[mode]}</span><h1>${titles[mode]}</h1><div class="pick">${options(mode,true)}</div>${other()}${agent()}</section></div>`
}

function begin(key,mode,source){
 state={agency,key,mode,source,requestId:crypto.randomUUID(),stage:'questions',index:0,a:{},method:null,slot:null,permission:false,returnTo:null};
 const c=campaigns[key],copy=c[mode];document.title=experiences[mode]+' · '+c.title+' | '+profile.brand;chrome(true);
 main.innerHTML=`<section class="work"><div class="workspace"><aside><div class="art" data-art="${c.picture}"><img src="/dh26/assets/${c.picture}.webp" alt=""></div><div class="pitch"><div class="kicker">${c.lead}</div><h1>${copy[0]}</h1><p>${copy[1]}</p></div>${agent()}</aside><section class="intake" aria-label="${experiences[mode]}" id="journey"></section></div><div class="micro-row">${agent()}</div></section>`;
 step(false);
}
function progress(label,pct){return `<div class="progress"><span>${experiences[state.mode]}</span><span>${label}</span></div><progress aria-label="Progress" max="100" value="${pct}"></progress>`}
function backward(){
 const s=state;s.permission=false;
 if(s.stage==='questions'&&s.index>0)s.index--;
 else if(s.stage==='checklist'){s.stage='questions';s.index=questions(s.key,s.mode,s.a).length-1}
 else if(s.stage==='contact'){s.stage=s.returnTo||'questions';s.returnTo=null}
 step();
}
function answer(val){
 const s=state,q=questions(s.key,s.mode,s.a);if(s.stage!=='questions')return;
 const item=q[s.index];if(!item.options.some(o=>o[0]===val)&&!(val==='skip'&&item.optional))return;
 if(s.a[item.id]!==val){for(let row of q.slice(s.index+1))delete s.a[row.id];s.method=null;s.slot=null;s.permission=false}
 s.a[item.id]=val;
 if(s.index+1<q.length)s.index++;
 else{s.stage=s.mode==='value'?'checklist':'contact'}
 step()
}
function request(){const s=state;if(s.stage==='questions'){const q=questions(s.key,s.mode,s.a);for(let row of q.slice(s.index))delete s.a[row.id]}
 s.returnTo=s.stage;s.stage='contact';s.permission=false;step()}
function renderQuestions(s,q){
 const item=q[s.index],count=q.length+(s.mode==='value'?0:1);
 const options=item.options.map(([v,l])=>`<button class="answer" data-answer="${v}" aria-pressed="${s.a[item.id]===v}"><span>${l}</span><i></i></button>`).join('');
 return progress('Step '+(s.index+1)+' of '+count,s.index/count*100)+`<h2 tabindex="-1">${item.title}</h2>${item.optional?'<p class="sub">Optional. You can cover this in conversation.</p>':''}<div class="answers">${options}</div><div class="between">${s.index?button('Back','back','text'):`<a class="plain" href="${link(s.mode)}">Change topic</a>`}${item.optional?button('Skip','skip','text'):''}</div>`+
 (s.mode==='value'?'<p class="caption">See your checklist before choosing whether to share anything.</p>':s.index>0&&!item.optional?button('I’d prefer to talk through the rest','follow','text'):'<p class="caption">No obligation. A producer will confirm available coverage and pricing.</p>');
}
function renderList(s){
 const done=s.stage==='finished';return progress('Ready',100)+`<h2 tabindex="-1">Your ${campaigns[s.key].title.toLowerCase()} checklist</h2><p class="sub">${done?'You finished without sharing contact information.':'Use this list on your own or talk it over with '+profile.who+'.'}</p><div class="priorities">${checklist(s.key,s.a).map(([h,t])=>`<div>${icon('CircleCheck',21)}<section><h3>${h}</h3><p>${t}</p></section></div>`).join('')}</div><p class="caption">A discussion guide. Actual terms and availability require review.</p>${done?button('Start again','reset','btn full'):button('Discuss my checklist','follow','btn full')}<div class="between">${button(icon('Printer',17)+' Print checklist','print','text')}${done?'':button('Finish without sharing','finish','text')}</div>${done?'':button('Edit answers','back','plain')}`
}
function route(){
 if(modal.open)modal.close();state=null;
 const [office,path,mode,src]=location.hash.replace(/^#\/?/,'').split('/');
 if(office==='quote')pick('quote');
 else if(office==='dylan'&&Object.hasOwn(campaigns,path)&&campaigns[path].special&&mode==='review')begin(path,mode,'Website');
 else if(office==='dylan'&&paths.includes(path)&&modes.includes(mode))begin(path,mode,src==='partner'?'Partner checklist':'Website');
 else if(office==='dylan'&&modes.includes(path))pick(path);
 else home(office==='coverage'?'coverage':['how','about'].includes(path)?path:null);
 window.scrollTo(0,0);main.focus({preventScroll:true});
}
function step(focus=true){
 const s=state,card=el('journey'),qs=questions(s.key,s.mode,s.a);
 card.innerHTML=s.stage==='questions'?renderQuestions(s,qs):s.stage==='checklist'||s.stage==='finished'?renderList(s):s.stage==='contact'?renderContact(s):receipt(s);
 el('journey').closest('.workspace').classList.toggle('after-start',s.index>0||s.stage!=='questions');
 if(focus){card.querySelector('h2').focus({preventScroll:true});if(innerWidth<811||card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'})}
}
function toggleMenu(close){let list=el('coverage-list');if(!list)return;list.hidden=close?true:!list.hidden;document.querySelector('.drop-trigger').setAttribute('aria-expanded',String(!list.hidden))}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('coverage-list')&&!el('coverage-list').hidden){toggleMenu(true);document.querySelector('.drop-trigger').focus()}});
document.addEventListener('click',e=>{
 const target=e.target.closest('a,button');if(!target?.matches('.drop-trigger'))toggleMenu(true);
 if(!target)return;
 if(target.hash==='#main'){e.preventDefault();main.focus();return}
 if(target.tagName==='A'){if(modal.open)modal.close();if(target.hash&&target.hash===location.hash&&target.hash!=='#main'){e.preventDefault();route()}return}
 if(target.dataset.answer){answer(target.dataset.answer);return}
 if(target.dataset.method&&state?.stage==='contact'){
  state.method=target.dataset.method;state.slot=null;state.permission=false;step(false);document.querySelector('[data-method="'+state.method+'"]').focus();return;
 }
 const act=target.dataset.act;
 if(['menu','partners','privacy','contact'].includes(act)){showPanel(act);return}
 if(act==='close'){modal.close();return}
 if(act==='coverage'){toggleMenu();return}
 if(!state)return;
 if(act==='skip')answer('skip');
 if(act==='back')backward();
 if(act==='follow')request();
 if(act==='reset'){begin(state.key,state.mode,state.source);main.focus({preventScroll:true});window.scrollTo(0,0)}
 if(act==='print')window.print();
 if(act==='finish'){state.stage='finished';state.method=null;state.permission=false;state.slot=null;step()}
});
modal.addEventListener('click',e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
function renderContact(s){
 const email=s.method==='email',call=s.method==='call',selected=s.method;
 return progress('Contact preference',85)+`<h2 tabindex="-1">How should Dylan follow up?</h2>
 <p class="sub">${campaigns[s.key].title} · ${experiences[s.mode]}</p>
 <div class="modes" role="group" aria-label="Contact method">${Object.entries(methods).map(([v,label],i)=>`<button data-method="${v}" aria-pressed="${selected===v}">${icon(['MessageCircle','Phone','Mail'][i],18)} ${label}</button>`).join('')}</div>
 ${selected?`<form id="send-request" method="post" action="/api/request">
 <div class="person">
 <label>Your name<input id="customer" autocomplete="name" maxlength="70" required></label>
 <label>${email?'Email address':'Phone number'}<input id="reach" type="${email?'email':'tel'}" autocomplete="${email?'email':'tel'}" maxlength="${email?180:24}" required></label>
 ${call?`<label>Preferred call time (optional)<select id="slot">${Object.entries(windows).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label>`:''}
 <label hidden>Leave empty<input aria-hidden="true" id="trap" tabindex="-1" autocomplete="off"></label></div>
 <label class="consent"><input type="checkbox" id="permission" required><span>I agree that Dylan Haysbert at Virginia Tam Insurance Agency, Inc. may respond to this request by ${methods[selected].toLowerCase()}.${selected==='text'?' Message and data rates may apply. Reply STOP to opt out.':''} No purchase required.</span></label>
 <p id="notice" role="alert"></p><button class="btn full" id="submit" type="submit">${s.mode==='quote'?'Send quote request':'Request follow-up'}</button>
 <p class="caption">Coverage and pricing require review. This request does not bind or change coverage. ${button('Privacy','privacy','text')}</p></form>`:''}
 <div class="between">${button('Back','back','text')}${button('Start over','reset','plain')}</div>
 <a href="tel:+14083276377" class="text">Call Dylan at (408) 327-6377</a>`;
}
function receipt(s){return progress('Request sent',100)+`<h2 tabindex="-1">Thanks for reaching out.</h2><p class="sub">Your ${campaigns[s.key].title.toLowerCase()} request was sent to Dylan for follow-up by ${methods[s.method].toLowerCase()}. Please call if you have a deadline.</p><p class="caption">This is a request for contact. Coverage and appointments require confirmation.</p>${direct()}<div class="between"><a class="text" href="#/dylan">Back home</a></div>`}
document.addEventListener('change',e=>{if(e.target.id==='slot')el('permission').checked=false});
document.addEventListener('submit',async e=>{
 e.preventDefault();const s=state;
 if(e.target.id!=='send-request'||s?.stage!=='contact'||s.busy||!el('permission').checked)return;
 const notice=el('notice'),card=el('journey'),submit=el('submit');
 const customer=el('customer').value.trim(),reach=el('reach').value.trim();
 if(!customer||!/[\p{L}]/u.test(customer)){notice.textContent='Please enter your name.';return}
 if(s.method!=='email'&&(!/^[+0-9() .-]+$/.test(reach)||!/^1?[0-9]{10}$/.test(reach.replace(/\D/g,'')))){notice.textContent='Enter a 10-digit phone number with area code.';return}
 if(s.method==='email'&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(reach)){notice.textContent='Please check your email address.';return}
 const packet={acquisition,customer,reach,method:s.method,slot:el('slot')?.value||null,key:s.key,mode:s.mode,a:s.a,source:s.source,consent:true,trap:el('trap').value};
 const json=JSON.stringify(packet);
 if(s.lastBody!==json)s.requestId=crypto.randomUUID();s.lastBody=json;
 s.busy=true;notice.textContent='';submit.textContent='Sending…';
 card.querySelectorAll('button,input,select').forEach(c=>c.disabled=true);
 try{
  const r=await fetch('/api/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...packet,id:s.requestId}),signal:AbortSignal.timeout(20000)});
  if(!r.ok||(await r.json()).ok!==true)throw Error();
  if(state!==s)return;
  delete s.lastBody;s.stage='receipt';step()
 }catch{
  if(state!==s)return;
  notice.innerHTML='We couldn’t confirm delivery. Please try again or contact Dylan directly.'+direct();
  submit.textContent='Try again';card.querySelectorAll('button,input,select').forEach(c=>c.disabled=false)
 }finally{s.busy=false}
});
window.addEventListener('hashchange',route);route();
