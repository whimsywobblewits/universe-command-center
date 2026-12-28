'use strict';
const KEY='ucc.v1',$=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Math.random().toString(36).slice(2,10);
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
const pick=a=>a[Math.floor(Math.random()*a.length)];

function seed(){
 const w=(id,name,ovr,brand,align,finisher,champ)=>({id,name,ring:'',ovr,brand,align,finisher,champ,w:0,l:0,notes:'',photo:'',sample:true});
 return {sample:true,chat:[],
  roster:[w('a','Cody Rhodes',94,'SmackDown','Face','Cross Rhodes',''),w('b','Gunther',93,'Raw','Heel','Powerbomb',''),w('c','CM Punk',92,'Raw','Tweener','GTS','World Heavyweight Championship'),w('d','Rhea Ripley',93,'Raw','Face','Riptide',''),w('e','Nova Vance (CAW)',82,'NXT','Heel','Starfall','NXT Championship')],
  events:[{id:'p',name:'Sample PLE: Night of Gold',type:'PLE',brand:'All',arena:'Neon Arena',date:day(20),m:[{id:'m1',type:'Singles',who:['c','b'],title:'World Heavyweight Championship',notes:'Main event',win:[]}],sample:true}],
  rivals:[{id:'r1',who:['c','b'],level:'Blood Feud',status:'Active',start:day(-28),story:'Gunther says Punk’s reign is a fluke.',moments:'Contract signing ends in a brawl',blowoff:'Night of Gold',sample:true},{id:'r2',who:['d','e'],level:'Medium',status:'Active',start:day(-14),story:'An NXT upstart calls out Ripley.',moments:'',blowoff:'',sample:true}]};
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||seed()}catch{S=seed()}
let tab='Dashboard',month=day(0).slice(0,7),card='',q='',brand='';

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2000)}
function save(msg){try{localStorage.setItem(KEY,JSON.stringify(S));if(msg)toast(msg)}catch{toast('Storage is full or blocked. Export a backup.')}render()}
const byId=id=>S.roster.find(x=>x.id===id);
const names=ids=>ids.map(i=>byId(i)?.name).filter(Boolean).join(' vs ')||'TBD';
const btn=(a,label,id='',cls='')=>`<button class="${cls}" data-a="${a}" data-id="${esc(id)}">${label}</button>`;
const next=()=>S.events.filter(e=>e.type==='PLE'&&e.date>=day(0)).sort((a,b)=>a.date.localeCompare(b.date))[0];
const av=w=>{const i=esc(w.name.split(' ').map(x=>x[0]).slice(0,2).join(''));return /^https:\/\//.test(w.photo)?`<img class="av" src="${esc(w.photo)}" alt="" onerror="this.outerHTML='<span class=av>${i.replace(/[\\'&#;0-9]/g,'')}</span>'">`:`<span class="av">${i}</span>`};

const eventCard=e=>`<div class="card"><h3>${esc(e.name)}</h3><p class="mute">${esc(e.date)}, ${esc(e.type)}, ${esc(e.brand)}, ${esc(e.arena)}</p>${e.m.map(m=>`<p>${esc(m.type)}: ${esc(names(m.who))}</p>`).join('')}${btn('plan','Plan card',e.id)} ${btn('event','Edit',e.id)} ${btn('delEvent','Delete',e.id)}</div>`;

const views={
 Dashboard(){const n=next(),champs=S.roster.filter(w=>w.champ),days=n?Math.round((Date.parse(n.date)-Date.parse(day(0)))/864e5):'–';
  const up=[...S.events].filter(e=>e.date>=day(0)).sort((a,b)=>a.date.localeCompare(b.date))[0];
  const k=(v,t)=>`<div class="card"><div class="big">${v}</div>${t}</div>`;
  return `<div class="bar">${btn('wrestler','Add wrestler','','primary')}${btn('event','Add event')}${btn('rival','Add rivalry')}</div>
  <div class="grid">${k(S.roster.length,'Wrestlers on roster')}${k(champs.length,'Current champions')}${k(S.rivals.filter(r=>r.status==='Active').length,'Active rivalries')}${k(days,n?'Days to '+esc(n.name):'No PLE scheduled')}</div>
  <h2>Champions</h2>${champs.map(w=>`<p><span class="gold">${esc(w.champ)}</span>: ${esc(w.name)}</p>`).join('')||'<p>All titles vacant.</p>'}
  <h2>Next show</h2>${up?eventCard(up):'<p>Add an event to see it here.</p>'}`},
 Roster(){const list=S.roster.filter(w=>(w.name+w.ring).toLowerCase().includes(q.toLowerCase())&&(!brand||w.brand===brand));
  return `<div class="bar"><input id="q" placeholder="Search wrestlers" aria-label="Search" value="${esc(q)}"><select id="brand" aria-label="Brand">${['',...new Set(S.roster.map(w=>w.brand))].map(b=>`<option value="${esc(b)}" ${b===brand?'selected':''}>${esc(b)||'All brands'}</option>`).join('')}</select>${btn('wrestler','Add wrestler','','primary')}</div>
  <div class="grid">${list.map(w=>`<div class="card"><div class="row">${av(w)}<div><h3>${esc(w.name)}</h3><span class="mute">${esc(w.ring)}</span></div><span class="big">${esc(w.ovr)}</span></div><p>${esc(w.brand)}, ${esc(w.align)}, ${w.w}-${w.l}<br>Finisher: ${esc(w.finisher)}</p><p class="gold">${esc(w.champ)}</p><p class="mute">${esc(w.notes)}</p>${btn('wrestler','Edit',w.id)} ${btn('delWrestler','Delete',w.id)}</div>`).join('')||'<p>No wrestlers match.</p>'}</div>`},
 Calendar(){const [y,m]=month.split('-').map(Number),first=new Date(y,m-1,1).getDay(),len=new Date(y,m,0).getDate();
  let cells=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(first);
  for(let d=1;d<=len;d++){const date=month+'-'+String(d).padStart(2,'0');cells+=`<div>${d}${S.events.filter(e=>e.date===date).map(e=>btn('event',esc(e.name),e.id,e.type==='PLE'?'primary':'')).join('')}</div>`}
  return `<div class="bar">${btn('prev','Previous month')}<h2>${new Date(y,m-1).toLocaleString('en',{month:'long',year:'numeric'})}</h2>${btn('nextM','Next month')}${btn('event','Add event','','primary')}</div><div class="cal">${cells}</div><div class="grid">${S.events.filter(e=>e.date.startsWith(month)).sort((a,b)=>a.date.localeCompare(b.date)).map(eventCard).join('')}</div>`},
 Rivalries(){return `<div class="bar"><h2>Rivalries</h2>${btn('rival','Add rivalry','','primary')}</div><div class="grid">${S.rivals.map(r=>`<div class="card"><h3>${esc(names(r.who))}</h3><p class="gold">${esc(r.level)}, ${esc(r.status)}</p><p class="mute">Started ${esc(r.start)}, week ${Math.max(1,Math.floor((Date.parse(day(0))-Date.parse(r.start))/6048e5)+1||1)}</p><p>${esc(r.story)}</p><p class="mute" style="white-space:pre-wrap">${esc(r.moments)}</p><p>Blowoff: ${esc(r.blowoff)||'not set'}</p>${btn('rival','Edit',r.id)} ${btn('delRival','Delete',r.id)}</div>`).join('')}</div>`},
 Booking(){const e=S.events.find(x=>x.id===card)||S.events.find(x=>x.date>=day(0))||S.events[0];if(!e)return btn('event','Create your first event','','primary');card=e.id;
  return `<div class="bar"><select id="card" aria-label="Event">${S.events.map(x=>`<option value="${esc(x.id)}" ${x.id===card?'selected':''}>${esc(x.date+' '+x.name)}</option>`).join('')}</select>${btn('match','Add match or segment','','primary')}</div>${e.m.map((m,i)=>`<div class="card" draggable="true" data-i="${i}"><h3>${i+1}. ${esc(m.type)}: ${esc(names(m.who))}</h3><p class="gold">${esc(m.title)}</p><p class="mute">${esc(m.notes)}</p>${m.win.length?`<p>Winner: ${esc(m.win.map(id=>byId(id)?.name).join(', '))}</p>`:btn('result','Record winner',m.id)+' '+btn('match','Edit',m.id)} ${btn('up','Move up',i)} ${btn('down','Move down',i)} ${btn('delMatch','Remove',m.id)}</div>`).join('')||'<p>This card is empty.</p>'}`},
 Assistant(){return `<div class="card"><div id="chat" aria-live="polite">${S.chat.map(c=>`<div class="msg ${c.me?'me':''}">${esc(c.t)}</div>`).join('')||'<p>Ask for a match, a promo, a turn or a rivalry twist. Name a wrestler to focus on them.</p>'}</div><form id="ask" class="row"><input name="t" aria-label="Message" placeholder="Pitch a heel turn for Cody" required style="flex:1"><button class="primary">Send</button></form></div>`},
 Settings(){return `<div class="card"><h2>Backup</h2><p>${btn('export','Export JSON','','primary')} <label>Import JSON <input type="file" id="import" accept=".json"></label></p>${S.sample?btn('clear','Clear sample data'):''}</div>
  <div class="card"><h2>Live AI (optional)</h2><p class="mute">Your key stays in this browser and is left out of exports. It is sent only to the provider you pick. API usage may cost money.</p><form id="keys" class="row"><select name="p" aria-label="Provider">${['anthropic','openai','gemini'].map(p=>`<option ${localStorage.getItem('ucc.p')===p?'selected':''}>${p}</option>`).join('')}</select><input name="model" placeholder="Model ID from your provider" aria-label="Model" value="${esc(localStorage.getItem('ucc.model'))}"><input name="key" type="password" placeholder="API key (blank removes it)" aria-label="API key"><button>Save settings</button></form></div>`}
};
function render(){$('#nav').innerHTML=Object.keys(views).map(t=>`<button data-a="tab" data-id="${t}" ${t===tab?'aria-current="page"':''}>${t}</button>`).join('');$('#view').innerHTML=views[tab]();const c=$('#chat');if(c)c.scrollTop=c.scrollHeight}

// Fields: [key, label, type or options]
function form(title,fields,data,done){
 const d=$('#dlg');
 d.innerHTML=`<form><h2>${title}</h2>${fields.map(([k,l,t='text'])=>{const v=data[k]??'';
  if(t==='people')return `<fieldset><legend>${l}</legend>${S.roster.map(w=>`<label><input type="checkbox" name="${k}" value="${esc(w.id)}" ${(v||[]).includes(w.id)?'checked':''}> ${esc(w.name)}</label>`).join('')}</fieldset>`;
  if(Array.isArray(t))return `<label>${l}<select name="${k}">${t.map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  if(t==='area')return `<label>${l}<textarea name="${k}" rows="3">${esc(v)}</textarea></label>`;
  return `<label>${l}<input name="${k}" type="${t}" value="${esc(v)}" ${/^(name|date|start)$/.test(k)?'required':''} ${t==='number'?'min="0" max="999"':''}></label>`}).join('')}<div class="bar"><button type="button" data-a="close">Cancel</button><button class="primary">Save</button></div></form>`;
 d.querySelector('form').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),o={};for(const [k,,t] of fields)o[k]=t==='people'?f.getAll(k):t==='number'?+f.get(k):f.get(k).trim();if(done(o)!==false){d.close();save('Saved')}};
 d.showModal();
}
function upsert(list,id,o,extra){const x=list.find(i=>i.id===id);x?Object.assign(x,o):list.push({id:uid(),...extra,...o})}
const remove=(key,id)=>{if(confirm('Delete this?')){S[key]=S[key].filter(x=>x.id!==id);save('Deleted')}};
const current=()=>S.events.find(e=>e.id===card);
function move(i,j){const m=current().m;if(j<0||j>=m.length)return;m.splice(j,0,...m.splice(i,1));save('Card reordered')}

const acts={
 tab:id=>{tab=id;render()},close:()=>$('#dlg').close(),
 wrestler:id=>form('Wrestler',[['name','Name'],['ring','Ring name or moniker'],['ovr','Overall rating','number'],['brand','Brand or show'],['align','Alignment',['Face','Heel','Tweener']],['finisher','Finisher'],['champ','Championship held'],['w','Wins','number'],['l','Losses','number'],['photo','Photo URL (https)','url'],['notes','Notes','area']],byId(id)||{ovr:75,w:0,l:0},o=>upsert(S.roster,id,o)),
 event:id=>form('Event',[['name','Name'],['type','Type',['Weekly show','PLE']],['brand','Brand'],['arena','Arena'],['date','Date','date']],S.events.find(e=>e.id===id)||{date:day(7)},o=>upsert(S.events,id,o,{m:[]})),
 rival:id=>form('Rivalry',[['who','Participants (two or more)','people'],['level','Intensity',['Low','Medium','High','Blood Feud']],['status','Status',['Active','Simmering','Concluded']],['start','Start date','date'],['story','Storyline','area'],['moments','Key moments (one per line)','area'],['blowoff','Blowoff match or PLE']],S.rivals.find(r=>r.id===id)||{start:day(0)},o=>{if(o.who.length<2){toast('Pick at least two wrestlers');return false}upsert(S.rivals,id,o)}),
 match:id=>form('Match or segment',[['type','Type',['Singles','Tag Team','Triple Threat','Fatal 4-Way','Hell in a Cell','Ladder','TLC','Steel Cage','WarGames','Royal Rumble','Promo / Segment']],['who','Participants','people'],['title','Title on the line (exact name, blank if none)'],['notes','Segment or promo notes','area']],current().m.find(m=>m.id===id)||{},o=>upsert(current().m,id,o,{win:[]})),
 result:id=>{const m=current().m.find(x=>x.id===id),people=m.who.filter(byId);if(!people.length)return toast('Add participants first');
  form('Record winner',[['win','Winners (tick every member of a winning team)','people']],{},o=>{const win=o.win.filter(i=>people.includes(i));if(!win.length||win.length===people.length){toast('Pick winners from this match only, leaving at least one loser');return false}
   m.win=win;people.forEach(i=>byId(i)[win.includes(i)?'w':'l']++);
   if(m.title){S.roster.forEach(w=>{if(w.champ===m.title)w.champ=''});win.forEach(i=>byId(i).champ=m.title)}})},
 delWrestler:id=>remove('roster',id),delEvent:id=>remove('events',id),delRival:id=>remove('rivals',id),
 delMatch:id=>{if(confirm('Remove from card? Recorded results stay on wrestler records.')){const e=current();e.m=e.m.filter(m=>m.id!==id);save('Removed')}},
 up:i=>move(+i,+i-1),down:i=>move(+i,+i+1),
 plan:id=>{card=id;tab='Booking';render()},
 prev:()=>shift(-1),nextM:()=>shift(1),
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download=`universe-${day(0)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Backup exported')},
 clear:()=>{if(!confirm('Remove all sample data?'))return;for(const k of ['roster','events','rivals'])S[k]=S[k].filter(x=>!x.sample);S.sample=false;save('Sample data cleared')}
};
function shift(n){const [y,m]=month.split('-').map(Number);month=new Date(y,m-1+n,1).toLocaleDateString('en-CA').slice(0,7);render()}

