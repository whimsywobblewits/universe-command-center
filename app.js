'use strict';
const KEY='ucc.v1',$=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Math.random().toString(36).slice(2,10);
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
const byId=id=>S.roster.find(x=>x.id===id);
const pick=a=>a[Math.floor(Math.random()*a.length)];

function seed(){return {roster:[],events:[],rivals:[],chat:[]}}


const TITLES={"PWJ": ["PWJ World Heavyweight Championship", "PWJ Intercontinental Championship", "PWJ United States Championship", "PWJ National Championship", "PWJ Tag Team Championship"], "Raw": ["WWE World Heavyweight Championship", "WWE Intercontinental Championship", "WWE United States Championship", "WWE Tag Team Championship"]};

const BRANDS=['PWJ','Raw'];
const PWJ=[['Abaddon',82,'pwj-abaddon.jpg'],
 ['The Aryan Warrior',85,'pwj-the-aryan-warrior.jpg'],
 ['Ben Shephard',62,'pwj-ben-shephard.jpg'],
 ['Brock Sandstone',72,'pwj-brock-sandstone.jpg'],
 ['Butterfly Buu',80,'pwj-butterfly-buu.jpg'],
 ['Captain Soto',85,'pwj-capain-soto.jpg'],
 ['Corbeau',75,'pwj-corbeau.jpg'],
 ['Disaster',94,'pwj-disaster.jpg'],
 ['Dogface',87,'pwj-dogface.jpg'],
 ['Dylan the Dog',84,'pwj-dylan-the-dog.jpg'],
 ['Giovannia Fortuna',82,'pwj-giovannia-fortuna.jpg'],
 ['Grandad Goat',86,'pwj-grandad-goat.jpg'],
 ['Grimace',79,'pwj-grimace.jpg'],
 ['Hiro Miyamoto',77,'pwj-hiro-miyamoto.jpg'],
 ['Ino Nakashi',81,'pwj-ino-nakashi.jpg'],
 ['Jey Void',73,'pwj-jey-void.jpg'],
 ['JJ Jewels',79,'pwj-jj-jewels.jpg'],
 ['Kabutron',89,'pwj-kabutron.jpg'],
 ['Kai Suzuki',85,'pwj-kai-suzuki.jpg'],
 ['Kamura',82,'pwj-kamura.jpg'],
 ['Kirino Takeshi',75,'pwj-kirino-takeshi.jpg'],
 ['Leyton Cox',71,'pwj-leyton-cox.jpg'],
 ['Liddles',95,'pwj-liddles.jpg'],
 ['Lil Percy',50,'pwj-lil-percy.jpg'],
 ['Malakor',73,'pwj-malakor.jpg'],
 ['Master Mustard',87,'pwj-master-mustard.jpg'],
 ['Max Impact',78,'pwj-max-impact.jpg'],
 ['Mr Black',85,'pwj-mr-black.jpg'],
 ['Mr Securo',63,'pwj-mr-securo.jpg'],
 ['Nova Riko',82,'pwj-nova-riko.jpg'],
 ['Old Man Pincher',92,'pwj-old-man-pincher.jpg'],
 ['Overdrive',79,'pwj-overdrive.jpg'],
 ['Panda-Monium',81,'pwj-panda-monium.jpg'],
 ['Phillipe',80,'pwj-phillipe.jpg'],
 ['Plundros',81,'pwj-plundros.jpg'],
 ['The Purrminator',84,'pwj-the-purrminator.jpg'],
 ['Renzo Itsuki',83,'pwj-renzo-itsuki.jpg'],
 ['Riddles',87,'pwj-riddles.jpg'],
 ['Robo-Liddles',82,'pwj-robo-liddles.jpg'],
 ['Rupert the Dragon',76,'pwj-rupert-the-dragon.jpg'],
 ['Sapphinyan',82,'pwj-sapphinyan.jpg'],
 ['Signiton',79,'pwj-signiton.jpg'],
 ['Spot',81,'pwj-spot.jpg'],
 ['Squash',80,'pwj-squash.jpg'],
 ['Thunderstone',98,'pwj-thunderstone.jpg'],
 ['Thunderstrike',79,'pwj-thunderstrike.jpg'],
 ['Zerberker',72,'pwj-zerberker.jpg'],
 ['Zero',77,'pwj-zero.jpg'],
 ['Zizagoon',76,'pwj-zizagoon.jpg']];

