
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var R=rng(2027);
var pick=function(a){return a[Math.floor(R()*a.length)]};
var shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
var TODAY='2026-12-07';
var fmt=function(d){return d?new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'None yet'};
var money=function(n){return '$'+n.toLocaleString('en-US')};

/* ---------- fictional data ---------- */
var FIRST=['Amara','Beatrix','Camille','Dara','Eleni','Farah','Greta','Hana','Imani','Jules','Katya','Leila','Maren','Noor','Odette','Priya','Quinn','Rosalind','Sabine','Tamsin','Uma','Vera','Wren','Ximena','Yara','Zola','Adaeze','Brielle','Celeste','Delphine','Esme','Fiona','Gia','Helena','Ines','Juno','Kiran','Linnea','Mira','Nadia','Oriana','Paloma','Renata','Soledad','Thea','Una','Valentina','Willa','Yvette','Zainab'];
var LAST=['Abara','Bellamy','Castellan','Dumont','Eriksen','Faulkner','Garnier','Halloran','Iyer','Jovanovic','Kessler','Lindqvist','Moreau','Nakamura','Okafor','Pemberton','Quarles','Rosario','Sandoval','Thackeray','Underhill','Vasquez','Whitlock','Xu','Yilmaz','Zielinski','Ashworth','Bianchi','Calloway','Delacroix','Everhart','Fontaine','Gallagher','Haddad','Ingram','Jaffe','Kowalski','Lacroix','Montague','Novak','Ostrander','Prescott','Raines','Sinclair','Tran','Varga','Whitfield','Yoon','Ziegler','Adeyemi'];
var PRE=['Northfield','Alder','Juniper','Marlow','Kestrel','Tideline','Halcyon','Wren','Larkspur','Ashgrove','Bluebell','Cobalt','Ember','Fable','Gable','Harbor','Isle','Linden','Meridian','Oriel'];
var SUF=['Labs','Capital','Health','Studio','Partners','Foods','Analytics','Collective','Goods','Advisory','Group','Works'];
var INDUSTRIES=['Technology','Health and life sciences','Finance and investing','Consumer and retail','Media and creative','Legal and professional services','Real estate','Nonprofit and education'];
var STAGES=['Idea or pre-launch','Early','Growing','Established','Exited','Corporate role'];
var CUSTOMERS=['Consumers','Other businesses','Founders and small businesses','Enterprise','Investors','Not selling yet'];
var HOODS=['Tribeca','Upper West Side','Brooklyn Heights','Chelsea','Flatiron','Park Slope','West Village','Hoboken','Upper East Side','Williamsburg','Jersey City','SoHo'];
var FOUNDER_ROLES=['Founder and CEO','Co-founder','Founder','Co-founder and COO'];
var EXEC_ROLES=['VP, Marketing','General Counsel','Managing Partner','Chief Operating Officer','Partner','Head of Product','Chief People Officer','Director of Partnerships'];
var INV_ROLES=['Principal','Angel investor','Venture partner'];
var NEXT90=['Closing a seed round and hiring a head of sales','Launching a second product line before spring','Preparing for a Series A conversation','Moving from consulting into a productized offer','Renegotiating our largest vendor contract','Opening a second location','Finding a technical co-founder','Stepping into a first board seat','Exploring an acquisition offer','Building a team after years of working solo'];
var HELP=['Fundraising introductions','Hiring senior operators','Brand and positioning','Employment law basics','Retail distribution','Healthcare regulation','Pricing strategy','Public speaking coaching'];
var OUTSIDE=['Restores vintage bicycles','Training for a half marathon','Hosts a monthly book club','Learning Portuguese','Grows dahlias on a fire escape','Plays in a community orchestra','Collects ceramics','Climbs on weekends'];
var DIET=['','','','','Vegetarian','No shellfish','Gluten free','Step-free access needed','Vegan','Nut allergy','Pescatarian'];
var NOTES=['Prefers texts after 6pm','Possible intro to a sponsor contact','Asked about hosting in spring','Strong connector, seat with newer members','','',''];
var DAYS=['Monday','Tuesday','Wednesday','Thursday'];

var members=[],byId={};
var plan=[['Active',62],['Access tier',8],['Applied',7],['Prospect',14],['Approved, awaiting payment',4],['Lapsed',3],['Declined',2]];
var statuses=[];plan.forEach(function(p){for(var k=0;k<p[1];k++)statuses.push(p[0])});statuses=shuffle(statuses);
for(var i=0;i<100;i++){
  var customer=pick(CUSTOMERS),stage=pick(STAGES),industry=pick(INDUSTRIES),corp=stage==='Corporate role';
  var role=corp?pick(EXEC_ROLES):(customer==='Investors'?pick(INV_ROLES):pick(FOUNDER_ROLES));
  var opr=(customer==='Founders and small businesses'||customer==='Investors'||industry==='Legal and professional services')?'Service provider':(R()<0.1?'Both':'Operator');
  var st=statuses[i],joined=(st==='Active'||st==='Access tier'||st==='Lapsed')?'2026-0'+(2+Math.floor(R()*8))+'-'+('0'+(1+Math.floor(R()*27))).slice(-2):'';
  var fi=FIRST[i%50],la=LAST[(i*7+3+Math.floor(i/50)*11)%50];
  var nev=[];DAYS.forEach(function(d){if(R()<0.12)nev.push(d)});
  var m={id:'m'+i,first:fi,last:la,name:fi+' '+la,email:(fi+'.'+la).toLowerCase()+'@example.com',mobile:'(212) 555-0'+(100+i),
    company:pick(PRE)+' '+pick(SUF),role:role,industry:industry,stage:stage,customer:customer,opr:opr,
    ctype:corp?(R()<0.15?'Both':'Her employer'):'Her own venture',
    city:i<88?'NYC':(i<95?'Denver':'Other'),hood:pick(HOODS),status:st,joined:joined,
    entered:pick(['Attended an event','Attended an event','Referred by a member','Invited directly']),
    next90:pick(NEXT90),help:pick(HELP),outside:pick(OUTSIDE),diet:pick(DIET),never:nev,
    host:pick(['Yes','Tell me more','No','No','Tell me more']),hosting:false,notes:pick(NOTES),release:R()<0.85};
  members.push(m);byId[m.id]=m;
}
var pool=members.filter(function(m){return m.status==='Active'||m.status==='Access tier'});
var C=shuffle(pool); /* C[0..20] are the 21 confirmed for January 19 */
[0,1,7].forEach(function(k){C[k].opr='Service provider'});
[4,8,9,10,5,11,12,13,14,6,15,16,17].forEach(function(k){C[k].opr='Operator'});
[4,5,6].forEach(function(k){C[k].host='Yes';C[k].hosting=true});

