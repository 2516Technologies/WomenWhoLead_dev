(function(){
'use strict';
var TODAY='2026-12-15',CUR_YEAR=2026,LIMIT=100;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---------- lists (every dropdown from Jamie's sheet) ---------- */
var CITY=['NYC','Chicago','Denver','Other'];
var DIET=['Vegan','Vegetarian','No red meat','Gluten-free','Dairy-free','Nut allergy','No pork','Pescetarian','Other - email the host','NONE'];
var INDUSTRY=['Beauty & fashion','Consumer & retail','Education','Events & hospitality','Finance & investing','Health & wellness','Legal','Marketing & media','Nonprofit & public sector','Professional services','Real estate','Tech','Unknown'];
var TERMS=['Signed'],NEWS=['Yes','No'];
var ROLE=['Founder or owner','Corporate leader','Nonprofit leader','WWL co-founder','Other','Unknown'];
var STATUS=['Likely','Needs check'];
var REF=REF_LIST.concat(REF_EXTRA);
var IND_COL={'Beauty & fashion':'#C97B8B','Consumer & retail':'#D98C4A','Education':'#7BA05B','Events & hospitality':'#B5A13B','Finance & investing':'#3E7C8C','Health & wellness':'#5FA88A','Legal':'#7A6BB0','Marketing & media':'#C2607A','Nonprofit & public sector':'#8C7A5E','Professional services':'#4A5E8C','Real estate':'#A06A4F','Tech':'#2F5BA8','Unknown':'#B9B4B2'};

/* ---------- members (live list from the sheet) ---------- */
var M=M0.map(function(m){m.notes='';return m});
var attYes=function(m){return m.att.some(Boolean)?'Yes':'No'};
var byId={};M.forEach(function(m){byId[m.id]=m});
var nextId=M.length+1;
var nm=function(id){var m=byId[id];return m?(m.first+' '+m.last).trim():'?'};
var fullName=function(m){return ((m.first||'')+' '+(m.last||'')).trim()||'New member'};

/* ---------- events ---------- */
var UPC=function(id,name,label,y,mo,d,city){return {id:id,name:name,label:label,year:y,month:mo,day:d,upcoming:true,city:city,industry:'All',guests:[],tick:{},seat:{},allow:[],over:{},allowInd:{},auto:true}};
var EV=EV0.concat([UPC('u1','Supper club','Jan 19 (Supper club)',2027,1,19,''),UPC('u2','Spring Salon','Mar 23 (Spring Salon)',2027,3,23,'NYC'),UPC('u3','Chicago dinner','Jun 22 (Chicago)',2027,6,22,'Chicago'),UPC('u4','Fall Dinner','Oct 19 (Fall Dinner)',2027,10,19,'NYC')]);
var emptyAtt=function(){return EV0.map(function(){return false})};
var evById={};EV.forEach(function(e){evById[e.id]=e});
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var evWhen=function(e){return e.day?'Tuesday, '+MONTHS[e.month-1]+' '+e.day+', '+e.year:MONTHS[e.month-1]+' '+e.year};
var evKey=function(e){return e.year+'-'+(e.month<10?'0':'')+e.month};
var attendees=function(e){return e.upcoming?e.guests.map(function(id){return byId[id]}).filter(Boolean):M.filter(function(m){return m.att[e.idx]})};
var NEXT=evById.u1;
EV0.forEach(function(e,ix){var R=rng(900+ix),att=M.filter(function(m){return m.att[e.idx]}).length,pool=M.filter(function(m){return m.email&&!m.att[e.idx]&&!m.opt}),n=Math.max(1,Math.round(att*.1)),ns=[];for(var i=0;i<n&&pool.length;i++){var k=Math.floor(R()*pool.length);ns.push(pool.splice(k,1)[0].id)}e.ns=ns});

/* ---------- sponsors ---------- */
var PRI='Cornerstone Partner',SPON=[],sponN=0;
function addSpon(o){o.id='s'+(++sponN);SPON.push(o)}
var money=function(n){return '$'+n.toLocaleString('en-US')};
var spYear=function(s){return s.type===PRI?s.year:evById[s.ev].year};
var spMember=function(s){return s.mid?byId[s.mid]:(M.filter(function(m){return m.email&&s.email&&m.email.toLowerCase()===s.email.toLowerCase()})[0]||null)};
var spName=function(s){var m=spMember(s);return m?fullName(m):s.name};
var spCompany=function(s){var m=spMember(s);return s.company||(m?m.company:'')};
var spWhen=function(s){return s.type===PRI?'Full '+s.year+' calendar':evById[s.ev].label};
var isSponsor=function(m){return SPON.some(function(s){var x=spMember(s);return x&&x.id===m.id})};
(function(){
  var mm=function(i){return M[i].id};
  [{mid:mm(3),type:PRI,year:2026,amt:12000,st:'Received',date:'2026-01-12'},
   {name:'Rosalind Hargreave',company:'Larkspur Capital',email:'rosalind@larkspurcapital.example',type:PRI,year:2026,amt:15000,st:'Received',date:'2026-01-20'},
   {mid:mm(27),type:PRI,year:2027,amt:14000,st:'Pledged',date:'2026-12-01'},
   {mid:mm(11),type:'Event sponsor',ev:'e3',amt:2500,st:'Received',date:'2025-09-18'},
   {name:'Tobias Merriweather',company:'Harbor & Pine Hospitality',email:'tobias@harborpine.example',type:'Event sponsor',ev:'e4',amt:3000,st:'Received',date:'2026-04-22'},
   {mid:mm(19),type:'Event sponsor',ev:'e5',amt:1500,st:'Received',date:'2026-06-10'},
   {name:'Ferris Okonkwo',company:'Ferrous Law Partners',email:'ferris@ferrouslaw.example',type:'Event sponsor',ev:'e5',amt:2000,st:'Received',date:'2026-06-12'},
   {mid:mm(35),type:'Event sponsor',ev:'e6',amt:2500,st:'Received',date:'2026-10-30'},
   {name:'Marlow Teague',company:'Marlow Wealth Advisors',email:'marlow@marlowwealth.example',type:'Event sponsor',ev:'e6',amt:3500,st:'Received',date:'2026-11-02'},
   {mid:mm(44),type:'Event sponsor',ev:'u1',amt:2000,st:'Pledged',date:'2026-12-08'},
   {name:'Imogen Castellano',company:'Castellano Design Studio',email:'imogen@castellanodesign.example',type:'Event sponsor',ev:'u1',amt:1800,st:'Pledged',date:'2026-12-11'}].forEach(addSpon);
})();

/* ---------- flags (internal only) ---------- */
var FL={avoid:[],again:[],sat:[]};
var key=function(a,b){return a<b?a+'|'+b:b+'|'+a};
function hasFlag(kind,a,b){return FL[kind].filter(function(f){return kind==='again'?((f.a===a&&f.b===b)||(f.a===b&&f.b===a)):key(f.a,f.b)===key(a,b)})[0]}
function pairInfo(a,b,ev){
  var av=hasFlag('avoid',a,b),k=key(a,b);
  var al=ev&&ev.allow.indexOf(k)>=0;
  return {avoid:av&&!al?(av.why||'Flagged'):'',again:!!hasFlag('again',a,b),sat:!!hasFlag('sat',a,b),ind:false};
}
var INDCAP=2;
function capOn(ev,i){return !!i&&i!=='Unknown'&&(!ev||(ev.industry==='All'&&!(ev.allowInd&&ev.allowInd[i])))}
function indCounts(ids){var c={};ids.forEach(function(id){var i=byId[id].industry;if(i&&i!=='Unknown')(c[i]=c[i]||[]).push(id)});return c}
function overInd(ev,ids){var c=indCounts(ids),o=[];Object.keys(c).forEach(function(i){if(capOn(ev,i)&&c[i].length>INDCAP)o.push([i,c[i]])});return o}
function pairScore(a,b,ev){var f=pairInfo(a,b,ev),s=0;if(f.avoid)return -1000;if(f.again)s+=60;else if(f.sat)s-=40;if(capOn(ev,byId[a].industry)&&byId[a].industry===byId[b].industry)s-=6;return s}
function tableScore(ids,ev){var s=0;for(var i=0;i<ids.length;i++)for(var j=i+1;j<ids.length;j++)s+=pairScore(ids[i],ids[j],ev);overInd(ev,ids).forEach(function(o){s-=500*(o[1].length-INDCAP)});return s}

/* ---------- seating ---------- */
function tableCount(ev){return Math.max(1,Math.ceil(ev.guests.length/6))}
function tIds(ev){var o=[];for(var i=1;i<=tableCount(ev);i++)o.push('T'+i);return o}
function syncSeats(ev){var ok={U:1,R:1};tIds(ev).forEach(function(t){ok[t]=1});var s={};ev.guests.forEach(function(id){s[id]=ev.seat[id]&&ok[ev.seat[id]]?ev.seat[id]:'U'});ev.seat=s}
function at(ev,t){return ev.guests.filter(function(id){return ev.seat[id]===t})}
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function recommend(ev){
  var ids=ev.guests.slice(),n=ids.length,T=tableCount(ev);if(!n)return;
  var sizes=[],i;for(i=0;i<T;i++)sizes.push(Math.floor(n/T)+(i<n%T?1:0));
  var best=null,bestS=-Infinity;
  for(var r=0;r<8;r++){
    var R=rng(31+r*17),pool=ids.slice();for(i=pool.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t}
    var tabs=[],p=0;sizes.forEach(function(s){tabs.push(pool.slice(p,p+s));p+=s});
    var sc=tabs.map(function(x){return tableScore(x,ev)});
    for(var it=0;it<6000&&T>1;it++){
      var a=Math.floor(R()*T),b=Math.floor(R()*T);if(a===b)continue;
      var x=Math.floor(R()*tabs[a].length),y=Math.floor(R()*tabs[b].length);
      var A=tabs[a].slice(),B=tabs[b].slice(),tmp=A[x];A[x]=B[y];B[y]=tmp;
      var na=tableScore(A,ev),nb=tableScore(B,ev),d=(na+nb)-(sc[a]+sc[b]);
      if(d>=0||R()<Math.exp(d/(8*(1-it/6000)+.5))){tabs[a]=A;tabs[b]=B;sc[a]=na;sc[b]=nb}
    }
    var tot=sc.reduce(function(s,v){return s+v},0);if(tot>bestS){bestS=tot;best=tabs}
  }
  ev.seat={};ev.guests.forEach(function(id){ev.seat[id]='U'});
  best.forEach(function(tb,k){tb.forEach(function(id){ev.seat[id]='T'+(k+1)})});
  ev.over={};
}
function reseat(e){if(e.auto)recommend(e);else syncSeats(e)}
function CE(){var e=evById[S.ev];return e&&e.upcoming?e:NEXT}
function flaggedTables(e){return tIds(e).filter(function(t){var f=tableFlags(e,at(e,t));return f.avoid.length||f.ind.length||f.sat.length})}
function conflictsIn(ev,ids){var o=[];for(var a=0;a<ids.length;a++)for(var b=a+1;b<ids.length;b++){var f=pairInfo(ids[a],ids[b],ev);if(f.avoid)o.push({a:ids[a],b:ids[b],f:f})}return o}
function tableFlags(ev,ids){
  var o={avoid:[],again:[],sat:[],ind:overInd(ev,ids)};
  for(var a=0;a<ids.length;a++)for(var b=a+1;b<ids.length;b++){var f=pairInfo(ids[a],ids[b],ev);
    if(f.avoid)o.avoid.push([ids[a],ids[b],f.avoid]);if(f.again)o.again.push([ids[a],ids[b]]);if(f.sat&&!f.again)o.sat.push([ids[a],ids[b]])}
  return o;
}

/* ---------- state ---------- */
var S={view:'overview',role:'owner',theme:'navy-side',q:'',fc:'All',fi:'All',fs:'All',fa:'All',fd:'All',pf:{st:'All',q:''},rs:'All',tf:'All',me:'jamie@jforcellc.com',pay:{step:'find',id:'',err:''},dues:{id:'',tk:''},dm:'',dtab:'profile',ev:'',etab:'guests',cur:'',yearPrev:'2025',cm:null,
 mail:{aud:'reg:u1',city:'All',industry:'All',status:'All',tpl:'invite',sub:'',body:'',touched:false},
 dl:{year:'all',evs:[],from:'',to:'',city:'All',industry:'All',opt:false,sts:['Attended','No-show','Registered'],cols:['email','company','title','city','industry'],preview:false},
 sentToday:0,sp:{year:'all',type:'All',mem:'All',who:''},mt:'compose',rt:'members',lg:{q:'',st:'All',camp:'All',from:'',to:'',page:0,sort:'ts',dir:-1},su:{ev:'',f:'All',who:'',form:{}},rv:{year:'2026',ev:''},rep:{on:true,a:'jamie@jforcellc.com',b:'gail@example.com'},files:[]};
var owner=function(){return true};
var P=P0.slice();var pnext=P.length+1;
S.dl.evs=EV0.map(function(e){return e.id});
FL0.avoid.forEach(function(f){FL.avoid.push(f)});FL0.again.forEach(function(f){FL.again.push(f)});FL0.sat.forEach(function(f){FL.sat.push(f)});
GU0.forEach(function(g){NEXT.guests.push(g.id);NEXT.tick[g.id]=g.ticket});
(function(){
  var ok=function(m){return m.email&&!m.opt},ids=function(a){return a.map(function(m){return m.id})};
  function shuf(a,sd){var R=rng(sd),p=a.slice();for(var i=p.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=p[i];p[i]=p[j];p[j]=t}return p}
  function seed(e,l){l.forEach(function(id){if(e.guests.indexOf(id)<0){e.guests.push(id);e.tick[id]=byId[id].att.some(Boolean)?'Returning attendee':'First time attendee'}})}
  seed(evById.u2,ids(shuf(M.filter(ok).filter(function(m){return m.city!=='Chicago'}),81).slice(0,26)));
  /* Chicago has seven professional services members. All seven register for a 3 table dinner, so one table needs a flag */
  var chi=shuf(M.filter(ok).filter(function(m){return m.city==='Chicago'}),82),chiPro=chi.filter(function(m){return m.industry==='Professional services'}),chiRest=chi.filter(function(m){return m.industry!=='Professional services'});
  seed(evById.u3,ids(chiPro.concat(chiRest).slice(0,14)));
  /* Oct 19 has one table and a do-not-seat pair plus three from one industry, so it cannot be flag-free */
  var f=FL0.avoid[1],a=byId[f.a],b=byId[f.b],ind=(a.industry&&a.industry!=='Unknown')?a.industry:b.industry;
  var same=ids(shuf(M.filter(function(m){return ok(m)&&m.industry===ind&&m.id!==a.id&&m.id!==b.id}),83).slice(0,2));
  var rest=ids(shuf(M.filter(function(m){return ok(m)&&m.industry!==ind&&m.id!==a.id&&m.id!==b.id}),84).slice(0,4-same.length));
  seed(evById.u4,[a.id,b.id].concat(same,rest));
  EV.filter(function(e){return e.upcoming}).forEach(function(e){syncSeats(e);recommend(e)});
})();
var OUTVIA=['ACH','Wire transfer','Zelle'];

/* ---------- helpers ---------- */
var toastT;function toast(t){var e=$('#toast');e.textContent=t;e.className='toast show';clearTimeout(toastT);toastT=setTimeout(function(){e.className='toast'},4200)}
function segText(m){if(!m.first&&!m.last)return '';if(!m.email)return 'No email ('+(m.city||'?')+')';return (m.city||'?')+', '+(m.att.some(Boolean)?'attended':'never attended')}
var chip=function(id){return '<span class="chip" data-open="'+id+'">'+esc(nm(id))+'</span>'};
var sel=function(opts,val,attrs,blank){var o='<select '+attrs+'>';if(blank!==false)o+='<option value=""'+(val?'':' selected')+'>'+(blank||'')+'</option>';opts.forEach(function(x){var v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;o+='<option value="'+esc(v)+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(l)+'</option>'});if(val&&opts.map(function(x){return Array.isArray(x)?x[0]:x}).indexOf(val)<0)o+='<option value="'+esc(val)+'" selected>'+esc(val)+'</option>';return o+'</select>'};
var indDot=function(i){return i?'<i class="idot" style="background:'+(IND_COL[i]||'#999')+'"></i>':''};
function csv(rows){return rows.map(function(r){return r.map(function(v){v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')}).join('\r\n')}
function download(name,text,done){
  var fb=function(){try{var b=new Blob([text],{type:'text/csv'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},500);done&&done(true)}catch(e){done&&done(false)}};
  if(window.claude&&window.claude.use){window.claude.use('downloads').then(function(d){if(!d){fb();return}return d.save({filename:name,data:text}).then(function(){done&&done(true)},function(err){done&&done(err&&err.code==='declined'?'declined':false)})}).catch(function(){fb()})}
  else fb();
}
function merge(t,m,ev,x){ev=ev||NEXT;var d={first_name:m.first||'there',event_name:ev.name,event_date:evWhen(ev),event_details:'[venue and arrival time, added for each event]',survey_link:'[private survey link]',intake_link:'[private intake link]',payment_link:'[private payment link]',amount:money(DUES),due_date:'December 31, 2026',sponsor_company:'your company',referrer_name:'your friend',export_name:'your export'};for(var k in (x||{}))d[k]=x[k];return t.replace(/\{(\w+)\}/g,function(a,k){return d[k]!=null?d[k]:a})}

/* ---------- email log ---------- */
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var pad2=function(n){return n<10?'0'+n:''+n};
/* ---------- member since, dues ---------- */
var DUES=250;
(function(){M.forEach(function(m,i){var R=rng(3000+i),f=-1,k,t;for(k=0;k<EV0.length;k++){if(m.att[k]){f=k;break}}
  if(f>=0)t=EV0[f].year*12+(EV0[f].month-1)-Math.floor(R()*3);else{var a=2024*12+2,b=2026*12+10;t=a+Math.floor(R()*(b-a))}
  m.since=Math.floor(t/12)+'-'+pad2(t%12+1)})})();
var PAY=[];
(function(){M.forEach(function(m,i){var R=rng(6100+i),y=+m.since.slice(0,4),mo=+m.since.slice(5),r=R(),st;
  if(y<2026&&R()<.85)PAY.push({id:m.id,date:'2025-'+pad2(1+Math.floor(R()*3))+'-'+pad2(1+Math.floor(R()*27)),amt:DUES,st:'Paid',via:'Credit card (Stripe)',yr:2025});
  st=m.since>='2026-11'?(r<.5?'Paid':'Pending'):r<.70?'Paid':r<.80?'Pending':r<.87?'Failed':'Overdue';
  var p={id:m.id,amt:DUES,st:st,yr:2026,via:'',date:''};
  if(st==='Paid'){var lo=y<2026?1:mo,mm=lo+Math.floor(R()*(12-lo+1)),dd=1+Math.floor(R()*27);if(mm===12)dd=Math.min(dd,14);p.date='2026-'+pad2(mm)+'-'+pad2(dd);p.via=i%7===3?'ACH':i%9===4?'Zelle':i%13===5?'Wire transfer':'Credit card (Stripe)'}
  else if(st==='Overdue')p.date='2026-11-30';
  else p.date='2026-12-'+pad2(1+Math.floor(R()*14));
  PAY.push(p)})})();
var PC={Paid:'good',Pending:'warn',Failed:'crit',Overdue:'crit'};
function duesRec(m){var l=PAY.filter(function(p){return p.id===m.id&&p.yr===2026});if(!l.length)return null;return l.filter(function(p){return p.st==='Paid'})[0]||l.sort(function(a,b){return a.date<b.date?1:-1})[0]}
function payStatus(m){var p=duesRec(m);return p?p.st:(m.since>='2026-12'?'Pending':'Overdue')}
function tenure(m){var n=(2026*12+11)-(+m.since.slice(0,4)*12+ +m.since.slice(5)-1);if(n<1)return 'New this month';if(n<12)return n+' mo';var y=Math.floor(n/12),r=n%12;return y+' yr'+(y>1?'s':'')+(r?' '+r+' mo':'')}
function priorAtt(m,e){return e.upcoming?m.att.some(Boolean):m.att.slice(0,e.idx).some(Boolean)}
function ticketOf(m,e){return priorAtt(m,e)?'Returning attendee':'First time attendee'}
function evRoster(e){
  var r=e.upcoming?e.guests.map(function(id){return {m:byId[id],st:'Registered'}}):attendees(e).map(function(m){return {m:m,st:'Attended'}}).concat(e.ns.map(function(id){return {m:byId[id],st:'No-show'}}));
  return r.filter(function(x){return x.m}).sort(function(a,b){return (a.m.last||'').localeCompare(b.m.last||'')||(a.m.first||'').localeCompare(b.m.first||'')});
}
function fmtD(ts){var d=ts.slice(0,10).split('-');return MON[+d[1]-1]+' '+(+d[2])}
function fmtTs(ts){var h=+ts.slice(11,13);return fmtD(ts)+', '+((h%12)||12)+':'+ts.slice(14,16)+' '+(h<12?'AM':'PM')}
var clock=14*60+5;function nowTs(){clock++;return TODAY+' '+pad2(Math.floor(clock/60))+':'+pad2(clock%60)}
var LOG=[],logN=0;
function logOne(to,sub,aud,files,o){
  o=o||{};logN++;var r=rng(5000+logN)(),st=o.internal?'Delivered':(r<.04?'Bounced':r<.55?'Opened':'Delivered'),ts=o.ts||nowTs();
  LOG.push({id:logN,ts:ts,mid:to.mid||'',name:to.name,email:to.email,sub:sub,aud:aud,camp:o.camp||(fmtD(ts)+' \u00b7 '+(o.campSub||sub)),st:st,opens:st==='Opened'?1+(logN%3):0,files:files||[],rsOf:o.rsOf||0,rs:0});
}
(function(){
  var last=EV0[EV0.length-1].label;
  var camps=[['2026-10-06 09:12','Invitation: our November dinner','Attended any event',.62],['2026-10-27 08:40','Are you in for '+last+'?','Registered for '+last,.3],['2026-11-17 16:05','Reminder: tomorrow night','Registered for '+last,.28],['2026-12-02 10:30','Thank you for joining us','Attended '+last,.22],['2026-12-09 09:15','You are invited: Supper club, Jan 19','Everyone',.85]];
  camps.forEach(function(c,ci){var R=rng(70+ci);M.forEach(function(m){if(m.email&&!m.opt&&R()<c[3])logOne({name:fullName(m),email:m.email,mid:m.id},c[1],c[2],[],{ts:c[0]})})});
})();

/* ---------- Luma intake ---------- */
var QS=[['company','Company name'],['size','Company size'],['title','Role/Title'],['city','City'],['ref','Referred by'],['diet','Dietary restrictions'],['industry','Industry'],['release','Media release'],['terms','Non-solicitation terms'],['linkedin','LinkedIn profile'],['insta','Instagram handle'],['news','Newsletter and event updates']];
function simulate(kind){
  var id='p'+(pnext++),t='Dec 10, '+(9+pnext)+':1'+pnext+' am';
  if(kind==='first')P.push({id:id,first:'Taylor',last:'Example',email:'taylor@example.com',ticket:'First time attendee',ev:'u1',at:t,demo:true,a:{company:'Example Co',size:'11-50',title:'Founder',city:'NYC',ref:'Jamie',diet:'Vegetarian',industry:'Tech',terms:'Signed',linkedin:'linkedin.com/in/example',news:'Yes'}});
  else P.push({id:id,first:'Jordan',last:'Sample',email:'jordan@example.com',ticket:'Returning attendee',ev:'u1',at:t,demo:true,a:{}});
  logOne({name:'Jamie',email:'jamie@jforcellc.com'},'Luma alert: '+(kind==='first'?'Taylor Example registered (first time)':'Jordan Sample registered (returning, not in the CRM)'),'Alert to Jamie',[],{internal:true});
  toast('Demo registration received from Luma. It is now on Overview waiting for approval.');
}
function approve(id){
  var p=P.filter(function(x){return x.id===id})[0];if(!p)return;
  var m={id:'m'+(nextId++),first:p.first,last:p.last,email:p.email,company:'',size:'',title:'',city:'',ref:'',diet:'',industry:'',terms:'',linkedin:'',news:'',att:emptyAtt(),role:'Unknown',status:'Needs check',opt:false,notes:'',since:TODAY.slice(0,7)};
  Object.keys(p.a).forEach(function(k){m[k]=p.a[k]});
  M.push(m);byId[m.id]=m;var e=evById[p.ev];e.guests.push(m.id);e.tick[m.id]=p.ticket;reseat(e);
  P.splice(P.indexOf(p),1);
  toast(fullName(m)+' added to the CRM'+(Object.keys(p.a).length?' with all '+Object.keys(p.a).length+' answers':'')+' and registered for '+e.name+'.');
}

/* ---------- views ---------- */
var V={};
function pendingHtml(){
  if(!P.length)return '';
  var rows=P.map(function(p){
    var keys=Object.keys(p.a),ans=keys.length?'<dl class="ans">'+QS.map(function(q){return '<dt>'+q[1]+'</dt><dd>'+esc(p.a[q[0]]||'')+'</dd>'}).join('')+'</dl>':'<p class="sub" style="margin:8px 0 0">No answers came with this ticket. This email is not in the CRM, so it needs a look.</p>';
    return '<div class="ph"><div class="hd"><div class="t"><b>'+esc(p.first+' '+p.last)+'</b><span class="sub">'+esc(p.ticket)+' · '+esc(evById[p.ev].name)+'</span></div>'+
     '<span class="btns"><button class="btn sm" data-act="approve" data-id="'+p.id+'">Add as Prospect</button><button class="btn sm ghost" data-act="mailp" data-id="'+p.id+'">Email</button><button class="btn sm ghost" data-act="dismissp" data-id="'+p.id+'">Dismiss</button></span></div>'+
     '<details class="more" style="margin-top:8px"><summary>Details</summary><div class="sub" style="margin-top:6px">'+esc(p.email)+' · registered '+esc(p.at)+'</div>'+ans+'</details></div>';
  }).join('');
  return '<div class="card" style="margin-bottom:16px"><div class="row" style="border:0;padding:0 0 10px"><h2>Needs your approval <span class="pill warn">'+P.length+'</span></h2></div>'+rows+'</div>';
}
function upRow(e){var fl=flaggedTables(e),n=tableCount(e);return '<div class="evrow" data-go="events/'+e.id+'"><div class="t"><b>'+esc(e.label)+'</b><span class="sub">'+evWhen(e)+' · '+e.guests.length+' registered · '+n+' table'+(n>1?'s':'')+'</span></div><span class="pill '+(fl.length?'warn':'good')+'">'+(e.guests.length?(fl.length?fl.length+' table'+(fl.length>1?'s':'')+' flagged':'No flags'):'No registrations')+'</span></div>'}
V.overview=function(){
  var need=M.filter(function(m){return m.status==='Needs check'}).length,ev=NEXT;syncSeats(ev);
  var fl=flaggedTables(ev),unpaid=M.filter(function(m){return payStatus(m)!=='Paid'}).length;
  return '<div class="top"><div><h1>Good morning, Jamie</h1><p>Tuesday, December 15, 2026</p></div></div>'+
   '<div class="kpis"><div class="kpi"><div class="l">Members and contacts</div><div class="v num">'+M.length+'</div></div>'+
   '<button class="kpi click" data-go="events/u1"><div class="l">Registered for Jan 19</div><div class="v num">'+ev.guests.length+'</div></button>'+
   '<div class="kpi"><div class="l">Needs approval</div><div class="v num">'+P.length+'</div></div>'+
   '<button class="kpi click" data-go="payments"><div class="l">Dues not paid yet</div><div class="v num">'+unpaid+'</div></button>'+
   '<button class="kpi click" data-act="needcheck"><div class="l">Status: needs check</div><div class="v num">'+need+'</div></button></div>'+
   pendingHtml()+
   '<div class="card"><h2 style="margin-bottom:6px">Upcoming events</h2>'+EV.filter(function(e){return e.upcoming}).map(upRow).join('')+'</div>'+
   '<details class="more" style="margin-top:18px"><summary>Demo tools</summary><div class="btns" style="margin-top:10px"><button class="btn sm ghost" data-act="sim" data-k="first">Simulate a first-time registration</button><button class="btn sm ghost" data-act="sim" data-k="ret">Simulate a returning attendee not in the CRM</button></div><p class="sub" style="margin:8px 0 0">In the real version these come from Luma on their own, and an alert email goes to Jamie from donotreply@womenwholead.info.</p></details>';
};

/* ----- members ----- */
var COLS=[['first','First Name','t'],['last','Last Name','t'],['email','Email','e'],['company','Company Name','t'],['size','Company size (LinkedIn)','t'],['title','Job Title','t'],['city','What city are you based in?',CITY],['ref','Referred By, Jamie',REF],['diet','Dietary Restrictions',DIET],['industry','Industry (est.)',INDUSTRY],['terms','Terms & Conditions',TERMS],['linkedin','What is your LinkedIn profile?','t'],['news','Newsletter list and event updates',NEWS]];
var ROLECOLS=[['role','Role (est.)',ROLE],['status','Status',STATUS]];
function filtered(){
  var q=S.q.toLowerCase();
  return M.filter(function(m){
    if(q&&(m.first+' '+m.last+' '+m.company+' '+m.email).toLowerCase().indexOf(q)<0)return false;
    if(S.fc!=='All'&&m.city!==S.fc)return false;
    if(S.fi!=='All'&&m.industry!==S.fi)return false;
    if(S.fs!=='All'&&m.status!==S.fs)return false;
    if(S.fd!=='All'&&payStatus(m)!==S.fd)return false;
    if(S.fa==='any'&&!m.att.some(Boolean))return false;
    if(S.fa==='never'&&m.att.some(Boolean))return false;
    if(evById[S.fa]&&!evById[S.fa].upcoming&&!m.att[evById[S.fa].idx])return false;
    return true}).sort(function(a,b){return (a.last||'￿').localeCompare(b.last||'￿')||a.first.localeCompare(b.first)});
}
function cell(m,c){
  var f=c[0],v=m[f]||'',t=c[2];
  if(t==='t')return '<td><input type="text" data-f="'+f+'" data-id="'+m.id+'" value="'+esc(v)+'" aria-label="'+esc(c[1])+'"></td>';
  if(t==='e')return '<td><input type="email" data-f="'+f+'" data-id="'+m.id+'" value="'+esc(v)+'" aria-label="Email"></td>';
  return '<td>'+sel(t,v,'data-f="'+f+'" data-id="'+m.id+'" aria-label="'+esc(c[1])+'"','')+'</td>';
}
var GCOLS=COLS.filter(function(c){return c[0]!=='ref'}),REFCOL=COLS.filter(function(c){return c[0]==='ref'})[0],YEARS=['2024','2025','2026'];
function payPill(m){var st=payStatus(m);return '<span class="pill '+PC[st]+'">'+st+'</span>'}
function rowHtml(m){
  var h='<tr><td class="n"><a class="nm" data-open="'+m.id+'">'+esc(fullName(m))+'</a></td>';
  h+='<td>'+sel(YEARS,m.since.slice(0,4),'data-since="'+m.id+'" aria-label="Member since"',false)+'</td><td class="ro" id="tn-'+m.id+'">'+esc(tenure(m))+'</td>'+cell(m,REFCOL)+'<td class="ro" id="pay-'+m.id+'">'+payPill(m)+'</td>';
  GCOLS.forEach(function(c){h+=cell(m,c)});
  EV.filter(function(e){return !e.upcoming}).forEach(function(e){h+='<td class="c"><input type="checkbox" data-att="'+e.idx+'" data-id="'+m.id+'"'+(m.att[e.idx]?' checked':'')+' aria-label="Attended '+esc(e.label)+'"></td>'});
  h+='<td class="ro" id="ab-'+m.id+'">'+attYes(m)+'</td><td class="ro" id="seg-'+m.id+'">'+esc(segText(m))+'</td>';
  ROLECOLS.forEach(function(c){h+=cell(m,c)});
  h+='<td class="c"><input type="checkbox" data-opt="1" data-id="'+m.id+'"'+(m.opt?' checked':'')+' aria-label="Opted out"></td><td class="ro">'+(isSponsor(m)?'Yes':'')+'</td></tr>';
  return h;
}
V.members=function(){
  var list=filtered();
  var head='<tr><th class="n">Profile</th><th>Member since</th><th>Time as a member</th><th>Referred by</th><th>Dues status</th>'+GCOLS.map(function(c){return '<th>'+esc(c[1])+'</th>'}).join('')+EV.filter(function(e){return !e.upcoming}).map(function(e){return '<th>'+esc(e.label)+'</th>'}).join('')+'<th>Attended before</th><th>Segment</th>'+ROLECOLS.map(function(c){return '<th>'+esc(c[1])+'</th>'}).join('')+'<th>Opted Out</th><th>Sponsor</th></tr>';
  return '<div class="top"><div><h1>Members</h1><p class="cnt">'+list.length+' of '+M.length+' shown. Change anything in the grid and it saves.</p></div><div class="btns"><button class="btn" data-act="addm">Add member</button>'+xbar('members')+'</div></div>'+
   '<div class="tools"><input id="q" type="search" placeholder="Search name, company, email" value="'+esc(S.q)+'" aria-label="Search">'+
   sel([['All','All cities']].concat(CITY),S.fc,'id="fc" aria-label="City"',false)+sel([['All','All industries']].concat(INDUSTRY),S.fi,'id="fi" aria-label="Industry"',false)+sel([['All','Any status']].concat(STATUS),S.fs,'id="fs" aria-label="Status"',false)+
   sel([['All','Any dues status'],'Paid','Pending','Failed','Overdue'],S.fd,'id="fd" aria-label="Dues status"',false)+
   sel([['All','Any attendance'],['any','Attended any event'],['never','Never attended']].concat(EV.filter(function(e){return !e.upcoming}).map(function(e){return [e.id,'Attended '+e.label]})),S.fa,'id="fa" aria-label="Attendance"',false)+'</div>'+
   '<div class="sheet" id="sheet"><table><thead>'+head+'</thead><tbody>'+list.map(rowHtml).join('')+'</tbody></table></div>';
};

/* ----- member drawer ----- */
function fld(m,c,wide){
  var f=c[0],v=m[f]||'',t=c[2],inp;
  if(t==='t')inp='<input type="text" data-f="'+f+'" data-id="'+m.id+'" value="'+esc(v)+'">';
  else if(t==='e')inp='<input type="email" data-f="'+f+'" data-id="'+m.id+'" value="'+esc(v)+'">';
  else inp=sel(t,v,'data-f="'+f+'" data-id="'+m.id+'"','Choose');
  return '<label'+(wide?' class="wide"':'')+'>'+esc(c[1])+inp+'</label>';
}
function flagList(kind,m){
  var out=[];
  FL[kind].forEach(function(f,i){
    var other=f.a===m.id?f.b:(f.b===m.id?f.a:null);if(!other)return;
    var lab=kind==='again'?(f.a===m.id?'asked to meet ':'was asked by ')+'':'';
    out.push('<div class="row"><div class="t"><b>'+chip(other)+'</b>'+(kind==='again'?'<span class="sub">'+(f.a===m.id?m.first+' asked to meet them again':'They asked to meet '+m.first+' again')+'</span>':'')+(kind==='avoid'&&owner()&&f.why?'<span class="sub">'+esc(f.why)+'</span>':'')+(kind==='avoid'&&!owner()?'<span class="sub">Reason hidden</span>':'')+'</div><button class="btn sm ghost" data-act="rmflag" data-k="'+kind+'" data-i="'+i+'">Remove</button></div>');
  });
  return out.length?out.join(''):'<p class="sub" style="margin:4px 0">None.</p>';
}
function flagAdd(kind,m,label){
  var opts=M.filter(function(x){return x.id!==m.id&&(x.first||x.last)}).sort(function(a,b){return a.first.localeCompare(b.first)}).map(function(x){return [x.id,fullName(x)]});
  return '<div class="tools" style="margin:8px 0 14px">'+sel(opts,'','id="fladd-'+kind+'" aria-label="'+label+'"','Choose a member')+(kind==='avoid'&&owner()?'<input id="flwhy" placeholder="Reason (owner only)">':'')+'<button class="btn sm" data-act="addflag" data-k="'+kind+'">Add</button></div>';
}
function memberHtml(){
  var m=byId[S.dm];if(!m)return '';
  var head='<button class="x" data-act="close" aria-label="Close">&times;</button><h3>'+esc(fullName(m))+'</h3><p class="sub" style="margin:2px 0 12px">'+esc([m.title,m.company].filter(Boolean).join(', '))+'</p>'+
   '<div class="tabs">'+[['profile','Profile'],['events','Events'],['payments','Payments'],['flags','Flags']].map(function(t){return '<button data-dtab="'+t[0]+'" aria-pressed="'+(S.dtab===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>';
  var body='';
  if(S.dtab==='profile'){
    body='<p class="sub" style="margin:0 0 10px">Every field here can be edited. Changes save as you type.</p><div class="fg">'+COLS.map(function(c){return fld(m,c,c[0]==='linkedin')}).join('')+ROLECOLS.map(function(c){return fld(m,c)}).join('')+
     '<label>Member since (year)'+sel(YEARS,m.since.slice(0,4),'data-since="'+m.id+'"',false)+'</label><label>Time as a member<input type="text" id="dtn" value="'+esc(tenure(m))+'" readonly></label>'+
     '<label class="wide"><span>Dues status</span><span style="color:var(--ink)">'+payPill(m)+' <a data-dtab="payments" style="cursor:pointer;text-decoration:underline;margin-left:6px">See payments</a></span></label>'+
     '<label class="wide"><span>Opted out</span><span style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" style="width:auto" data-opt="1" data-id="'+m.id+'"'+(m.opt?' checked':'')+'> Do not email</span></label>'+
     '<label class="wide"><span>Sponsor</span><span style="color:var(--ink)">'+(function(){var l=SPON.filter(function(x){var y=spMember(x);return y&&y.id===m.id});return l.length?'Yes. '+l.length+' sponsorship'+(l.length>1?'s':'')+', '+money(l.reduce(function(a,x){return a+x.amt},0))+' in total.':'Not a sponsor.'})()+' <a data-act="spfor" data-id="'+m.id+'" style="cursor:pointer;text-decoration:underline">Add a sponsorship</a></span></label>'+
     '<label class="wide">Attended before<input type="text" value="'+attYes(m)+'" readonly></label><label class="wide">Segment (automatic)<input type="text" value="'+esc(segText(m))+'" readonly></label>'+
     (owner()?'<label class="wide">Internal notes<textarea data-f="notes" data-id="'+m.id+'">'+esc(m.notes)+'</textarea></label>':'')+'</div>'+
     '<div style="margin-top:16px"><button class="btn" data-act="mail" data-id="'+m.id+'"'+(m.email?'':' disabled')+'>Email '+esc(m.first||'her')+'</button></div>';
  }else if(S.dtab==='events'){
    body='<p class="sub">Tick the events she attended. This is the same record as the columns in the grid.</p><div class="attgrid">'+
     EV.filter(function(e){return !e.upcoming}).map(function(e){return '<label class="chk"><input type="checkbox" data-att="'+e.idx+'" data-id="'+m.id+'"'+(m.att[e.idx]?' checked':'')+'> '+esc(e.label)+'</label>'}).join('')+'</div>'+
     '<div class="sec">Upcoming</div>'+EV.filter(function(e){return e.upcoming}).map(function(e){var r=e.guests.indexOf(m.id)>=0;return '<p style="margin:4px 0">'+(r?'Registered for ':'Not registered for ')+esc(e.label)+(r&&/^T/.test(e.seat[m.id]||'')?' \u00b7 Table '+e.seat[m.id].slice(1):'')+'.</p>'}).join('');
  }else if(S.dtab==='payments'){
    var mine=PAY.filter(function(p){return p.id===m.id});
    body='<p class="sub">Card payments come in through Stripe on their own. Use the form below only for ACH, wire or Zelle received outside Stripe.</p><div class="sec">History</div>'+(mine.length?mine.map(function(p){return '<div class="row"><div class="t"><b>$'+p.amt+' \u00b7 '+p.yr+' dues</b><span class="sub">'+esc(p.date)+(p.via?' \u00b7 '+esc(p.via):'')+'</span></div><span class="pill '+(PC[p.st]||'crit')+'">'+p.st+'</span></div>'}).join(''):'<p class="sub" style="margin:4px 0">No payments yet.</p>')+
     '<div class="sec">Record a payment received outside Stripe</div><div class="dlgrid"><label>Paid via'+sel(OUTVIA,'','id="pvia"','Choose')+'</label><label>Amount<input id="pamt" type="number" value="250"></label><label>Date<input id="pdate" type="date" value="'+TODAY+'"></label></div><div class="btns" style="margin-top:10px"><button class="btn sm" data-act="recpay" data-id="'+m.id+'">Record payment</button></div>';
  }else{
    body='<p class="sub">Flags are internal. They never go to members. They show in the table headers on each event, and the seating suggestions follow them.</p>'+
     '<div class="sec">Same industry</div><p style="margin:4px 0">'+(m.industry&&m.industry!=='Unknown'?indDot(m.industry)+esc(m.industry)+'. At most 2 guests from one industry sit at a table, unless the event is set to that industry.':'Industry not set, so no industry flag.')+'</p>'+
     '<div class="sec">Do not seat with</div>'+flagList('avoid',m)+flagAdd('avoid',m,'Do not seat with')+
     '<div class="sec">Asked to meet again</div>'+flagList('again',m)+flagAdd('again',m,'Asked to meet again')+
     '<div class="sec">Sat together before</div>'+flagList('sat',m)+flagAdd('sat',m,'Sat together before');
  }
  return head+body;
}
function renderDrawer(){$('#drawer').innerHTML=memberHtml()}
function openMember(id){if(!byId[id])return;S.dm=id;S.dtab='profile';renderDrawer();$('#drawer').scrollTop=0;$('#drawer').className='drawer open';$('#scrim').className='scrim open'}
function closeDrawer(){var was=$('#drawer').className.indexOf('open')>=0;$('#drawer').className='drawer';$('#nav').className='nav';$('#scrim').className='scrim';var b=$('#burger');if(b)b.setAttribute('aria-expanded','false');if(was&&S.view==='members')render()}
function toggleNav(){var open=$('#nav').className.indexOf('open')<0;$('#nav').className='nav';$('#scrim').className='scrim';if(open){$('#nav').className='nav open';$('#scrim').className='scrim open';$('#burger').setAttribute('aria-expanded','true')}}

/* ----- events ----- */
function evStat(e){var a=attendees(e);return a.length}
V.events=function(){
  if(S.ev&&evById[S.ev])return eventDetail(evById[S.ev]);
  var cur=EV.filter(function(e){return e.year===CUR_YEAR&&!e.upcoming});
  var prevYears=Array.from(new Set(EV.filter(function(e){return e.year<CUR_YEAR}).map(function(e){return e.year}))).sort().reverse();
  var row=function(e){var r=evRoster(e),a=r.filter(function(x){return x.st==='Attended'}).length,n=r.length-a;
    return '<div class="evrow" data-go="events/'+e.id+'"><div class="t"><b>'+esc(e.label)+'</b><span class="sub">'+r.length+' registered · '+a+' attended · '+n+' no-show</span></div><span class="pill '+(n>2?'warn':'good')+'">'+Math.round(100*a/Math.max(1,r.length))+'% came</span></div>'};
  var pe=EV.filter(function(e){return e.year===+S.yearPrev&&e.year<CUR_YEAR});
  return '<div class="top"><div><h1>Events</h1><p>'+CUR_YEAR+' attendance. The fiscal year is the calendar year.</p></div></div>'+
   '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:4px">Upcoming events</h2><p class="lead" style="margin-bottom:4px">Tables are assigned automatically and avoid every flag. A table that could not be filled without a flag is marked in its heading.</p>'+EV.filter(function(e){return e.upcoming}).map(upRow).join('')+'</div>'+
   '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:2px">'+CUR_YEAR+' events</h2><p class="lead" style="margin-bottom:4px">Who registered, who attended, and who did not show.</p>'+cur.map(row).join('')+'</div>'+
   '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">Previous years</h2><div class="tools" style="margin-bottom:6px">'+sel(prevYears.map(String),S.yearPrev,'id="yp" aria-label="Year"',false)+'</div>'+pe.map(function(e){return row(e)}).join('')+'</div>'+
   downloadPanel();
};
function inRange(e){var k=evKey(e);return (!S.dl.from||k>=S.dl.from)&&(!S.dl.to||k<=S.dl.to)}
function dlEvents(){return EV.filter(function(e){return S.dl.evs.indexOf(e.id)>=0&&inRange(e)})}
var DLCOLS=[['email','Email'],['company','Company'],['title','Job title'],['city','City'],['industry','Industry'],['ref','Referred by'],['diet','Dietary restrictions'],['linkedin','LinkedIn'],['role','Role'],['status','Status']];
function dlRows(){
  var rows=[];
  dlEvents().forEach(function(e){evRoster(e).forEach(function(r){var m=r.m;
    if(S.dl.sts.indexOf(r.st)<0)return;
    if(S.dl.city!=='All'&&m.city!==S.dl.city)return;if(S.dl.industry!=='All'&&m.industry!==S.dl.industry)return;if(!S.dl.opt&&m.opt)return;
    rows.push([e.label,fullName(m),r.st].concat(S.dl.cols.map(function(c){return m[c]})))})});
  return rows;
}
function dlHead(){return ['Event','Name','Status'].concat(S.dl.cols.map(function(c){return DLCOLS.filter(function(x){return x[0]===c})[0][1]}))}
var DLSTS=['Attended','No-show','Registered'];
function allBox(g,all,cur){var on=all.length&&all.every(function(x){return cur.indexOf(x)>=0});return '<label class="allbox"><input type="checkbox" data-dlall="'+g+'"'+(on?' checked':'')+'> <b>All</b></label>'}
function downloadPanel(){
  var d=S.dl,yrs=Array.from(new Set(EV.map(function(e){return e.year}))).sort();
  var evs=EV.filter(function(e){return d.year==='all'||String(e.year)===d.year});
  var months=Array.from(new Set(EV.filter(function(e){return d.year==='all'||String(e.year)===d.year}).map(evKey))).sort().map(function(k){var p=k.split('-');return [k,MONTHS[+p[1]-1]+' '+p[0]]});
  var rows=dlRows(),h='<div class="card"><h2 style="margin-bottom:4px">View or download attendee lists</h2><p class="lead">Pick the years, events, who to include and the columns. Then view the list, download it, or email it to yourself. Tick All to select everything, tick it again to clear.</p>';
  h+='<div class="dlgrid"><label>Year'+sel([['all','All years']].concat(yrs.map(function(y){return [String(y),String(y)]})),d.year,'data-dl="year"',false)+'</label>'+
   '<label>From'+sel(months,d.from,'data-dl="from"','Earliest')+'</label><label>To'+sel(months,d.to,'data-dl="to"','Latest')+'</label>'+
   '<label>City'+sel(['All'].concat(CITY),d.city,'data-dl="city"',false)+'</label><label>Industry'+sel(['All'].concat(INDUSTRY),d.industry,'data-dl="industry"',false)+'</label></div>'+
   '<div class="sec">Events</div><div class="checks">'+allBox('evs',evs.map(function(e){return e.id}),d.evs)+evs.map(function(e){return '<label><input type="checkbox" data-dle="'+e.id+'"'+(d.evs.indexOf(e.id)>=0?' checked':'')+'> '+esc(e.label)+(e.upcoming?' (upcoming)':'')+'</label>'}).join('')+'</div>'+
   '<div class="sec">Who to include</div><div class="checks">'+allBox('sts',DLSTS,d.sts)+DLSTS.map(function(x){return '<label><input type="checkbox" data-dls="'+x+'"'+(d.sts.indexOf(x)>=0?' checked':'')+'> '+(x==='Registered'?'Registered (upcoming events)':x)+'</label>'}).join('')+'</div>'+
   '<div class="sec">Columns (event, name and status are always included)</div><div class="checks">'+allBox('cols',DLCOLS.map(function(c){return c[0]}),d.cols)+DLCOLS.map(function(c){return '<label><input type="checkbox" data-dlc="'+c[0]+'"'+(d.cols.indexOf(c[0])>=0?' checked':'')+'> '+c[1]+'</label>'}).join('')+'</div>'+
   '<div class="checks" style="margin-top:12px"><label><input type="checkbox" data-dlo="1"'+(d.opt?' checked':'')+'> Include people who opted out</label></div>'+
   '<div class="btns" style="margin-top:14px">'+(rows.length?xbar('attendees','','Download '+rows.length+' rows'):'<span class="sub">Nothing selected yet.</span>')+'<button class="btn ghost sm" data-act="dlview">'+(d.preview?'Hide list':'View list')+'</button></div>';
  if(d.preview){h+='<div class="sheet" style="margin-top:12px;max-height:340px"><table><thead><tr><th>Event</th><th>Name</th><th>Status</th>'+d.cols.map(function(c){return '<th>'+esc(DLCOLS.filter(function(x){return x[0]===c})[0][1])+'</th>'}).join('')+'</tr></thead><tbody>'+rows.slice(0,200).map(function(r){return '<tr>'+r.map(function(v){return '<td class="ro">'+esc(v)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'+(rows.length>200?'<p class="sub">Showing the first 200 of '+rows.length+'. The download has them all.</p>':'')}
  return h+'</div>';
}
function eventDetail(e){
  var back='<p style="margin:0 0 10px"><a href="#events" data-go="events" style="color:var(--head-ink);font-weight:600;cursor:pointer">&larr; All events</a></p>';
  if(!e.upcoming){
    var r=evRoster(e),A=r.filter(function(x){return x.st==='Attended'}),N=r.filter(function(x){return x.st==='No-show'}),f=S.rs,shown=r.filter(function(x){return f==='All'||x.st===f}),byI={};
    A.forEach(function(x){var k=x.m.industry||'Unknown';byI[k]=(byI[k]||0)+1});
    var body=shown.map(function(x){var m=x.m;return '<tr><td class="ro">'+chip(m.id)+'</td><td class="ro">'+esc(m.company)+'</td><td class="ro">'+esc(m.city)+'</td><td class="ro">'+indDot(m.industry)+esc(m.industry)+'</td><td class="ro">'+esc(ticketOf(m,e))+'</td><td class="ro"><span class="pill '+(x.st==='Attended'?'good':'crit')+'">'+x.st+'</span></td></tr>'}).join('')||'<tr><td class="ro" colspan="6">Nobody here.</td></tr>';
    return back+'<div class="top"><div><h1>'+esc(e.label)+'</h1><p>'+evWhen(e)+'</p></div>'+xbar('event',e.id)+'</div>'+
     '<div class="kpis"><div class="kpi"><div class="l">Registered</div><div class="v num">'+r.length+'</div></div><div class="kpi"><div class="l">Attended</div><div class="v num">'+A.length+'</div></div><div class="kpi"><div class="l">No-show</div><div class="v num">'+N.length+'</div></div><div class="kpi"><div class="l">Show rate</div><div class="v num">'+Math.round(100*A.length/Math.max(1,r.length))+'%</div></div></div>'+
     '<div class="card"><div class="tools"><div class="tabs sm">'+[['All','All registered ('+r.length+')'],['Attended','Attended ('+A.length+')'],['No-show','No-show ('+N.length+')']].map(function(t){return '<button data-act="rs" data-v="'+t[0]+'" aria-pressed="'+(f===t[0])+'">'+t[1]+'</button>'}).join('')+'</div></div>'+
     '<p class="sub" style="margin:0 0 10px">Attended by industry: '+Object.keys(byI).sort(function(x,y){return byI[y]-byI[x]}).map(function(i){return indDot(i)+esc(i)+' '+byI[i]}).join(' &nbsp; ')+'</p>'+
     '<div class="sheet" style="max-height:none"><table><thead><tr><th>Guest</th><th>Company</th><th>City</th><th>Industry</th><th>Ticket</th><th>Status</th></tr></thead><tbody>'+body+'</tbody></table></div></div>';
  }
  syncSeats(e);
  var top=back+'<div class="top"><div><h1>'+esc(e.label)+'</h1><p>'+evWhen(e)+' · '+e.guests.length+' registered · '+tableCount(e)+' table'+(tableCount(e)>1?'s':'')+' of up to 6</p></div>'+xbar('event',e.id)+'</div>'+
   '<div class="tools"><div class="tabs sm">'+[['guests','Guests'],['seating','Seating']].map(function(t){return '<button data-etab="'+t[0]+'" aria-pressed="'+(S.etab===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>'+
   '<label class="sub" style="display:flex;gap:8px;align-items:center">Industry focus '+sel(['All'].concat(INDUSTRY),e.industry,'id="evind"',false)+'</label></div>';
  return top+(S.etab==='guests'?guestsTab(e):seatingTab(e));
}
function guestsTab(e){
  var cand=M.filter(function(m){return e.guests.indexOf(m.id)<0&&(m.first||m.last)}).sort(function(a,b){return a.first.localeCompare(b.first)}).map(function(m){return [m.id,fullName(m)]});
  var rows=e.guests.map(function(id){var m=byId[id];return '<div class="row"><div class="t"><b>'+chip(id)+'</b><span class="sub">'+esc([m.company,m.industry].filter(Boolean).join(' · '))+'</span></div><span class="btns"><span class="pill mute">'+esc(e.tick[id]||'Returning attendee')+'</span><button class="btn sm ghost" data-act="rmguest" data-id="'+id+'">Remove</button></span></div>'}).join('');
  return '<div class="card"><p class="lead">Registrations arrive from Luma on their own. You can also add someone by hand.</p><div class="tools">'+sel(cand,'','id="gadd" aria-label="Add a guest"','Add a guest')+'<button class="btn sm" data-act="gadd">Add</button><button class="btn sm ghost" data-act="gsample">Add 21 sample guests (demo)</button><button class="btn sm ghost" data-act="gconflict">Demo: add enough guests from one industry to force flags</button></div>'+(rows||'<p class="sub">No one has registered yet.</p>')+'</div>';
}
function flagChips(e,ids){
  var f=tableFlags(e,ids),lines=[];
  var nm2=function(p){return esc(nm(p[0]))+' and '+esc(nm(p[1]))};
  f.avoid.forEach(function(p){lines.push(['Do not seat',nm2(p)+(owner()&&p[2]&&p[2]!=='Flagged'?' ('+esc(p[2])+')':'')])});
  f.ind.forEach(function(o){lines.push(['Industry limit',esc(o[0])+': '+o[1].length+' here (limit 2): '+o[1].map(function(x){return esc(nm(x))}).join(', ')])});
  f.sat.forEach(function(p){lines.push(['Sat together before',nm2(p)])});
  var good=f.again.map(function(p){return nm2(p)});
  var h='';
  if(lines.length)h+='<div class="flagbox"><div class="fb-h"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h2v18H5zM8 4h11l-2.5 4.5L19 13H8z"/></svg>'+lines.length+' flag'+(lines.length>1?'s':'')+' at this table</div><ul>'+lines.map(function(l){return '<li><b>'+l[0]+':</b> '+l[1]+'</li>'}).join('')+'</ul></div>';
  else h+='<div class="tflags"><span class="fl good">No flags</span></div>';
  if(good.length)h+='<div class="tflags"><span class="fl good">Asked to meet again: '+good.join('; ')+'</span></div>';
  return h;
}
function memCard(e,id){
  var m=byId[id],opts=[['U','Not seated'],['R','Needs review']].concat(tIds(e).map(function(t){return [t,'Table '+t.slice(1)]}));
  return '<div class="mc" draggable="true" data-drag="'+id+'"><b>'+chip(id)+'</b><span>'+indDot(m.industry)+esc([m.company,m.industry].filter(Boolean).join(' · '))+'</span><div class="mv">'+sel(opts,e.seat[id],'data-move="'+id+'" aria-label="Move '+esc(nm(id))+'"',false)+'</div></div>';
}
function seatingTab(e){
  var n=e.guests.length;
  if(!n)return '<div class="card"><p class="sub" style="margin:0">No one has registered yet. Tables are assigned on their own as registrations arrive from Luma.</p></div>';
  var fl=flaggedTables(e),hasR=at(e,'R').length>0,hasU=at(e,'U').length>0||!e.auto;
  var cols=(hasU?[['U','Not seated']]:[]).concat(hasR?[['R','Held for review']]:[]).concat(tIds(e).map(function(t){return [t,'Table '+t.slice(1)]}));
  var industryNote=e.industry==='All'?'No more than 2 guests from one industry at a table.':'This event is for '+esc(e.industry)+', so the industry limit is off.';
  var banner=fl.length?'<div class="bn warn">'+fl.length+' of '+tIds(e).length+' table'+(tIds(e).length>1?'s':'')+' could not be filled without a flag. The closest fit is used, and each flag is shown in a red box in the table heading.</div>':'<div class="bn good">Every table is flag-free: no one is seated with someone she asked not to sit with, no one has sat together before, and no industry is over its limit.</div>';
  var h='<div class="card" style="margin-bottom:14px"><div class="row" style="border:0;padding:0"><div class="t"><b>Seating</b><span class="sub">'+industryNote+' Tables are assigned automatically to avoid every flag. When that is impossible the closest fit is used.</span></div><span class="btns"><label class="chk"><input type="checkbox" data-auto="1"'+(e.auto?' checked':'')+'> Assign automatically</label><button class="btn ghost sm" data-act="recommend">Re-run</button><button class="btn ghost sm" data-act="clearseat">Clear</button></span></div></div>'+banner+'<div class="board">';
  cols.forEach(function(c){
    var ids=at(e,c[0]),isT=/^T/.test(c[0]),body='',fg=isT&&(function(){var f=tableFlags(e,ids);return f.avoid.length||f.ind.length||f.sat.length})();
    if(c[0]==='R'){
      conflictsIn(e,ids).forEach(function(p){body+='<div class="pair"><div><b>'+esc(nm(p.a))+'</b> and <b>'+esc(nm(p.b))+'</b></div><div class="sub">Do not seat together'+(p.f.avoid!=='Flagged'?' ('+esc(p.f.avoid)+')':'')+'</div><div class="btns"><button class="btn sm ghost" data-act="allow" data-a="'+p.a+'" data-b="'+p.b+'">Allow together</button></div></div>'});
    }
    body+=ids.map(function(id){return memCard(e,id)}).join('');
    h+='<div class="col'+(c[0]==='R'?' review':'')+(fg?' flagged':'')+'" data-drop="'+c[0]+'"><header><b>'+c[1]+'</b><span class="sub">'+ids.length+(isT?' seated':'')+'</span>'+(isT?flagChips(e,ids):'')+(c[0]==='R'?'<div class="sub" style="margin-top:4px">Held by hand</div>':'')+'</header><div class="cards">'+(body||'<span class="sub">Empty</span>')+'</div></div>';
  });
  return h+'</div>';
}

/* ----- email ----- */
var TPL={};TPL0.forEach(function(t){TPL[t.key]=t});var SVQ=SVQ0;SVQ.first.status='Draft';SVQ.repeat.status='Draft';
var tplOpts=function(f){return Object.keys(TPL).filter(function(k){return f(TPL[k])}).map(function(k){return [k,TPL[k].cat+': '+TPL[k].n]})};
var tplMap=function(f){var o={};Object.keys(TPL).filter(function(k){return f(TPL[k])}).forEach(function(k){o[k]={n:TPL[k].cat+': '+TPL[k].n,sub:TPL[k].sub,body:TPL[k].body}});return o};
function audience(){
  var a=S.mail.aud,list=M.filter(function(m){
    if(a==='all')return true;if(a==='attany')return m.att.some(Boolean);if(a==='never')return !m.att.some(Boolean);
    var p=a.split(':'),e=evById[p[1]];if(p[0]==='reg')return e.guests.indexOf(m.id)>=0;if(p[0]==='att')return !!m.att[e.idx];return true;
  }).filter(function(m){return (S.mail.city==='All'||m.city===S.mail.city)&&(S.mail.industry==='All'||m.industry===S.mail.industry)&&(S.mail.status==='All'||m.status===S.mail.status)});
  var ok=list.filter(function(m){return m.email&&!m.opt});
  return {all:list,ok:ok,noEmail:list.filter(function(m){return !m.email}).length,opt:list.filter(function(m){return m.email&&m.opt}).length};
}
function fsize(n){return n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB'}
function addFiles(fl){for(var i=0;i<fl.length;i++)S.files.push({name:fl[i].name,size:fl[i].size});if(fl.length)toast(fl.length+' file'+(fl.length>1?'s':'')+' attached. Demo only, the files are not uploaded.');render()}
V.email=function(){
  var tabs=[['compose','Compose'],['log','Sent emails'],['tpl','Templates']];
  return '<div class="top"><div><h1>Email</h1><p>From Women Who Lead &lt;donotreply@womenwholead.info&gt;. Replies go to Jamie.</p></div><span class="pill">'+(LIMIT-S.sentToday)+' sends left today</span></div>'+
   '<div class="tabs sm" style="margin-bottom:14px">'+tabs.map(function(t){return '<button data-mt="'+t[0]+'" aria-pressed="'+(S.mt===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>'+
   (S.mt==='log'?logPane():S.mt==='tpl'?tplPane():composePane());
};
function evFor(){var a=S.mail.aud.split(':');return a[0]==='reg'?evById[a[1]]:NEXT}
function composePane(){
  var m=S.mail,a=audience(),first=a.ok[0],t=TPL[m.tpl];
  if(!m.touched){m.sub=t.sub;m.body=t.body}
  var audOpts=EV.filter(function(e){return e.upcoming}).map(function(e){return ['reg:'+e.id,'Registered for '+e.label]}).concat([['all','Everyone'],['attany','Attended any event'],['never','Never attended']]).concat(EV.filter(function(e){return !e.upcoming}).map(function(e){return ['att:'+e.id,'Attended '+e.label]}));
  var focus=(m.aud==='reg:u1'&&NEXT.industry!=='All'&&m.industry==='All')?'<div class="note warn" style="margin-bottom:10px">This event is for '+esc(NEXT.industry)+'. <a data-act="useind" style="cursor:pointer;text-decoration:underline">Send to '+esc(NEXT.industry)+' only</a></div>':'';
  var files=S.files.map(function(f,i){return '<span class="fchip">'+esc(f.name)+' <small>'+fsize(f.size)+'</small><button data-act="frm" data-i="'+i+'" aria-label="Remove '+esc(f.name)+'">&times;</button></span>'}).join('');
  return '<div class="grid g2"><div class="card"><h2 style="margin-bottom:10px">Who gets it</h2><div class="dlgrid">'+
   '<label>People'+sel(audOpts,m.aud,'data-mf="aud"',false)+'</label><label>Industry'+sel(['All'].concat(INDUSTRY),m.industry,'data-mf="industry"',false)+'</label>'+
   '<label>City'+sel(['All'].concat(CITY),m.city,'data-mf="city"',false)+'</label><label>Status'+sel(['All'].concat(STATUS),m.status,'data-mf="status"',false)+'</label></div>'+
   '<p style="margin:12px 0 4px"><b class="num">'+a.ok.length+'</b> will receive it'+(a.noEmail||a.opt?' <span class="sub">('+(a.noEmail?a.noEmail+' have no email':'')+(a.noEmail&&a.opt?', ':'')+(a.opt?a.opt+' opted out':'')+')</span>':'')+'</p>'+
   '<p class="sub" style="margin:0">'+a.ok.slice(0,5).map(function(x){return esc(fullName(x))}).join(', ')+(a.ok.length>5?' and '+(a.ok.length-5)+' more':'')+'</p>'+
   '<div class="f" style="margin-top:14px">'+focus+'<label>Start from'+sel(tplOpts(function(t){return t.cat!=='Internal'}),m.tpl,'data-mf="tpl"',false)+'</label><label>Subject<input id="msub" value="'+esc(m.sub)+'"></label><label>Message<textarea id="mbody">'+esc(m.body)+'</textarea></label>'+
   '<div class="fdrop" data-fdrop><b>Attachments</b><span class="sub">Drag photos, videos or documents here, or <span class="fpick" data-act="pickfile">choose files</span></span><input type="file" id="mfile" multiple style="display:none">'+(files?'<div class="fchips">'+files+'</div>':'')+'</div>'+
   '<div class="btns"><button class="btn" data-act="sendbulk"'+(a.ok.length?'':' disabled')+'>Send to '+a.ok.length+'</button></div></div></div>'+
   '<div><div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">Preview'+(first?' for '+esc(first.first):'')+'</h2><div class="prev"><b>'+esc(first?merge(m.sub,first,evFor()):m.sub)+'</b>\n\n'+esc(first?merge(m.body,first,evFor()):m.body)+'</div></div>'+
   '<div class="card"><h2 style="margin-bottom:6px">Sent emails</h2><p class="sub" style="margin:0 0 10px">'+LOG.length+' emails on record, with opens and bounces. To write to one person again, use the Email button on her row.</p><button class="btn sm ghost" data-mt="log">Open the table</button></div></div></div>';
}
var STP={Delivered:'',Opened:'good',Bounced:'crit'};
function logFiltered(){
  var g=S.lg,q=g.q.toLowerCase();
  var rows=LOG.filter(function(r){
    if(g.st!=='All'&&r.st!==g.st)return false;
    if(g.camp!=='All'&&r.camp!==g.camp)return false;
    if(g.from&&r.ts.slice(0,10)<g.from)return false;
    if(g.to&&r.ts.slice(0,10)>g.to)return false;
    if(q&&(r.name+' '+r.email+' '+r.sub+' '+r.aud).toLowerCase().indexOf(q)<0)return false;
    return true});
  rows.sort(function(a,b){var x=a[g.sort],y=b[g.sort];return ((x<y?-1:x>y?1:0)*g.dir)||(b.id-a.id)});
  return rows;
}
function logRows(){
  var g=S.lg,rows=logFiltered(),per=25,pages=Math.max(1,Math.ceil(rows.length/per));if(g.page>=pages)g.page=pages-1;
  var sl=rows.slice(g.page*per,g.page*per+per);
  return {rows:rows,pages:pages,per:per,html:sl.map(function(r){return '<tr><td class="ro">'+esc(fmtTs(r.ts))+'</td><td class="ro">'+(r.mid?'<a class="nm" data-open="'+r.mid+'">'+esc(r.name)+'</a>':esc(r.name))+'</td><td class="ro">'+esc(r.email)+'</td><td class="ro">'+esc(r.sub)+'</td><td class="ro">'+esc(r.aud)+'</td><td class="ro"><span class="pill '+(STP[r.st]||'mute')+'">'+r.st+'</span>'+(r.rs?' <span class="sub">resent '+r.rs+'x</span>':'')+(r.rsOf?' <span class="sub">resend</span>':'')+'</td><td class="ro">'+(r.st==='Bounced'?'':r.opens)+'</td><td class="ro">'+esc((r.files||[]).join(', '))+'</td><td class="c">'+(r.mid?'<button class="btn sm ghost" data-act="lemail" data-id="'+r.id+'">Email</button>':'')+'</td></tr>'}).join('')||'<tr><td class="ro" colspan="9">No emails match.</td></tr>'};
}
function unopenedRows(){return logFiltered().filter(function(r){return r.st==='Delivered'&&!r.rsOf&&!r.rs&&r.mid&&!r.internal})}
function logTools(L){return xbar('sent')+'<button class="btn sm" data-act="resendall">Resend to all unopened ('+unopenedRows().length+')</button><span class="sub">'+L.rows.length+' rows</span>'}
function logPager(L){var g=S.lg,a=L.rows.length?g.page*L.per+1:0,b=Math.min(L.rows.length,(g.page+1)*L.per);return '<span class="sub">Showing '+a+' to '+b+' of '+L.rows.length+'</span><span class="btns"><button class="btn sm ghost" data-act="lprev"'+(g.page?'':' disabled')+'>Previous</button><button class="btn sm ghost" data-act="lnext"'+(g.page<L.pages-1?'':' disabled')+'>Next</button></span>'}
function logPane(){
  var g=S.lg,L=logRows(),tot=LOG.length,bn=LOG.filter(function(r){return r.st==='Bounced'}).length,op=LOG.filter(function(r){return r.st==='Opened'}).length,dl=tot-bn;
  var camps=[];LOG.slice().sort(function(a,b){return a.ts<b.ts?1:-1}).forEach(function(r){if(camps.indexOf(r.camp)<0)camps.push(r.camp)});
  var th=function(k,l){return '<th><a class="sortl" data-act="lsort" data-k="'+k+'">'+l+(g.sort===k?(g.dir>0?' &#9650;':' &#9660;'):'')+'</a></th>'};
  return '<div class="kpis"><div class="kpi"><div class="l">Emails sent</div><div class="v num">'+tot+'</div></div><div class="kpi"><div class="l">Delivered</div><div class="v num">'+dl+'</div></div><div class="kpi"><div class="l">Open rate</div><div class="v num">'+(dl?Math.round(100*op/dl):0)+'%</div></div><div class="kpi"><div class="l">Bounced</div><div class="v num">'+bn+'</div></div></div>'+
   '<div class="card"><div class="tools"><input id="lq" type="search" placeholder="Search name, email, subject" value="'+esc(g.q)+'" aria-label="Search sent emails">'+
   sel([['All','All statuses'],'Delivered','Opened','Bounced'],g.st,'id="lst" aria-label="Status"',false)+sel([['All','All emails']].concat(camps),g.camp,'id="lcamp" aria-label="Email"',false)+
   '<label class="sub dts">From<input type="date" id="lfrom" value="'+esc(g.from)+'"></label><label class="sub dts">To<input type="date" id="lto" value="'+esc(g.to)+'"></label></div>'+
   '<div class="btns" id="lbtns" style="margin:10px 0">'+logTools(L)+'</div>'+
   '<div class="sheet" style="max-height:none"><table><thead><tr>'+th('ts','Sent')+th('name','Recipient')+'<th>Email</th><th>Subject</th><th>Audience</th>'+th('st','Status')+th('opens','Opens')+'<th>Attachments</th><th></th></tr></thead><tbody id="logbody">'+L.html+'</tbody></table></div>'+
   '<div class="pager" id="lpager">'+logPager(L)+'</div>'+
   '<p class="sub" style="margin:10px 0 0">Opens and bounces are simulated in this demo. In the real version they come from Resend. To email one person again, press Email on her row. To nudge everyone who has not opened an email, use Resend to all unopened.</p></div>';
}
function tplPane(){
  var cats=[];Object.keys(TPL).forEach(function(k){if(cats.indexOf(TPL[k].cat)<0)cats.push(TPL[k].cat)});
  var list=Object.keys(TPL).filter(function(k){return S.tf==='All'||TPL[k].cat===S.tf}),ap=Object.keys(TPL).filter(function(k){return TPL[k].status==='Approved'}).length;
  var cards=list.map(function(k){var t=TPL[k];return '<div class="card tpl" data-tk="'+k+'" style="margin-bottom:12px"><div class="row" style="border:0;padding:0"><div class="t"><b>'+esc(t.n)+'</b><span class="sub">'+esc(t.cat)+' \u00b7 '+esc(t.when)+' To: '+esc(t.to)+'</span></div></div>'+
   '<details class="more" style="margin-top:8px"><summary>Subject and message</summary><div class="f" style="margin-top:8px"><label>Subject<input data-tsub="'+k+'" value="'+esc(t.sub)+'"></label><label>Message<textarea data-tbody="'+k+'" style="min-height:190px">'+esc(t.body)+'</textarea></label></div><p class="sub" style="margin:6px 0">Merge fields in curly braces fill in on their own.</p><div class="btns">'+(t.cat==='Internal'?'':'<button class="btn sm ghost" data-act="tpluse" data-k="'+k+'">Use in a new email</button>')+'</div></details></div>'}).join('');
  return '<div class="card" style="margin-bottom:14px"><div class="tools" style="margin-bottom:6px">'+sel([['All','All emails']].concat(cats),S.tf,'id="tfc" aria-label="Category"',false)+xbar('templates')+'</div><p class="sub" style="margin:0">'+Object.keys(TPL).length+' emails Women Who Lead can send. Nothing goes out until someone presses Send.</p></div>'+cards;
}
function resendRow(r){
  var m=r.mid?byId[r.mid]:null,addr=m?m.email:r.email;
  if(!addr)return 'noemail';
  if(r.st==='Bounced'&&addr===r.email)return 'same';
  logOne({name:r.name,email:addr,mid:r.mid},r.sub,r.aud,r.files,{rsOf:r.id,camp:r.camp});
  r.rs=(r.rs||0)+1;return 'ok';
}

/* ----- surveys ----- */
var SURV=[],survN=0;
var CMS=['Exceeded','Met','Neutral','Disappointed'],CMC={Exceeded:'#2F7D5B',Met:'#86BFA2',Neutral:'#CFC8C6',Disappointed:'#B3412F'};
(function(){
  var COMM=['Loved the table conversation.','Great mix of women. I left with two new contacts.','The room was a little loud.','Would love more time to mingle before we sit down.','Wonderful hosts, and the food was excellent.','A smaller group next time would be nice.','Really valuable. Please keep doing these.','Parking was hard, otherwise perfect.'];
  var W={e1:[.45,.4,.1,.05],e2:[.2,.45,.2,.15],e3:[.3,.45,.15,.1],e4:[.33,.42,.17,.08],e5:[.4,.4,.14,.06],e6:[.35,.42,.15,.08]};
  var HEARD=SVQ.first.qs[0].opts;
  function pick(R,w){var r=R(),a=0;for(var i=0;i<w.length;i++){a+=w[i];if(r<a)return i}return w.length-1}
  function mk(R,m,e){var first=!priorAtt(m,e),r={id:++survN,ts:evKey(e)+'-28',who:m.id,ev:e.id,kind:first?'first':'repeat',avoid:[],again:[],comment:R()<.35?COMM[Math.floor(R()*COMM.length)]:''};
    if(first){r.heard=HEARD[pick(R,[.3,.25,.15,.1,.1,.1])];r.welcome=3+pick(R,[.15,.4,.45]);r.likely=['Definitely','Probably','Not sure','Unlikely'][pick(R,[.42,.38,.15,.05])]}
    else{r.cmp=CMS[pick(R,W[e.id])];r.convo=3+pick(R,[.15,.4,.45]);r.mix=['Too similar','Just right','Too different'][pick(R,[.15,.7,.15])]}
    SURV.push(r);return r}
  EV0.forEach(function(e){var R=rng(4100+e.idx);attendees(e).forEach(function(m){if(R()<.62)mk(R,m,e)})});
  [['avoid',FL0.avoid],['again',FL0.again]].forEach(function(g){g[1].forEach(function(f){var a=byId[f.a],b=byId[f.b];if(!a||!b)return;for(var k=EV0.length-1;k>=0;k--){if(a.att[k]&&b.att[k]){var e=EV0[k],r=SURV.filter(function(x){return x.who===a.id&&x.ev===e.id})[0]||mk(rng(99+k),a,e);r[g[0]].push(b.id);if(g[0]==='avoid')r.avoidWhy=['Different working styles at the table.','Felt dismissed when I shared an idea.','','Strong personality clash.'][r.id%4];break}}})});
})();
function stars(n){var o='';for(var i=1;i<=5;i++)o+=i<=Math.round(n)?'\u2605':'\u2606';return o}
function cmpBar(c,thin){var n=CMS.reduce(function(a,k){return a+(c[k]||0)},0);if(!n)return '<span class="sub">No responses yet</span>';
  return '<div class="seg4'+(thin?' thin':'')+'" role="img" aria-label="'+CMS.map(function(k){return k+' '+(c[k]||0)}).join(', ')+'">'+CMS.map(function(k){return c[k]?'<i style="width:'+(100*c[k]/n)+'%;background:'+CMC[k]+'" title="'+k+': '+c[k]+'">'+(thin?'':c[k])+'</i>':''}).join('')+'</div>'}
function cmpCount(l){var c={};l.forEach(function(r){if(r.cmp)c[r.cmp]=(c[r.cmp]||0)+1});return c}
function cmpAvg(c){var n=CMS.reduce(function(a,k){return a+(c[k]||0)},0);return n?(3*(c.Exceeded||0)+2*(c.Met||0)+(c.Neutral||0))/n:0}
function cmpWord(a){return a>=2.5?'Exceeded':a>=1.5?'Met':a>=.75?'Neutral':'Disappointed'}
function fm(){var f=S.su.form;f.avoid=f.avoid||[];f.again=f.again||[];return f}
function lockIc(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5A3B37" stroke-width="2" stroke-linecap="round" style="flex:none;margin-top:2px"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'}
function msel(opts,k){var f=fm(),n=f[k].length;return '<details class="msel"'+(S.su.open===k?' open':'')+'><summary>'+(n?n+' selected. Tick more or untick to change.':'Choose one or more names')+'</summary><div class="mlist">'+opts.map(function(o){return '<label><input type="checkbox" data-ms="'+k+'" value="'+o[0]+'"'+(f[k].indexOf(o[0])>=0?' checked':'')+'> '+esc(o[1])+'</label>'}).join('')+'</div></details>'}
function svForm(ev){
  var s=S.su,who=s.who&&byId[s.who];
  if(!who)return '<p class="sub" style="margin:12px 0 0">Choose a guest above to see the survey exactly as she would.</p>';
  var kind=priorAtt(who,ev)?'repeat':'first',Q=SVQ[kind],f=fm();
  var others=attendees(ev).filter(function(g){return g.id!==who.id}).sort(function(a,b){return (a.last||'').localeCompare(b.last||'')}).map(function(g){return [g.id,fullName(g)]});
  var h='<div class="svform"><span class="pill">'+esc(Q.title)+'</span><p style="margin:8px 0 2px"><b>Thank you for joining us at '+esc(ev.label)+', '+esc(who.first)+'</b></p><p class="sub" style="margin:0">'+esc(Q.intro)+'</p>';
  Q.qs.forEach(function(q,i){
    var k=q.k,body='';
    if(q.kind==='pick')body=sel(q.opts,f[k]||'','data-sf="'+k+'" aria-label="'+esc(q.t)+'"','Choose');
    else if(q.kind==='scale')body='<div class="scale">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-act="sc" data-k="'+k+'" data-v="'+n+'" aria-pressed="'+(f[k]===n)+'">'+n+'</button>'}).join('')+'</div><span class="sub">1 = '+esc(q.lo)+' \u00b7 5 = '+esc(q.hi)+'</span>';
    else if(q.kind==='cmp')body='<div class="opt4">'+q.opts.map(function(o){return '<button type="button" data-act="cmp" data-v="'+o[0]+'" aria-pressed="'+(f.cmp===o[0])+'"><i style="background:'+CMC[o[0]]+'"></i>'+esc(o[1])+'</button>'}).join('')+'</div>';
    else if(q.kind==='people')body=(q.note?'<div class="conf">'+lockIc()+'<span>'+esc(q.note)+'</span></div>':'')+msel(others,k)+'<div class="fchips">'+f[k].map(function(id,j){return '<span class="fchip">'+esc(nm(id))+'<button data-act="svrm" data-k="'+k+'" data-i="'+j+'" aria-label="Remove">&times;</button></span>'}).join('')+'</div>';
    else body='<textarea data-sf="'+k+'" style="min-height:70px" aria-label="'+esc(q.t)+'">'+esc(f[k]||'')+'</textarea>';
    if(q.why&&f[k].length)body+='<label class="sub" style="display:block;margin-top:8px">'+esc(q.why)+'<textarea data-sf="avoidwhy" style="min-height:56px;margin-top:4px" aria-label="Why">'+esc(f.avoidwhy||'')+'</textarea></label>';
    h+='<div class="q"><b>'+(i+1)+'. '+esc(q.t)+'</b>'+body+'</div>';
  });
  return h+'<div class="btns" style="margin-top:16px"><button class="btn" data-act="svsubmit">Submit answers</button></div></div>';
}
V.surveys=function(){
  var s=S.su;if(!s.ev)s.ev=EV0[EV0.length-1].id;
  var ev=evById[s.ev],past=EV.filter(function(e){return !e.upcoming}).map(function(e){return [e.id,e.label]}),all=SURV.filter(function(r){return r.ev===s.ev}),F=all.filter(function(r){return r.kind==='first'}),R=all.filter(function(r){return r.kind==='repeat'});
  var att=attendees(ev),nF=att.filter(function(m){return !priorAtt(m,ev)}).length,nR=att.length-nF;
  var shown=all.filter(function(r){return s.f==='All'||r.kind===s.f}).sort(function(a,b){return a.ts<b.ts?1:a.ts>b.ts?-1:b.id-a.id});
  var c=cmpCount(R),avg=cmpAvg(c),net=R.length?Math.round(100*((c.Exceeded||0)-(c.Disappointed||0))/R.length):0;
  var avgW=F.length?F.reduce(function(a,r){return a+r.welcome},0)/F.length:0,likely={},heard={};F.forEach(function(r){likely[r.likely]=(likely[r.likely]||0)+1;heard[r.heard]=(heard[r.heard]||0)+1});
  var trend=EV0.map(function(e){var l=SURV.filter(function(r){return r.ev===e.id&&r.kind==='repeat'});return l.length?'<div class="trend"><span>'+esc(e.label)+'</span>'+cmpBar(cmpCount(l),true)+'<span class="sub">'+l.length+'</span></div>':''}).join('');
  var lk=['Definitely','Probably','Not sure','Unlikely'].map(function(k){return '<div class="trend" style="grid-template-columns:110px 1fr 30px"><span>'+k+'</span><span><i class="bar" style="width:'+Math.round(100*(likely[k]||0)/Math.max(1,F.length))+'%"></i></span><span class="sub">'+(likely[k]||0)+'</span></div>'}).join('');
  var rows=shown.map(function(r){var m=byId[r.who];return '<tr><td class="ro">'+esc(r.ts)+'</td><td class="ro">'+chip(r.who)+'</td><td class="ro"><span class="pill'+(r.kind==='first'?'':' mute')+'">'+(r.kind==='first'?'First-time':'Returning')+'</span></td><td class="ro">'+(r.cmp?'<span class="pill" style="background:'+CMC[r.cmp]+';color:'+(r.cmp==='Neutral'?'#4A4350':'#fff')+'">'+r.cmp+'</span>':'')+'</td><td class="ro">'+(r.kind==='first'?stars(r.welcome)+' welcome':stars(r.convo)+' table')+'</td><td class="ro">'+esc(r.kind==='first'?r.likely+' to return':r.mix)+'</td><td class="ro">'+(r.avoid.length?'<span class="pill crit">'+r.avoid.map(function(id){return esc(nm(id))}).join(', ')+'</span>':'')+'</td><td class="ro" style="white-space:normal;min-width:170px">'+esc(r.avoidWhy||'')+'</td><td class="ro">'+(r.again.map(function(id){return chip(id)}).join(' ')||'')+'</td><td class="ro" style="white-space:normal;min-width:200px">'+esc(r.comment)+'</td></tr>'}).join('')||'<tr><td class="ro" colspan="10">No answers yet.</td></tr>';
  var sendN=att.filter(function(m){return m.email&&!m.opt}).length;
  return '<div class="top"><div><h1>Surveys</h1><p>Two short surveys go out the morning after every dinner: one for first-time guests and one for returning guests.</p></div>'+xbar('surveys')+'</div>'+
   '<div class="tools"><label class="sub" style="display:flex;gap:8px;align-items:center">Dinner'+sel(past,s.ev,'id="suev"',false)+'</label><div class="tabs sm">'+[['All','Everyone'],['first','First-time'],['repeat','Returning']].map(function(t){return '<button data-act="suf" data-v="'+t[0]+'" aria-pressed="'+(s.f===t[0])+'">'+t[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="kpis"><div class="kpi"><div class="l">Responses</div><div class="v num">'+all.length+' <span class="sub">of '+att.length+'</span></div></div><div class="kpi"><div class="l">First-time guests</div><div class="v num">'+F.length+' <span class="sub">of '+nF+'</span></div></div><div class="kpi"><div class="l">Returning guests</div><div class="v num">'+R.length+' <span class="sub">of '+nR+'</span></div></div><div class="kpi"><div class="l">Net vs earlier dinners</div><div class="v num">'+(R.length?(net>0?'+':'')+net:'\u2013')+'</div><div class="s">Exceeded minus disappointed</div></div></div>'+
   '<div class="grid g2" style="margin-bottom:16px"><div class="card"><h2 style="margin-bottom:2px">Returning guests: compared with earlier dinners</h2><p class="lead" style="margin-bottom:10px">Did '+esc(ev.label)+' exceed, meet, feel neutral next to, or disappoint compared with earlier Women Who Lead events?</p>'+cmpBar(c)+'<div class="legend">'+CMS.map(function(k){return '<span style="--c:'+CMC[k]+'">'+k+' '+(c[k]||0)+'</span>'}).join('')+'</div>'+
   (R.length?'<div class="avgm" style="margin-top:16px"><div class="sub" style="margin-bottom:10px">Average across '+R.length+' returning guests: <b style="color:var(--ink)">'+cmpWord(avg)+'</b></div><div class="avgbar"><i style="left:'+Math.round(avg/3*100)+'%"></i></div><div class="avglab"><span>Disappointed</span><span>Neutral</span><span>Met</span><span>Exceeded</span></div></div>':'')+
   '<div class="sec" style="margin-top:16px">Dinner by dinner</div>'+trend+'</div>'+
   '<div class="card"><h2 style="margin-bottom:2px">First-time guests</h2><p class="lead" style="margin-bottom:10px">How the evening felt to someone who had never been.</p>'+(F.length?'<div style="display:flex;align-items:baseline;gap:10px"><span class="stars">'+stars(avgW)+'</span><b class="num">'+avgW.toFixed(1)+'</b><span class="sub">how welcome they felt, out of 5</span></div><div class="sec" style="margin-top:14px">Likely to join us again</div>'+lk+'<div class="sec" style="margin-top:14px">How they heard about us</div><p class="sub" style="margin:4px 0">'+Object.keys(heard).sort(function(a,b){return heard[b]-heard[a]}).map(function(k){return esc(k)+' '+heard[k]}).join(' \u00b7 ')+'</p>':'<p class="sub">No first-time responses for this dinner.</p>')+'</div></div>'+
   '<div class="card"><h2 style="margin-bottom:8px">Responses</h2><div class="sheet" style="max-height:none"><table><thead><tr><th>Date</th><th>Guest</th><th>Type</th><th>Compared with earlier</th><th>Rating</th><th>Mix or return</th><th>Prefers not to sit with (confidential)</th><th>Why (confidential)</th><th>Would sit with again</th><th>Comment</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="sub" style="margin:10px 0 0">Seating answers are confidential. Only the admin team sees this table. Each answer is added to the member profile under Flags, and the seating follows it. Guests never see each other\'s answers.</p></div>'+
   '<div class="card" style="margin-top:16px"><h2 style="margin-bottom:4px">What guests see</h2><p class="lead">Each survey is its own page, separate from this admin. Press Send the survey to all and every guest gets her own email, with her first name and her own private link. First-time guests get the first-time survey and returning guests get the returning one.</p><div class="btns"><a class="btn" data-nav="survey/first" href="#survey/first">Open the first-time survey</a><a class="btn" data-nav="survey/returning" href="#survey/returning">Open the returning survey</a><button class="btn ghost" data-act="svsend">Send the survey to all '+sendN+' guests</button></div></div>';
};

V.survey=function(){
  var kind=S.sv==='returning'?'repeat':'first',Q=SVQ[kind],ev=EV.filter(function(e){return !e.upcoming}).slice(-1)[0];S.su.ev=ev.id;
  var pool=attendees(ev).filter(function(g){return !!priorAtt(g,ev)===(kind==='repeat')}).sort(function(a,b){return (a.last||'').localeCompare(b.last||'')}).map(function(g){return [g.id,fullName(g)]});
  if(S.su.who&&!pool.some(function(x){return x[0]===S.su.who}))S.su.who='';
  var h='<div class="mpay" style="max-width:600px"><div class="mp-head"><img alt="" src="'+LOGO()+'"><div><b>Women Who Lead</b><span>'+(kind==='repeat'?'Returning guest survey':'First-time guest survey')+'</span></div></div><div class="card mp-card">';
  if(S.su.done){var d=byId[S.su.done];h+='<div style="text-align:center;padding:8px 0"><div class="okc">&#10003;</div><h1 style="font-size:24px;margin:10px 0 6px">Thank you'+(d?', '+esc(d.first):'')+'</h1><p class="lead" style="margin:0 auto 12px">Your answers are in. Anything you said about seating stays confidential, and we will use it when we plan the next dinner.</p></div><div class="btns" style="justify-content:center"><button class="btn ghost" data-act="svagain">Start over</button></div>'}
  else{
    h+='<details class="more" open style="margin:0 0 6px"><summary>Demo: who is answering</summary><div class="dlgrid" style="margin-top:8px"><label>In the live version a private link in your email tells us who you are'+sel(pool,S.su.who,'id="suwho"','Choose a guest')+'</label></div></details>';
    h+=S.su.who?svForm(ev):'<p class="sub" style="margin:12px 0 0">Choose a guest above to see the survey.</p>';
  }
  return h+'</div></div>';
};
V.join=function(){
  var j=S.jn=S.jn||{id:'',f:{},done:'',err:''};
  var h='<div class="mpay" style="max-width:600px"><div class="mp-head"><img alt="" src="'+LOGO()+'"><div><b>Women Who Lead</b><span>New First-Time Registration</span></div></div><div class="card mp-card">';
  if(j.done){var d=P.filter(function(p){return p.id===j.done})[0];return h+'<div style="text-align:center;padding:8px 0"><div class="okc">&#10003;</div><h1 style="font-size:24px;margin:10px 0 6px">Thank you'+(d?', '+esc(d.first):'')+'</h1><p class="lead" style="margin:0 auto 12px">We have your answers and will confirm your registration as soon as we can. You only fill this in once. It carries over to any future events.</p></div><div class="btns" style="justify-content:center"><button class="btn ghost" data-act="jnagain">Start over</button></div></div></div>'}
  j.id='new';var p=j.p=j.p||{id:'new',first:'',last:'',ev:NEXT.id},f=j.f;
  var JCITY=['NYC','Chicago','Denver'],JREF=['Jamie','Angela','Chicago Tech Week','Entrepenista','Friend','Colleague','Friend - YPO','Celeste Victoria','Epic Angels','HBS - Jamie','LinkedIn - Jamie','LinkedIn - Angela','LinkedIn - Other','TAA',"Jamie's vendor",'Jenny Zhu','Mark Henning','Mary Lemmer','Stealth','Jeff Guberman','Samir Goel','YPO member','YPO spouse/parther'],JDIET=['Vegetarian','Vegan','No red meat','No pork','Gluten-free','Dairy-free','Nut allergy','Pescetarian','NONE'],JIND=['Beauty & Fashion','Consumer & Retail','Education','Events/Hospitality','Finance and/or Investing, Wealth Management','Legal','Marketing & Media','Non-profit/Public-sector','Real estate','Professional services','Tech'];
  if(f.first===undefined)f.first=p.first;if(f.last===undefined)f.last=p.last;
  var R=function(l,req){return '<span class="rq">'+l+(req?' <i>*</i>':'')+'</span>'};
  var T=function(k,l,ph,req){return '<label>'+R(l,req)+'<input data-jf="'+k+'" value="'+esc(f[k]||'')+'" placeholder="'+esc(ph||'')+'" ></label>'};
  var Pk=function(k,l,opts,req,other){var o=opts.slice();if(other)o.push('Other');return '<label>'+R(l,req)+sel(o,f[k]||'','data-jf="'+k+'"','Choose')+'</label>'+(other&&f[k]==='Other'?'<label>Other<input data-jf="'+k+'Other" value="'+esc(f[k+'Other']||'')+'" placeholder="Please specify"></label>':'')};
  var DT=function(){var d=f.diet||[];return '<div class="chkgrp">'+R('Dietary restrictions',true)+JDIET.concat(['Other']).map(function(o){return '<label class="chk"><input type="checkbox" data-jd="'+esc(o)+'"'+(d.indexOf(o)>=0?' checked':'')+'> '+esc(o)+'</label>'}).join('')+(d.indexOf('Other')>=0?'<input data-jf="dietOther" value="'+esc(f.dietOther||'')+'" placeholder="Please specify" style="margin-top:6px">':'')+'</div>'};
  h+='<h1 style="font-size:24px;margin:6px 0 4px">Tell us about you</h1><p class="lead">This is the Women Who Lead first-time attendee form. Your answers help us confirm your registration for '+esc(evById[p.ev].name)+'. You only fill this in for your first event.</p><p class="sub" style="margin:0 0 4px"><i style="color:#B3261E;font-style:normal">*</i> Required</p>'+
   '<div class="f" style="margin-top:10px">'+T('first','First name','',true)+T('last','Last name','',true)+'<label>'+R('Email (the one you use on Luma)',true)+'<input type="email" data-jf="email" autocomplete="email" value="'+esc(f.email||'')+'" placeholder="you@company.com"></label>'+T('company','Company name','',true)+T('size','Company size','',true)+T('title','Role/Title','',true)+Pk('city','What city are you based in?',JCITY,true,true)+Pk('ref','Referred by',JREF,true,true)+DT()+Pk('industry','Industry',JIND,true,true)+'</div>'+
   '<div class="tcbox"><b>Terms and conditions: media release</b><p>Women Who Lead photographs and sometimes films its events. By registering, you agree that we may record your image, likeness and voice at this event, and use those recordings to promote Women Who Lead and to report to event partners on the evening.</p><p>This covers our website, social channels, newsletter, video content, and recaps sent to event partners. We do not sell images and we do not pass them to partners for the partners\' own advertising without asking you first.</p><p>You will not be identified by name without your agreement. If you would rather not be photographed, tell us at registration or on the night and we will make sure you are not. If an image of you is already published and you want it taken down, email us and we will remove it.</p><p>This permission does not expire and you are not paid for it.</p></div>'+
   '<div class="f">'+Pk('release','Do you agree to the media release?',['Yes','No'],true)+'</div>'+
   '<div class="tcbox"><b>Terms and conditions: non-solicitation of attendees and members</b><p>One of the things we protect most at Women Who Lead is the spirit of the room. These evenings are about building real community, the kind of relationships that grow into genuine, no-strings support for one another over time. To keep it that way, our gatherings are completely free of soliciting and pitching. Please leave the sales conversations at the door and come ready to connect simply as yourselves.</p><p>Violation of this policy may result in disqualification from attending future events and/or membership eligibility.</p><p>If a professional connection grows naturally out of the friendships you make here, that is wonderful, and we trust you to let it unfold on its own time, outside of our events. Every woman should be able to walk in, relax, and know she will not be on the receiving end of a pitch. Thank you for helping us keep this space what it is meant to be.</p></div>'+
   '<label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" data-jf="terms"'+(f.terms?' checked':'')+'> '+R('I have read and accept these terms.',true)+'</label>'+
   '<div class="f" style="margin-top:12px">'+T('linkedin','LinkedIn profile','linkedin.com/in/yourname',true)+T('insta','Instagram handle','@yourhandle',false)+Pk('news','Would you like to be added to our newsletter and new event announcements?',['Yes','No'],true)+'</div>'+
   (j.err?'<p class="bn warn" style="margin:12px 0 0">'+esc(j.err)+'</p>':'')+'<div class="btns" style="margin-top:16px"><button class="btn" data-act="jnsubmit"'+(j.busy?' disabled':'')+'>'+(j.busy?'Sending...':'Submit')+'</button></div>';
  return h+'</div></div>';
};
function cmWho(){var c=S.cm;if(c.kind==='p')return P.filter(function(x){return x.id===c.id})[0];if(c.kind==='l'){var r=LOG.filter(function(x){return x.id===c.id})[0];return byId[r.mid]}return byId[c.id]}
function composeOpen(kind,id){
  var row=kind==='l'?LOG.filter(function(x){return x.id===id})[0]:null,who=kind==='p'?P.filter(function(x){return x.id===id})[0]:kind==='l'?byId[row.mid]:byId[id];if(!who)return;
  S.cm={kind:kind,id:id};
  var tpls=kind==='p'?(who.ticket==='First time attendee'?tplMap(function(t){return ['welcome_first','registered','note'].indexOf(t.key)>=0}):tplMap(function(t){return ['find_email','registered','note'].indexOf(t.key)>=0})):tplMap(function(t){return t.cat!=='Internal'});
  if(kind==='l'){var o={};o.resend={n:'Resend: '+row.sub,sub:row.sub,body:'Hi {first_name},\n\nIn case it got buried, here is our earlier note again: "'+row.sub+'".\n\nReply here if you have any questions.\n\nWarmly,\nJamie'};Object.keys(tpls).forEach(function(k){o[k]=tpls[k]});tpls=o}
  S.cm.t=tpls;
  var to=kind==='p'?esc(who.first+' '+who.last+' · '+who.email):'<select id="cmto"><option>'+esc(fullName(who))+' · '+esc(who.email)+'</option></select>',first=Object.keys(tpls)[0];
  $('#modal').innerHTML='<div class="mhead"><h3 id="mtitle">New email to '+esc(who.first)+'</h3><button class="x" data-act="mclose" aria-label="Close">&times;</button></div>'+
   '<div class="f"><label>From<input value="Women Who Lead <donotreply@womenwholead.info>" readonly></label>'+(kind==='p'?'<label>To<input value="'+to+'" readonly></label>':'<label>To'+to+'</label>')+
   '<label>Reply to<input value="jamie@jforcellc.com" readonly></label>'+
   '<label>Start from'+sel(Object.keys(tpls).map(function(k){return [k,tpls[k].n]}),first,'id="cmtpl"',false)+'</label>'+
   '<label>Subject<input id="cmsub"></label><label>Message<textarea id="cmbody"></textarea></label>'+
   '<div class="sub">Edit anything above. Nothing is delivered in this demo.</div><div class="btns"><button class="btn" data-act="msend">Send to '+esc(who.first)+'</button><button class="btn ghost" data-act="mclose">Cancel</button></div></div>';
  composeFill(first);
  $('#modal').className='modal open';$('#mscrim').className='mscrim open';
}
function composeFill(k){var who=cmWho(),t=S.cm.t[k];$('#cmsub').value=merge(t.sub,who);$('#cmbody').value=merge(t.body,who);setTimeout(function(){var b=$('#cmbody'),i=b.value.indexOf('\n\n\n');if(i>=0){b.focus();b.setSelectionRange(i+2,i+2)}},20)}
function closeModal(){$('#modal').className='modal';$('#mscrim').className='mscrim'}

/* ----- exports: Download CSV and Email to me ----- */
var XP={};
function xbar(k,a,label){return '<span class="xbar"><button class="btn sm" data-act="xdl" data-x="'+k+'" data-xa="'+esc(a==null?'':a)+'">'+(label||'Download CSV')+'</button><button class="btn ghost sm" data-act="xem" data-x="'+k+'" data-xa="'+esc(a==null?'':a)+'">Email to me</button></span>'}
function emailMe(k,a){
  var x=XP[k](a),n=x.rows.length-1;S.xm={name:x.name,n:n};
  $('#modal').innerHTML='<div class="mhead"><h3 id="mtitle">Email this CSV to yourself</h3><button class="x" data-act="mclose" aria-label="Close">&times;</button></div><div class="f"><label>From<input value="Women Who Lead <donotreply@womenwholead.info>" readonly></label><label>To<input id="xto" type="email" value="'+esc(S.me)+'"></label><label>Subject<input id="xsub" value="'+esc('Your export: '+x.name)+'"></label><div class="fdrop" style="cursor:default"><b>Attachment</b><div class="fchips"><span class="fchip">'+esc(x.name)+' <small>'+n+' rows</small></span></div></div><div class="sub">The same rows you were looking at, as a CSV. Demo only, nothing is delivered.</div><div class="btns"><button class="btn" data-act="xsend">Send to me</button><button class="btn ghost" data-act="mclose">Cancel</button></div></div>';
  $('#modal').className='modal open';$('#mscrim').className='mscrim open';
}
/* ----- dues follow-up (side panel) ----- */
var DT={Pending:'dues_pending',Failed:'dues_failed',Overdue:'dues_overdue'};
function duesX(k){return k==='dues_overdue'?{due_date:'November 30, 2026'}:k==='dues_final'?{due_date:'December 31, 2026'}:{}}
function renderDues(){
  var m=byId[S.dues.id],st=payStatus(m),opts=['dues_pending','dues_failed','dues_overdue','dues_final','dues_invoice'].map(function(k){return [k,TPL[k].n]});
  $('#drawer').innerHTML='<button class="x" data-act="close" aria-label="Close">&times;</button><h3>Follow up on dues</h3><p class="sub" style="margin:2px 0 14px">'+esc(fullName(m))+' \u00b7 <span class="pill '+PC[st]+'">'+st+'</span> \u00b7 '+money(DUES)+' for 2026</p>'+
   '<div class="f"><label>From<input value="Women Who Lead <donotreply@womenwholead.info>" readonly></label><label>To<input value="'+esc(fullName(m)+' <'+m.email+'>')+'" readonly></label><label>Reply to<input value="jamie@jforcellc.com" readonly></label>'+
   '<label>Template'+sel(opts,S.dues.tk,'id="dmtpl"',false)+'</label><label>Subject<input id="dmsub"></label><label>Message<textarea id="dmbody" style="min-height:230px"></textarea></label></div>'+
   '<p class="sub" style="margin:8px 0">These are the dues follow-up templates. Edit anything above. Nothing is delivered in this demo.</p><div class="btns"><button class="btn" data-act="dsend">Send to '+esc(m.first||'her')+'</button><button class="btn ghost" data-act="close">Cancel</button></div>';
  duesFill(S.dues.tk);
}
function duesFill(k){var m=byId[S.dues.id],t=TPL[k];S.dues.tk=k;$('#dmsub').value=merge(t.sub,m,NEXT,duesX(k));$('#dmbody').value=merge(t.body,m,NEXT,duesX(k))}
function openDues(id){var m=byId[id];S.dues={id:id,tk:DT[payStatus(m)]||'dues_pending'};renderDues();$('#drawer').scrollTop=0;$('#drawer').className='drawer open';$('#scrim').className='scrim open'}

/* ----- payments ----- */
function duesRows(){
  var g=S.pf,q=(g.q||'').toLowerCase(),ord={Failed:0,Overdue:1,Pending:2,Paid:3};
  return M.filter(function(m){return m.first||m.last}).map(function(m){return {m:m,st:payStatus(m),p:duesRec(m)||{}}}).filter(function(r){return (g.st==='All'||r.st===g.st)&&(!q||(fullName(r.m)+' '+r.m.company+' '+r.m.email).toLowerCase().indexOf(q)>=0)}).sort(function(a,b){return ord[a.st]-ord[b.st]||(a.m.last||'').localeCompare(b.m.last||'')});
}
function duesRowHtml(r){var m=r.m,p=r.p;
  return '<tr><td class="ro">'+chip(m.id)+'</td><td class="ro">'+esc(m.since.slice(0,4))+'</td><td class="ro">'+money(DUES)+'</td><td class="ro"><span class="pill '+PC[r.st]+'">'+r.st+'</span></td><td class="ro">'+(r.st==='Overdue'?'Due '+fmtD(p.date||'2026-11-30'):esc(p.date||''))+'</td><td class="ro">'+(r.st==='Paid'?esc(p.via):r.st==='Pending'?'Waiting on Stripe':r.st==='Failed'?'Failed in Stripe':'Nothing received')+'</td><td class="ro">'+(p.fu?esc(fmtD(p.fu)):'')+'</td><td class="c">'+(r.st==='Paid'?'':(m.email&&!m.opt?'<button class="btn sm" data-act="dues" data-id="'+m.id+'">Email follow-up</button>':'<span class="sub">'+(m.opt?'Opted out':'No email')+'</span>'))+'</td></tr>'}
V.payments=function(){
  var all=M.filter(function(m){return m.first||m.last}).map(function(m){return payStatus(m)}),sum=function(st){return all.filter(function(x){return x===st}).length*DUES},cnt=function(st){return all.filter(function(x){return x===st}).length};
  var byVia={};M.forEach(function(m){var p=duesRec(m);if(p&&p.st==='Paid')byVia[p.via]=(byVia[p.via]||0)+p.amt});
  var rows=duesRows();
  return '<div class="top"><div><h1>Dues and payments</h1><p>2026 dues of '+money(DUES)+' per member. Cards run through Stripe and land here on their own. ACH, wire and Zelle are recorded on the member, under Payments. Amounts are notional.</p></div>'+xbar('dues')+'</div>'+
   '<div class="kpis"><div class="kpi"><div class="l">Collected</div><div class="v num">'+money(sum('Paid'))+'</div><div class="s">'+cnt('Paid')+' members</div></div><div class="kpi"><div class="l">Pending</div><div class="v num">'+money(sum('Pending'))+'</div><div class="s">'+cnt('Pending')+' members</div></div><div class="kpi"><div class="l">Failed</div><div class="v num">'+money(sum('Failed'))+'</div><div class="s">'+cnt('Failed')+' members</div></div><div class="kpi"><div class="l">Overdue</div><div class="v num">'+money(sum('Overdue'))+'</div><div class="s">'+cnt('Overdue')+' members</div></div></div>'+
   '<p class="sub" style="margin:0 0 12px">Collected by method: '+(Object.keys(byVia).map(function(k){return esc(k)+' '+money(byVia[k])}).join(' &nbsp;&middot;&nbsp; ')||'none yet')+'</p>'+
   '<div class="card"><div class="tools"><input id="pq" type="search" placeholder="Search name, company, email" value="'+esc(S.pf.q)+'" aria-label="Search">'+sel([['All','Any status'],'Paid','Pending','Failed','Overdue'],S.pf.st,'id="pfs" aria-label="Status"',false)+'<span class="sub" id="pcnt">'+rows.length+' members</span></div><p class="sub" style="margin:0 0 10px">Anyone who has not paid has an Email follow-up button. It opens the dues templates on the side.</p><div class="sheet" style="max-height:none"><table><thead><tr><th>Member</th><th>Member since</th><th>Amount</th><th>Status</th><th>Date</th><th>Paid via</th><th>Last follow-up</th><th></th></tr></thead><tbody id="paybody">'+rows.map(duesRowHtml).join('')+'</tbody></table></div></div>';
};

/* ----- member payment page: the only screen members see ----- */
var LOGO=function(){var i=$('.brand .mark img');return i?i.src:''};
function payExamples(){var o=[];['Failed','Overdue','Paid'].forEach(function(st){var m=M.filter(function(x){return x.email&&payStatus(x)===st&&o.indexOf(x)<0})[0];if(m)o.push(m)});return o}
V.pay=function(){
  var p=S.pay,m=p.id&&byId[p.id],h='<div class="mpay"><div class="mp-head"><img alt="" src="'+LOGO()+'"><div><b>Women Who Lead</b><span>Member dues</span></div></div><div class="card mp-card">';
  if(!m){
    h+='<h1 style="font-size:26px;margin-bottom:8px">Pay your dues</h1><p class="lead">Enter the email you use with Women Who Lead and we will find your membership.</p><div class="f"><label>Email<input id="pemail" type="email" placeholder="you@company.com" autocomplete="email"></label></div>'+(p.err?'<p class="bn warn" style="margin:10px 0 0">'+esc(p.err)+'</p>':'')+'<div class="btns" style="margin-top:14px"><button class="btn" data-act="payfind">Continue</button></div><p class="sub" style="margin:14px 0 0">In the live version we email you a one-time sign-in link instead of asking for a password, so there is nothing to forget.</p>'+
     '<details class="more" style="margin-top:16px"><summary>Demo: try a member</summary><div class="btns" style="margin-top:8px">'+payExamples().map(function(x){return '<button class="btn ghost sm" data-act="paytry" data-id="'+x.id+'">'+esc(fullName(x))+' ('+payStatus(x)+')</button>'}).join('')+'</div></details>';
  }else{
    var st=payStatus(m),rec=duesRec(m);
    if(p.step==='done'||st==='Paid'){
      h+='<div style="text-align:center;padding:8px 0"><div class="okc">&#10003;</div><h1 style="font-size:24px;margin:10px 0 6px">'+(p.step==='done'?'Thank you, '+esc(m.first):'You are all paid up, '+esc(m.first))+'</h1><p class="lead" style="margin:0 auto 12px">'+(p.step==='done'?'We received '+money(DUES)+' by card. A receipt is on its way to '+esc(m.email)+'.':'Your 2026 dues of '+money(DUES)+' were received'+(rec&&rec.date?' on '+esc(rec.date):'')+'. Thank you.')+'</p></div><div class="btns" style="justify-content:center"><button class="btn ghost" data-act="payback">Not you? Start over</button></div>';
    }else{
      h+='<h1 style="font-size:24px;margin-bottom:4px">Hi '+esc(m.first)+'</h1><p class="lead">Here are your 2026 dues.</p><div class="pf-row"><span>Women Who Lead membership, 2026</span><b>'+money(DUES)+'</b></div>'+(st==='Failed'?'<p class="bn warn" style="margin:12px 0 0">Your last card payment did not go through. You can try again below.</p>':'')+
       '<div class="sec" style="margin-top:16px">Pay by card</div><div class="stripe"><label class="sub">Card number<input value="4242 4242 4242 4242" readonly></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label class="sub">Expires<input value="12 / 29" readonly></label><label class="sub">CVC<input value="123" readonly></label></div></div><p class="sub" style="margin:6px 0 0">Demo checkout with a test card. The live page uses the secure Stripe card form, and Women Who Lead never sees your card number.</p><div class="btns" style="margin-top:14px"><button class="btn" data-act="paygo" style="width:100%;justify-content:center;padding:11px">Pay '+money(DUES)+'</button></div><p class="sub" style="margin:12px 0 0;text-align:center">Questions? Email jamie@jforcellc.com</p><div class="btns" style="justify-content:center;margin-top:6px"><button class="btn ghost sm" data-act="payback">Not you? Start over</button></div>';
    }
  }
  return h+'</div></div>';
};

/* ----- reports ----- */
var byLast=function(a,b){return (a.last||'').localeCompare(b.last||'')||(a.first||'').localeCompare(b.first||'')};
function grp(field){var c={};M.forEach(function(m){var k=m[field]||'Not set',o=c[k]=c[k]||{k:k,n:0,a:0};o.n++;if(m.att.some(Boolean))o.a++});return Object.keys(c).map(function(k){return c[k]}).sort(function(a,b){return b.n-a.n})}
function grpCard(title,field){
  var rows=grp(field),mx=rows[0]?rows[0].n:1;
  return '<div class="card"><h2 style="margin-bottom:8px">'+title+'</h2><div class="sheet" style="max-height:none"><table><thead><tr><th>'+title.replace('By ','')+'</th><th>Members</th><th>Attended before</th><th></th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td class="ro">'+esc(r.k)+'</td><td class="ro">'+r.n+'</td><td class="ro">'+r.a+'</td><td class="ro" style="width:30%"><i class="bar" style="width:'+Math.round(100*r.n/mx)+'%"></i></td></tr>'}).join('')+'</tbody></table></div></div>';
}
function repMembers(){
  var ever=M.filter(function(m){return m.att.some(Boolean)}).length;
  return '<div class="kpis"><div class="kpi"><div class="l">Members and contacts</div><div class="v num">'+M.length+'</div></div><div class="kpi"><div class="l">Attended before</div><div class="v num">'+ever+'</div></div><div class="kpi"><div class="l">Never attended</div><div class="v num">'+(M.length-ever)+'</div></div><div class="kpi"><div class="l">Opted out</div><div class="v num">'+M.filter(function(m){return m.opt}).length+'</div></div></div>'+
   '<div class="btns" style="margin-bottom:14px">'+xbar('rmembers')+'</div>'+
   '<div class="grid g2">'+grpCard('By city','city')+grpCard('By industry','industry')+grpCard('By status','status')+grpCard('By role','role')+'</div>';
}
function evRows(){var yr=S.rv.year;return EV.filter(function(e){return yr==='all'||String(e.year)===yr}).map(function(e){var a=attendees(e).length,ns=e.upcoming?0:e.ns.length;return {e:e,reg:e.upcoming?e.guests.length:a+ns,att:e.upcoming?null:a,ns:e.upcoming?null:ns,rate:e.upcoming?'':Math.round(100*a/(a+ns))+'%'}})}
function repBody(e){
  var a=attendees(e).slice().sort(byLast),ns=e.ns.map(function(id){return byId[id]}).sort(byLast),first=a.filter(function(m){return m.att.filter(Boolean).length===1}),cities={},inds={};
  a.forEach(function(m){cities[m.city||'Not set']=(cities[m.city||'Not set']||0)+1;inds[m.industry||'Not set']=(inds[m.industry||'Not set']||0)+1});
  var line=function(o){return Object.keys(o).sort(function(x,y){return o[y]-o[x]}).map(function(k){return k+' '+o[k]}).join(', ')};
  return 'Hi Jamie and Gail,\n\nHere is the attendance report for '+e.label+'.\n\nRegistered: '+(a.length+ns.length)+'\nAttended: '+a.length+'\nDid not attend: '+ns.length+'\nFirst-time guests: '+first.length+'\nBy city: '+line(cities)+'\nBy industry: '+line(inds)+'\n\nDid not attend:\n'+(ns.map(function(m){return '- '+fullName(m)+(m.company?', '+m.company:'')}).join('\n')||'- None')+'\n\nAttended:\n'+a.map(function(m){return '- '+fullName(m)+(m.company?', '+m.company:'')}).join('\n');
}
function repEvents(){
  var d=S.rv;if(!d.ev)d.ev=EV0[EV0.length-1].id;
  var yrs=Array.from(new Set(EV.map(function(e){return e.year}))).sort().map(function(y){return [String(y),String(y)]}),rows=evRows(),ev=evById[d.ev];
  var past=EV.filter(function(e){return !e.upcoming}).map(function(e){return [e.id,e.label]});
  return '<div class="tools"><label class="sub" style="display:flex;gap:8px;align-items:center">Year'+sel([['all','All years']].concat(yrs),d.year,'id="rvyear"',false)+'</label>'+xbar('revents')+'</div>'+
   '<div class="card" style="margin-bottom:16px"><div class="sheet" style="max-height:none"><table><thead><tr><th>Event</th><th>Date</th><th>Registered</th><th>Attended</th><th>Did not attend</th><th>Show rate</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td class="ro"><a class="nm" data-go="events/'+r.e.id+'">'+esc(r.e.label)+'</a></td><td class="ro">'+esc(evWhen(r.e))+'</td><td class="ro">'+r.reg+'</td><td class="ro">'+(r.att==null?'Upcoming':r.att)+'</td><td class="ro">'+(r.ns==null?'':r.ns)+'</td><td class="ro">'+r.rate+'</td></tr>'}).join('')+'</tbody></table></div></div>'+
   '<div class="card"><h2 style="margin-bottom:4px">Report after every event</h2><p class="lead">The morning after each event, Gail and Jamie get an email with who came, who did not, and the numbers.</p>'+
   '<div class="checks" style="margin-bottom:10px"><label><input type="checkbox" data-rep="on"'+(S.rep.on?' checked':'')+'> Send automatically the morning after each event</label></div>'+
   '<div class="dlgrid"><label>Jamie<input type="email" data-repto="a" value="'+esc(S.rep.a)+'"></label><label>Gail<input type="email" data-repto="b" value="'+esc(S.rep.b)+'"></label><label>Preview for'+sel(past,d.ev,'id="rvev"',false)+'</label></div>'+
   '<div class="prev" style="margin-top:12px;max-height:300px;overflow:auto"><b>Attendance report: '+esc(ev.label)+'</b>\n\n'+esc(repBody(ev))+'</div>'+
   '<div class="btns" style="margin-top:12px"><button class="btn sm" data-act="sendrep">Send this report now as a test</button></div><p class="sub" style="margin:8px 0 0">Demo only. Gail\'s address here is a placeholder.</p></div>';
}
function spRows(){
  var g=S.sp;
  return SPON.filter(function(s){
    if(g.year!=='all'&&String(spYear(s))!==g.year)return false;
    if(g.type!=='All'&&s.type!==g.type)return false;
    if(g.mem==='Members'&&!spMember(s))return false;
    if(g.mem==='Not members'&&spMember(s))return false;
    return true}).sort(function(a,b){return (a.type===PRI?0:1)-(b.type===PRI?0:1)||spYear(b)-spYear(a)||b.amt-a.amt});
}
function repSponsors(){
  var g=S.sp,rows=spRows(),yrs=Array.from(new Set(SPON.map(spYear))).sort().map(function(y){return [String(y),String(y)]});
  var tot=rows.reduce(function(a,s){return a+s.amt},0),got=rows.filter(function(s){return s.st==='Received'}).reduce(function(a,s){return a+s.amt},0),nPri=rows.filter(function(s){return s.type===PRI}).length,nMem=rows.filter(function(s){return spMember(s)}).length;
  var memOpts=M.filter(function(m){return m.first||m.last}).sort(byLast).map(function(m){return [m.id,fullName(m)+(m.company?', '+m.company:'')]});
  var evOpts=EV.map(function(e){return [e.id,e.label]});
  var c={};M.forEach(function(m){if(m.company&&!isSponsor(m)){(c[m.company]=c[m.company]||[]).push(m)}});
  var list=Object.keys(c).sort(function(a,b){return c[b].length-c[a].length||a.localeCompare(b)}).slice(0,30);
  var body=rows.map(function(s){var m=spMember(s);return '<tr><td class="ro">'+(m?chip(m.id):esc(s.name))+'</td>'+'<td class="ro"><span class="pill '+(m?'good':'mute')+'">'+(m?'Member':'Not a member')+'</span></td>'+'<td class="ro">'+esc(spCompany(s))+'</td><td class="ro"><span class="pill'+(s.type===PRI?'':' mute')+'">'+(s.type===PRI?PRI:'Event sponsor')+'</span></td><td class="ro">'+esc(spWhen(s))+'</td><td class="ro">'+money(s.amt)+'</td><td class="ro"><span class="pill '+(s.st==='Received'?'good':'warn')+'">'+s.st+'</span></td><td class="ro">'+esc(s.date)+'</td><td class="ro">'+esc(m?m.email:s.email)+'</td></tr>'}).join('')||'<tr><td class="ro" colspan="9">No sponsors match.</td></tr>';
  return '<div class="kpis"><div class="kpi"><div class="l">Given</div><div class="v num">'+money(tot)+'</div></div><div class="kpi"><div class="l">Received so far</div><div class="v num">'+money(got)+'</div></div><div class="kpi"><div class="l">'+PRI+'s</div><div class="v num">'+nPri+'</div></div><div class="kpi"><div class="l">Sponsors who are members</div><div class="v num">'+nMem+' of '+rows.length+'</div></div></div>'+
   '<p class="sub" style="margin:0 0 12px">A '+PRI+' sponsors the whole calendar year. Everyone else sponsors a single event.</p>'+
   '<div class="tools"><label class="sub" style="display:flex;gap:8px;align-items:center">Year'+sel([['all','All years']].concat(yrs),g.year,'id="spfy"',false)+'</label>'+sel([['All','All types'],[PRI,PRI+'s'],['Event sponsor','Event sponsors']],g.type,'id="spft" aria-label="Type"',false)+sel([['All','Members and not'],'Members','Not members'],g.mem,'id="spfm" aria-label="Member"',false)+''+xbar('rsponsors')+'</div>'+
   '<div class="card" style="margin-bottom:16px"><div class="sheet" style="max-height:none"><table><thead><tr><th>Sponsor</th><th>Member</th><th>Company</th><th>Type</th><th>Event or period</th><th>Amount</th><th>Status</th><th>Date</th><th>Email</th></tr></thead><tbody>'+body+'</tbody></table></div></div>'+
   '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:4px">Add a sponsorship</h2><p class="lead">Pick a member, or leave it blank and enter an outside sponsor. A sponsor whose email matches a member is flagged as a member.</p>'+
   '<div class="dlgrid"><label>Member'+sel(memOpts,g.who,'id="spwho"','Not a member, enter below')+'</label><label>Name<input id="spname" placeholder="If not a member"></label><label>Company<input id="spco" placeholder="If not a member"></label><label>Email<input id="spemail" type="email" placeholder="If not a member"></label>'+
   '<label>Type'+sel([PRI,'Event sponsor'],'Event sponsor','id="sptype"',false)+'</label><label>Event (event sponsors)'+sel(evOpts,NEXT.id,'id="spev"',false)+'</label><label>Year ('+PRI+')'+sel(['2026','2027'],'2027','id="spyr"',false)+'</label>'+
   '<label>Amount<input id="spamt" type="number" placeholder="2500"></label><label>Status'+sel(['Received','Pledged'],'Received','id="spst"',false)+'</label><label>Date<input id="spdate" type="date" value="'+TODAY+'"></label></div>'+
   '<div class="btns" style="margin-top:12px"><button class="btn" data-act="spadd">Add sponsorship</button></div></div>'+
   '<details class="more"><summary>Employers of members who are not sponsors yet</summary><div class="card" style="margin-top:10px">'+list.map(function(k){return '<div class="row"><div class="t"><b>'+esc(k)+'</b><span class="sub">'+c[k].map(function(m){return esc(fullName(m))}).join(', ')+'</span></div><span class="pill mute">'+c[k].length+' member'+(c[k].length>1?'s':'')+'</span></div>'}).join('')+'</div></details>';
}
function campStats(){var o={},order=[];LOG.forEach(function(r){var c=o[r.camp];if(!c){c=o[r.camp]={camp:r.camp,ts:r.ts,n:0,bn:0,op:0};order.push(r.camp)}c.n++;if(r.st==='Bounced')c.bn++;if(r.st==='Opened')c.op++;if(r.ts>c.ts)c.ts=r.ts});return order.map(function(k){return o[k]}).sort(function(a,b){return a.ts<b.ts?1:-1})}
function repEmail(){
  var rows=campStats();
  return '<div class="tools"><span class="sub">Every email on record, grouped by send.</span>'+xbar('remail')+'</div>'+
   '<div class="card"><div class="sheet" style="max-height:none"><table><thead><tr><th>Email</th><th>Sent</th><th>Delivered</th><th>Opened</th><th>Open rate</th><th>Bounced</th><th></th></tr></thead><tbody>'+rows.map(function(c){var dl=c.n-c.bn;return '<tr><td class="ro">'+esc(c.camp)+'</td><td class="ro">'+c.n+'</td><td class="ro">'+dl+'</td><td class="ro">'+c.op+'</td><td class="ro">'+(dl?Math.round(100*c.op/dl):0)+'%</td><td class="ro">'+c.bn+'</td><td class="c"><button class="btn sm ghost" data-act="lcamp" data-c="'+esc(c.camp)+'">View</button></td></tr>'}).join('')+'</tbody></table></div></div>';
}
V.reports=function(){
  var tabs=[['members','Members'],['events','Events'],['sponsors','Sponsors'],['email','Email']];
  return '<div class="top"><div><h1>Reports</h1><p>Members, events, sponsors and email in one place. Every report downloads as a CSV or emails to you.</p></div></div>'+
   '<div class="tabs sm" style="margin-bottom:14px">'+tabs.map(function(t){return '<button data-rt="'+t[0]+'" aria-pressed="'+(S.rt===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>'+
   ({members:repMembers,events:repEvents,sponsors:repSponsors,email:repEmail}[S.rt]||repMembers)();
};
V.sponsors=V.reports;

/* ---------- export builders (Download CSV and Email to me) ---------- */
XP.members=function(){
  var hdr=['First Name','Last Name','Email','Company Name','Company size (LinkedIn)','Job Title','What city are you based in?','Referred By, Jamie','Dietary Restrictions','Industry (est.)','Terms & Conditions','What is your LinkedIn profile?','Newsletter list and event updates'].concat(EV.filter(function(x){return !x.upcoming}).map(function(x){return x.label})).concat(['Attended before','Segment','Role (est.)','Status','Opted Out','Sponsor','Member since','Time as a member','Dues status']);
  return {name:'WWL-members.csv',rows:[hdr].concat(filtered().map(function(m){return [m.first,m.last,m.email,m.company,m.size,m.title,m.city,m.ref,m.diet,m.industry,m.terms,m.linkedin,m.news].concat(m.att.map(function(x){return x?'TRUE':'FALSE'})).concat([attYes(m),segText(m),m.role,m.status,m.opt?'TRUE':'FALSE',isSponsor(m)?'TRUE':'FALSE',m.since.slice(0,4),tenure(m),payStatus(m)])}))};
};
XP.attendees=function(){return {name:'WWL-attendees.csv',rows:[dlHead()].concat(dlRows())}};
XP.event=function(id){var e=evById[id],rows=[['Event','Name','Email','Company','Title','City','Industry','Ticket','Status'].concat(e.upcoming?['Table']:[])];
  evRoster(e).forEach(function(r){var m=r.m;rows.push([e.label,fullName(m),m.email,m.company,m.title,m.city,m.industry,e.upcoming?(e.tick[m.id]||ticketOf(m,e)):ticketOf(m,e),r.st].concat(e.upcoming?[/^T/.test(e.seat[m.id])?'Table '+e.seat[m.id].slice(1):'']:[]))});
  return {name:'WWL-'+id+'-roster.csv',rows:rows}};
XP.sent=function(){return {name:'WWL-sent-emails.csv',rows:[['Sent','Recipient','Email','Subject','Audience','Status','Opens','Attachments']].concat(logFiltered().map(function(r){return [fmtTs(r.ts),r.name,r.email,r.sub,r.aud,r.st,r.opens,(r.files||[]).join('; ')]}))}};
XP.dues=function(){return {name:'WWL-dues-2026.csv',rows:[['Member','Email','Member since','Amount','Status','Date','Paid via','Last follow-up']].concat(duesRows().map(function(r){return [fullName(r.m),r.m.email,r.m.since.slice(0,4),DUES,r.st,r.p.date||'',r.st==='Paid'?r.p.via:'',r.p.fu||'']}))}};
XP.rmembers=function(){var rrows=[['Group','Value','Members','Attended before']];[['City','city'],['Industry','industry'],['Status','status'],['Role','role']].forEach(function(g){grp(g[1]).forEach(function(r){rrows.push([g[0],r.k,r.n,r.a])})});return {name:'WWL-members-report.csv',rows:rrows}};
XP.revents=function(){return {name:'WWL-events-report.csv',rows:[['Event','Date','Registered','Attended','Did not attend','Show rate']].concat(evRows().map(function(r){return [r.e.label,evWhen(r.e),r.reg,r.att==null?'Upcoming':r.att,r.ns==null?'':r.ns,r.rate]}))}};
XP.rsponsors=function(){return {name:'WWL-sponsors-report.csv',rows:[['Sponsor','Company','Type','Event or period','Amount','Status','Date','Member','Email']].concat(spRows().map(function(x){var m=spMember(x);return [spName(x),spCompany(x),x.type,spWhen(x),x.amt,x.st,x.date,m?'Yes':'No',m?m.email:x.email]}))}};
XP.remail=function(){return {name:'WWL-email-report.csv',rows:[['Email','Sent','Delivered','Opened','Open rate','Bounced']].concat(campStats().map(function(c){var dl=c.n-c.bn;return [c.camp,c.n,dl,c.op,(dl?Math.round(100*c.op/dl):0)+'%',c.bn]}))}};
XP.templates=function(){return {name:'WWL-email-templates.csv',rows:[['Category','Email','When it is sent','Goes to','Subject','Message','Status']].concat(Object.keys(TPL).map(function(k){var t=TPL[k];return [t.cat,t.n,t.when,t.to,t.sub,t.body,t.status]}))}};
XP.surveys=function(){var ev=evById[S.su.ev||EV0[EV0.length-1].id],rows=[['Dinner','Date','Guest','Email','Type','Compared with earlier','Welcome (1-5)','Table conversation (1-5)','Likely to return','Mix at table','How they heard','Prefers not to sit with','Why','Would sit with again','Comment']];
  SURV.filter(function(r){return r.ev===ev.id}).forEach(function(r){var m=byId[r.who];rows.push([ev.label,r.ts,fullName(m),m.email,r.kind==='first'?'First-time':'Returning',r.cmp||'',r.welcome||'',r.convo||'',r.likely||'',r.mix||'',r.heard||'',r.avoid.map(nm).join('; '),r.avoidWhy||'',r.again.map(nm).join('; '),r.comment])});
  return {name:'WWL-survey-'+ev.id+'.csv',rows:rows}};

/* ---------- router ---------- */
var TITLES={join:'New guest intake',survey:'Guest survey',overview:'Overview',members:'Members',events:'Events',payments:'Dues and payments',email:'Email',surveys:'Surveys',reports:'Reports',sponsors:'Reports',pay:'Member payment page'};
function render(){
  $$('[data-nav]').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('data-nav')===S.view?'page':'false')});
  $$('[data-role]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-role')===S.role?'true':'false')});
  $('#nMembers').textContent=LV&&LV.data&&LV.data.members?LV.data.members.length:M.length;$('#nPend').textContent=P.length||'';$('#nPend').style.display=P.length?'':'none';
  $('#tbTitle').textContent=TITLES[S.view]||'';
  var keep=$('#view'),y=keep.scrollTop;
  var gv=S.view==='pay'||S.view==='survey'||S.view==='join';$('#app').className='app'+(gv?' mm':'');
  $('#view').innerHTML=(S.view==='join'?'':(S.view==='events'||S.view==='members')&&LV.data?'<div class="demo"><b>Live</b> Real data. Do not show this screen to anyone outside the team.</div>':gv?'<div class="demo"><b>'+(S.view==='pay'?'Member view':'Guest view')+'</b> This is the only screen '+(S.view==='pay'?'members':'guests')+' see. <a data-nav="overview" style="cursor:pointer;text-decoration:underline;margin-left:8px">Back to the admin</a></div>':'<div class="demo"><b>Demo</b> All members, firms and figures are fictional. Nothing here sends email or moves money. Email opens and bounces are simulated.</div>')+V[S.view]();
}
function apply(v){var p=v.split('/'),prev=S.ev;if(p[0]==='sponsors'){p[0]='reports';S.rt='sponsors'}S.view=V[p[0]]?p[0]:'overview';if(p[0]==='survey'){S.sv=p[1]==='returning'?'returning':'first';S.su.who='';S.su.form={};S.su.done='';p[1]=''}S.ev=p[1]||'';S.cur=v;if(S.ev&&S.ev!==prev){S.etab=evById[S.ev]&&evById[S.ev].upcoming?'seating':'';S.rs='All'}}
function go(v){apply(v);if(location.hash!=='#'+v){try{location.hash=v}catch(e){}}closeDrawer();render();top0()}
function top0(){var m=$('.main');if(m)m.scrollTop=0;try{window.scrollTo(0,0)}catch(e){}}
window.addEventListener('hashchange',function(){var v=location.hash.slice(1);if(V[v.split('/')[0]]&&v!==S.cur){apply(v);closeDrawer();render();top0()}});

/* ---------- events (clicks) ---------- */
document.addEventListener('click',function(e){
  if(e.target.id==='scrim'){closeDrawer();return}
  if(e.target.id==='mscrim'){closeModal();return}
  var t=e.target.closest('[data-nav],[data-go],[data-open],[data-act],[data-mt],[data-rt],[data-dtab],[data-etab]');
  if(!t)return;
  if(t.hasAttribute('data-nav')){go(t.getAttribute('data-nav'));return}
  if(t.hasAttribute('data-go')){go(t.getAttribute('data-go'));return}
  if(t.hasAttribute('data-mt')){S.mt=t.getAttribute('data-mt');render();return}
  if(t.hasAttribute('data-rt')){S.rt=t.getAttribute('data-rt');render();return}
  if(t.hasAttribute('data-dtab')){S.dtab=t.getAttribute('data-dtab');renderDrawer();return}
  if(t.hasAttribute('data-etab')){S.etab=t.getAttribute('data-etab');render();return}
  if(t.hasAttribute('data-open')){openMember(t.getAttribute('data-open'));return}
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  if(a==='close')closeDrawer();
  else if(a==='menu')toggleNav();
  else if(a==='needcheck'){S.fs='Needs check';go('members')}
  else if(a==='sim'){simulate(t.getAttribute('data-k'));render()}
  else if(a==='approve'){approve(id);render()}
  else if(a==='dismissp'){var p0=P.filter(function(x){return x.id===id})[0];P.splice(P.indexOf(p0),1);toast('Dismissed. '+p0.first+' stays on the Luma guest list only.');render()}
  else if(a==='mailp')composeOpen('p',id);
  else if(a==='mail'){closeDrawer();composeOpen('m',id)}
  else if(a==='mclose')closeModal();
  else if(a==='msend'){
    var sub=$('#cmsub').value.trim();if(!sub){toast('Add a subject first.');return}
    if(S.sentToday>=LIMIT){toast('No sends left today on the free plan.');return}
    var who=cmWho(),c0=S.cm;S.sentToday++;
    if(c0.kind==='l'){var lr0=LOG.filter(function(x){return x.id===c0.id})[0];logOne({name:fullName(who),email:who.email,mid:who.id},sub,'One person',[],{rsOf:lr0.id,camp:lr0.camp});lr0.rs=(lr0.rs||0)+1}
    else logOne({name:fullName(who),email:who.email,mid:c0.kind==='m'?who.id:''},sub,c0.kind==='p'?'Luma registrant':'One person',[]);
    if(c0.kind==='p')who.emailed=true;
    closeModal();toast('Queued 1 email to '+fullName(who)+'. Demo only, nothing was sent.');render()}
  else if(a==='addm'){var m={id:'m'+(nextId++),first:'',last:'',email:'',company:'',size:'',title:'',city:'',ref:'',diet:'',industry:'',terms:'',linkedin:'',news:'',att:emptyAtt(),role:'Unknown',status:'Needs check',opt:false,notes:'',since:TODAY.slice(0,7)};M.push(m);byId[m.id]=m;S.q='';openMember(m.id);toast('New row added. Fill in her details.')}
  else if(a==='dlview'){S.dl.preview=!S.dl.preview;render()}
  else if(a==='addflag'){var k=t.getAttribute('data-k'),o=$('#fladd-'+k).value;if(!o){toast('Choose a member first.');return}
    if(hasFlag(k,S.dm,o)){toast('Already flagged.');return}
    var why=k==='avoid'&&$('#flwhy')?$('#flwhy').value.trim():'';FL[k].push({a:S.dm,b:o,why:why});toast('Flag added. It shows in the table header when both are at an event.');renderDrawer()}
  else if(a==='rmflag'){FL[t.getAttribute('data-k')].splice(+t.getAttribute('data-i'),1);renderDrawer()}
  else if(a==='gadd'){var g=$('#gadd').value;if(!g)return;var ce=CE();ce.guests.push(g);ce.tick[g]=byId[g].att.some(Boolean)?'Returning attendee':'First time attendee';reseat(ce);render()}
  else if(a==='gsample'){var ce1=CE(),R=rng(7),pool=M.filter(function(m){return m.email&&!m.opt&&ce1.guests.indexOf(m.id)<0&&(!ce1.city||m.city===ce1.city)});for(var i=pool.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),x=pool[i];pool[i]=pool[j];pool[j]=x}
    pool.slice(0,Math.max(0,21-ce1.guests.length)).forEach(function(m){ce1.guests.push(m.id);ce1.tick[m.id]=m.att.some(Boolean)?'Returning attendee':'First time attendee'});reseat(ce1);toast('Added sample guests. Tables were assigned automatically.');render()}
  else if(a==='gconflict'){var ce6=CE(),ic={},added=0;M.forEach(function(m){if(m.industry&&m.industry!=='Unknown'&&(!ce6.city||m.city===ce6.city))ic[m.industry]=(ic[m.industry]||0)+1});var top1=Object.keys(ic).sort(function(x,y){return ic[y]-ic[x]})[0];
    M.forEach(function(m){if(added<12&&m.industry===top1&&m.email&&!m.opt&&ce6.guests.indexOf(m.id)<0&&(!ce6.city||m.city===ce6.city)){ce6.guests.push(m.id);ce6.tick[m.id]=m.att.some(Boolean)?'Returning attendee':'First time attendee';added++}});
    reseat(ce6);var f6=flaggedTables(ce6).length;toast('Added '+added+' guests from '+top1+'. '+(f6?f6+' table'+(f6>1?'s':'')+' could not be filled without a flag, so the flag is shown in the table heading.':'Every table is still flag-free.'));render()}
  else if(a==='rmguest'){var ce7=CE();ce7.guests.splice(ce7.guests.indexOf(id),1);delete ce7.seat[id];reseat(ce7);render()}
  else if(a==='recommend'){var ce2=CE();ce2.auto=true;recommend(ce2);var fl2=flaggedTables(ce2).length;render();toast(fl2?'Tables assigned. '+fl2+' could not be filled without a flag. The flags are in the table headings.':'Tables assigned. Every table is flag-free.')}
  else if(a==='clearseat'){var ce3=CE();ce3.auto=false;ce3.guests.forEach(function(g){ce3.seat[g]='U'});render()}
  else if(a==='allow'){var ce4=CE();ce4.allow.push(key(t.getAttribute('data-a'),t.getAttribute('data-b')));reseat(ce4);toast('Allowed together for this event.');render()}
  else if(a==='useind'){S.mail.industry=NEXT.industry;render()}
  else if(a==='allowind'){var ce5=CE();ce5.allowInd[t.getAttribute('data-i')]=true;reseat(ce5);toast('More than 2 from one industry is allowed at a table for this event.');render()}
  else if(a==='spfor'){S.sp.who=id;S.sp.year='all';S.sp.type='All';S.sp.mem='All';S.rt='sponsors';closeDrawer();go('reports')}
  else if(a==='spadd'){var swho=$('#spwho').value,stype=$('#sptype').value,samt=+$('#spamt').value;
    if(!swho&&!$('#spname').value.trim()){toast('Choose a member or enter the sponsor\'s name.');return}
    if(!(samt>0)){toast('Enter the amount.');return}
    var srec={mid:swho,name:swho?'':$('#spname').value.trim(),company:swho?'':$('#spco').value.trim(),email:swho?'':$('#spemail').value.trim(),type:stype,amt:samt,st:$('#spst').value,date:$('#spdate').value||TODAY};
    if(stype===PRI)srec.year=+$('#spyr').value;else srec.ev=$('#spev').value;
    addSpon(srec);S.sp.who='';toast('Added '+money(samt)+' from '+spName(srec)+(spMember(srec)?' (a member).':' (not a member).'));render()}
  else if(a==='xdl'){var xx=XP[t.getAttribute('data-x')](t.getAttribute('data-xa'));download(xx.name,csv(xx.rows),function(ok){toast(ok===true?'Downloaded '+(xx.rows.length-1)+' rows.':ok==='declined'?'Download cancelled.':'Download is not available here.')})}
  else if(a==='xem')emailMe(t.getAttribute('data-x'),t.getAttribute('data-xa'));
  else if(a==='xsend'){var xto=$('#xto').value.trim(),xs=S.xm;if(!/^\S+@\S+\.\S+$/.test(xto)){toast('Enter a valid email address.');return}if(S.sentToday>=LIMIT){toast('No sends left today on the free plan.');return}S.me=xto;S.sentToday++;logOne({name:'Jamie',email:xto},$('#xsub').value||('Your export: '+xs.name),'Export to self',[xs.name],{internal:true,camp:fmtD(TODAY)+' · Export to self'});closeModal();toast('Queued '+xs.name+' ('+xs.n+' rows) to '+xto+'. Demo only, nothing was sent.');render()}
  else if(a==='rs'){S.rs=t.getAttribute('data-v');render()}
  else if(a==='dues')openDues(id);
  else if(a==='dsend'){var dm=byId[S.dues.id],dsub=$('#dmsub').value.trim();if(!dsub){toast('Add a subject first.');return}if(S.sentToday>=LIMIT){toast('No sends left today on the free plan.');return}S.sentToday++;logOne({name:fullName(dm),email:dm.email,mid:dm.id},dsub,'Dues follow-up',[],{campSub:'Dues follow-up'});var dr=duesRec(dm);if(dr)dr.fu=TODAY;closeDrawer();toast('Queued a dues follow-up to '+fullName(dm)+'. Demo only, nothing was sent.');render()}
  else if(a==='suf'){S.su.f=t.getAttribute('data-v');render()}
  else if(a==='sc'){fm()[t.getAttribute('data-k')]=+t.getAttribute('data-v');render()}
  else if(a==='cmp'){fm().cmp=t.getAttribute('data-v');render()}
  else if(a==='svadd'){var sk2=t.getAttribute('data-k'),sv2=$('#sp-'+sk2).value;if(sv2&&fm()[sk2].indexOf(sv2)<0)fm()[sk2].push(sv2);render()}
  else if(a==='svrm'){S.su.open='';fm()[t.getAttribute('data-k')].splice(+t.getAttribute('data-i'),1);render()}
  else if(a==='svsubmit'){var sf=fm(),sev=evById[S.su.ev],sw=byId[S.su.who],sk=priorAtt(sw,sev)?'repeat':'first';
    if(sk==='repeat'&&!sf.cmp){toast('Pick how this dinner compared with earlier ones first.');return}
    if(sk==='first'&&!sf.welcome){toast('Say how welcome you felt first.');return}
    SURV.unshift({id:++survN,ts:TODAY,who:sw.id,ev:sev.id,kind:sk,avoid:sf.avoid.slice(),avoidWhy:sf.avoid.length?(sf.avoidwhy||''):'',again:sf.again.slice(),comment:sf.comment||'',heard:sf.heard,welcome:sf.welcome,likely:sf.likely,cmp:sf.cmp,convo:sf.convo,mix:sf.mix});
    sf.avoid.forEach(function(o){if(!hasFlag('avoid',sw.id,o))FL.avoid.push({a:sw.id,b:o,why:'Guest survey after '+sev.label+(sf.avoidwhy?': '+sf.avoidwhy:'')})});sf.again.forEach(function(o){if(!hasFlag('again',sw.id,o))FL.again.push({a:sw.id,b:o})});
    EV.filter(function(e){return e.upcoming}).forEach(reseat);S.su.done=sw.id;S.su.open='';S.su.who='';S.su.form={};toast('Answers saved. Seating answers are now flags on the profile, and upcoming tables were re-checked.');render()}
  else if(a==='jnsim'){simulate('first');var lp=P.filter(function(x){return x.ticket==='First time attendee'}).slice(-1)[0];S.jn=S.jn||{id:'',f:{},done:''};S.jn.id=lp.id;S.jn.f={};render()}
  else if(a==='jnagain'){S.jn={id:'',f:{},done:'',err:''};render()}
  else if(a==='jnsubmit'){var jf=S.jn.f,jp=S.jn.p;if(!jp)return;var oth=function(k){return jf[k]==='Other'?(jf[k+'Other']||''):jf[k]},dd=(jf.diet||[]).map(function(x){return x==='Other'?(jf.dietOther||'Other'):x});var need=[['first','Add your first name.'],['last','Add your last name.'],['email','Add your email.'],['company','Add your company name.'],['size','Add your company size.'],['title','Add your role or title.'],['city','Choose your city.'],['ref','Choose who referred you.'],['industry','Choose your industry.'],['release','Answer the media release question.'],['linkedin','Add your LinkedIn profile.'],['news','Answer the newsletter question.']];for(var ni=0;ni<need.length;ni++){if(!jf[need[ni][0]]){S.jn.err=need[ni][1];render();return}}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(jf.email.trim())){S.jn.err='Check your email address.';render();return}if(!dd.length){S.jn.err='Choose your dietary restrictions, or NONE.';render();return}if(['city','ref','industry'].some(function(k){return jf[k]==='Other'&&!(jf[k+'Other']||'').trim()})){S.jn.err='Please fill in the Other answer.';render();return}if(!jf.terms){S.jn.err='Please accept the non-solicitation terms.';render();return}
    jp.first=jf.first;jp.last=jf.last;jp.email=jf.email.trim();jp.a={company:jf.company,size:jf.size,title:jf.title,city:oth('city'),ref:oth('ref'),diet:dd.join(', '),industry:oth('industry'),release:jf.release,terms:'Accepted',linkedin:jf.linkedin,insta:jf.insta||'',news:jf.news};
    if(S.jn.busy)return;var st=S.jn,body={first_name:jf.first,last_name:jf.last,email:jp.email,company:jf.company,company_size:jf.size,role_title:jf.title,city:jp.a.city,referred_by:jp.a.ref,dietary:jp.a.diet,industry:jp.a.industry,media_release:jf.release,non_solicitation:'Accepted',linkedin:jf.linkedin,instagram:jf.insta||'',newsletter:jf.news};
    st.busy=true;st.err='';render();
    fetch('https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw 0;st.busy=false;st.done=jp.id;render()}).catch(function(){st.busy=false;st.err='Sorry, your answers did not go through. Please try again.';render()})}
  else if(a==='svagain'){S.su.done='';S.su.open='';S.su.who='';S.su.form={};render()}
  else if(a==='svsend'){var sev2=evById[S.su.ev],sr=attendees(sev2).filter(function(m){return m.email&&!m.opt});if(LIMIT-S.sentToday<sr.length){toast('That is '+sr.length+' emails and only '+(LIMIT-S.sentToday)+' are left today on the free plan.');return}
    S.sentToday+=sr.length;sr.forEach(function(m){var tk=priorAtt(m,sev2)?'survey_repeat':'survey_first';logOne({name:fullName(m),email:m.email,mid:m.id},merge(TPL[tk].sub,m,sev2),'Survey: '+sev2.label,[],{campSub:merge(TPL[tk].sub,{first:'(first name)'},sev2)})});S.mt='log';toast('Queued the survey to '+sr.length+' guests. First-time guests get one version, returning guests the other. Demo only.');go('email')}
  else if(a==='svapprove'){var Qk=SVQ[t.getAttribute('data-k')];Qk.status=Qk.status==='Approved'?'Draft':'Approved';render()}
  else if(a==='tplok'){var tk2=t.getAttribute('data-k');TPL[tk2].status=TPL[tk2].status==='Approved'?'Draft':'Approved';render();var dd=$('[data-tk="'+tk2+'"] details');if(dd)dd.open=true}
  else if(a==='tpluse'){S.mail.tpl=t.getAttribute('data-k');S.mail.touched=false;S.mt='compose';render()}
  else if(a==='tplsend'){S.sentToday++;logOne({name:'Jamie',email:'jamie@jforcellc.com'},'Email templates for your approval','Templates for approval',['WWL-email-templates.csv'],{internal:true});toast('Queued all '+Object.keys(TPL).length+' templates to Jamie for approval. Demo only, nothing was sent.');render()}
  else if(a==='payfind'){var pe=($('#pemail').value||'').trim().toLowerCase(),pm=M.filter(function(m){return m.email&&m.email.toLowerCase()===pe})[0];if(!pm){S.pay.err='We could not find that email. Check the spelling, or email jamie@jforcellc.com and we will sort it out.';render();return}S.pay={step:'pay',id:pm.id,err:''};render()}
  else if(a==='paytry'){S.pay={step:'pay',id:id,err:''};render()}
  else if(a==='paygo'){var pm2=byId[S.pay.id];PAY.push({id:pm2.id,date:TODAY,amt:DUES,st:'Paid',via:'Credit card (Stripe)',yr:2026});logOne({name:fullName(pm2),email:pm2.email,mid:pm2.id},TPL.dues_receipt.sub,'Dues receipt',[],{campSub:'Dues receipt'});S.pay.step='done';render();toast('Demo payment recorded. It now shows as Paid under Dues and payments.')}
  else if(a==='payback'){S.pay={step:'find',id:'',err:''};render()}
  else if(a==='pickfile'){var fi=$('#mfile');if(fi)fi.click()}
  else if(a==='frm'){S.files.splice(+t.getAttribute('data-i'),1);render()}
  else if(a==='recpay'){var via=$('#pvia').value,amt=+$('#pamt').value,dt=$('#pdate').value;if(!via){toast('Choose how it was paid first.');return}if(!(amt>0)){toast('Enter an amount.');return}PAY.unshift({id:id,date:dt||TODAY,amt:amt,st:'Paid',via:via,yr:2026});toast('Recorded $'+amt+' paid by '+via+'. Dues status is now Paid.');renderDrawer()}
  else if(a==='lsort'){var sk=t.getAttribute('data-k'),lg=S.lg;if(lg.sort===sk)lg.dir*=-1;else{lg.sort=sk;lg.dir=(sk==='ts'||sk==='opens')?-1:1}lg.page=0;render()}
  else if(a==='lprev'){S.lg.page=Math.max(0,S.lg.page-1);render()}
  else if(a==='lnext'){S.lg.page++;render()}
  else if(a==='lcamp'){S.lg.camp=t.getAttribute('data-c');S.lg.page=0;S.mt='log';go('email')}
  else if(a==='resendall'){var ur=unopenedRows();if(!ur.length){toast('No unopened emails in this view.');return}if(LIMIT-S.sentToday<ur.length){toast('That is '+ur.length+' emails and only '+(LIMIT-S.sentToday)+' are left today on the free plan.');return}var ok2=0;ur.forEach(function(r0){if(resendRow(r0)==='ok')ok2++});S.sentToday+=ok2;toast('Resent '+ok2+' unopened email'+(ok2===1?'':'s')+'. Each went to the same person with her own name. Demo only.');render()}
  else if(a==='lemail'){var lw=LOG.filter(function(r){return r.id===+id})[0],lm=lw&&byId[lw.mid];if(!lm)return;if(!lm.email){toast('There is no email on file for '+lw.name+'.');return}if(lw.st==='Bounced'&&lm.email===lw.email){toast('That address bounced. Fix it on '+lw.name+'\'s profile, then email her.');openMember(lw.mid);return}composeOpen('l',lw.id)}
  else if(a==='sendrep'){var rev=evById[S.rv.ev||EV0[EV0.length-1].id],rsub='Attendance report: '+rev.label;logOne({name:'Jamie',email:S.rep.a},rsub,'Post-event report',[],{internal:true});logOne({name:'Gail',email:S.rep.b},rsub,'Post-event report',[],{internal:true});S.sentToday+=2;toast('Test report queued to Jamie and Gail. It is in Email, Sent emails.');render()}
  else if(a==='sendbulk'){var au=audience();if(LIMIT-S.sentToday<au.ok.length){toast('That is '+au.ok.length+' emails and only '+(LIMIT-S.sentToday)+' are left today on the free plan. Narrow the list or send tomorrow.');return}
    var audLabel=$$('[data-mf=aud] option').filter(function(o){return o.selected})[0].textContent+(S.mail.industry!=='All'?' \u00b7 '+S.mail.industry:''),fnames=S.files.map(function(f){return f.name}),campSub=merge(S.mail.sub,{first:'(first name)'},evFor());
    S.sentToday+=au.ok.length;au.ok.forEach(function(m){logOne({name:fullName(m),email:m.email,mid:m.id},merge(S.mail.sub,m,evFor()),audLabel,fnames,{campSub:campSub})});S.files=[];S.mt='log';toast('Queued '+au.ok.length+' emails from donotreply@womenwholead.info. Demo only, nothing was sent.');render()}
});
document.addEventListener('change',function(e){
  var t=e.target,id=t.getAttribute('data-id');
  if(t.hasAttribute('data-since')){var sm=byId[t.getAttribute('data-since')];sm.since=t.value+'-'+sm.since.slice(5);var tn=$('#tn-'+sm.id);if(tn)tn.textContent=tenure(sm);var dtn=$('#dtn');if(dtn)dtn.value=tenure(sm);return}
  if(t.id==='fd'){S.fd=t.value;render();return}
  if(t.id==='pfs'){S.pf.st=t.value;render();return}
  if(t.id==='tfc'){S.tf=t.value;render();return}
  if(t.id==='suev'){S.su.ev=t.value;S.su.who='';S.su.form={};render();return}
  if(t.id==='suwho'){S.su.who=t.value;S.su.form={};render();return}
  if(t.hasAttribute('data-ms')){var kk=t.getAttribute('data-ms'),arr=fm()[kk],ix=arr.indexOf(t.value);if(t.checked&&ix<0)arr.push(t.value);if(!t.checked&&ix>=0)arr.splice(ix,1);S.su.open=kk;render();return}
  if(t.hasAttribute('data-jd')){var dl=S.jn.f.diet=S.jn.f.diet||[],dv=t.getAttribute('data-jd'),di=dl.indexOf(dv);if(dv==='NONE'&&t.checked){S.jn.f.diet=['NONE']}else{if(t.checked&&di<0)dl.push(dv);if(!t.checked&&di>=0)dl.splice(di,1);if(t.checked){var ni2=dl.indexOf('NONE');if(ni2>=0)dl.splice(ni2,1)}}render();return}
  if(t.hasAttribute('data-jf')){S.jn.f[t.getAttribute('data-jf')]=t.type==='checkbox'?t.checked:t.value;if(t.tagName==='SELECT')render();return}
  if(t.id==='jnwho'){S.jn=S.jn||{id:'',f:{}};S.jn.id=t.value;S.jn.f={};render();return}
  if(t.hasAttribute('data-sf')){fm()[t.getAttribute('data-sf')]=t.value;return}
  if(t.hasAttribute('data-auto')){var ce8=CE();ce8.auto=t.checked;if(t.checked)recommend(ce8);render();return}
  if(t.id==='dmtpl'){duesFill(t.value);return}
  if(t.hasAttribute('data-dls')){var sv=t.getAttribute('data-dls'),si=S.dl.sts.indexOf(sv);if(t.checked&&si<0)S.dl.sts.push(sv);if(!t.checked&&si>=0)S.dl.sts.splice(si,1);render();return}
  if(t.hasAttribute('data-dlall')){var gk=t.getAttribute('data-dlall'),dl=S.dl;
    if(gk==='evs'){var eids=EV.filter(function(x){return dl.year==='all'||String(x.year)===dl.year}).map(function(x){return x.id}),allOn=eids.every(function(x){return dl.evs.indexOf(x)>=0});dl.evs=allOn?dl.evs.filter(function(x){return eids.indexOf(x)<0}):dl.evs.concat(eids.filter(function(x){return dl.evs.indexOf(x)<0}))}
    else if(gk==='sts'){dl.sts=dl.sts.length===DLSTS.length?[]:DLSTS.slice()}
    else{var ck=DLCOLS.map(function(x){return x[0]});dl.cols=dl.cols.length===ck.length?[]:ck}
    render();return}
  if(t.hasAttribute('data-f')){var m=byId[id];m[t.getAttribute('data-f')]=t.value;var s=$('#seg-'+id);if(s)s.textContent=segText(m);if(S.view==='members'&&$('#drawer').className.indexOf('open')>=0){var h=$('#drawer h3');if(h)h.textContent=fullName(m)}return}
  if(t.hasAttribute('data-att')){var m2=byId[id];m2.att[+t.getAttribute('data-att')]=t.checked;var s2=$('#seg-'+id);if(s2)s2.textContent=segText(m2);var ab=$('#ab-'+id);if(ab)ab.textContent=attYes(m2);return}
  if(t.hasAttribute('data-opt')){byId[id].opt=t.checked;return}
  if(t.id==='fc'){S.fc=t.value;render();return}if(t.id==='fi'){S.fi=t.value;render();return}if(t.id==='fs'){S.fs=t.value;render();return}if(t.id==='fa'){S.fa=t.value;render();return}
  if(t.id==='yp'){S.yearPrev=t.value;render();return}
  if(t.id==='spfy'){S.sp.year=t.value;render();return}if(t.id==='spft'){S.sp.type=t.value;render();return}if(t.id==='spfm'){S.sp.mem=t.value;render();return}
  if(t.id==='lst'){S.lg.st=t.value;S.lg.page=0;render();return}if(t.id==='lcamp'){S.lg.camp=t.value;S.lg.page=0;render();return}
  if(t.id==='lfrom'){S.lg.from=t.value;S.lg.page=0;render();return}if(t.id==='lto'){S.lg.to=t.value;S.lg.page=0;render();return}
  if(t.id==='mfile'){addFiles(t.files);t.value='';return}
  if(t.id==='rvyear'){S.rv.year=t.value;render();return}if(t.id==='rvev'){S.rv.ev=t.value;render();return}
  if(t.hasAttribute('data-rep')){S.rep.on=t.checked;toast(t.checked?'The report will go out the morning after each event.':'Automatic reports are off.');return}
  if(t.hasAttribute('data-repto')){S.rep[t.getAttribute('data-repto')]=t.value;return}
  if(t.id==='evind'){var ce9=CE();ce9.industry=t.value;reseat(ce9);render();return}
  if(t.hasAttribute('data-dl')){S.dl[t.getAttribute('data-dl')]=t.value;if(t.getAttribute('data-dl')==='year'){S.dl.from='';S.dl.to='';S.dl.evs=EV.filter(function(x){return t.value==='all'||String(x.year)===t.value}).map(function(x){return x.id})}render();return}
  if(t.hasAttribute('data-dle')){var i=S.dl.evs.indexOf(t.getAttribute('data-dle'));if(t.checked&&i<0)S.dl.evs.push(t.getAttribute('data-dle'));if(!t.checked&&i>=0)S.dl.evs.splice(i,1);render();return}
  if(t.hasAttribute('data-dlc')){var c=t.getAttribute('data-dlc'),j=S.dl.cols.indexOf(c);if(t.checked&&j<0)S.dl.cols.push(c);if(!t.checked&&j>=0)S.dl.cols.splice(j,1);S.dl.cols.sort(function(a,b){return DLCOLS.map(function(x){return x[0]}).indexOf(a)-DLCOLS.map(function(x){return x[0]}).indexOf(b)});render();return}
  if(t.hasAttribute('data-dlo')){S.dl.opt=t.checked;render();return}
  if(t.hasAttribute('data-mf')){var f=t.getAttribute('data-mf');S.mail[f]=t.value;if(f==='tpl')S.mail.touched=false;render();return}
  if(t.id==='cmtpl'){composeFill(t.value);return}
  if(t.hasAttribute('data-move')){var ce10=CE();ce10.seat[t.getAttribute('data-move')]=t.value;if(ce10.auto){ce10.auto=false;toast('Moved by hand, so automatic assignment is off for this event. Press Re-run to turn it back on.')}render();return}
});
document.addEventListener('input',function(e){var t=e.target;
  if(t.id==='q'){S.q=t.value;var pos=t.selectionStart;var tb=$('#sheet tbody');var list=filtered();tb.innerHTML=list.map(rowHtml).join('');var c=$('.cnt');if(c)c.textContent=list.length+' of '+M.length+' shown. Change anything in the grid and it saves.'}
  if(t.id==='lq'){S.lg.q=t.value;S.lg.page=0;var L2=logRows();$('#logbody').innerHTML=L2.html;$('#lbtns').innerHTML=logTools(L2);$('#lpager').innerHTML=logPager(L2)}
  if(t.id==='pq'){S.pf.q=t.value;var pr=duesRows();$('#paybody').innerHTML=pr.map(duesRowHtml).join('');$('#pcnt').textContent=pr.length+' members'}
  if(t.hasAttribute('data-sf')&&t.tagName==='TEXTAREA')fm()[t.getAttribute('data-sf')]=t.value;
  if(t.hasAttribute('data-jf')&&t.type!=='checkbox'&&t.tagName!=='SELECT'){S.jn=S.jn||{id:'',f:{}};S.jn.f[t.getAttribute('data-jf')]=t.value}
  if(t.hasAttribute('data-tsub')||t.hasAttribute('data-tbody')){var tk=t.getAttribute('data-tsub')||t.getAttribute('data-tbody');TPL[tk][t.hasAttribute('data-tsub')?'sub':'body']=t.value;TPL[tk].status='Draft';var pill=$('[data-tk="'+tk+'"] [data-tpill]');if(pill){pill.textContent='Draft';pill.className='pill warn'}}
  if(t.id==='msub'){S.mail.sub=t.value;S.mail.touched=true}if(t.id==='mbody'){S.mail.body=t.value;S.mail.touched=true;var pv=$('.prev');}
});
/* drag and drop */
var dragId=null;
document.addEventListener('dragstart',function(e){var c=e.target.closest&&e.target.closest('[data-drag]');if(!c)return;dragId=c.getAttribute('data-drag');c.classList.add('dragging');try{e.dataTransfer.setData('text/plain',dragId)}catch(x){}});
document.addEventListener('dragend',function(){dragId=null;$$('.dragging').forEach(function(x){x.classList.remove('dragging')})});
document.addEventListener('dragover',function(e){var c=e.target.closest&&e.target.closest('[data-drop]');if(c&&dragId){e.preventDefault();c.classList.add('over')}});
document.addEventListener('dragleave',function(e){var c=e.target.closest&&e.target.closest('[data-drop]');if(c)c.classList.remove('over')});
document.addEventListener('drop',function(e){var c=e.target.closest&&e.target.closest('[data-drop]');if(!c||!dragId)return;e.preventDefault();var ce11=CE();ce11.seat[dragId]=c.getAttribute('data-drop');ce11.auto=false;dragId=null;render()});
document.addEventListener('dragover',function(e){var z=e.target.closest&&e.target.closest('[data-fdrop]');if(z){e.preventDefault();z.classList.add('over')}});
document.addEventListener('dragleave',function(e){var z=e.target.closest&&e.target.closest('[data-fdrop]');if(z)z.classList.remove('over')});
document.addEventListener('drop',function(e){var z=e.target.closest&&e.target.closest('[data-fdrop]');if(!z)return;e.preventDefault();z.classList.remove('over');if(e.dataTransfer&&e.dataTransfer.files)addFiles(e.dataTransfer.files)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();closeDrawer()}});

/* ---------- init ---------- */
document.documentElement.setAttribute('data-theme',S.theme);
/* ---------- live Luma data, admins only ---------- */
var LV={api:'https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-admin',step:'email',email:'',code:'',err:'',busy:false,data:null,open:'',tok:null};
function lvStore(v){try{if(v)localStorage.setItem('wwl-hub',v);else localStorage.removeItem('wwl-hub')}catch(e){}}
function lvCall(body){return fetch(LV.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||'Something went wrong');e.status=r.status;throw e}return j})})}
function lvDone(msg){LV.busy=false;LV.err=msg||'';render()}
function lvLoad(){return lvCall({action:'data',access_token:LV.tok}).then(function(d){LV.data=d;LV.step='email';LV.code='';lvDone()})}
function lvSession(s){LV.tok=s.access_token;lvStore(s.refresh_token);return lvLoad()}
function lvResume(){var r=null;try{r=localStorage.getItem('wwl-hub')}catch(e){}if(!r||LV.busy)return;LV.busy=true;render();lvCall({action:'refresh',refresh_token:r}).then(lvSession).catch(function(e){if(e.status===401)lvStore('');lvDone()})}
function lvDay(e){try{return new Date(e.start_at).toLocaleDateString('en-US',{month:'short',day:e.date_precision==='month'?undefined:'numeric',year:'numeric',timeZone:e.timezone||'America/New_York'})}catch(x){return String(e.start_at).slice(0,10)}}
function lvSign(){
  var code=LV.step==='code';
  return '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:4px">Live data</h2><p class="lead">'+(code?'If that address is an admin, a code is on its way. Enter it here.':'Admins: sign in to see real members, events and guests. Everything below is demo data.')+'</p>'+
   '<div class="btns" style="margin-top:8px">'+(code?'<input data-lvf="code" inputmode="numeric" autocomplete="one-time-code" placeholder="Code from email" aria-label="Sign-in code" value="'+esc(LV.code)+'">':'<input data-lvf="email" type="email" autocomplete="email" placeholder="Your work email" aria-label="Email" value="'+esc(LV.email)+'">')+
   '<button class="btn" data-lv="'+(code?'verify':'request')+'"'+(LV.busy?' disabled':'')+'>'+(LV.busy?'Working...':code?'Sign in':'Email me a code')+'</button>'+(code?'<button class="btn ghost" data-lv="back">Start again</button>':'')+'</div>'+
   (LV.err?'<p class="bn warn" style="margin:10px 0 0">'+esc(LV.err)+'</p>':'')+'</div>';
}
function lvEvents(){
  var d=LV.data,by={},now=Date.now(),ticked={};
  d.attendance.forEach(function(a){ticked[a.event_id]=(ticked[a.event_id]||0)+1});
  d.registrations.forEach(function(r){(by[r.event_id]=by[r.event_id]||[]).push(r)});
  var evs=d.events.filter(function(e){return !/template/i.test(e.name||'')});
  var row=function(e){
    var g=by[e.event_id]||[],n=function(s){return g.filter(function(r){return r.approval_status===s}).length},came=g.filter(function(r){return r.checked_in_at}).length,open=LV.open===e.event_id;
    var h='<div class="evrow" data-lv="open" data-ev="'+esc(e.event_id)+'" role="button" tabindex="0" aria-expanded="'+open+'"><div class="t"><b>'+esc(e.name)+'</b><span class="sub">'+esc(lvDay(e))+(e.created_via==='luma'?' · '+g.length+' registered · '+n('approved')+' approved · '+n('pending_approval')+' pending · '+came+' checked in':' · Not on Luma')+(ticked[e.event_id]?' · '+ticked[e.event_id]+' marked attended':'')+'</span></div>'+(e.created_via==='luma'?'<span class="pill good">'+(open?'Hide':'Guests')+'</span>':'')+'</div>';
    if(!open)return h;
    if(!g.length)return h+'<p class="sub" style="margin:6px 0 12px">No registrations yet.</p>';
    return h+'<div class="tw" style="margin:6px 0 14px"><table><thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Checked in</th><th>Answers</th></tr></thead><tbody>'+g.slice().sort(function(a,b){return String(a.name).localeCompare(String(b.name))}).map(function(r){
      var ans=(Array.isArray(r.answers)?r.answers:[]).map(function(a){var v=a.value;if(v&&typeof v==='object')v=Array.isArray(v)?v.join(', '):[v.company,v.job_title].filter(Boolean).join(', ');return v===null||v===undefined||v===''?'':'<div><span class="sub">'+esc(a.label)+':</span> '+esc(v===true?'Yes':v===false?'No':v)+'</div>'}).join('');
      return '<tr><td>'+esc(r.name)+'</td><td>'+esc(r.email)+'</td><td>'+esc(String(r.approval_status||'').replace(/_/g,' '))+'</td><td>'+(r.checked_in_at?'Yes':'')+'</td><td>'+(ans?'<details><summary>View</summary>'+ans+'</details>':'')+'</td></tr>'}).join('')+'</tbody></table></div>';
  };
  var up=evs.filter(function(e){return Date.parse(e.start_at)>=now}),past=evs.filter(function(e){return Date.parse(e.start_at)<now}).reverse();
  var synced=d.events.map(function(e){return Date.parse(e.synced_at)||0}).reduce(function(a,b){return Math.max(a,b)},0);
  return '<div class="top"><div><h1>Events</h1><p>Luma data updated '+esc(synced?new Date(synced).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'never')+'. Signed in as '+esc(d.who)+'.</p></div></div>'+
   '<div class="btns" style="margin-bottom:12px"><button class="btn ghost" data-lv="reload">Refresh</button><button class="btn ghost" data-lv="out">Sign out</button></div>'+(LV.err?'<p class="bn warn">'+esc(LV.err)+'</p>':'')+
   '<div class="card" style="margin-bottom:16px"><h2>Upcoming events</h2>'+(up.map(row).join('')||'<p class="sub">None.</p>')+'</div>'+
   '<div class="card" style="margin-bottom:16px"><h2>Past events</h2>'+(past.map(row).join('')||'<p class="sub">None.</p>')+'</div>';
}
var LM={q:'',city:'All',att:'All'};
function lvHead(title,sub){return '<div class="top"><div><h1>'+title+'</h1><p>'+sub+' Signed in as '+esc(LV.data.who)+'.</p></div></div>'+
   '<div class="btns" style="margin-bottom:12px"><button class="btn ghost" data-lv="reload">Refresh</button><button class="btn ghost" data-lv="out">Sign out</button></div>'+(LV.err?'<p class="bn warn">'+esc(LV.err)+'</p>':'')}
function lvTitle(e){return String(e.name||'').replace(/^Women Who Lead:\s*/,'')+' ('+lvDay(e)+')'}
function lvPeople(){
  var d=LV.data,att={},luma={},came={},byEv={},q=LM.q.toLowerCase(),now=Date.now();
  d.attendance.forEach(function(a){(att[a.member_id]=att[a.member_id]||{})[a.event_id]=1});
  d.events.forEach(function(e){byEv[e.event_id]=e});
  d.registrations.forEach(function(r){var k=String(r.email||'').toLowerCase();if(!k)return;luma[k]=(luma[k]||0)+1;if(r.checked_in_at)(came[k]=came[k]||{})[r.event_id]=1});
  var evs=d.events.filter(function(e){return Date.parse(e.start_at)<now&&!/template/i.test(e.name||'')});
  var attended=function(m){var a=att[m.id]||{},c=came[String(m.email||'').toLowerCase()]||{};return evs.filter(function(e){return a[e.event_id]||c[e.event_id]}).map(lvTitle)};
  var list=d.members.filter(function(m){
    if(q&&[m.first_name,m.last_name,m.company,m.email].join(' ').toLowerCase().indexOf(q)<0)return false;
    if(LM.city!=='All'&&m.city!==LM.city)return false;
    if(LM.att==='opted')return m.opted_out;
    if(LM.att==='any')return attended(m).length>0;
    if(LM.att==='never')return !attended(m).length;
    return LM.att==='All'||!!(att[m.id]||{})[LM.att]||!!(came[String(m.email||'').toLowerCase()]||{})[LM.att];
  }).sort(function(a,b){return String(a.last_name||'\uffff').localeCompare(String(b.last_name||'\uffff'))||String(a.first_name||'').localeCompare(String(b.first_name||''))});
  return {list:list,att:att,evs:evs,luma:luma,came:came,attended:attended};
}
function lvRows(p){
  return p.list.map(function(m){
    var went=p.attended(m),td=function(v){return '<td class="ro">'+esc(v||'')+'</td>'};
    return '<tr><td class="n"><a class="nm" data-lv="edit" data-id="'+esc(m.id)+'" role="button" tabindex="0">'+esc([m.first_name,m.last_name].filter(Boolean).join(' ')||'(no name)')+'</a></td>'+
      '<td class="ro"><span class="pill">'+esc(m.member_type)+'</span>'+(went.length?' <span class="pill good">Previous attendee</span>':'')+(m.opted_out?' <span class="pill crit">Opted out</span>':'')+'</td>'+
      td(went.join('; '))+td(m.email)+td(m.company)+td(m.role_title)+td(m.city)+td(m.referred_by)+td(m.industry)+
      td(m.email?p.luma[m.email.toLowerCase()]:'')+td(m.segment)+td(m.status)+'</tr>';
  }).join('');
}
function lvCount(p){return p.list.length+' of '+LV.data.members.length+' shown'}
var LVF=[['first_name','First name'],['last_name','Last name'],['email','Email'],['company','Company'],['role_title','Role'],['city','City'],['referred_by','Referred by'],['industry','Industry'],['segment','Segment'],['status','Status']];
var LE=null;
function lvEdit(id){
  var m=id?LV.data.members.filter(function(x){return x.id===id})[0]:{member_type:'Prospect'};if(!m)return;
  var p=lvPeople(),a=p.att[m.id]||{},c=(id&&p.came[String(m.email||'').toLowerCase()])||{};
  LE={m:m,a:a};
  $('#drawer').innerHTML='<button class="x" data-act="close" aria-label="Close">&times;</button><h3>'+(id?esc([m.first_name,m.last_name].filter(Boolean).join(' ')):'New person')+'</h3><div class="fg" style="margin-top:12px">'+
    LVF.map(function(f){return '<label>'+f[1]+'<input data-le="'+f[0]+'" type="'+(f[0]==='email'?'email':'text')+'" value="'+esc(m[f[0]]||'')+'"></label>'}).join('')+
    '<label>Type<select data-le="member_type">'+['Prospect','Member'].map(function(t){return '<option'+(m.member_type===t?' selected':'')+'>'+t+'</option>'}).join('')+'</select></label>'+
    '<label class="wide"><span>Opted out</span><span style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" style="width:auto" data-le="opted_out"'+(m.opted_out?' checked':'')+'> Do not email</span></label></div>'+
    '<div class="sec">Events attended</div><div class="attgrid">'+p.evs.map(function(e){var v=e.event_id;return c[v]&&!a[v]?'<label class="chk"><input type="checkbox" checked disabled> '+esc(lvTitle(e))+' · Luma check-in</label>':'<label class="chk"><input type="checkbox" data-lev="'+esc(v)+'"'+(a[v]?' checked':'')+'> '+esc(lvTitle(e))+'</label>'}).join('')+'</div>'+
    '<p class="bn warn" id="lverr" hidden></p><div class="btns" style="margin-top:14px"><button class="btn" data-lv="save">Save</button><button class="btn ghost" data-act="close">Cancel</button></div>';
  $('#drawer').scrollTop=0;$('#drawer').className='drawer open';$('#scrim').className='scrim open';
}
function lvErr(msg){var p=$('#lverr');if(p){p.textContent=msg;p.hidden=!msg}}
function lvRenew(){var r=null;try{r=localStorage.getItem('wwl-hub')}catch(e){}return lvCall({action:'refresh',refresh_token:r||''}).then(function(s){LV.tok=s.access_token;lvStore(s.refresh_token)})}
function lvSave(){
  if(!LE||LV.saving)return;
  var fields={},add=[],remove=[],m=LE.m;
  $$('[data-le]').forEach(function(i){var k=i.getAttribute('data-le'),v=i.type==='checkbox'?i.checked:i.value.trim(),was=i.type==='checkbox'?!!m[k]:(m[k]||'');if(v!==was)fields[k]=v});
  $$('[data-lev]').forEach(function(i){var e=i.getAttribute('data-lev');if(i.checked&&!LE.a[e])add.push(e);if(!i.checked&&LE.a[e])remove.push(e)});
  if(m.id&&!Object.keys(fields).length&&!add.length&&!remove.length){closeDrawer();return}
  var send=function(){return lvCall({action:'save',access_token:LV.tok,id:m.id||'',fields:fields,add_events:add,remove_events:remove})};
  LV.saving=true;lvErr('');
  send().catch(function(e){if(e.status!==401)throw e;return lvRenew().then(send)}).then(function(){LV.saving=false;closeDrawer();toast('Saved.');return lvLoad()}).catch(function(e){LV.saving=false;lvErr(e.message)});
}
function lvMembers(){
  var p=lvPeople(),cities=LV.data.members.map(function(m){return m.city}).filter(function(c,i,all){return c&&all.indexOf(c)===i}).sort();
  var opt=function(list,cur){return list.map(function(o){return '<option value="'+esc(o[0])+'"'+(o[0]===cur?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')};
  return lvHead('Members','Click a name to edit.')+
   '<div class="tools"><input data-lm="q" type="search" placeholder="Search name, company, email" aria-label="Search" value="'+esc(LM.q)+'">'+
   '<select data-lm="city" aria-label="City">'+opt([['All','All cities']].concat(cities.map(function(c){return [c,c]})),LM.city)+'</select>'+
   '<select data-lm="att" aria-label="Attendance">'+opt([['All','Everyone'],['any','Previous attendees'],['never','No event on record'],['opted','Opted out']].concat(p.evs.map(function(e){return [e.event_id,'Attended '+lvTitle(e)]})),LM.att)+'</select></div>'+
   '<div class="btns" style="margin-bottom:8px;align-items:center"><button class="btn" data-lv="new">Add person</button><span class="sub" id="lmcount">'+lvCount(p)+'</span></div><div class="sheet"><table><thead><tr><th class="n">Name</th><th>Type</th><th>Events attended</th><th>Email</th><th>Company</th><th>Role</th><th>City</th><th>Referred by</th><th>Industry</th>'+
   '<th>Luma sign-ups</th><th>Segment</th><th>Status</th></tr></thead><tbody id="lmbody">'+lvRows(p)+'</tbody></table></div>';
}
var lvDemoMembers=V.members;
V.members=function(){return LV.data&&LV.data.members?lvMembers():lvSign()+lvDemoMembers()};
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-lm');if(!k)return;LM[k]=e.target.value;var p=lvPeople();$('#lmbody').innerHTML=lvRows(p);$('#lmcount').textContent=lvCount(p)});
var lvDemo=V.events;
V.events=function(){return LV.data?lvEvents():(S.ev?'':lvSign())+lvDemo()};
function lvAct(t){
  var a=t.getAttribute('data-lv');
  if(a==='open'){var id=t.getAttribute('data-ev');LV.open=LV.open===id?'':id;render();return}
  if(a==='back'){LV.step='email';LV.code='';lvDone();return}
  if(a==='edit'){lvEdit(t.getAttribute('data-id'));return}
  if(a==='new'){lvEdit('');return}
  if(a==='save'){lvSave();return}
  if(a==='out'){$('#drawer').innerHTML='';LE=null;lvStore('');LV.data=null;LV.tok=null;LV.open='';lvDone();return}
  if(LV.busy)return;
  var fail=function(e){lvDone(e.message)};
  if(a==='reload'){var r=null;try{r=localStorage.getItem('wwl-hub')}catch(x){}LV.busy=true;(r?lvCall({action:'refresh',refresh_token:r}).then(lvSession):lvLoad()).catch(function(e){if(e.status===401){lvStore('');LV.data=null}fail(e)});return}
  if(a==='request'){if(!/^\S+@\S+\.\S+$/.test(LV.email.trim())){lvDone('Enter your email address.');return}LV.busy=true;LV.err='';render();lvCall({action:'request',email:LV.email.trim()}).then(function(){LV.step='code';lvDone()}).catch(fail);return}
  if(a==='verify'){if(!LV.code.trim()){lvDone('Enter the code from the email.');return}LV.busy=true;LV.err='';render();lvCall({action:'verify',email:LV.email.trim(),code:LV.code}).then(lvSession).catch(fail)}
}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-lv]');if(t)lvAct(t)});
document.addEventListener('keydown',function(e){var t=e.target;if(e.key!=='Enter'||!t.getAttribute)return;if(t.getAttribute('data-lvf'))lvAct(document.querySelector('[data-lv="'+(LV.step==='code'?'verify':'request')+'"]'));else if(/^(open|edit)$/.test(t.getAttribute('data-lv')))lvAct(t)});
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-lvf');if(k)LV[k]=e.target.value});
window.__hub={XP:XP,TPL:TPL,SVQ:SVQ,SURV:SURV,payStatus:payStatus,duesRec:duesRec,tenure:tenure,evRoster:evRoster,flaggedTables:flaggedTables,CE:CE,tIds:tIds,tableFlags:tableFlags,reseat:reseat,tableCount:tableCount,SPON:SPON,spRows:spRows,isSponsor:isSponsor,spMember:spMember,LOG:LOG,PAY:PAY,SURV:SURV,logOne:logOne,logFiltered:logFiltered,resendRow:resendRow,repBody:repBody,overInd:overInd,S:S,M:M,EV:EV,P:P,FL:FL,NEXT:NEXT,recommend:recommend,syncSeats:syncSeats,pairInfo:pairInfo,conflictsIn:conflictsIn,at:at,render:render,go:go,audience:audience,dlRows:dlRows,simulate:simulate,approve:approve,openMember:openMember,byId:byId};
var h0=location.hash.slice(1);apply(V[h0.split('/')[0]]?h0:'overview');render();if(S.view!=='join'&&S.view!=='pay'&&S.view!=='survey')lvResume();
})();