// Adds the PWJ roster once, including to universes already saved in this browser.
function addPWJ(){
 if(S.pwj)return;
 for(const [name,ovr,photo] of PWJ)if(!S.roster.some(w=>w.name===name&&w.brand==='PWJ'))S.roster.push({id:uid(),name,ring:'',ovr,brand:'PWJ',align:'',finisher:'',champ:'',w:0,l:0,notes:'',photo});
 S.pwj=true;
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
}
// Fills in ratings and portraits added since this browser first loaded PWJ, without overwriting edits.
function updatePWJ(){
 if(S.pwjv===3)return;
 for(const [name,ovr,photo] of PWJ){const w=S.roster.find(x=>x.name===name&&x.brand==='PWJ');if(w){w.ovr=w.ovr||ovr;w.photo=w.photo||photo}}
 S.pwjv=3;
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
}
const SCHEMA=1;
const usable=d=>d&&['roster','events','rivals','chat'].every(k=>Array.isArray(d[k]));
const read=k=>{const d=JSON.parse(localStorage.getItem(k));if(d&&!usable(d))throw Error('damaged');return d};
let S,recovered=false;
try{S=read(KEY)||seed()}catch{recovered=true;try{localStorage.setItem(KEY+'.corrupt',localStorage.getItem(KEY));S=read(KEY+'.bak')||seed()}catch{S=seed()}}
// One time: removes the old Raw, SmackDown and NXT superstars, leaving only PWJ and Raw.
function twoBrands(){
 if(S.two)return;
 S.roster=S.roster.filter(w=>w.brand==='PWJ');
 const has=i=>S.roster.some(w=>w.id===i);
 S.events=S.events.filter(e=>!e.sample);
 for(const e of S.events){if(!BRANDS.includes(e.brand))e.brand='PWJ';for(const m of e.m){m.who=(m.who||[]).filter(has);m.win=(m.win||[]).filter(has)}}
 S.rivals=S.rivals.filter(r=>!r.sample).map(r=>({...r,who:r.who.filter(has),brand:'PWJ'})).filter(r=>r.who.length>1);
 delete S.sample;S.two=true;
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
}
// Champions are kept per title, so one wrestler can hold more than one.
function toTitles(){
 S.titles=S.titles||{};
 for(const w of S.roster)if(w.champ){(S.titles[w.champ]=S.titles[w.champ]||[]).push(w.id);w.champ=''}
}
const openReign=t=>S.reigns.find(r=>r.t===t&&!r.to);
const reign=(t,who,from)=>({id:uid(),t,who,names:who.map(i=>byId(i)?.name),from,to:null});
const span=r=>r.from?`${esc(r.from)} to ${esc(r.to||'now')}, ${daysHeld(r)} days`:`start date unknown, ${r.to?'ended '+esc(r.to):'current'}${r.days!=null?', '+r.days+' days':''}`;
const daysHeld=r=>r.days!=null?r.days:!r.from?0:Math.max(0,Math.round((Date.parse(r.to||day(0))-Date.parse(r.from))/864e5));
// Every change of champion goes through here so the history stays right. An empty list vacates.
function setTitle(t,who,date=day(0)){
 const cur=openReign(t);
 if(cur&&who.length===cur.who.length&&who.every(i=>cur.who.includes(i)))return;
 const end=date||day(0);
 if(cur)cur.to=end<cur.from?cur.from:end;
 if(who.length){S.titles[t]=who;S.reigns.push(reign(t,who,date))}else delete S.titles[t];
}
// Champions set before statistics existed start counting from today.
function toReigns(){
 S.reigns=S.reigns||[];
 for(const [t,who] of Object.entries(S.titles))if(who.length&&!openReign(t))S.reigns.push(reign(t,who,''));
}
const RAW=[['Abdallah',81],['Acidic Revenant',81],['Babblong',81],['Bait',75],['Belle',78],['Billy Bulphan',74],['Billy Buzzard',74],['Chapter 4 God',92],['Dave',74],['Demuncher',82],['Dominik Demir',79],['Dr Payton Crivitz',97],['Dylan the Cluck',89],['Frank',84],['Gleam',83],['Goldy Bones',79],['Grandad Nigel',80],['Jibanyan',85],['John Darkness',72],['John Testarossa',88],['Kabu',74],['Kensuke',74],['Kubfu',75],['Leonardo Lorenzo',86],['Liberal Leyton',79],['MC Kenzie',76],['Mr House',94],['Noir Monkey',81],['Numero Uno',81],['Paul Heyman',40],['Pip',78],['Professor Plague',85],['Raiden Vachon',88],['Robonyan',85],['Ronald Wobblewits',81],['Shadow',88],['Stufful',77],['Swelterrier',86],['Switch',74],['The Tiger',89],['The Pig',''],['Tommy Deluxo',96],['Whimsy Wobblewits',87],['Whisper',74],['Young Lion',81]];
// Adds the Raw roster once. A wrestler already on Raw only gets the new rating.
function addRaw(){
 if(S.rawv===2)return;
 for(const [name,ovr] of S.rawv===1?RAW.filter(r=>r[0]==='The Pig'):RAW){const w=S.roster.find(x=>x.brand==='Raw'&&x.name.toLowerCase()===name.toLowerCase());
  if(w)w.ovr=ovr||w.ovr;else S.roster.push({id:uid(),name,ring:name==='Paul Heyman'?'Manager':'',ovr,brand:'Raw',align:'',finisher:'',champ:'',w:0,l:0,notes:'',photo:''})}
 S.rawv=2;
}
// Free agents have brand 'FA': they belong to no show until you sign them.
const FA=[['Alien Knight',83],['Azure Iguana',79],['The Bed Monster',85],['Big E',79],['Bighead JD',76],['Dr Jayton Crivitz',86],['Escalater',100],['Meowcenary',79],['Mister Matrix',80],['Mr Bombastic',81],['Namahage',84],['Reuknight',83],['Son Liddles',75],['Swirlious',81],['Vermillion',78]];
const brandName=b=>b==='FA'?'Free agent':b;
// Adds them once. Fixed IDs stop live sync from making two copies of each.
function addFA(){
 if(S.fav)return;
 for(const [name,ovr] of FA)if(!S.roster.some(w=>w.name.toLowerCase()===name.toLowerCase()))S.roster.push({id:'fa-'+name.toLowerCase().replace(/ /g,'-'),name,ring:'',ovr,brand:'FA',align:'',finisher:'',champ:'',w:0,l:0,notes:'',photo:''});
 S.fav=1;
}
// A free agent can't keep belts, team spots or the briefcase.
function unassign(id){
 for(const t in S.titles)if(S.titles[t].includes(id))setTitle(t,[]);
 S.groups.forEach(g=>{g.who=g.who.filter(i=>i!==id);if(g.leader===id)g.leader=''});
 for(const b in S.div||{})S.div[b]=S.div[b].filter(i=>i!==id);
 for(const b in S.mitb||{})if(S.mitb[b].who===id)delete S.mitb[b];
}
// Teams and Raw premium live events, as shown in game.
// [brand, name, members, roles (T tag, S singles), crowd reaction, months active, announced as]
const TEAMS=[
 ['PWJ','The Androids',['Robo-Liddles','Overdrive'],'SS','Boo',7],
 ['Raw','The Billheads',['Billy Bulphan','Billy Buzzard'],'SS','Cheer',10],
 ['PWJ','Disaster & Riddles',['Disaster','Riddles'],'TT','Cheer',10],
 ['PWJ','The Doghouse',['Butterfly Buu','Mister Matrix','Dylan the Dog'],'TTS','Boo',2],
 ['Raw','Jibanyan & Whisper',['Jibanyan','Whisper'],'TT','Cheer',10],
 ['PWJ','Lil Percy & Leyton Cox',['Lil Percy','Leyton Cox'],'SS','Boo',8],
 ['Raw','MC Kenzie & Goldy Bones',['MC Kenzie','Goldy Bones'],'TT','Boo',8,'The Gate Crashers'],
 ['Raw','Nintendogs',['Belle','Pip','Shadow'],'TTS','Cheer',10],
 ['PWJ','Nova Rollers',['Nova Riko','Max Impact'],'TT','Cheer',2],
 ['PWJ','The Pirates',['Plundros','Captain Soto'],'TT','Cheer',6],
 ['PWJ','The Rust Syndicate',['Ino Nakashi','Phillipe','Corbeau'],'SSS','Cheer',10],
 ['Raw','Sword & Shield',['Raiden Vachon','Stufful'],'SS','Cheer',10],
 ['Raw','The Vision',['Bait','Switch','Ronald Wobblewits','Leonardo Lorenzo'],'TTSS','Boo',3,'The Vision'],
 ['PWJ','The Yakuza',['Renzo Itsuki','Kirino Takeshi','Hiro Miyamoto'],'STT','Boo',6]
];
// Universe settings as set in game.
const GAME=[['Playstyle','Classic Mode'],['Starting month','May'],['Intergender wrestling','Off'],['Automatic rivalries','Off'],['Automatic rivalry actions','0/10'],['Rivalry breaks','Off'],['Tag team formations','Off'],['Tag team breakups','Off'],['Auto-assign managers','Any'],['Alignment changes','Off'],['Injuries','On'],['AI announce cash-in rate','0/10'],['AI mid-match cash-in rate','0/10'],['AI post-match cash-in rate','0/10'],['Universe tutorials','Off'],['Wear and tear','On'],['Wear and tear visuals','On']];
const PLES=[['Royal Rumble','Indianapolis'],['Elimination Chamber','Toronto'],['WrestleMania 41','Las Vegas'],['Night of Champions',''],['SummerSlam','New Jersey'],['Wrestlepalooza','Indianapolis'],['Bad Blood','Atlanta'],['Survivor Series: WarGames','San Diego']];
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function addTeams(){
 if(S.teamsv===2)return;
 const first=!S.teamsv;
 for(const w of S.roster)if(w.name==='Capain Soto')w.name='Captain Soto';
 // The game shows him in The Doghouse, so he is on PWJ.
 for(const w of S.roster)if(w.name==='Mister Matrix'&&w.brand==='FA')w.brand='PWJ';
 for(const [brand,name,members,roles,crowd,months,announce] of first?TEAMS:TEAMS.slice(12)){
  const found=members.map(n=>S.roster.find(w=>w.brand===brand&&w.name.toLowerCase()===n.toLowerCase()));
  const who=found.filter(Boolean).map(w=>w.id);if(who.length<2)continue;
  const desc=`${announce?'Announced as '+announce+'. ':''}Crowd reaction: ${crowd}. Active for ${months} months.`;
  const singles=found.filter((w,i)=>w&&roles[i]==='S').map(w=>w.id);
  const g=S.groups.find(x=>x.brand===brand&&x.name?.toLowerCase()===name.toLowerCase());
  if(g){g.desc=g.desc||desc;g.singles=g.singles||singles}
  else S.groups.push({id:'tm-'+slug(name),brand,name,type:members.length>2?'Faction':'Tag Team',who,leader:'',desc,singles});
 }
 if(first){
 const champs=S.groups.find(g=>g.brand==='PWJ'&&g.name==='Nova Rollers');
 if(champs&&!openReign('PWJ Tag Team Championship'))setTitle('PWJ Tag Team Championship',[...champs.who],'');
 for(const [name,arena] of PLES)if(!S.events.some(e=>e.brand==='Raw'&&e.name.toLowerCase()===name.toLowerCase()))S.events.push({id:'ple-'+slug(name),brand:'Raw',name,type:'PLE',arena,date:'',m:[]});
 }
 S.teamsv=2;
}
// Takes PWJ wrestlers off Raw and merges double entries. Titles, teams and records follow the copy that stays.
function clean(){
 const low=n=>String(n).trim().toLowerCase(),pwj=new Set([...PWJ.map(x=>low(x[0])),'capain soto','mister matrix']);
 for(const w of S.roster)if(w.brand==='Raw'&&pwj.has(low(w.name)))w.brand='PWJ';
 const seen={},to={};
 for(const w of [...S.roster].sort((a,b)=>(b.w+b.l)-(a.w+a.l)||(a.id<b.id?-1:1))){
  const k=w.brand+'|'+low(w.name),main=seen[k];
  if(!main){seen[k]=w;continue}
  to[w.id]=main.id;main.w+=w.w;main.l+=w.l;
  for(const f in w)if(!main[f])main[f]=w[f];
 }
 if(!Object.keys(to).length)return;
 const map=a=>[...new Set((a||[]).map(i=>to[i]||i))];
 S.roster=S.roster.filter(w=>!to[w.id]);
 for(const t in S.titles)S.titles[t]=map(S.titles[t]);
 for(const x of [...S.reigns,...S.rivals])x.who=map(x.who);
 for(const g of S.groups){g.who=map(g.who);if(g.singles)g.singles=map(g.singles);g.leader=to[g.leader]||g.leader}
 for(const e of S.events)for(const m of e.m){m.who=map(m.who);m.win=map(m.win)}
 for(const b in S.div||{})S.div[b]=map(S.div[b]);
 for(const b in S.mitb||{})S.mitb[b].who=to[S.mitb[b].who]||S.mitb[b].who;
}
// Raw title history as shown in game (days held), oldest first; the last entry is the champion.
const RAWSTATS={
 'WWE World Heavyweight Championship':[[['Chapter 4 God'],197],[['Leonardo Lorenzo'],56]],
 'WWE Intercontinental Championship':[[['Mr House'],76],[['Swelterrier'],147],[['The Tiger'],30]],
 'WWE United States Championship':[[['Shadow'],141],[['Professor Plague'],70],[['John Testarossa'],40],[['MC Kenzie'],2]],
 'WWE Tag Team Championship':[[['Belle','Pip'],76],[['Goldy Bones','MC Kenzie'],114],[['Raiden Vachon','Stufful'],63]]
};
// PWJ history, oldest first; the last entry is the champion. A null length means ongoing.
// A team given as one name is looked up in your factions and teams.
const PWJSTATS={
 'PWJ World Heavyweight Championship':[[['Nova Riko'],62],[['Sapphinyan'],29],[['Liddles'],119],[['Signiton'],20],[['Old Man Pincher'],null]],
 'PWJ National Championship':[[['Giovannia Fortuna'],90],[['Kabutron'],null]],
 'PWJ United States Championship':[[['Dylan the Dog'],181],[['Dogface'],null]],
 'PWJ Intercontinental Championship':[[['Kai Suzuki'],91],[['Overdrive'],119],[['Disaster'],null]],
 'PWJ Tag Team Championship':[[['Disaster','Riddles'],62],[['Hiro Miyamoto','Kirino Takeshi'],168],['Nova Rollers',null]]
};
// Each import runs once and updates a reign you already entered instead of adding it twice.
function addStats(brand,data,flag,key){
 if(S[flag])return;
 const find=n=>S.roster.find(w=>w.brand===brand&&w.name.toLowerCase()===n.toLowerCase())?.id;
 for(const [t,list] of Object.entries(data)){
  const all=list.map(([names,days])=>{const who=typeof names==='string'?S.groups.find(g=>g.name?.toLowerCase()===names.toLowerCase())?.who:names.map(find);return {days,who:who?.length?who:[undefined]}});
  // A missing current team keeps its earlier champions; any other missing name skips the title.
  const known=all.filter(x=>!x.who.includes(undefined));
  const noChamp=known.length===all.length-1&&all.at(-1).who.includes(undefined);
  if(known.length<all.length&&!noChamp)continue;
  const old=S.reigns.filter(r=>r.t===t),set=known.map(({who,days},i)=>{
   const at=old.findIndex(r=>r.who.length===who.length&&who.every(id=>r.who.includes(id)));
   const r=at<0?{id:key+'-'+t+'-'+i,t,who,names:who.map(id=>S.roster.find(w=>w.id===id).name),from:'',def:0}:old.splice(at,1)[0];
   if(days!=null)r.days=days;
   r.to=!noChamp&&i===known.length-1?null:r.to||'earlier';return r});
  if(!noChamp)for(const r of old)r.to=r.to||'earlier';
  const rows=[...old,...set];
  S.reigns=[...S.reigns.filter(r=>r.t!==t),...rows];
  (S.order=S.order||{})[t]=rows.filter(r=>r.to).map(r=>r.id);
  if(!noChamp)S.titles[t]=known.at(-1).who;
 }
 S[flag]=1;
}
const migrate=()=>{S.groups=S.groups||[];addPWJ();updatePWJ();twoBrands();addRaw();addFA();toTitles();toReigns();addStats('Raw',RAWSTATS,'rawStats','raw26');addStats('PWJ',PWJSTATS,'pwjStats','pwj26');addTeams();clean();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
migrate();
S.v=SCHEMA;
let last=JSON.stringify(S),pending=null,timer;
let tab='Dashboard',month=day(0).slice(0,7),card='',q='',B=location.hash==='#raw'?'Raw':'PWJ';
const R=()=>S.roster.filter(w=>w.brand===B&&!w.left),E=()=>S.events.filter(e=>e.brand===B),V=()=>S.rivals.filter(r=>r.brand===B);

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('on'),3000)}
const rollback=why=>{S=JSON.parse(last);render();toast(why)};
function save(msg){try{S.v=SCHEMA;const j=JSON.stringify(S);try{localStorage.setItem(KEY+'.bak',last)}catch{}localStorage.setItem(KEY,j);last=j}catch{return rollback('Not saved: storage is full or blocked. Change undone.')}render();if(msg)toast(msg)}
function validate(d){
 const need=(ok,why)=>{if(!ok)throw Error(why)},obj=x=>x&&typeof x==='object'&&!Array.isArray(x),list=x=>Array.isArray(x)&&x.every(obj),ids=x=>Array.isArray(x)&&x.every(i=>typeof i==='string'),n=v=>Math.max(0,Math.floor(+v||0)),str=v=>String(v??'');
 need(obj(d),'not a universe file');need(!(d.v>SCHEMA),'made by a newer version of this app');
 for(const k of ['roster','events','rivals','chat'])need(list(d[k]),k+' is missing or damaged');
 d.groups=d.groups||[];d.reigns=d.reigns||[];d.titles=d.titles||{};
 need(list(d.groups)&&list(d.reigns)&&obj(d.titles)&&Object.values(d.titles).every(ids),'title or faction data is damaged');
 const seen=new Set();
 for(const w of d.roster){need(typeof w.id==='string'&&!seen.has(w.id),'wrestler IDs are missing or duplicated');seen.add(w.id);Object.assign(w,{name:str(w.name||'Unnamed'),ring:str(w.ring),w:n(w.w),l:n(w.l),ovr:n(w.ovr)})}
 for(const e of d.events){need(list(e.m),'a show card is damaged');e.name=str(e.name);e.date=str(e.date);for(const m of e.m){m.who=m.who||[];m.win=m.win||[];m.type=str(m.type);need(ids(m.who)&&ids(m.win),'a match is damaged')}}
 for(const r of d.rivals){need(ids(r.who),'a rivalry is damaged');r.start=str(r.start)}
 for(const g of d.groups){need(ids(g.who),'a faction is damaged');g.type=g.type==='Faction'?'Faction':'Tag Team'}
 for(const r of d.reigns){need(ids(r.who),'a title reign is damaged');r.names=Array.isArray(r.names)?r.names:[];r.def=n(r.def);if(r.days!=null)r.days=n(r.days)}
 return d;
}
function preview(d){
 const count=u=>[u.roster.length,u.events.length,u.events.flatMap(e=>e.m).filter(m=>m.win?.length).length,u.rivals.length,(u.groups||[]).length,(u.reigns||[]).length];
 const only=(a,b)=>a.roster.filter(w=>!b.roster.some(x=>x.name===w.name&&x.brand===w.brand)).map(w=>w.name).join(', ')||'none';
 const champ=(u,t)=>(u.titles[t]||[]).map(i=>u.roster.find(w=>w.id===i)?.name).join(' & ')||'vacant';
 const changes=[...new Set([...Object.keys(S.titles),...Object.keys(d.titles)])].filter(t=>champ(S,t)!==champ(d,t));
 pending=d;const now=count(S),inc=count(d),el=$('#dlg');
 el.innerHTML=`<h2>Check before replacing</h2>${['Wrestlers','Shows','Results','Rivalries','Factions and teams','Title reigns'].map((k,i)=>line(k,stat(now[i],'yours'),stat(inc[i],'file'))).join('')}<p><b>Wrestlers you would gain:</b> ${esc(only(d,S))}</p><p><b>Wrestlers you would lose:</b> ${esc(only(S,d))}</p>${changes.map(t=>`<p><b>${esc(t)}:</b> ${esc(champ(S,t))} becomes ${esc(champ(d,t))}</p>`).join('')}<div class="bar actions">${btn('close','Cancel')}${btn('applyImport','Replace my universe','','primary')}</div>`;
 if(!el.open)el.showModal();
}
const holders=t=>(S.titles[t]||[]).map(byId).filter(w=>w&&w.brand===B);
const held=w=>Object.keys(S.titles).filter(t=>S.titles[t].includes(w.id));
// This brand's belts, plus any other title you've typed in that someone here holds.
const champNames=r=>r.who.map((i,n)=>byId(i)?.name||r.names[n]||'Deleted').join(' & ');
const stat=(v,l)=>`<span class="stat"><b>${v}</b>${l}</span>`;
// Oldest first. The order you set is kept in S.order; the current champion is always last.
function history(t){const o=S.order?.[t]||[],rank=r=>!r.to?2e9:o.includes(r.id)?o.indexOf(r.id):1e9;return S.reigns.filter(r=>r.t===t).sort((a,b)=>rank(a)-rank(b))}
let openHist='';
function division(t){const w=(S.div?.[t]||[]).map(byId).filter(w=>w&&w.brand===B&&!w.left);
 return `<h4>Division</h4>${w.map(x=>person(x)).join('')||'<p class="empty">No one in this division yet</p>'}<p>${btn('editDiv','Edit division',t)}</p>`}