/* two pilot dinners create real "has sat with" history */
var hist=[];
var rest=shuffle(pool.filter(function(m){return [0,1,2,3].indexOf(C.indexOf(m))<0})).map(function(m){return m.id});
var r=0,take=function(n){var o=rest.slice(r,r+n).map(function(x){return x});r+=n;return o};
var n1=[C[0].id,C[1].id].concat(take(4)).concat([C[2].id,C[3].id]).concat(take(4)).concat(take(6));
function split(ids){var t=[];for(var k=0;k<ids.length;k+=6)t.push(ids.slice(k,k+6));return t}
hist.push({date:'2026-11-17',label:'Pilot dinner, November',tables:split(n1)});
hist.push({date:'2026-12-15',label:'Pilot dinner, December',tables:split(shuffle(pool).slice(0,18).map(function(m){return m.id}))});
var seeAgain={};
hist.forEach(function(n){n.tables.forEach(function(t){t.forEach(function(a){if(R()<0.5){var b=pick(t);if(b!==a)seeAgain[a+'>'+b]=1}})})});
delete seeAgain[C[0].id+'>'+C[1].id];delete seeAgain[C[1].id+'>'+C[0].id];
seeAgain[C[2].id+'>'+C[3].id]=1;seeAgain[C[3].id+'>'+C[2].id]=1;
function met(a,b){for(var x=0;x<hist.length;x++){var ts=hist[x].tables;for(var y=0;y<ts.length;y++){if(ts[y].indexOf(a)>=0&&ts[y].indexOf(b)>=0)return hist[x]}}return null}
function flagged(a,b){return !!(seeAgain[a+'>'+b]||seeAgain[b+'>'+a])}
function sat(id){var o={};hist.forEach(function(n){n.tables.forEach(function(t){if(t.indexOf(id)>=0)t.forEach(function(x){if(x!==id)o[x]=1})})});return Object.keys(o)}
function seeList(id){return Object.keys(seeAgain).filter(function(k){return k.split('>')[0]===id}).map(function(k){return k.split('>')[1]})}
members.forEach(function(m){var d=[],c=0;hist.forEach(function(n){n.tables.forEach(function(t){if(t.indexOf(m.id)>=0){c++;d.push(n.date)}})});m.dinners=c;m.last=d.sort().slice(-1)[0]||''});

/* January 19 night */
var JAN='2027-01-19';
var TABLES={T1:{name:'Table 1',rest:'Marlowe and Finch',hood:'Tribeca',noise:'Quiet',host:C[4].id},
 T2:{name:'Table 2',rest:'The Larder Room',hood:'West Village',noise:'Moderate',host:C[5].id},
 T3:{name:'Table 3',rest:'Osteria Verde',hood:'Flatiron',noise:'Moderate',host:C[6].id}};
var seat={};C.slice(0,21).forEach(function(m){seat[m.id]='U'});
[0,1,4,7,8,9,10].forEach(function(k){seat[C[k].id]='T1'});
[2,3,5,11,12,13,14].forEach(function(k){seat[C[k].id]='T2'});
[6,15,16,17].forEach(function(k){seat[C[k].id]='T3'});
var attend={};C.slice(0,21).forEach(function(m){attend[m.id]='Confirmed'});
var others=C.slice(21);others.forEach(function(m,k){attend[m.id]=k<9?'Declined':'Invited'});
var confirmed=C.slice(0,21);

/* dues (demo amounts) */
var DUES=250,payments=[];
members.forEach(function(m){
  if(m.status==='Active'||m.status==='Access tier'){
    if(m.hosting||m.status==='Access tier'&&R()<0.5)payments.push({id:m.id,date:m.joined,amt:0,st:'Comped'});
    else payments.push({id:m.id,date:m.joined,amt:DUES,st:'Paid'});
  }else if(m.status==='Approved, awaiting payment')payments.push({id:m.id,date:'2026-12-02',amt:DUES,st:'Pending'});
  else if(m.status==='Lapsed')payments.push({id:m.id,date:m.joined,amt:DUES,st:'Expired'});
});
var failed=payments.filter(function(p){return p.st==='Paid'}).slice(0,2);failed.forEach(function(p){p.st='Failed';p.date='2026-12-01'});

