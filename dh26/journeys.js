const agencies={
  dylan:{brand:"Dylan Haysbert",name:"Dylan Haysbert",first:"Dylan",short:"Dylan Haysbert",location:"Fremont, California",legal:"Virginia Tam Insurance Agency, Inc.",credentials:"CA Lic. #4528400 · Agency Lic. #0D79616",photo:"dylan.jpg",who:"Dylan",byline:"Insurance Producer"}
};
const experiences={quote:"Quote request",review:"Coverage review",value:"Personal checklist"};
const campaigns={
 renewal:{title:"Home renewal",navigation:"Review my renewal",picture:"home",icon:"House",blurb:"My price changed or my renewal is coming up.",lead:"Home insurance",
 quote:["Request a home insurance quote.","Get a starting point for comparing the renewal in front of you."],
 review:["Home insurance renewal coming up?","Let’s look at price, limits and deductibles together so you can see what deserves a closer look."],
 value:["Read your renewal with a plan.","Get a checklist of what to compare before you decide whether to switch."],
 time:"When does your policy renew?",focus:"What would you like to understand?",topics:[["cost","Why the price changed"],["limits","Coverage limits and deductibles"],["notice","A cancellation or nonrenewal notice"],["options","My options before renewing"]]},
 buyer:{title:"Home purchase",navigation:"Buy a home",picture:"keys",icon:"KeyRound",blurb:"I’m preparing for closing or talking to a lender.",lead:"Homebuyer insurance",
 quote:["Let’s prepare a quote for your new home.","Start with your timing and property type. A producer can confirm any lender details with you."],
 review:["Get ready for closing.","We’ll work through your timeline, the property and what your lender has asked for."],
 value:["Your insurance checklist for closing.","See what to ask your lender and what to have ready for a coverage conversation."],
 time:"When do you expect to close?",focus:"Where are you in the purchase?",topics:[["planning","Still looking"],["offer","Offer accepted"],["lender","My lender needs documents"],["close","Closing is scheduled"]]},
 condo:{title:"Condo insurance",navigation:"Review my condo",picture:"condo",icon:"Building2",blurb:"I want to understand my policy and my HOA’s.",lead:"Condo insurance",
 quote:["Request a quote for your condo.","Tell us about your condo and timeline. A producer can help review your HOA documents later."],
 review:["What does your HOA cover?","Bring your questions about the association’s insurance and the protection you want for your own unit."],
 value:["Know what to ask your HOA.","Build a checklist for your unit, your belongings and your association’s coverage."],
 time:"When do you need to review your condo?",focus:"What brings you here?",topics:[["buy","Buying a condo"],["renew","An upcoming renewal"],["hoa","Questions about my HOA policy"],["unit","Improvements to my unit"]]},
 bundle:{title:"Home + auto",navigation:"Compare home and auto",picture:"car",icon:"CarFront",blurb:"I’d like to compare one policy or both.",lead:"Household insurance",
 quote:["Request a home or auto quote.","Choose one or both. We’ll follow your lead."],
 review:["One conversation about your household.","Compare the policies you care about and keep the choices that work for you."],
 value:["Build a household coverage checklist.","See which details to gather for a useful comparison of price and protection."],
 time:"When would you like to review coverage?",focus:"What would you like to compare?",topics:[["both","Home and auto together"],["auto","Auto only"],["home","Home only"],["rent","Renters and auto"]]}
};
Object.assign(campaigns,{"life":{"title":"Life insurance","lead":"Life insurance","picture":"keys","special":true,"review":["Let’s talk about life insurance.","Choose a topic and a timeline. Dylan can discuss the details with you directly."],"time":"When would you like to discuss this?","focus":"What would you like to discuss?","topics":[["option0","A new policy"],["option1","Reviewing existing coverage"],["option2","How much coverage to consider"]]},"business":{"title":"Business insurance","lead":"Business insurance","picture":"condo","special":true,"review":["Let’s talk about business insurance.","Choose a topic and a timeline. Dylan can discuss the details with you directly."],"time":"When would you like to discuss this?","focus":"What do you need help with?","topics":[["option0","Starting a business"],["option1","Reviewing existing policies"],["option2","Insurance requirements for a contract"],["option3","Something else"]]},"rental":{"title":"Rental property","lead":"Rental property","picture":"home","special":true,"review":["Let’s talk about rental property.","Choose a topic and a timeline. Dylan can discuss the details with you directly."],"time":"When would you like to discuss this?","focus":"What would you like to insure?","topics":[["option0","A property I rent out"],["option1","My belongings as a tenant"],["option2","Multiple rental properties"],["option3","I need help deciding"]]},"rush":{"title":"Time-sensitive request","lead":"Time-sensitive request","picture":"keys","special":true,"review":["Have a deadline? Call Dylan.","Call (408) 327-6377 for time-sensitive questions. Online requests may take longer."],"time":"When would you like to discuss this?","focus":"What is coming up?","topics":[["option0","A closing deadline"],["option1","My coverage is ending"],["option2","A vehicle purchase"],["option3","Another deadline"]]}});
const timeOptions=[["urgent","Within 7 days"],["month","In 8–30 days"],["later","More than 30 days away"],["unsure","I’m not sure yet"]];
const homes=[["house","Single-family home"],["condo","Condo or townhome"],["other","Another property type"],["unknown","I’m not sure"]];
const priorities=[["price","Comparing costs"],["protection","Understanding what’s covered"],["balance","Both price and protection"]];
const methods={text:"Text",call:"Phone call",email:"Email"};
const windows={any:"When available",morning:"Morning",afternoon:"Afternoon"};
function questions(key,mode,a={}){
 const c=campaigns[key],timing={id:"time",label:"Timeline",title:c.time,options:timeOptions},
 topic={id:"topic",label:"Reason",title:c.focus,options:c.topics},
 property={id:"property",label:"Property",title:"What type of property is it?",options:homes},
 condo={id:"hoa",label:"HOA documents",title:"Do you have an HOA coverage summary?",options:[["yes","Yes, I have it"],["no","I need to request it"],["unsure","I’m not sure"]]},
 priority={id:"priority",label:"Priority",title:"What matters most to you?",options:priorities};
 if(c.special)return [topic,timing];
 if(mode==="value")return [topic,priority];
 if(mode==="quote"){
   if(key==="bundle")return [topic,timing];
   if(key==="condo")return [{id:"ownership",label:"Condo",title:"Which best describes your condo?",options:[["own","I own it"],["buy","I’m buying it"],["other","Another situation"]]},timing];
   return [property,timing];
 }
 if(key==="bundle")return [topic,timing,{...priority,optional:true}];
 if(key==="buyer")return [timing,property,{...topic,optional:true}];
 if(key==="condo")return [topic,timing,{...condo,optional:true}];
 return [timing,topic,{...property,optional:true}];
}
function checklist(key,a){
 const snippets={
 renewal:{
 cost:["Identify the price difference","Mark the old and new premiums, the dates each covers and any payment fees. Ask which changes account for the difference."],
 limits:["Compare the same sections","Find the dwelling limit and each deductible on both policy summaries. Mark any changes that need an explanation."],
 notice:["Start with the notice","Keep the notice, note the date shown and contact a licensed producer promptly to discuss your timeline and available paths."],
 options:["Set a decision date","Mark the renewal date and ask how long it would take to review another option before you decide."]},
 buyer:{
 planning:["Ask about timing early","Ask your lender when they expect insurance information and which documents they will request."],
 offer:["Confirm the target date","Find your estimated closing date and the best escrow contact for insurance questions."],
 lender:["List what the lender requested","Ask for the exact document names, delivery instructions and due dates. Confirm who should receive them."],
 close:["Work back from closing","Confirm the target date and check whether your lender expects evidence of coverage sooner."]},
 condo:{
 buy:["Ask for the association documents","Ask the seller or association for the master policy or summary and check when your lender needs documents."],
 renew:["Compare your two summaries","Locate your current and renewal policy summaries and mark changes in deductibles and limits."],
 hoa:["Find the current master policy","Ask the association for its current summary and a description of responsibility for the interior of your unit."],
 unit:["List improvements to your unit","Write down what you changed and gather any receipts you already have for those improvements."]},
 bundle:{
 both:["Line up both policy periods","Gather the home and auto summaries. Note each term length so you can compare costs over the same period."],
 auto:["Focus on your vehicles","Gather current vehicle and driver details and note any changes in how the cars are used."],
 home:["Focus on your home","Have your current home policy summary available and mark any recent improvements or changes to the property."],
 rent:["Include your rental","Bring your renters and auto summaries together and note whether the renewal dates differ."]}
 };
 const middle={renewal:"Write down what has changed about the property and ask how the current rebuilding estimate was prepared.",buyer:"Have the property type, known updates and any questions about the home ready for the producer.",condo:"Ask how the association and unit policies treat fixtures, personal belongings and improvements.",bundle:a.topic==="auto"?"Write down the liability limits and physical damage deductibles for each vehicle.":a.topic==="home"?"Check the dwelling amount and each deductible in your summary.":"Ask for separate and combined prices, if available, using comparable coverage and time periods."};
 const last={price:["Compare costs fairly","Ask what each option would cost for the same period and which coverage terms would change."],protection:["Ask about an example","Describe a situation you’re concerned about. Ask the producer to point out relevant limits and exclusions."],balance:["Weigh price against protection","Ask for a side-by-side explanation of the premium, major limits and deductibles for each available option."]};
 return [snippets[key][a.topic],["Bring one specific question",middle[key]],last[a.priority]];
}
function summarize(s){
 const out=questions(s.key,s.mode,s.a).map(q=>[q.label,q.options.find(o=>o[0]===s.a[q.id])?.[1]||(s.a[q.id]==="skip"?"Skipped":"Not provided")]);
 if(s.mode==="value")out.push(["Checklist",checklist(s.key,s.a).map(r=>r[0]).join(" · ")]);
 if(s.method)out.push(["Contact",methods[s.method]]);
 if(s.method==="call"&&s.slot)out.push(["Preference",windows[s.slot]]);
 return out;
}
export {agencies,questions,checklist,methods,windows,experiences,campaigns,summarize};