function mitb(){const m=S.mitb?.[B],w=m&&byId(m.who),log=(S.cash||[]).filter(c=>c.brand===B);
 return `<div class="card ${w?'champ':''}"><p class="plate">Money in the Bank</p><h3>${B} briefcase holder</h3>${w?person(w):'<p class="empty">No holder</p>'}<p>${btn('mitbSet',w?'Change holder':'Set winner','','primary')} ${w?btn('mitbCash','Cash in')+' '+btn('mitbClear','Remove'):''}</p>${log.length?`<h4>Cash-ins</h4>${[...log].reverse().map(c=>line(`${esc(c.name)}<small>${esc(c.t)}, ${c.won?'won':'lost'}</small>`)).join('')}`:''}</div>`}
function titleStats(t){
 const all=history(t);if(!all.length)return '';
 const by={};for(const r of all){const k=[...r.who].sort().join(),x=by[k]=by[k]||{name:champNames(r),times:0,days:0,def:0};x.times++;x.def+=r.def||0;x.days+=daysHeld(r)}
 const top=longest(all);
 return `<h4>Longest reign</h4>${line(esc(champNames(top)),stat(daysHeld(top),'days'),stat(top.def||0,'defences'))}<h4>Title statistics</h4>${Object.values(by).sort((a,b)=>b.days-a.days).map(x=>`<div class="line"><span>${esc(x.name)}</span>${stat(x.days,'days held')}${stat(x.times,'times earned')}${stat(x.def,'defences')}</div>`).join('')}<details ${openHist===t?'open':''}><summary>Reign history (newest first)</summary>${[...all].reverse().map(r=>`<div class="line"><span>${esc(champNames(r))}<small>${span(r)}, ${r.def||0} defences</small></span>${r.to?btn('newer','▲',r.id)+' '+btn('older','▼',r.id):''} ${btn('editReign','Edit',r.id)} ${btn('delReign','Delete',r.id)}</div>`).join('')}</details>`;
}
const titleList=()=>[...TITLES[B],...Object.keys(S.titles).filter(t=>!BRANDS.some(b=>TITLES[b].includes(t))&&holders(t).length)];
const names=ids=>ids.map(i=>byId(i)?.name).filter(Boolean).join(' vs ')||'TBD';
const btn=(a,label,id='',cls='')=>`<button class="${cls}" data-a="${a}" data-id="${esc(id)}">${label}</button>`;
const next=()=>E().filter(e=>e.type==='PLE'&&e.date>=day(0)).sort((a,b)=>a.date.localeCompare(b.date))[0];
const av=w=>`<span class="av" aria-hidden="true">${esc(w.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span>`;
const short=t=>t.replace(/^(PWJ|WWE) | Championship$/g,'');
// Belt pictures for the built-in titles; titles you add yourself keep the text plate.
const BELTS={'World Heavyweight':'world','Intercontinental':'intercontinental','United States':'united-states','National':'national','Tag Team':'tag-team'};
const belt=t=>TITLES[B].includes(t)?`<img class="belt" src="belt-${B.toLowerCase()}-${BELTS[short(t)]}.webp" alt="${esc(t)} belt">`:`<p class="plate">${esc(short(t))}</p>`;
const since=t=>{const r=openReign(t);return r&&(r.from||r.days!=null)?daysHeld(r)+' days':'reign length unknown'};

const person=(w,extra='')=>{const t=held(w);return `<button class="person${t.length?' champ':''}" data-a="profile" data-id="${esc(w.id)}">${av(w)}<span><b>${esc(w.name)}</b><small>${esc([w.ring,w.align,...groupsOf(w).map(g=>g.name),w.left?'Alumni':''].filter(Boolean).join(', '))}</small><span class="pills">${t.map(x=>`<span class="pill gold">${esc(short(x))} champion, ${since(x)}</span>`).join('')||`<span class="pill">${groupsOf(w).some(g=>g.type==='Tag Team'&&!g.singles?.includes(w.id))?'Tag division':w.brand==='FA'?'Free agent':'Singles division'}</span>`}</span></span>${extra}</button>`};
const vs=m=>`<div class="vs">${m.who.map(byId).filter(Boolean).map(w=>held(w).length?`<b class="gold">★ ${esc(w.name)}<small>${esc(held(w).map(short).join(', '))} champion</small></b>`:`<b>${esc(w.name)}</b>`).join('<i>vs</i>')||'<b>TBD</b>'}</div>`;
let wid='';
const groupsOf=w=>S.groups.filter(g=>g.who.includes(w.id));
const defs=list=>list.reduce((n,r)=>n+(r.def||0),0);
const longest=list=>[...list].sort((a,b)=>daysHeld(b)-daysHeld(a))[0];
const line=(label,...s)=>`<div class="line"><span>${label}</span>${s.join('')}</div>`;
let gid='';
const eventCard=e=>`<div class="card"><h3>${esc(e.name)}</h3><p class="mute">${esc([e.date||'No date yet',e.type,e.arena].filter(Boolean).join(', '))}</p>${e.m.map(m=>`<p><small>${esc(m.type)}</small></p>${vs(m)}`).join('')}${btn('plan','Plan card',e.id)} ${btn('event','Edit',e.id)} ${btn('delEvent','Delete',e.id)}</div>`;