/* events */
var events=[
 {name:'Founders salon, October',date:'2026-10-14',kind:'Salon',reg:24,cap:30,price:45,done:true},
 {name:'Executives salon, November',date:'2026-11-12',kind:'Salon',reg:21,cap:30,price:45,done:true},
 {name:'Investors evening, December',date:'2026-12-03',kind:'Salon',reg:17,cap:30,price:45,done:true},
 {name:'Supper club, January',date:JAN,kind:'Supper club',reg:21,cap:42,price:0,done:false},
 {name:'Supper club, February',date:'2027-02-16',kind:'Supper club',reg:0,cap:42,price:0,done:false},
 {name:'Supper club, March',date:'2027-03-16',kind:'Supper club',reg:0,cap:42,price:0,done:false}];

/* sponsors */
var empl=members.filter(function(m){return m.ctype!=='Her own venture'});
var seen={},firms=[];empl.forEach(function(m){if(!seen[m.company]){seen[m.company]=1;firms.push(m)}});
var STAT=['Identified','Intro requested','Contacted','Meeting held','Proposal out','Verbal yes'];
var CAT=['Financial services','Law firm','Luxury and fashion','Consulting','Hospitality','Healthcare'];
var BUY=['Dana Whitcombe','Priya Lenox','Marguerite Hale','Ines Calder','Josephine Park','Talia Brandt'];
var sponsors=firms.slice(0,6).map(function(m,k){return {firm:m.company,tier:k<2?1:(k<4?2:3),cat:CAT[k%6],buyer:BUY[k],warm:m.id,st:STAT[k%6],ask:[25000,15000,12000,8000,10000,20000][k]}});
sponsors.push({firm:'Alder Hospitality Group',tier:2,cat:'Hospitality',buyer:'Noor Castellane',warm:'',st:'Identified',ask:9000});
sponsors.push({firm:'Larkspur Advisory',tier:3,cat:'Consulting',buyer:'Mira Delacroix',warm:'',st:'Contacted',ask:6000});

/* ---------- state ---------- */
var S={view:'overview',role:'owner',q:'',fs:'',fi:'',fc:'',emailSent:[
  {t:'Dec 2, 9:12 am',sub:'Save the date: January 19',n:87,seg:'Everyone on the list'},
  {t:'Dec 5, 4:40 pm',sub:'Your application is in',n:3,seg:'Applied'}],
  sentToday:0,comp:{tpl:'confirm',seg:'invited',sub:'',body:'',custom:null,touched:false}};
var LIMIT=100;

/* ---------- helpers ---------- */
function toast(t){var el=$('#toast');el.textContent=t;el.className='toast show';clearTimeout(toast.h);toast.h=setTimeout(function(){el.className='toast'},3400)}
var STP={Active:'good','Access tier':'good',Applied:'warn',Prospect:'mute','Approved, awaiting payment':'warn',Lapsed:'crit',Declined:'crit'};
var sp=function(s){return '<span class="pill '+(STP[s]||'')+'">'+esc(s)+'</span>'};
var owner=function(){return S.role==='owner'};
function analyze(ids){
  var prov=ids.filter(function(id){return byId[id].opr==='Service provider'}).length,pairs=[];
  for(var a=0;a<ids.length;a++)for(var b=a+1;b<ids.length;b++){var n=met(ids[a],ids[b]);if(n)pairs.push({a:ids[a],b:ids[b],n:n,ok:flagged(ids[a],ids[b])})}
  return {prov:prov,pairs:pairs};
}
function at(t){return confirmed.filter(function(m){return seat[m.id]===t}).map(function(m){return m.id})}