function local(text){
 const t=text.toLowerCase(),R=S.roster;if(R.length<2)return 'Add at least two wrestlers and I can start booking.';
 const a=R.find(w=>t.includes(w.name.toLowerCase())||t.split(/\W+/).includes(w.name.toLowerCase().split(' ')[0]))||pick(R);
 const feud=S.rivals.find(r=>r.status!=='Concluded'&&r.who.includes(a.id));
 const foe=byId(feud?.who.find(i=>i!==a.id))||pick(R.filter(w=>w!==a&&w.brand===a.brand))||pick(R.filter(w=>w!==a));
 const A=a.name,B=foe.name,show=next()?.name||'your next PLE',belt=a.champ||foe.champ;
 if(/turn|heel|face/.test(t))return a.align==='Heel'?`Face turn for ${A}: ${B} gets jumped by numbers, ${A} walks out with a chair, pauses, then clears the ring of the attackers. No promo until next week.`:`Heel turn for ${A}: team them with a trusted partner, let the partner take the winning pin, then have ${A} attack during the celebration. Pay it off at ${show}.`;
 if(/promo/.test(t))return `${A} opens the show (${a.align}):\n"${B}, everyone here has an opinion about you. At ${show}, I get to prove mine."\n${B} interrupts before the last word, and it ends on a tease of the ${a.finisher||'finisher'}, not the hit.`;
 if(/rival|feud|escalat/.test(t))return `${A} vs ${B}, three beats:\n1. ${B} costs ${A} a match.\n2. Contract signing ends with a table.\n3. ${pick(['Steel Cage','Ladder match','Hell in a Cell','Last Man Standing'])} at ${show}${belt?' for the '+belt:''}.`;
 return `Book ${A} vs ${B} at ${show}${belt?' with the '+belt+' on the line':''}.\nSwerve: ${pick(['the referee goes down and a returning star interferes','the loser’s tag partner turns on them','a cash-in attempt is teased and abandoned','the match ends in a double count-out and gets restarted with no rules'])}.`;
}
async function live(key){
 const p=localStorage.getItem('ucc.p'),model=localStorage.getItem('ucc.model');
 const sys='You are a WWE 2K26 Universe Mode booking assistant. Universe data: '+JSON.stringify({roster:S.roster.map(({photo,...w})=>w),events:S.events,rivals:S.rivals});
 const msgs=S.chat.slice(-9).map(c=>({role:c.me?'user':'assistant',content:c.t}));while(msgs[0]?.role!=='user')msgs.shift();
 const [url,headers,body]={
  anthropic:['https://api.anthropic.com/v1/messages',{'x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},{model,max_tokens:1000,system:sys,messages:msgs}],
  openai:['https://api.openai.com/v1/chat/completions',{authorization:'Bearer '+key},{model,messages:[{role:'system',content:sys},...msgs]}],
  gemini:[`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{'x-goog-api-key':key},{systemInstruction:{parts:[{text:sys}]},contents:msgs.map(m=>({role:m.role==='user'?'user':'model',parts:[{text:m.content}]}))}]
 }[p];
 const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)}),j=await r.json();
 if(!r.ok)throw Error(j.error?.message||r.status);
 return p==='anthropic'?j.content.map(c=>c.text||'').join(''):p==='openai'?j.choices[0].message.content:j.candidates[0].content.parts.map(x=>x.text||'').join('');
}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)acts[b.dataset.a](b.dataset.id)});
document.addEventListener('submit',async e=>{
 const f=e.target;
 if(f.id==='keys'){e.preventDefault();const {p,model,key}=Object.fromEntries(new FormData(f));localStorage.setItem('ucc.p',p);localStorage.setItem('ucc.model',model.trim());key?localStorage.setItem('ucc.key',key.trim()):localStorage.removeItem('ucc.key');save('Settings saved')}
 if(f.id==='ask'){e.preventDefault();const t=new FormData(f).get('t'),key=localStorage.getItem('ucc.key');S.chat.push({me:true,t});save();let a;
  try{a=key?await live(key):local(t)}catch(err){a=`Live AI failed (${err.message}). Local idea instead:\n${local(t)}`}
  S.chat.push({t:a});S.chat=S.chat.slice(-60);save()}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const p=e.target.selectionStart;render();$('#q').focus();$('#q').setSelectionRange(p,p)}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='brand'){brand=t.value;render()}
 if(t.id==='card'){card=t.value;render()}
 if(t.id==='accent'){document.documentElement.style.setProperty('--accent',t.value);localStorage.setItem('ucc.accent',t.value)}
 if(t.id==='import'&&t.files[0]){try{const d=JSON.parse(await t.files[0].text());
  if(!['roster','events','rivals','chat'].every(k=>Array.isArray(d[k]))||!d.events.every(x=>Array.isArray(x.m)))throw 0;
  d.roster.forEach(w=>{w.w=+w.w||0;w.l=+w.l||0;w.name=String(w.name||'Unnamed');w.ring=w.ring||''});
  if(confirm('Replace your current universe with this backup?')){S=d;save('Backup imported')}}catch{toast('That file is not a Universe backup')}}
});
let from;
document.addEventListener('dragstart',e=>{const c=e.target.closest?.('[data-i]');if(c){from=+c.dataset.i;e.dataTransfer.setData('text/plain',from)}});
document.addEventListener('dragover',e=>{if(e.target.closest?.('[data-i]'))e.preventDefault()});
document.addEventListener('drop',e=>{const c=e.target.closest?.('[data-i]');if(c&&from!=null){e.preventDefault();move(from,+c.dataset.i);from=null}});
const acc=localStorage.getItem('ucc.accent');if(acc){$('#accent').value=acc;document.documentElement.style.setProperty('--accent',acc)}
render();