function records(){
 const all=S.reigns.filter(r=>titleList().includes(r.t));if(!all.length)return '<h3>Title records</h3><p class="empty">No reigns yet.</p>';
 const tot={};for(const r of all)r.who.forEach(i=>{const w=byId(i);if(!w)return;const x=tot[i]=tot[i]||{n:w.name,d:0,f:0};x.d+=daysHeld(r);x.f+=r.def||0});
 const top=(k,l)=>Object.values(tot).sort((a,b)=>b[k]-a[k]).slice(0,5).map(x=>line(esc(x.n),stat(x[k],l))).join('');
 return `<div class="card"><h3>Longest reigns</h3>${all.filter(r=>r.from||r.days!=null).sort((a,b)=>daysHeld(b)-daysHeld(a)).slice(0,5).map(r=>line(`${esc(champNames(r))}<small>${esc(r.t)}${r.to?'':', current'}</small>`,stat(daysHeld(r),'days'))).join('')}</div><div class="card"><h3>Most days as champion</h3>${top('d','days')}</div><div class="card"><h3>Most title defences</h3>${top('f','defences')}</div>`;
}
const views={
 Dashboard(){const n=next(),champs=titleList().filter(t=>holders(t).length),days=n?Math.round((Date.parse(n.date)-Date.parse(day(0)))/864e5):'–';
  const up=E().filter(e=>e.date>=day(0)).sort((a,b)=>a.date.localeCompare(b.date))[0];
  const k=(v,t)=>`<div class="card"><div class="big">${v}</div>${t}</div>`;
  const logo=`<img src="logo-${B.toLowerCase()}.png" alt="${B}">`,tile=(t,l,s='')=>`<button class="tile" data-a="tab" data-id="${t}">${s}<span>${l}</span></button>`;
  return `<div class="hub">${tile('Events',`Next show<small>${up?esc(up.name+', '+up.date):'Nothing booked yet'}</small>`,logo)}${tile('Champions','Championships')}${tile('Roster','Superstars')}${tile('Groups','Tag teams')}${tile('FreeAgents','Free agents')}${tile('Rivalries','Rivalries')}${tile('Booking','Match card')}${tile('Settings','Options')}</div><div class="bar">${btn('wrestler','Add wrestler','','primary')}${btn('event','Add event')}${btn('rival','Add rivalry')}</div>
  <div class="grid">${k(R().length,'Wrestlers on roster')}${k(champs.length,'Current champions')}${k(V().filter(r=>r.status==='Active').length,'Active rivalries')}${k(days,n?'Days to '+esc(n.name):'No PLE scheduled')}</div>
  <h2>Champions</h2>${(champs.length?`<div class="grid">${champs.map(t=>`<div class="card champ">${belt(t)}<h3>${esc(holders(t).map(w=>w.name).join(' & '))}</h3><p class="gold">${since(t)}</p></div>`).join('')}</div>`:'')||'<p>All titles vacant.</p>'}
  <h2>Next show</h2>${up?eventCard(up):'<p>Add an event to see it here.</p>'}`},
 Roster(){const list=R().filter(w=>(w.name+w.ring).toLowerCase().includes(q.toLowerCase()));
  return `<div class="bar"><input id="q" placeholder="Search ${B} wrestlers" aria-label="Search" value="${esc(q)}">${btn('wrestler','Add wrestler','','primary')}</div>
  <div class="list">${list.map(w=>person(w,stat(w.w+'-'+w.l,'W-L')+stat(esc(w.ovr||'–'),'OVR'))).join('')||`<p class="empty">${q?'No wrestlers match that search.':'No wrestlers on '+B+' yet. Tap Add wrestler.'}</p>`}</div>`},
 Profile(){const w=byId(wid);if(!w)return views.Roster();
  const mine=S.reigns.filter(r=>r.who.includes(w.id)),titles=[...new Set(mine.map(r=>r.t))];
  const matches=S.events.flatMap(e=>e.m.filter(m=>m.win.length&&m.who.includes(w.id)).map(m=>({e,m}))).sort((a,b)=>b.e.date.localeCompare(a.e.date));
  return `<button data-a="tab" data-id="${w.brand==='FA'?'FreeAgents':'Roster'}">Back to ${w.brand==='FA'?'free agents':'roster'}</button><div class="hero">${av(w)}<h2>${esc(w.name)}</h2><p class="mute">${esc([w.ring,brandName(w.brand),w.align].filter(Boolean).join(', '))}</p><p class="gold">${held(w).map(esc).join('<br>')}</p></div>
  <div class="stats">${stat(esc(w.ovr||'–'),'overall')}${stat(w.w+'-'+w.l,'wins-losses')}${stat(mine.length,'titles won')}${stat(mine.reduce((n,r)=>n+daysHeld(r),0),'days as champion')}${stat(defs(mine),'title defences')}${stat(mine.length?daysHeld(longest(mine)):0,'longest reign, days')}</div>
  ${w.brand==='FA'?`<div class="card"><h3>Sign this free agent</h3><div class="bar">${BRANDS.map(b=>btn('sign','Sign to '+b,w.id+'|'+b,'primary')).join('')}</div></div>`:''}
  ${w.left?`<div class="card"><h3>Alumni</h3><p>Left on ${esc(w.left.date)}</p><p class="pre">${esc(w.left.reason)}</p>${btn('resign','Re-sign',w.id,'primary')}</div>`:''}
  <div class="card"><h3>Affiliations</h3>${groupsOf(w).map(g=>btn('group',esc(g.type+': '+g.name),g.id,'wide')).join('')||'<p class="empty">No tag team or faction.</p>'}</div>
  <div class="card"><h3>Character description</h3><p class="pre">${esc(w.desc)||'No description yet. Tap Edit to write one.'}</p>${w.finisher?`<p>Finisher: <b>${esc(w.finisher)}</b></p>`:''}${w.notes?`<p class="mute pre">${esc(w.notes)}</p>`:''}${btn('wrestler','Edit',w.id,'primary')} ${w.left||w.brand==='FA'?'':btn('release','Release',w.id)} ${btn('delWrestler','Delete',w.id)}</div>
  <div class="card"><h3>Titles won</h3>${titles.map(t=>{const a=mine.filter(r=>r.t===t);return `<div class="line"><span>${esc(t)}</span>${stat(a.reduce((n,r)=>n+daysHeld(r),0),'days held')}${stat(a.length,'times earned')}</div>`}).join('')||'<p class="empty">No titles yet.</p>'}</div>
  <div class="card"><h3>Title history</h3>${[...mine].reverse().map(r=>`<p>${esc(r.t)}<small>${span(r)}</small></p>`).join('')||'<p class="empty">No reigns yet.</p>'}</div>
  <div class="card"><h3>Match history</h3>${matches.map(({e,m})=>`<p>${m.win.includes(w.id)?'Win':'Loss'}: ${esc(names(m.who))}<small>${esc(e.name)}, ${esc(e.date)}</small></p>`).join('')||'<p class="empty">No recorded matches.</p>'}</div>`},
 Rankings(){const pct=w=>w.w/(w.w+w.l||1);return `<h2>${B} rankings</h2><p class="mute">By win rate, then wins, then overall.</p><div class="list">${R().sort((a,b)=>pct(b)-pct(a)||b.w-a.w||b.ovr-a.ovr).map((w,i)=>`<div class="rank"><b>${i+1}</b>${person(w,stat(w.w+'-'+w.l,'W-L'))}</div>`).join('')||'<p class="empty">Add wrestlers to build rankings.</p>'}</div>${records()}`},
 Groups(){return `<div class="bar"><h2>Factions and tag teams</h2>${btn('editGroup','Add faction or team','','primary')}</div>${['Tag Team','Faction'].map(type=>`<h3>${type}s</h3><div class="list">${S.groups.filter(g=>g.brand===B&&g.type===type).map(g=>btn('group',esc(g.name),g.id,'wide')).join('')||'<p class="empty">None yet.</p>'}</div>`).join('')}`},
 Group(){const g=S.groups.find(x=>x.id===gid);if(!g)return views.Groups();
  let won=0,lost=0;for(const e of S.events)for(const m of e.m){if(!m.win.length)continue;const n=a=>g.who.filter(i=>a.includes(i)).length;if(n(m.win)>1)won++;else if(!n(m.win)&&n(m.who)>1)lost++}
  const mine=S.reigns.filter(r=>g.who.filter(i=>r.who.includes(i)).length>=(g.type==='Faction'?1:2));
  return `<button data-a="tab" data-id="Groups">Back to factions and teams</button><div class="hero">${av({name:g.name,photo:g.logo||''})}<h2>${esc(g.name)}</h2><p class="mute">${g.type}</p></div>
  <div class="stats">${stat(won+'-'+lost,'wins-losses together')}${stat(mine.length,'title reigns')}</div>
  <div class="card"><p class="pre">${esc(g.desc)||'No description yet.'}</p>${btn('editGroup','Edit',g.id,'primary')} ${btn('delGroup','Disband',g.id)}</div>
  <h3>Members</h3><div class="list">${g.who.map(byId).filter(Boolean).map(w=>person(w,w.id===g.leader?'<b class="gold">Leader</b>':'')).join('')}</div>
  <div class="card"><h3>Titles held and history</h3>${[...mine].reverse().map(r=>line(`${esc(r.t)}<small>${esc(champNames(r))}, ${span(r)}</small>`,stat(daysHeld(r),'days'),stat(r.def||0,'defences'),btn('editReign','Edit',r.id))).join('')||'<p class="empty">No titles yet.</p>'}</div>`},
 FreeAgents(){const list=S.roster.filter(w=>w.brand==='FA'&&!w.left).sort((a,b)=>a.name.localeCompare(b.name));
  return `<div class="bar"><h2>Free agents</h2>${btn('freeAgent','Add free agent','','primary')}</div><div class="list">${list.map(w=>person(w,stat(esc(w.ovr||'–'),'OVR'))).join('')||'<p class="empty">No free agents. Tap Add free agent.</p>'}</div>`},
 Alumni(){return `<h2>${B} alumni</h2><div class="list">${S.roster.filter(w=>w.brand===B&&w.left).map(w=>person(w,stat(esc(w.left.date),'left'))).join('')||'<p class="empty">No alumni. Release a wrestler from their character page.</p>'}</div>`},
 More(){return `<h2>More</h2><div class="list">${[['FreeAgents','Free agents'],['Groups','Factions and tag teams'],['Alumni','Alumni'],['Rivalries','Rivalries'],['Booking','Match card booking'],['Assistant','Booking assistant'],['Settings','Settings and backup']].map(([k,l])=>btn('tab',l,k,'wide')).join('')}</div>`},
 Champions(){return `<div class="bar"><h2>${B} champions</h2>${btn('crown','Add other title')}</div><div class="grid">${mitb()}${titleList().map(t=>{const c=holders(t);return `<div class="card ${c.length?'champ':''}">${belt(t)}<h3>${esc(t)}</h3>${c.map(w=>person(w)).join('')||'<p class="empty">Vacant</p>'}${c.length&&openReign(t)?`<p class="gold">${openReign(t).from?`Held for ${daysHeld(openReign(t))} days`:'Date won unknown'}, ${openReign(t).def||0} defences</p>`:''}<p>${btn('crown',c.length?'Change champion':'Set champion',t,'primary')} ${c.length?btn('vacate','Vacate title',t):''} ${btn('pastReign','Add past reign',t)}</p>${division(t)}${titleStats(t)}</div>`}).join('')}</div>`},
 Events(){const [y,m]=month.split('-').map(Number),first=new Date(y,m-1,1).getDay(),len=new Date(y,m,0).getDate();
  let cells=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(first);
  for(let d=1;d<=len;d++){const date=month+'-'+String(d).padStart(2,'0');cells+=`<div>${d}${E().filter(e=>e.date===date).map(e=>btn('event',esc(e.name),e.id,e.type==='PLE'?'primary':'')).join('')}</div>`}
  return `<div class="bar">${btn('prev','Previous month')}<h2>${new Date(y,m-1).toLocaleString('en',{month:'long',year:'numeric'})}</h2>${btn('nextM','Next month')}${btn('event','Add event','','primary')}</div><div class="cal">${cells}</div><div class="grid">${E().filter(e=>e.date.startsWith(month)).sort((a,b)=>a.date.localeCompare(b.date)).map(eventCard).join('')}</div>${E().some(e=>!e.date)?`<h2>Events without a date</h2><div class="grid">${E().filter(e=>!e.date).map(eventCard).join('')}</div>`:''}`},
 Rivalries(){return `<div class="bar"><h2>${B} rivalries</h2>${btn('rival','Add rivalry','','primary')}</div><div class="grid">${V().map(r=>`<div class="card"><h3>${esc(names(r.who))}</h3><p class="gold">${esc(r.level)}, ${esc(r.status)}</p><p class="mute">Started ${esc(r.start)}, week ${Math.max(1,Math.floor((Date.parse(day(0))-Date.parse(r.start))/6048e5)+1||1)}</p><p>${esc(r.story)}</p><p class="mute" style="white-space:pre-wrap">${esc(r.moments)}</p><p>Blowoff: ${esc(r.blowoff)||'not set'}</p>${btn('rival','Edit',r.id)} ${btn('delRival','Delete',r.id)}</div>`).join('')||'<p class="empty">No rivalries yet. Tap Add rivalry.</p>'}</div>`},
 Booking(){const L=E(),e=L.find(x=>x.id===card)||L.find(x=>x.date>=day(0))||L[0];if(!e)return btn('event','Create your first event','','primary');card=e.id;
  return `<div class="bar"><select id="card" aria-label="Event">${L.map(x=>`<option value="${esc(x.id)}" ${x.id===card?'selected':''}>${esc(x.date+' '+x.name)}</option>`).join('')}</select>${btn('match','Add match or segment','','primary')}</div>${e.m.map((m,i)=>`<div class="card ${m.title?'for-title':''}" draggable="true" data-i="${i}"><h3>${i+1}. ${esc(m.type)}</h3>${vs(m)}<p class="gold">${esc(m.title)}</p><p class="mute">${esc(m.notes)}</p>${m.win.length?`<p class="won">Winner: ${esc(m.win.map(id=>byId(id)?.name).join(', '))}</p>`:quick(m)+btn('match','Edit',m.id)} ${btn('versus','Versus screen',m.id)} ${btn('up','Move up',i)} ${btn('down','Move down',i)} ${btn('delMatch','Remove',m.id)}</div>`).join('')||'<p>This card is empty.</p>'}`},
 Assistant(){return `<div class="card"><div id="chat" aria-live="polite">${S.chat.filter(c=>(c.b||'PWJ')===B).map(c=>`<div class="msg ${c.me?'me':''}">${esc(c.t)}</div>`).join('')||'<p>Ask for a match, a promo, a turn or a rivalry twist. Name a wrestler to focus on them.</p>'}</div><form id="ask" class="row"><input name="t" aria-label="Message" placeholder="Pitch a ${B} storyline" required style="flex:1"><button class="primary">Send</button></form></div>`},
 Settings(){return `<div class="card"><h2>Backup</h2><p>${btn('export','Export JSON','','primary')} <label>Import JSON <input type="file" id="import" accept=".json"></label> ${btn('restore','Restore the universe from before your last import')}</p></div>
  <div class="card"><h2>Live AI (optional)</h2><p class="mute">Your key stays in this browser and is left out of exports. It is sent only to the provider you pick. API usage may cost money.</p><form id="keys" class="row"><select name="p" aria-label="Provider">${['anthropic','openai','gemini'].map(p=>`<option ${localStorage.getItem('ucc.p')===p?'selected':''}>${p}</option>`).join('')}</select><input name="model" placeholder="Model ID from your provider" aria-label="Model" value="${esc(localStorage.getItem('ucc.model'))}"><input name="key" type="password" placeholder="API key (blank removes it)" aria-label="API key"><button>Save settings</button></form></div>`}
};
function render(){
 document.documentElement.dataset.brand=B;
 document.querySelector('meta[name=theme-color]').content='#0b2168';
 for(const x of BRANDS){const a=$('#go-'+x.toLowerCase());a.innerHTML=`<img src="logo-${x.toLowerCase()}.png" alt="${x}">`;x===B?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
 const at=['Profile','Rankings'].includes(tab)?'Roster':['Rivalries','Booking','Assistant','Settings','Groups','Group','Alumni','FreeAgents'].includes(tab)?'More':tab;
 $('#nav').innerHTML=[['Dashboard','Home'],['Events','Shows'],['Roster','Roster'],['Champions','Titles']].map(([t,l])=>`<button data-a="tab" data-id="${t}" ${t===at?'aria-current="page"':''}>${B==='PWJ'?`<i lang="ja" aria-hidden="true">${{Dashboard:'本部',Events:'大会',Roster:'選手',Champions:'王座'}[t]}</i>`:''}${l}</button>`).join('');$('#view').innerHTML=(['Roster','Rankings'].includes(tab)?`<div class="seg">${['Roster','Rankings'].map(t=>`<button data-a="tab" data-id="${t}" ${t===tab?'aria-current="page"':''}>${t}</button>`).join('')}</div>`:'')+views[tab]();$('#view').dataset.tab=tab;const c=$('#chat');if(c)c.scrollTop=c.scrollHeight}

// Fields: [key, label, type or options]
function form(title,fields,data,done){
 const d=$('#dlg');
 d.innerHTML=`<form><h2>${title}</h2>${fields.map(([k,l,t='text'])=>{const v=data[k]??'';
  if(t==='people')return `<p>${l}</p><div class="people">${S.roster.filter(w=>(w.brand===B&&!w.left)||(v||[]).includes(w.id)).map(w=>`<label><input type="checkbox" name="${k}" value="${esc(w.id)}" ${(v||[]).includes(w.id)?'checked':''}> ${esc(w.name)}</label>`).join('')}</div>`;
  if(Array.isArray(t))return `<label>${l}<select name="${k}">${(v&&!t.some(o=>[].concat(o)[0]===v)?[...t,v]:t).map(o=>{const [val,lab=val]=[].concat(o);return `<option value="${esc(val)}" ${val===v?'selected':''}>${esc(lab)||'Not set'}</option>`}).join('')}</select></label>`;
  if(t==='area')return `<label>${l}<textarea name="${k}" rows="3">${esc(v)}</textarea></label>`;
  return `<label>${l}<input name="${k}" type="${t}" value="${esc(v)}" ${/^(name|date|start)$/.test(k)?'required':''} ${t==='number'?'min="0" max="999"':''}></label>`}).join('')}<div class="bar actions"><button type="button" data-a="close">Cancel</button><button class="primary">Save</button></div></form>`;
 d.querySelector('form').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),o={};for(const [k,,t] of fields)o[k]=t==='people'?f.getAll(k):t==='number'?+f.get(k):f.get(k).trim();if(done(o)!==false){d.close();save('Saved')}};
 d.showModal();
}
function upsert(list,id,o,extra){const x=list.find(i=>i.id===id);x?Object.assign(x,o):list.push({id:uid(),...extra,...o})}
const remove=(key,id)=>{if(confirm('Delete this?')){S[key]=S[key].filter(x=>x.id!==id);save('Deleted')}};
const current=()=>S.events.find(e=>e.id===card);
function move(i,j){const m=current().m;if(j<0||j>=m.length)return;m.splice(j,0,...m.splice(i,1));save('Card reordered')}