/* ---------- views ---------- */
var V={};
V.overview=function(){
  var app=members.filter(function(m){return m.status==='Applied'});
  var out=payments.filter(function(p){return p.st==='Pending'||p.st==='Failed'}).reduce(function(s,p){return s+p.amt},0);
  var active=members.filter(function(m){return m.status==='Active'}).length;
  var notSeated=pool.slice().sort(function(a,b){return (a.last||'')<(b.last||'')?-1:1}).slice(0,6);
  var unseated=at('U').length;
  var tabs=['T1','T2','T3'].map(function(t){var a=analyze(at(t)),issues=(a.prov>2?1:0)+a.pairs.filter(function(p){return !p.ok}).length;
    return '<div class="row"><div class="t"><b>'+TABLES[t].name+' · '+esc(TABLES[t].rest)+'</b><span class="sub">'+at(t).length+' seated · host '+esc(byId[TABLES[t].host].name)+'</span></div>'+(issues?'<span class="pill warn">'+issues+' to review</span>':'<span class="pill good">Looks good</span>')+'</div>'}).join('');
  return '<div class="top"><div><h1>Good morning, Jamie</h1><p>Monday, December 7, 2026. Here is where things stand.</p></div></div>'+
  '<div class="kpis">'+
  '<div class="kpi"><div class="l">Active members</div><div class="v num">'+active+'</div><div class="s">'+pool.length+' in the seating pool</div></div>'+
  '<div class="kpi"><div class="l">Applications to review</div><div class="v num">'+app.length+'</div><div class="s">oldest first</div></div>'+
  '<div class="kpi"><div class="l">January 19 confirmed</div><div class="v num">'+confirmed.length+'</div><div class="s">of '+pool.length+' invited · '+unseated+' not yet seated</div></div>'+
  '<div class="kpi"><div class="l">Dues outstanding</div><div class="v num">'+money(out)+'</div><div class="s">pending or failed</div></div></div>'+
  '<div class="grid g2"><div class="card"><h2>Applications to review</h2>'+
  (app.length?app.map(function(m){return '<div class="row"><div class="t"><b>'+esc(m.name)+'</b><span class="sub">'+esc(m.role)+', '+esc(m.company)+' · '+esc(m.entered)+'</span></div><span><button class="btn sm" data-act="approve" data-id="'+m.id+'">Approve</button> <button class="btn sm ghost" data-act="decline" data-id="'+m.id+'">Decline</button></span></div>'}).join(''):'<p class="sub">Nothing waiting. Applications land here from the form.</p>')+'</div>'+
  '<div class="card"><h2>January 19 dinner night</h2>'+tabs+'<div style="margin-top:12px"><button class="btn sm" data-go="seating">Open seating board</button></div></div>'+
  '<div class="card"><h2>Not seated in a while</h2><p class="lead">Active members sorted by last dinner, blanks first.</p>'+
  notSeated.map(function(m){return '<div class="row click" data-open="'+m.id+'" style="cursor:pointer"><div class="t"><b>'+esc(m.name)+'</b><span class="sub">'+esc(m.company)+'</span></div><span class="sub">'+(m.last?'Last '+fmt(m.last):'Never seated')+'</span></div>'}).join('')+'</div>'+
  '<div class="card"><h2>What this demo covers</h2><p class="lead">Members and intake, dinner seating with history, events, dues, email to segments, and a sponsor pipeline. Switch to Admin team in the sidebar to see what stays owner-only.</p><div class="chips"><span class="pill">100 fictional members</span><span class="pill">2 pilot dinners of history</span><span class="pill">No real emails sent</span></div></div></div>';
};
function memberRows(){
  var q=S.q.toLowerCase();
  return members.filter(function(m){return (!S.fs||m.status===S.fs)&&(!S.fi||m.industry===S.fi)&&(!S.fc||m.city===S.fc)&&(!q||(m.name+' '+m.company+' '+m.role).toLowerCase().indexOf(q)>=0)});
}
function rowsHtml(list){return list.map(function(m){return '<tr class="click" data-open="'+m.id+'"><td><b>'+esc(m.name)+'</b><div class="sub">'+esc(m.role)+', '+esc(m.company)+'</div></td><td>'+sp(m.status)+'</td><td>'+esc(m.industry)+'</td><td>'+esc(m.stage)+'</td><td>'+esc(m.opr)+'</td><td>'+esc(m.city)+'</td><td class="num">'+m.dinners+'</td><td class="sub">'+(m.last?fmt(m.last):'None')+'</td></tr>'}).join('')}
V.members=function(){
  var list=memberRows();
  var opt=function(a,v){return '<option value="">All</option>'+a.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')};
  return '<div class="top"><div><h1>Members</h1><p>Everyone who has applied, attended, or been invited.</p></div><button class="btn ghost" data-act="export"'+(owner()?'':' disabled title="Owner only"')+'>Export CSV</button></div>'+
  '<div class="tools"><input id="q" type="search" placeholder="Search name, company, or role" value="'+esc(S.q)+'" aria-label="Search members">'+
  '<select id="fs" aria-label="Status">'+opt(plan.map(function(p){return p[0]}),S.fs)+'</select>'+
  '<select id="fi" aria-label="Industry">'+opt(INDUSTRIES,S.fi)+'</select>'+
  '<select id="fc" aria-label="City">'+opt(['NYC','Denver','Other'],S.fc)+'</select><span class="sub" id="cnt">'+list.length+' shown</span></div>'+
  '<div class="tw scroll"><table><thead><tr><th>Member</th><th>Status</th><th>Industry</th><th>Stage</th><th>Operator or provider</th><th>City</th><th>Dinners</th><th>Last dinner</th></tr></thead><tbody id="mrows">'+rowsHtml(list)+'</tbody></table></div>';
};
function card(m){
  var a=at(seat[m.id]),tags='';
  var h=TABLES[seat[m.id]]&&TABLES[seat[m.id]].host===m.id;
  tags+='<span class="pill '+(m.opr==='Service provider'?'warn':'mute')+'">'+esc(m.opr)+'</span>';
  if(h)tags+='<span class="pill good">Host</span>';
  var metN=a.filter(function(x){return x!==m.id&&met(x,m.id)}).length;
  if(metN)tags+='<span class="pill mute" title="Has already sat with '+metN+' at this table">met '+metN+'</span>';
  return '<div class="mc" draggable="true" data-id="'+m.id+'"><b>'+esc(m.name)+'</b><span>'+esc(m.role)+', '+esc(m.company)+'</span><div class="tags">'+tags+'</div></div>';
}
V.seating=function(){
  var cols=['U','T1','T2','T3'].map(function(t){
    var ids=at(t),head,notes='';
    if(t==='U'){head='<b>Unseated</b><span class="sub">'+ids.length+' confirmed, waiting for a table</span>'}
    else{
      var a=analyze(ids),T=TABLES[t];
      head='<b>'+T.name+'</b><span class="sub">'+esc(T.rest)+', '+esc(T.hood)+' · '+T.noise+' at 7 pm</span><div class="chips"><span class="pill '+(ids.length>7?'crit':'mute')+'">'+ids.length+' of 7</span><span class="pill '+(a.prov>2?'warn':'mute')+'">'+a.prov+' provider'+(a.prov===1?'':'s')+'</span></div>';
      a.pairs.forEach(function(p){notes+='<div class="note '+(p.ok?'good':'warn')+'">'+(p.ok?'Kept together, one asked to see the other again: ':'Already sat together ('+esc(p.n.label.replace('Pilot dinner, ',''))+'): ')+esc(byId[p.a].name)+' and '+esc(byId[p.b].name)+'</div>'});
      if(a.prov>2)notes+='<div class="note warn">More than two service providers. Move one to another table.</div>';
      if(!notes)notes='<div class="note good">No repeats, no provider overload.</div>';
    }
    return '<section class="col" data-col="'+t+'"><header>'+head+'</header><div class="cards">'+ids.map(function(id){return card(byId[id])}).join('')+'</div>'+(t==='U'?'':'<div class="notes">'+notes+'</div>')+'</section>';
  }).join('');
  return '<div class="top"><div><h1>Dinner seating</h1><p>Tuesday, January 19, 2027 · tables of six or seven · members pay their own check.</p></div><span class="pill">Third Tuesday</span></div>'+
  '<p class="lead">Drag a guest to a table. The table header and notes update as you go. A repeat pairing is only flagged when neither woman asked to see the other again.</p>'+
  '<div class="board" id="board">'+cols+'</div>';
};
V.events=function(){
  var rows=events.map(function(e){var pct=Math.round(e.reg/e.cap*100);
    return '<tr><td><b>'+esc(e.name)+'</b><div class="sub">'+e.kind+'</div></td><td>'+fmt(e.date)+'</td><td class="num">'+e.reg+' of '+e.cap+'<div class="meter" style="width:120px;margin-top:4px"><i style="width:'+pct+'%"></i></div></td><td>'+(e.price?money(e.price)+' per ticket':'Members pay at the table')+'</td><td>'+(e.done?'<span class="pill mute">Held</span>':(e.reg?'<span class="pill good">Open</span>':'<span class="pill mute">Planned</span>'))+'</td></tr>'}).join('');
  return '<div class="top"><div><h1>Events</h1><p>Luma stays the place events and registrations live. This view reads from it.</p></div><button class="btn" data-act="sync">Sync from Luma</button></div>'+
  '<div class="tw"><table><thead><tr><th>Event</th><th>Date</th><th>Registered</th><th>Ticket</th><th>Status</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
  '<div class="card" style="margin-top:16px"><h2>How the sync behaves</h2><p class="lead" style="margin-bottom:0">Each registration is matched to a member by email, never by name. Empty fields are filled from the registration, existing answers are never overwritten, and a registrant with no record becomes a Prospect with every answer kept.</p></div>';
};
V.payments=function(){
  var paid=payments.filter(function(p){return p.st==='Paid'}).reduce(function(s,p){return s+p.amt},0);
  var out=payments.filter(function(p){return p.st==='Pending'||p.st==='Failed'});
  var outAmt=out.reduce(function(s,p){return s+p.amt},0);
  var comped=payments.filter(function(p){return p.st==='Comped'}).length;
  var ord={Failed:0,Pending:1,Expired:2,Paid:3,Comped:4};
  var list=payments.slice().sort(function(a,b){return ord[a.st]-ord[b.st]||(b.date<a.date?-1:1)});
  var cls={Paid:'good',Comped:'mute',Pending:'warn',Failed:'crit',Expired:'crit'};
  var rows=list.map(function(p){var m=byId[p.id];
    return '<tr><td><b class="lnk" data-open="'+m.id+'" style="cursor:pointer">'+esc(m.name)+'</b></td><td>Annual membership</td><td class="num">'+(p.amt?money(p.amt):'No charge')+'</td><td class="sub">'+fmt(p.date)+'</td><td><span class="pill '+cls[p.st]+'">'+p.st+'</span></td><td>'+
    (p.st==='Pending'||p.st==='Failed'?'<button class="btn sm" data-act="paid" data-id="'+p.id+'"'+(owner()?'':' disabled title="Owner only"')+'>Mark paid</button> <button class="btn sm ghost" data-act="remind">Remind</button>':'')+'</td></tr>'}).join('');
  return '<div class="top"><div><h1>Dues and payments</h1><p>Membership status at a glance. Amounts shown are demo figures.</p></div></div>'+
  '<div class="kpis"><div class="kpi"><div class="l">Collected this year</div><div class="v num">'+money(paid)+'</div><div class="s">annual dues</div></div>'+
  '<div class="kpi"><div class="l">Outstanding</div><div class="v num">'+money(outAmt)+'</div><div class="s">'+out.length+' members</div></div>'+
  '<div class="kpi"><div class="l">Comped</div><div class="v num">'+comped+'</div><div class="s">hosts and access tier</div></div></div>'+
  '<div class="tw scroll"><table><thead><tr><th>Member</th><th>Plan</th><th>Amount</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
  '<p class="lead" style="margin-top:12px">Cards are charged through Luma and Stripe. This page records status only and never holds card details.</p>';
};
var TPL={
 confirm:{n:'Dinner confirmation',sub:'Are you in for {date}?',body:'Hi {first_name},\n\nThe next Women Who Lead supper club is Tuesday, {date}. Tables of six, and everyone pays their own check.\n\nCan you join us? Reply YES or NO by Tuesday, January 12.\n\nWarmly,\nJamie'},
 details:{n:'Table details, morning of',sub:'Your table tonight',body:'Hi {first_name},\n\nTonight you are at {table}, {restaurant}, 7:00 pm. Your host is {host}.\n\nWe are looking forward to seeing you.\n\nWarmly,\nJamie'},
 pulse:{n:'Pulse survey, morning after',sub:'Last night',body:'Hi {first_name},\n\nTwo quick questions, thirty seconds: how was it, and who would you want to see again?\n\n{pulse_link}\n\nThank you,\nJamie'},
 dues:{n:'Dues reminder',sub:'A note about your membership',body:'Hi {first_name},\n\nYour membership dues of {amount_due} are still open. You can complete payment from your Luma membership page.\n\nIf anything is in the way, reply here and we will sort it out.\n\nWarmly,\nJamie'},
 sponsor:{n:'Sponsor introduction draft',sub:'A conversation about partnering with Women Who Lead',body:'Hi {first_name},\n\nWomen Who Lead hosts small, curated dinners for women founders, executives, and investors across New York. I would value a short conversation about whether a partnership could make sense for {org}.\n\nWould a call next week work?\n\nWarmly,\nJamie'}};
var SEG={
 confirmed:{n:'Confirmed for January 19',f:function(){return confirmed}},
 t1:{n:'Seated at Table 1',f:function(){return at('T1').map(function(i){return byId[i]})}},
 t2:{n:'Seated at Table 2',f:function(){return at('T2').map(function(i){return byId[i]})}},
 t3:{n:'Seated at Table 3',f:function(){return at('T3').map(function(i){return byId[i]})}},
 invited:{n:'Invited, no answer yet',f:function(){return pool.filter(function(m){return attend[m.id]==='Invited'})}},
 active:{n:'All active members',f:function(){return pool}},
 applied:{n:'Applied, awaiting review',f:function(){return members.filter(function(m){return m.status==='Applied'})}},
 dues:{n:'Dues pending or failed',f:function(){return payments.filter(function(p){return p.st==='Pending'||p.st==='Failed'}).map(function(p){return byId[p.id]})}},
 custom:{n:'One sponsor contact',f:function(){return S.comp.custom?[{first:S.comp.custom.first,name:S.comp.custom.first,custom:1}]:[]}}};
function mergeFor(m,body){
  var T=m&&seat[m.id]&&TABLES[seat[m.id]],amt=m&&payments.filter(function(p){return p.id===m.id}).map(function(p){return money(p.amt)})[0];
  var map={first_name:m?m.first:'[first name]',date:'Tuesday, January 19',restaurant:T?T.rest:'[restaurant]',table:T?T.name:'[table]',host:T?byId[T.host].name:'[host]',
    amount_due:amt||money(DUES),pulse_link:'members.jforcellc.com/pulse/7Hq2xk',org:S.comp.custom?S.comp.custom.org:'[firm]'};
  return body.replace(/\{(\w+)\}/g,function(x,k){return map[k]!=null?map[k]:x}).replace('Tuesday, Tuesday','Tuesday');
}
function ensureComp(){var c=S.comp;if(!c.touched&&TPL[c.tpl]){c.sub=TPL[c.tpl].sub;c.body=TPL[c.tpl].body}}
V.email=function(){
  ensureComp();var c=S.comp,list=SEG[c.seg].f(),first=list[0];
  var left=LIMIT-S.sentToday,pct=Math.min(100,Math.round(S.sentToday/LIMIT*100));
  var tpls=Object.keys(TPL).filter(function(k){return k!=='sponsor'||owner()}).map(function(k){return '<option value="'+k+'"'+(k===c.tpl?' selected':'')+'>'+TPL[k].n+'</option>'}).join('');
  var segs=Object.keys(SEG).filter(function(k){return k!=='custom'||c.custom}).map(function(k){return '<option value="'+k+'"'+(k===c.seg?' selected':'')+'>'+SEG[k].n+' ('+SEG[k].f().length+')</option>'}).join('');
  var log=S.emailSent.map(function(e){return '<div class="row"><div class="t"><b>'+esc(e.sub)+'</b><span class="sub">'+esc(e.seg)+' · '+e.t+'</span></div><span class="pill mute">'+e.n+' sent</span></div>'}).join('');
  return '<div class="top"><div><h1>Email</h1><p>Write once, send to a segment. Nothing in this demo is actually delivered.</p></div></div>'+
  '<div class="grid g2"><div class="card f"><label>Template<select id="tpl">'+tpls+'</select></label><label>Send to<select id="seg">'+segs+'</select></label>'+
  '<label>Subject<input id="sub" value="'+esc(c.sub)+'"></label><label>Message<textarea id="body">'+esc(c.body)+'</textarea></label>'+
  '<div class="sub">Merge fields: {first_name} {date} {table} {restaurant} {host} {amount_due} {pulse_link}</div>'+
  '<div><button class="btn" data-act="send"'+(list.length?'':' disabled')+'>Send to '+list.length+' '+(list.length===1?'person':'people')+'</button></div></div>'+
  '<div class="grid"><div class="card"><h2>Preview for '+(first?esc(first.name):'no recipients')+'</h2><div class="sub" style="margin-top:8px">From: Women Who Lead &lt;donotreply@womenwholead.info&gt;<br>Replies go to: jamie@jforcellc.com</div><div class="prev" style="margin-top:10px"><b>'+esc(mergeFor(first,c.sub))+'</b>\n\n'+esc(mergeFor(first,c.body))+'</div></div>'+
  '<div class="card"><h2>Today\'s sending</h2><div class="meter" style="margin:10px 0 6px"><i style="width:'+pct+'%"></i></div><div class="sub num">'+S.sentToday+' of '+LIMIT+' used on the free email plan · '+left+' left today</div></div>'+
  '<div class="card"><h2>Sent</h2>'+log+'</div></div></div>';
};
V.sponsors=function(){
  if(!owner())return '<div class="card lock"><div class="mark" style="margin:0 auto;color:var(--brass)">&#9679;</div><h3>Owner only</h3><p class="sub" style="max-width:48ch;margin:0 auto">The sponsor pipeline and the Employers view are internal. Admin team logins cannot see them, and members never do. Switch to Owner in the sidebar to view.</p></div>';
  var cols=STAT.map(function(s){var items=sponsors.filter(function(x){return x.st===s});
    return '<section class="col"><header><b>'+s+'</b><span class="sub">'+items.length+' · '+money(items.reduce(function(t,x){return t+x.ask},0))+'</span></header><div class="cards">'+items.map(function(x){var w=x.warm?byId[x.warm]:null;
      return '<div class="mc" style="cursor:default"><b>'+esc(x.firm)+'</b><span>Tier '+x.tier+' · '+esc(x.cat)+' · '+esc(x.buyer)+'</span><div class="tags"><span class="pill mute num">'+money(x.ask)+'</span>'+(w?'<span class="pill good" title="Warm path">via '+esc(w.name)+'</span>':'')+'</div><div style="margin-top:6px"><button class="btn sm ghost" data-act="draft" data-firm="'+esc(x.firm)+'">Draft email</button></div></div>'}).join('')+'</div></section>'}).join('');
  var emp={};empl.forEach(function(m){(emp[m.company]=emp[m.company]||[]).push(m)});
  var rows=Object.keys(emp).sort().map(function(c){var inP=sponsors.some(function(x){return x.firm===c});
    return '<tr><td><b>'+esc(c)+'</b></td><td>'+emp[c].map(function(m){return esc(m.name)}).join(', ')+'</td><td>'+(inP?'<span class="pill good">In pipeline</span>':'<button class="btn sm ghost" data-act="addp" data-firm="'+esc(c)+'">Add to pipeline</button>')+'</td></tr>'}).join('');
  return '<div class="top"><div><h1>Sponsors</h1><p>Internal. Approach the firm through a proper introduction, never the member.</p></div></div>'+
  '<div class="kan">'+cols+'</div><h2 style="margin:26px 0 10px">Employers view</h2><p class="lead">Firms where a member works, as a warm path in. Never shown in the member directory.</p>'+
  '<div class="tw"><table><thead><tr><th>Firm</th><th>Members there</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>';
};

/* ---------- drawer ---------- */
function openMember(id){
  var m=byId[id];if(!m)return;
  var names=function(a){return a.length?a.map(function(x){return esc(byId[x].name)}).join(', '):'None yet'};
  var s=sat(id),w=seeList(id);
  var html='<button class="x" data-act="close" aria-label="Close">&times;</button><h3>'+esc(m.name)+'</h3><div class="sub" style="margin:4px 0 8px">'+esc(m.role)+', '+esc(m.company)+'</div>'+sp(m.status)+
  '<div class="sec">Contact</div><dl class="dl"><dt>Email</dt><dd>'+esc(m.email)+'</dd><dt>Mobile</dt><dd>'+esc(m.mobile)+'</dd><dt>City</dt><dd>'+esc(m.city)+', '+esc(m.hood)+'</dd><dt>How she entered</dt><dd>'+esc(m.entered)+'</dd><dt>Joined</dt><dd>'+fmt(m.joined)+'</dd></dl>'+
  '<div class="sec">Matching</div><dl class="dl"><dt>Her customer</dt><dd>'+esc(m.customer)+'</dd><dt>Operator or provider</dt><dd>'+esc(m.opr)+'</dd><dt>Stage</dt><dd>'+esc(m.stage)+'</dd><dt>Industry</dt><dd>'+esc(m.industry)+'</dd><dt>Next 90 days</dt><dd>'+esc(m.next90)+'</dd><dt>Can help with</dt><dd>'+esc(m.help)+'</dd><dt>Outside of work</dt><dd>'+esc(m.outside)+'</dd></dl>'+
  '<div class="sec">Dinner logistics</div><dl class="dl"><dt>Dietary and access</dt><dd>'+(esc(m.diet)||'None noted')+'</dd><dt>Nights that never work</dt><dd>'+(m.never.length?m.never.join(', '):'Any night')+'</dd><dt>Would host a table</dt><dd>'+esc(m.host)+'</dd><dt>Photo release</dt><dd>'+(m.release?'Yes':'Not given')+'</dd></dl>'+
  '<div class="sec">Table history</div><dl class="dl"><dt>Dinners attended</dt><dd>'+m.dinners+'</dd><dt>Has sat with</dt><dd>'+names(s)+'</dd><dt>Would see again</dt><dd>'+names(w)+'</dd></dl>'+
  (owner()?'<div class="sec">Internal notes</div><p style="margin:4px 0 14px">'+(esc(m.notes)||'No notes')+'</p>':'<div class="sec">Internal notes</div><p class="sub">Hidden for the admin team role.</p>')+
  '<button class="btn" data-act="mail" data-id="'+m.id+'">Email '+esc(m.first)+'</button>';
  $('#drawer').innerHTML=html;$('#drawer').className='drawer open';$('#scrim').className='scrim open';
}
function closeDrawer(){$('#drawer').className='drawer';$('#scrim').className='scrim'}

/* ---------- router ---------- */
function render(){
  $$('[data-nav]').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('data-nav')===S.view?'page':'false')});
  $$('[data-role]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-role')===S.role?'true':'false')});
  $('#nMembers').textContent=members.length;
  $('#lockTag').textContent=owner()?'':'locked';$('#lockTag').style.display=owner()?'none':'';
  $('#view').innerHTML='<div class="demo"><b>Demo</b> All 100 members, firms, and figures are fictional. Nothing here sends email or moves money.</div>'+V[S.view]();
}
function go(v){S.view=v;if(location.hash!=='#'+v){try{location.hash=v}catch(e){}}render();var m=$('.main');if(m)m.scrollTop=0}
window.addEventListener('hashchange',function(){var v=location.hash.slice(1);if(V[v]&&v!==S.view){S.view=v;render()}});

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-nav],[data-go],[data-open],[data-act],[data-role]');
  if(e.target.id==='scrim'){closeDrawer();return}
  if(!t)return;
  if(t.hasAttribute('data-nav')){go(t.getAttribute('data-nav'));return}
  if(t.hasAttribute('data-go')){go(t.getAttribute('data-go'));return}
  if(t.hasAttribute('data-role')){S.role=t.getAttribute('data-role');closeDrawer();if(S.view==='email'&&!owner()&&S.comp.tpl==='sponsor'){S.comp.tpl='confirm';S.comp.touched=false;S.comp.seg='invited'}render();return}
  if(t.hasAttribute('data-open')){openMember(t.getAttribute('data-open'));return}
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  if(a==='close')closeDrawer();
  else if(a==='approve'){byId[id].status='Approved, awaiting payment';payments.push({id:id,date:TODAY,amt:DUES,st:'Pending'});toast(byId[id].name+' approved. A payment request is now pending.');render()}
  else if(a==='decline'){byId[id].status='Declined';toast(byId[id].name+' declined.');render()}
  else if(a==='export'){toast('Export logged for the owner. Demo only, no file created.')}
  else if(a==='sync'){toast('Checked 21 registrations: 21 matched by email, 4 empty fields filled, 0 answers overwritten.')}
  else if(a==='paid'){payments.forEach(function(p){if(p.id===id&&(p.st==='Pending'||p.st==='Failed')){p.st='Paid';p.date=TODAY;byId[id].status='Active';if(!byId[id].joined)byId[id].joined=TODAY}});toast('Marked paid. '+byId[id].name+' is now Active.');render()}
  else if(a==='remind'){S.comp={tpl:'dues',seg:'dues',sub:'',body:'',custom:null,touched:false};go('email')}
  else if(a==='mail'){closeDrawer();S.comp={tpl:'confirm',seg:'invited',sub:'',body:'',custom:null,touched:false};go('email')}
  else if(a==='draft'){var f=t.getAttribute('data-firm'),sp0=sponsors.filter(function(x){return x.firm===f})[0];
    S.comp={tpl:'sponsor',seg:'custom',sub:'',body:'',custom:{first:sp0.buyer.split(' ')[0],org:f},touched:false};go('email')}
  else if(a==='addp'){var f2=t.getAttribute('data-firm');sponsors.push({firm:f2,tier:3,cat:'Employer of a member',buyer:'To be identified',warm:empl.filter(function(m){return m.company===f2})[0].id,st:'Identified',ask:0});toast(f2+' added as Identified.');render()}
  else if(a==='send'){var list=SEG[S.comp.seg].f(),left=LIMIT-S.sentToday;
    if(list.length>left){toast('That is '+list.length+' emails and only '+left+' are left today on the free plan. Pick a smaller segment or send tomorrow.');return}
    S.sentToday+=list.length;S.emailSent.unshift({t:'Today',sub:S.comp.sub,n:list.length,seg:SEG[S.comp.seg].n});toast('Queued '+list.length+' emails. Demo only, nothing was sent.');render()}
});
document.addEventListener('input',function(e){
  var id=e.target.id;
  if(id==='q'){S.q=e.target.value;var l=memberRows();$('#mrows').innerHTML=rowsHtml(l);$('#cnt').textContent=l.length+' shown'}
  else if(id==='sub'){S.comp.sub=e.target.value;S.comp.touched=true;refreshPrev()}
  else if(id==='body'){S.comp.body=e.target.value;S.comp.touched=true;refreshPrev()}
});
function refreshPrev(){var list=SEG[S.comp.seg].f(),first=list[0],p=$('.prev');if(p)p.innerHTML='<b>'+esc(mergeFor(first,S.comp.sub))+'</b>\n\n'+esc(mergeFor(first,S.comp.body))}
document.addEventListener('change',function(e){
  var id=e.target.id,v=e.target.value;
  if(id==='fs'){S.fs=v;render()}else if(id==='fi'){S.fi=v;render()}else if(id==='fc'){S.fc=v;render()}
  else if(id==='tpl'){S.comp.tpl=v;S.comp.touched=false;if(v==='dues')S.comp.seg='dues';else if(v==='pulse'||v==='details')S.comp.seg='confirmed';else if(v==='confirm')S.comp.seg='invited';render()}
  else if(id==='seg'){S.comp.seg=v;render()}
});
/* drag and drop on the seating board */
var dragId=null;
document.addEventListener('dragstart',function(e){var c=e.target.closest&&e.target.closest('.mc[data-id]');if(!c)return;dragId=c.getAttribute('data-id');c.classList.add('dragging');try{e.dataTransfer.setData('text/plain',dragId);e.dataTransfer.effectAllowed='move'}catch(x){}});
document.addEventListener('dragend',function(){dragId=null;$$('.dragging').forEach(function(x){x.classList.remove('dragging')});$$('.over').forEach(function(x){x.classList.remove('over')})});
document.addEventListener('dragover',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(c&&dragId){e.preventDefault();c.classList.add('over')}});
document.addEventListener('dragleave',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(c&&!c.contains(e.relatedTarget))c.classList.remove('over')});
document.addEventListener('drop',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(!c||!dragId)return;e.preventDefault();seat[dragId]=c.getAttribute('data-col');dragId=null;render()});

var h0=(location.hash||'').slice(1);if(V[h0])S.view=h0;
render();
window.__hub={members:members,hist:hist,S:S,go:go,analyze:analyze,seat:seat};
})();