const acts={
 tab:id=>{tab=id;render();scrollTo(0,0)},profile:id=>{wid=id;tab='Profile';render();scrollTo(0,0)},close:()=>$('#dlg').close(),
 vacate:t=>{setTitle(t,[]);save('Title vacated')},
 crown:t=>{if(!R().length)return toast('Add wrestlers first');const now=t&&openReign(t),fresh=!S.reigns.some(r=>r.t===t);
  form('Set champion',[t?['title','Championship',[t]]:['title','Championship name'],['who','Champion (tick both for a tag title)','people'],['when','When did they win it?',['Automatic (new champions dated today)','Date unknown','Pick a date']],['won','Date (only if picking one)','date']],{title:t,who:(S.titles[t]||[]),when:fresh?'Date unknown':'Automatic (new champions dated today)',won:now?.from||''},o=>{
  if(!o.title||!o.who.length){toast('Enter a title and pick a champion');return false}
  if(o.when==='Pick a date'&&!o.won){toast('Choose a date, or pick Date unknown');return false}
  const cur=openReign(o.title),same=cur&&cur.who.length===o.who.length&&o.who.every(i=>cur.who.includes(i));
  const date=o.when==='Date unknown'?'':o.when==='Pick a date'?(o.won<day(0)?o.won:day(0)):same?cur.from:day(0);
  setTitle(o.title,o.who,date);const r=openReign(o.title);if(r)r.from=date})},
 delReign:id=>{if(!confirm('Delete this reign from the history?'))return;const r=S.reigns.find(x=>x.id===id);if(!r.to)delete S.titles[r.t];S.reigns=S.reigns.filter(x=>x!==r);save('Deleted')},
 freeAgent:()=>acts.wrestler('','FA'),
 sign:v=>{const [id,b]=v.split('|');byId(id).brand=b;save('Signed to '+b)},
 wrestler:(id,brand=B)=>form('Wrestler',[['name','Name'],['ring','Ring name or moniker'],['ovr','Overall rating','number'],['brand','Brand',[...BRANDS,['FA','Free agent']]],['align','Alignment',['','Face','Heel','Tweener']],['finisher','Finisher'],['w','Wins','number'],['l','Losses','number'],['desc','Character description','area'],['notes','Notes','area']],byId(id)||{ovr:75,w:0,l:0,brand},o=>{if(id&&o.brand==='FA')unassign(id);upsert(S.roster,id,o)}),
 event:id=>form('Event',[['name','Name'],['type','Type',['Weekly show','PLE']],['arena','Arena'],['date','Date','date']],S.events.find(e=>e.id===id)||{date:day(7)},o=>upsert(S.events,id,o,{m:[],brand:B})),
 rival:id=>form('Rivalry',[['who','Participants (two or more)','people'],['level','Intensity',['Low','Medium','High','Blood Feud']],['status','Status',['Active','Simmering','Concluded']],['start','Start date','date'],['story','Storyline','area'],['moments','Key moments (one per line)','area'],['blowoff','Blowoff match or PLE']],S.rivals.find(r=>r.id===id)||{start:day(0)},o=>{if(o.who.length<2){toast('Pick at least two wrestlers');return false}upsert(S.rivals,id,o,{brand:B})}),
 match:id=>form('Match or segment',[['type','Type',['Singles','Tag Team','Triple Threat','Fatal 4-Way','Hell in a Cell','Ladder','TLC','Steel Cage','WarGames','Royal Rumble','Promo / Segment']],['who','Participants','people'],['title','Title on the line',['',...titleList()]],['notes','Segment or promo notes','area']],current().m.find(m=>m.id===id)||{},o=>upsert(current().m,id,o,{win:[]})),
 result:id=>{const m=current().m.find(x=>x.id===id),people=m.who.filter(byId);if(!people.length)return toast('Add participants first');
  form('Record winner',[['win','Winners (tick every member of a winning team)','people']],{},o=>record(m,o.win.filter(i=>people.includes(i))))},
 delWrestler:id=>{if(!confirm('Delete this?'))return;for(const t in S.titles)if(S.titles[t].includes(id))setTitle(t,[]);S.roster=S.roster.filter(x=>x.id!==id);S.groups.forEach(g=>g.who=g.who.filter(i=>i!==id));save('Deleted')},release:id=>form('Release wrestler',[['date','Date','date'],['reason','Reason for leaving','area']],{date:day(0)},o=>{byId(id).left=o}),
 resign:id=>{delete byId(id).left;save('Re-signed')},
 group:id=>{gid=id;tab='Group';render();scrollTo(0,0)},
 editGroup:id=>{const g=S.groups.find(x=>x.id===id);form('Faction or tag team',[['name','Name'],['type','Type',['Tag Team','Faction']],['who','Members (two or more)','people'],['leader','Leader',['',...S.roster.filter(w=>w.brand===B&&(!w.left||g?.who.includes(w.id))).map(w=>[w.id,w.name])]],['desc','Description','area']],g||{type:'Tag Team'},o=>{
  if(o.who.length<2){toast('Pick at least two members');return false}
  if(o.leader&&!o.who.includes(o.leader)){toast('The leader must be a member');return false}
  S.groups.forEach(x=>{if(x.id!==id&&x.type===o.type)x.who=x.who.filter(i=>!o.who.includes(i))});upsert(S.groups,id,o,{brand:B})})},
 delGroup:id=>{tab='Groups';remove('groups',id)},delEvent:id=>remove('events',id),delRival:id=>remove('rivals',id),
 delMatch:id=>{if(confirm('Remove from card? Recorded results stay on wrestler records.')){const e=current();e.m=e.m.filter(m=>m.id!==id);save('Removed')}},
 up:i=>move(+i,+i-1),down:i=>move(+i,+i+1),
 plan:id=>{card=id;tab='Booking';render()},
 prev:()=>shift(-1),nextM:()=>shift(1),
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download=`universe-${day(0)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Backup exported')},

};
function shift(n){const [y,m]=month.split('-').map(Number);month=new Date(y,m-1+n,1).toLocaleDateString('en-CA').slice(0,7);render()}

const HOWTO='In game: Universe, tonight’s show, edit matches, pick the match, Rivalry Actions (turn on Free Mode for more choices).';
// WWE 2K26 Universe facts used by both the built-in booker and the live AI.
const KB={
 actions:'Rivalry Actions are scenes you add before, during or after a match: open tonight’s show, edit the match, then pick Rivalry Actions. You can also turn a match into a promo segment there. If a match has two actions, the game picks one, partly based on rivalry momentum.',
 free:'Free Mode is a button in the Rivalry Actions menu. Normally you only see actions that fit the feud’s current intensity. Free Mode offers many more.',
 intensity:'Intensity decides which Rivalry Actions you normally see. Low leans to distractions and disrespect, and Very High (Blood Feud in this app) to attacks and brawls. Free Mode gets you past that limit.'
};
function guide(t){
 if(!/^(what|how (do|does)|where|explain|tell me about|does)\b/.test(t))return '';
 const a=[];
 if(/free ?mode/.test(t))a.push(KB.free);
 if(/intensity/.test(t))a.push(KB.intensity);
 if(/rivalry actions?/.test(t))a.push(KB.actions);
 return a.join('\n\n');
}
const ARCS={
 Betrayal:(A,C)=>[`Tag Team match with ${A} and ${C} as partners.`,`Add a post-match attack: ${A} attacks ${C}.`,`${C}: Call-Out promo on ${A} and choose the match type.`,`Steel Cage match, ${A} vs ${C}.`],
 'Title chase':(A,C)=>[`${C} beats ${A}, then uses the Post-Match Interview to make a title challenge (or discuss a #1 contender match).`,`${A}: Self-Promo before the next match.`,`${C}: Promo Interrupt on ${A} and challenge for the title.`,`Title match on the next PLE.`],
 Respect:(A,C)=>[`Singles match, ${A} vs ${C}.`,`Post-Match Interview: the loser interrupts and picks a staredown.`,`${A}: Call-Out promo on ${C}.`,`Rematch, then the loser interrupts the interview and shakes hands.`],
 Invasion:(A,C)=>[`${C} attacks ${A} backstage or during the entrance.`,`${A}: Open Challenge. ${C} accepts it.`,`Add a run-in or attack during ${A}’s match.`,`Ladder or Hell in a Cell match.`]};
// Built-in booker: keeps your brief, changes only what you ask for, and never picks at random.
const MATCHES=['Hell in a Cell','Steel Cage','Ladder','TLC','Last Man Standing','Tag Team','Triple Threat','Singles'];
const brief=()=>{S.brief=S.brief||{};return S.brief[B]=S.brief[B]||{no:[]}};
function found(t){
 const has=x=>new RegExp('(^|[^a-z0-9])'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z0-9])').exec(t);
 const L=R(),skip=['the','mr','old','man','dog','master','max','zero','spot','squash'],hits=[];
 for(const w of L){const n=w.name.toLowerCase();let m=has(n);
  if(!m)for(const part of n.split(/\s+/)){if(part.length>2&&!skip.includes(part)&&L.filter(x=>x.name.toLowerCase().split(/\s+/).includes(part)).length===1&&(m=has(part)))break}
  if(m)hits.push({w,i:m.index})}
 return hits.sort((x,y)=>x.i-y.i).map(x=>x.w);
}
function local(text){
 const t=text.toLowerCase().replace(/’/g,"'"),x=brief();
 const info=guide(t.trim());if(info)return info;
 if(/start over|reset|new (story|idea|plan)/.test(t)){S.brief[B]={no:[]};if(!found(t).length)return 'Cleared. Who is the next story about?'}
 const k=brief(),names=found(t),before=JSON.stringify(k);
 const key=w=>'\\b(?:'+[w.name.toLowerCase(),...w.name.toLowerCase().split(' ').filter(v=>v.length>2&&!['the','mr','old','man','dog'].includes(v))].join('|')+')';
 const win=names.find(w=>new RegExp(key(w)+"[^,.]{0,25}?\\b(wins?|beats?|goes over|retains?)\\b").test(t));
 const lose=names.find(w=>new RegExp(key(w)+"[^,.]{0,25}?\\b(loses?|should lose)\\b").test(t));
 if(names.length>1){const [m,n]=names;if(!((m.id===k.a&&n.id===k.b)||(m.id===k.b&&n.id===k.a))){k.a=m.id;k.b=n.id;k.win=null}}
 else if(names.length){const id=names[0].id;if(!byId(k.a)||byId(k.a).brand!==B)k.a=id;else if(id!==k.a&&!win&&!lose){if(/instead of|replace|about/.test(t)){k.a=id}else k.b=id}else if(id!==k.a&&!k.b)k.b=id}
 if(win)k.win=win.id;
 if(lose)k.win=lose.id===k.a?k.b:k.a;
 if(/\bturn|\bheel\b|\bface\b/.test(t)){k.goal='Turn';const d=/heel/.test(t)?'heel':/face/.test(t)?'face':null;if(d)k.dir=d}
 else if(/betray|partner/.test(t))k.goal='Betrayal';else if(/title|champion|belt/.test(t))k.goal='Title chase';else if(/respect/.test(t))k.goal='Respect';else if(/invasion|invade|ambush|attack|feud|rival/.test(t))k.goal=/(no|without|don't)[^,.]{0,12}attack/.test(t)?k.goal:'Invasion';
 const wk=t.match(/(\d+)\s*[- ]?week/);if(wk)k.weeks=Math.min(8,Math.max(2,+wk[1]));
 if(/longer|extend/.test(t))k.weeks=Math.min(8,(k.weeks||4)+1);if(/shorter|quicker/.test(t))k.weeks=Math.max(2,(k.weeks||4)-1);
 const mt=MATCHES.find(m=>t.includes(m.toLowerCase()));if(mt)k.match=mt;
 for(const [key,re] of [['attack',/attack|run-?in/],['promo',/promo|call-?out|interview/]]){const neg=new RegExp("(no|without|don't|remove|skip)[^,.]{0,15}("+re.source+")").test(t);if(neg&&!k.no.includes(key))k.no.push(key);else if(!neg&&/\b(add|allow|bring back|include)\b/.test(t)&&re.test(t))k.no=k.no.filter(n=>n!==key)}
 const A=byId(k.a),C=byId(k.b);
 if(!A)return "Who is this story about? Type a wrestler's name.";
 if(!k.goal)return `Got it, ${A.name}${C?' and '+C.name:''}. What do you want to happen: heel turn, face turn, title chase, betrayal, respect or a feud?`;
 if(k.goal==='Turn'&&!k.dir){if(A.align==='Heel')k.dir='face';else if(A.align==='Face')k.dir='heel';else return `Should ${A.name} turn heel or face?`}
 if(!C)return `Who should ${A.name} face? Type a name.`;
 if(before===JSON.stringify(k)&&!/plan|show|again|repeat/.test(t))return `I didn't catch a change there. You can tell me who wins, the match type, how many weeks, "no promos", "no attacks", a different opponent, or "start over".`;
 let steps=k.goal==='Turn'?[`${A.name}: Self-Promo and pick the ${k.dir} turn.`,`Singles match, ${A.name} vs ${C.name}.`,k.dir==='heel'?`Post-match attack by ${A.name} on ${C.name}.`:`Post-Match Interview: ${C.name} interrupts and shakes hands.`,`${A.name} vs ${C.name} rematch.`]:ARCS[k.goal](A.name,C.name);
 if(k.no.includes('attack'))steps=steps.filter(v=>!/attack|run-in/i.test(v));
 if(k.no.includes('promo'))steps=steps.filter(v=>!/promo|interview|open challenge/i.test(v)||/turn/.test(v));
 const n=k.weeks||steps.length,finish=`${k.match||'Singles'} match, ${A.name} vs ${C.name}${k.goal==='Title chase'?' for the title':''}.${k.win&&byId(k.win)?' Winner: '+byId(k.win).name+'.':''}`;
 const body=steps.slice(0,-1).slice(0,n-1);while(body.length<n-1)body.push(body.length%2?`Tag Team match with ${A.name} and ${C.name} on opposite sides.`:`Singles match for ${A.name} or ${C.name} against someone else, to build momentum.`);
 const feud=V().find(r=>r.who.includes(A.id)&&r.who.includes(C.id)&&r.status!=='Concluded');
 const tip=body.some(v=>/attack|run-in/i.test(v))&&feud?.level!=='Blood Feud'?`\nIf an attack isn’t listed${feud?' at '+feud.level+' intensity':''}, turn on Free Mode.`:'';
 return `Your plan: ${k.goal==='Turn'?A.name+' turns '+k.dir:k.goal}, ${A.name} vs ${C.name}, ${n} weeks.\n${[...body,finish].map((v,i)=>`Week ${i+1}: ${v}`).join('\n')}\n\nWhat should I change?${k.win?'':' Also, who wins the last match?'}${tip}\n${HOWTO}`;
}
async function live(key){
 const p=localStorage.getItem('ucc.p'),model=localStorage.getItem('ucc.model');
 const sys='You are a WWE 2K26 Universe Mode booking assistant. Only suggest things the player can do in game. Allowed story beats: matches; Rivalry Actions added before, during or after a match (for example distractions, disrespect, staredowns, attacks, brawls, run-ins); Self-Promo (including heel or face turn, division change, show switch); Call-Out or Promo Interrupt (pick match type or challenge for a title; champions can accept for the next PLE); Open Challenge (issue or accept); Post-Match Interview (winner: division change, number one contender talk or title challenge; loser interrupts: handshake, brawl or staredown). Do not invent scripted events, dialogue choices or cutscenes such as contract signings, evidence clips or custom swerves. Give numbered steps. Follow what the player says exactly: keep their chosen wrestlers, winners and match types from earlier messages, change only what they ask to change, never swap in random wrestlers, and if something important is unclear ask one short question first. How the game works: '+Object.values(KB).join(' ')+' Check the intensity of the rivalry in the Universe data and say when a step may need Free Mode. Rivalries can be one-on-one or tag team. In Superstar Mode the player can change their rivalry action but not the opponents. Start-of-match actions (taunt, cheap shot, play to the crowd) are performed at the opening bell and are separate from booked Rivalry Actions. Automatic rivalries and automatic actions are off in this save, so the player must create and book them. You do not have the full list of action names: never make one up, describe the kind of action and tell the player to pick the closest one in the menu. Universe data: '+JSON.stringify({gameSettings:Object.fromEntries(GAME),brand:B,roster:R().map(({photo,...w})=>w),events:E(),rivals:V(),champions:Object.fromEntries(titleList().map(t=>[t,holders(t).map(w=>w.name)]))});
 const msgs=S.chat.filter(c=>(c.b||'PWJ')===B).slice(-9).map(c=>({role:c.me?'user':'assistant',content:c.t}));while(msgs[0]?.role!=='user')msgs.shift();
 const [url,headers,body]={
  anthropic:['https://api.anthropic.com/v1/messages',{'x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},{model,max_tokens:1000,system:sys,messages:msgs}],
  openai:['https://api.openai.com/v1/chat/completions',{authorization:'Bearer '+key},{model,messages:[{role:'system',content:sys},...msgs]}],
  gemini:[`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{'x-goog-api-key':key},{systemInstruction:{parts:[{text:sys}]},contents:msgs.map(m=>({role:m.role==='user'?'user':'model',parts:[{text:m.content}]}))}]
 }[p];
 const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)}),j=await r.json();
 if(!r.ok)throw Error(j.error?.message||r.status);
 return p==='anthropic'?j.content.map(c=>c.text||'').join(''):p==='openai'?j.choices[0].message.content:j.candidates[0].content.parts.map(x=>x.text||'').join('');
}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;try{acts[b.dataset.a](b.dataset.id)}catch(err){console.error(err);rollback('That did not work. Nothing was changed.')}});
Object.assign(acts,{
 applyImport:()=>{localStorage.setItem(KEY+'.pre',last);S=pending;migrate();undo=null;card='';$('#dlg').close();save('Backup imported')},
 restore:()=>{const d=localStorage.getItem(KEY+'.pre');if(!d)return toast('No earlier universe to restore yet');preview(validate(JSON.parse(d)))}
});
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;S=JSON.parse(e.newValue);last=e.newValue;undo=null;render();toast('Updated from another tab')});
document.addEventListener('submit',async e=>{
 const f=e.target;
 if(f.id==='keys'){e.preventDefault();const {p,model,key}=Object.fromEntries(new FormData(f));localStorage.setItem('ucc.p',p);localStorage.setItem('ucc.model',model.trim());key?localStorage.setItem('ucc.key',key.trim()):localStorage.removeItem('ucc.key');save('Settings saved')}
 if(f.id==='ask'){e.preventDefault();const t=new FormData(f).get('t'),key=localStorage.getItem('ucc.key');const b=B;S.chat.push({me:true,t,b});save();let a;
  try{a=key?await live(key):local(t)}catch(err){a=`Live AI failed (${err.message}). Local idea instead:\n${local(t)}`}
  S.chat.push({t:a,b});S.chat=S.chat.slice(-120);save()}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const p=e.target.selectionStart;render();$('#q').focus();$('#q').setSelectionRange(p,p)}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='card'){card=t.value;render()}
 if(t.id==='import'&&t.files[0]){try{preview(validate(JSON.parse(await t.files[0].text())))}catch(err){toast('Import stopped: '+(err instanceof SyntaxError?'the file is not valid JSON':err.message))}t.value=''}
});
let from;
document.addEventListener('dragstart',e=>{const c=e.target.closest?.('[data-i]');if(c){from=+c.dataset.i;e.dataTransfer.setData('text/plain',from)}});
document.addEventListener('dragover',e=>{if(e.target.closest?.('[data-i]'))e.preventDefault()});
document.addEventListener('drop',e=>{const c=e.target.closest?.('[data-i]');if(c&&from!=null){e.preventDefault();move(from,+c.dataset.i);from=null}});
addEventListener('hashchange',()=>{B=location.hash==='#raw'?'Raw':'PWJ';card='';q='';if(tab==='Profile')tab='Roster';if(tab==='Group')tab='Groups';$('#dlg').close();render()});
render();


// Quick results, versus screen, generator, hall of fame, recap and storyline builder.
let undo=null,story=null,rolled=null;
function record(m,win){
 const people=m.who.filter(byId);
 if(!win.length||win.length===people.length){toast('Pick winners from this match, leaving at least one loser');return false}
 undo=JSON.stringify(S);
 m.win=win;people.forEach(i=>byId(i)[win.includes(i)?'w':'l']++);
 if(m.title){const d=current().date,date=d&&d<day(0)?d:day(0),cur=openReign(m.title);
  if(cur&&date>=cur.from&&win.length===cur.who.length&&win.every(i=>cur.who.includes(i)))cur.def=(cur.def||0)+1;
  else setTitle(m.title,win,date)}
}
function quick(m){
 if(/Promo|Segment/.test(m.type))return '';
 const p=m.who.map(byId).filter(Boolean);
 if(/Tag|WarGames/.test(m.type)||p.length<2)return btn('result','Record winner',m.id)+' ';
 return `<p class="mute">Tap the winner</p><div class="picks">${p.map(w=>`<button data-a="win" data-id="${esc(m.id+'|'+w.id)}">${av(w)}<b>${esc(w.name)}</b></button>`).join('')}</div>`;
}
function screen(who,head,foot=''){
 const d=$('#dlg');
 d.innerHTML=`<div class="versus"><p class="tag">${esc(head)}</p><div class="fighters">${who.map(byId).filter(Boolean).map(w=>`<figure>${av(w)}<figcaption>${esc(w.name)}<small>${esc(w.w+'-'+w.l)}</small></figcaption></figure>`).join('<strong>VS</strong>')}</div><div class="bar">${btn('close','Close')}${foot}</div></div>`;
 if(!d.open)d.showModal();
}
const show=()=>{const L=E();return L.find(e=>e.id===card)||L.find(e=>e.date>=day(0))||L[0]};
Object.assign(acts,{
 win:v=>{const [mid,wid]=v.split('|'),m=current().m.find(x=>x.id===mid);if(record(m,[wid])!==false)save('Result recorded')},
 undo:()=>{if(!undo)return;S=JSON.parse(undo);undo=null;save('Result undone')},
 versus:id=>{const e=show(),m=e.m.find(x=>x.id===id);screen(m.who,m.title||e.name)},
 roll:()=>{const e=show();if(!e)return toast('Create a show first');
  const used=e.m.flatMap(m=>m.who);let pool=R().filter(w=>!used.includes(w.id));if(pool.length<2)pool=R();
  if(pool.length<2)return toast('Add more wrestlers first');
  const a=pick(pool),b=pick(pool.filter(w=>w!==a));
  rolled={type:pick(['Singles','Singles','Singles','Steel Cage','Ladder','TLC','Hell in a Cell']),who:[a.id,b.id]};
  screen(rolled.who,'Random match: '+rolled.type,btn('roll','Reroll')+btn('keep','Add to '+esc(e.name),'','primary'))},
 keep:()=>{const e=show();e.m.push({id:uid(),...rolled,title:'',notes:'',win:[]});card=e.id;$('#dlg').close();tab='Booking';save('Match added')},
 build:()=>{const a=byId($('#sa').value),b=byId($('#sb').value),t=$('#st').value;if(!a||!b||a===b)return toast('Pick two different wrestlers');
  const beats=ARCS[t](a.name,b.name);
  story={who:[a.id,b.id],text:beats.map((x,i)=>`Week ${i+1}: ${x}`).join('\n'),t};render()},
 saveStory:()=>{S.rivals.push({id:uid(),brand:B,who:story.who,level:'Medium',status:'Active',start:day(0),story:story.t+' storyline',moments:story.text,blowoff:''});save('Saved to rivalries')},
 askAI:()=>{const text=`Expand this ${story.t} storyline for ${names(story.who)} with promos and a swerve:\n${story.text}`;tab='Assistant';render();$('#ask input').value=text.replace(/\n/g,' ')}
});
const opts=()=>R().map(w=>`<option value="${esc(w.id)}">${esc(w.name)}</option>`).join('');
Object.assign(views,{
 Fame(){const tot={};for(const r of S.reigns.filter(r=>TITLES[B].includes(r.t)||r.who.some(i=>byId(i)?.brand===B)))for(const i of r.who){const w=byId(i);if(!w||w.brand!==B)continue;const x=tot[i]=tot[i]||{w,n:0,d:0};x.n++;x.d+=daysHeld(r)}
  return `<h2>Champion hall of fame</h2><div class="fame">${Object.values(tot).sort((a,b)=>b.n-a.n||b.d-a.d).map(x=>`<div class="card">${av(x.w)}<h3>${esc(x.w.name)}</h3><p class="gold">${x.n} ${x.n===1?'reign':'reigns'}</p><small>${x.d} days held</small></div>`).join('')||'<p class="empty">Crown a champion to open the hall.</p>'}</div>`},
 Recap(){const e=show(),done=e?e.m.filter(m=>m.win.length):[];
  return `<h2>Show recap</h2>${done.length?`<p class="tag">${esc(e.name+', '+e.date)}</p>${done.map(m=>{const won=m.win.map(i=>byId(i)?.name).join(' & '),lost=m.who.filter(i=>!m.win.includes(i)).map(i=>byId(i)?.name).join(' & ');return `<div class="card">${m.title?`<p class="tag">${esc(m.title)}</p>`:''}<h3>${esc(won)} def. ${esc(lost)}</h3><small>${esc(m.type)}</small></div>`}).join('')}`:'<p class="empty">Record a result and the recap appears here.</p>'}${btn('tab','Back to match card','Booking')}`},
 Story(){return `<h2>Storyline builder</h2><div class="card"><label>First wrestler<select id="sa">${opts()}</select></label><label>Second wrestler<select id="sb">${opts()}</select></label><label>Theme<select id="st">${Object.keys(ARCS).map(t=>`<option>${t}</option>`).join('')}</select></label>${btn('build','Build 4-week story','','primary')}</div>${story&&story.who.every(i=>byId(i)?.brand===B)?`<div class="card"><h3>${esc(names(story.who))}</h3><p class="pre">${esc(story.text)}</p>${btn('saveStory','Save as rivalry','','primary')} ${btn('askAI','Expand in assistant')}</div>`:''}`}
});
const baseBooking=views.Booking,baseHome=views.Dashboard;
views.Booking=()=>`<div class="tiles">${btn('roll','Random match')}${btn('tab','Show recap','Recap')}${undo?btn('undo','Undo last result'):''}</div>`+baseBooking();
views.Dashboard=()=>`<div class="tiles">${btn('tab','Book and record','Booking')}${btn('roll','Random match')}${btn('tab','Storyline builder','Story')}${btn('tab','Hall of fame','Fame')}${btn('tab','Show recap','Recap')}</div>`+baseHome();
const baseRender=render;
render=function(){const was=$('#view').dataset.tab,f={...document.activeElement?.dataset};baseRender();
 if(f.a)document.querySelector(`[data-a="${f.a}"][data-id="${CSS.escape(f.id||'')}"]`)?.focus({preventScroll:true});
 if(was!==tab&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#view').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],180);
 let t=$('#ticker');if(!t){t=document.createElement('div');t.id='ticker';$('header').after(t)}
 const c=titleList().map(n=>[n,holders(n).map(w=>w.name).join(' & ')]).filter(x=>x[1]).map(x=>x[0]+': '+x[1]);
 const res=E().sort((a,b)=>b.date.localeCompare(a.date)).flatMap(e=>e.m.filter(m=>m.win.length).map(m=>`${e.name}: ${m.win.map(i=>byId(i)?.name).join(' & ')} won`)).slice(0,5);
 const h=`<b>${B}</b><div><span>${esc([...res,...c].join('  ◆  ')||'All titles vacant')}</span></div>`;if(t.dataset.h!==h){t.innerHTML=h;t.dataset.h=h}};
render();
if(recovered)toast('Saved data was damaged. Loaded the last good copy.');

// Correct title statistics. Times earned is the number of reigns, so add or delete reigns to change it.
function shiftReign(id,step){const r=S.reigns.find(x=>x.id===id);if(!r)return;
 const ids=history(r.t).filter(x=>x.to).map(x=>x.id),i=ids.indexOf(id),j=i+step;if(j<0||j>=ids.length)return;
 [ids[i],ids[j]]=[ids[j],ids[i]];(S.order=S.order||{})[r.t]=ids;openHist=r.t;save('Order updated')}
Object.assign(acts,{
 editReign:id=>{const r=S.reigns.find(x=>x.id===id);if(!r)return;const old=daysHeld(r);
  form('Edit reign: '+esc(champNames(r)),[['days','Days held','number'],['def','Title defences','number']],{days:old,def:r.def||0},o=>{
   r.def=Math.max(0,Math.floor(o.def));const n=Math.max(0,Math.floor(o.days));
   if(n===old)return;
   if(r.to)r.days=n;else{r.from=day(-n);delete r.days}})},
 pastReign:t=>{if(!R().length)return toast('Add wrestlers first');
  form('Add former champion: '+esc(t),[['who','Champion (tick both for a tag title)','people'],['days','Days held (leave 0 if unknown)','number'],['def','Title defences','number']],{days:0,def:0},o=>{
   if(!o.who.length){toast('Pick a champion');return false}
   const r={id:uid(),t,who:o.who,names:o.who.map(i=>byId(i)?.name),from:'',to:'earlier',def:Math.max(0,Math.floor(o.def))};
   if(o.days>0)r.days=Math.floor(o.days);
   const ids=history(t).filter(x=>x.to).map(x=>x.id);
   S.reigns.push(r);(S.order=S.order||{})[t]=[...ids,r.id];openHist=t})},
 newer:id=>shiftReign(id,1),
 older:id=>shiftReign(id,-1),
 editDiv:t=>form('Division: '+esc(t),[['who','Who competes for this title?','people']],{who:S.div?.[t]||[]},o=>{(S.div=S.div||{})[t]=o.who}),
 mitbSet:()=>form(B+' Money in the Bank',[['who','Briefcase holder',R().map(w=>[w.id,w.name])]],{who:S.mitb?.[B]?.who||R()[0]?.id},o=>{if(!o.who){toast('Add wrestlers first');return false}(S.mitb=S.mitb||{})[B]={who:o.who}}),
 mitbClear:()=>{if(!confirm('Remove the briefcase holder?'))return;delete S.mitb[B];save('Removed')},
 mitbCash:()=>{const w=byId(S.mitb?.[B]?.who);if(!w)return;
  form('Cash in: '+esc(w.name),[['t','Title',titleList().filter(t=>!t.includes('Tag'))],['res','Result',['Won','Lost']]],{t:titleList()[0],res:'Won'},o=>{
   const won=o.res==='Won';if(won)setTitle(o.t,[w.id]);
   (S.cash=S.cash||[]).push({id:uid(),brand:B,name:w.name,t:o.t,won});delete S.mitb[B]})}
});

acts.say=v=>{$('#ask input').value=v;$('#ask').requestSubmit()};
const baseAssistant=views.Assistant;
views.Assistant=()=>{const k=brief(),c=!k.goal?['Heel turn','Face turn','Title chase','Betrayal','Feud']:['Make it longer','Make it shorter','No promos','No attacks','Steel Cage finish','Start over'];
 return baseAssistant()+`<div class="tiles">${c.map(v=>btn('say',v,v.replace(' finish',''))).join('')}</div>`};

// Live sync: shared Supabase row, saved only if nobody else saved first, merged three ways.
const SYNC='ucc.sync';
let cfg=JSON.parse(localStorage.getItem(SYNC)||'null'),joining=null,syncing=false,note='Not sharing yet.';
const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const canon=v=>JSON.stringify(v,(k,x)=>isObj(x)?Object.fromEntries(Object.entries(x).sort()):x);
const same=(a,b)=>canon(a)===canon(b);
const byIds=a=>Array.isArray(a)&&a.every(x=>x&&x.id);
// b = last synced copy, m = mine, t = theirs. Theirs wins a true clash; an edit beats a delete.
function merge(b,m,t,key){
 if(same(m,t)||same(t,b))return m;
 if(same(m,b))return t;
 if(m===undefined||t===undefined)return m??t;
 if(['w','l','def'].includes(key)&&typeof m==='number'&&typeof t==='number')return Math.max(0,t+m-(b||0));
 if(byIds(m)&&byIds(t)){const find=(a,id)=>(a||[]).find(x=>x.id===id);return [...new Set([...t,...m].map(x=>x.id))].map(id=>merge(find(b,id),find(m,id),find(t,id))).filter(x=>x!==undefined)}
 if(isObj(m)&&isObj(t))return Object.fromEntries([...new Set([...Object.keys(t),...Object.keys(m)])].map(k=>[k,merge(b?.[k],m[k],t[k],k)]).filter(x=>x[1]!==undefined));
 return t;
}
// Two people crowning at once must not leave two open reigns for one title.
function tidy(d){for(const r of d.reigns||[])if(!r.to&&!same([...r.who].sort(),[...(d.titles[r.t]||[])].sort()))r.to=day(0);return d}
async function rpc(c,fn,body){
 const r=await fetch(c.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:c.key,'content-type':'application/json'},body:JSON.stringify(body)});
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).message||'error '+r.status);
 return r.json();
}
const say=t=>{note=t;const e=$('#syncnote');if(e)e.textContent=t};
const keep=()=>localStorage.setItem(SYNC,JSON.stringify(cfg));
async function sync(){
 if(!cfg||syncing||document.hidden||$('#dlg').open||document.activeElement?.matches('input,textarea,select'))return;
 syncing=true;const c=cfg;
 try{
  const mine=JSON.stringify(S),remote=await rpc(c,'ucc_pull',{c:c.code,known:c.rev});
  if(!remote)throw Error('shared universe not found');
  const theirs=remote.data?validate(remote.data):c.base;
  const next=tidy(merge(c.base,JSON.parse(mine),theirs));
  let rev=remote.rev;
  if(!same(next,theirs)){rev=await rpc(c,'ucc_push',{c:c.code,expected:rev,d:next});if(rev==null)return}
  if(cfg!==c)return;
  // Keep anything edited while the request was in flight.
  const final=tidy(merge(JSON.parse(mine),S,next));
  cfg.base=next;cfg.rev=rev;keep();
  if(!same(final,S)){S=final;clean();undo=null;save();toast('Universe updated')}
  say('Synced at '+new Date().toLocaleTimeString());
 }catch(err){say('Not synced: '+err.message+'. Your changes are safe on this device.')}
 finally{syncing=false}
}
setInterval(sync,5000);
document.addEventListener('visibilitychange',sync);
const invite=()=>btoa(JSON.stringify({url:cfg.url,key:cfg.key,code:cfg.code}));
const applyLocal=acts.applyImport,closeDlg=acts.close;
Object.assign(acts,{
 applyImport:()=>{const j=joining;joining=null;applyLocal();if(j){cfg=j;keep();render()}},
 close:()=>{joining=null;closeDlg()},
 copyInvite:()=>navigator.clipboard.writeText(invite()).then(()=>toast('Invite copied'),()=>toast('Select the invite text and copy it')),
 stopShare:()=>{cfg=null;localStorage.removeItem(SYNC);note='Not sharing yet.';render()}
});
$('#dlg').addEventListener('cancel',()=>joining=null);
document.addEventListener('submit',async e=>{
 if(e.target.id!=='share')return;e.preventDefault();
 const f=Object.fromEntries(new FormData(e.target));
 try{
  if(f.invite.trim()){
   const c=JSON.parse(atob(f.invite.trim())),r=await rpc(c,'ucc_pull',{c:c.code,known:0});
   if(!r)throw Error('that invite has no universe');
   const d=validate(r.data);joining={...c,rev:r.rev,base:d};preview(structuredClone(d));
  }else{
   const c={url:new URL(f.url.trim()).origin,key:f.key.trim(),code:[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('')};
   const base=JSON.parse(JSON.stringify(S)),rev=await rpc(c,'ucc_push',{c:c.code,expected:0,d:base});
   cfg={...c,rev,base};keep();say('Sharing is on.');render();
  }
 }catch(err){toast('Could not connect: '+err.message)}
});
const priorSettings=views.Settings;
views.Settings=()=>priorSettings()+`<div class="card"><h2>Game settings</h2>${GAME.map(([k,v])=>line(k,`<b>${v}</b>`)).join('')}</div>`;
const baseSettings=views.Settings;
views.Settings=()=>`<div class="card"><h2>Live sync</h2><p id="syncnote" class="mute">${esc(note)}</p>${cfg?`<label>Invite for your brother (keep it private)<input readonly value="${invite()}" style="width:100%"></label><div class="bar">${btn('copyInvite','Copy invite','','primary')}${btn('stopShare','Stop sharing')}</div>`:`<form id="share" class="row"><input name="url" type="url" placeholder="Project URL" aria-label="Project URL"><input name="key" placeholder="Publishable key" aria-label="Publishable key"><input name="invite" placeholder="Or paste an invite to join" aria-label="Invite"><button class="primary">Connect</button></form>`}</div>`+baseSettings();
// ---- Sound effects ----
// Sounds are synthesised, so no audio files are needed. To use your own clip,
// put its path here, e.g. bell:'sounds/bell.mp3' (same folder as the app).
const SFX_FILES={click:'',open:'',close:'',success:'',error:'',bell:''};
// Each note: [start frequency, end frequency, delay (s), length (s), wave]
const SFX_NOTES={
 click:[[700,500,0,.05,'triangle']],
 open:[[300,760,0,.14,'triangle']],
 close:[[620,260,0,.12,'triangle']],
 success:[[523,523,0,.09,'sine'],[784,784,.08,.16,'sine']],
 error:[[190,150,0,.12,'square'],[150,110,.13,.18,'square']],
 bell:[0,.22,.44].flatMap(t=>[[880,880,t,.5,'sine'],[2217,2217,t,.3,'sine']])
};
const SFX_RANK={click:1,open:2,close:2,success:3,error:4,bell:5};
let sfxOn=true,audio,nextSfx='';
try{sfxOn=localStorage.getItem('ucc.sfx')!=='off'}catch{}
function playSfx(name){
 if(!sfxOn)return;
 if(SFX_FILES[name]){const a=new Audio(SFX_FILES[name]);a.volume=.5;a.play().catch(()=>{});return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 audio=audio||new C();audio.resume();
 for(const [from,to,delay,len,type] of SFX_NOTES[name]){
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
  o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(type==='square'?.05:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+len);
 }
}
// One action can trigger several cues (button, menu, message): play only the most important.
function cue(name){
 if(!nextSfx)setTimeout(()=>{playSfx(nextSfx);nextSfx=''},30);
 if(!nextSfx||SFX_RANK[name]>SFX_RANK[nextSfx])nextSfx=name;
}
document.addEventListener('click',e=>{if(e.target.closest('button,a,summary'))cue('click')},true);
// Every pop-up menu, opening and closing.
new MutationObserver(()=>cue($('#dlg').open?'open':'close')).observe($('#dlg'),{attributes:true,attributeFilter:['open']});
// Pop-up messages: bell for match results and title changes, buzzer for problems.
new MutationObserver(()=>{const t=$('#toast').textContent;
 cue(/not |could not|did not|first|pick |no earlier/i.test(t)?'error':/result recorded|champion|vacated/i.test(t)?'bell':'success');
}).observe($('#toast'),{childList:true});
acts.sfx=()=>{sfxOn=!sfxOn;try{localStorage.setItem('ucc.sfx',sfxOn?'on':'off')}catch{}render();cue('success')};
const soundSettings=views.Settings;
views.Settings=()=>`<div class="card"><h2>Sound effects</h2><div class="bar">${btn('sfx',sfxOn?'Turn sounds off':'Turn sounds on')}</div></div>`+soundSettings();

render();sync();
