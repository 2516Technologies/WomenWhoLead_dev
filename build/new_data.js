
/* ---------- dinner history, requests, events ---------- */
var hist=[];
var rest=shuffle(pool.filter(function(m){return [0,1,2,3].indexOf(C.indexOf(m))<0})).map(function(m){return m.id});
var r=0,take=function(n){var o=rest.slice(r,r+n).map(function(x){return x});r+=n;return o};
var n1=[C[0].id,C[1].id].concat(take(4)).concat([C[2].id,C[3].id]).concat(take(4)).concat(take(6));
function split(ids){var t=[];for(var k=0;k<ids.length;k+=6)t.push(ids.slice(k,k+6));return t}
hist.push({date:'2026-11-17',label:'Supper club, November',tables:split(n1)});
hist.push({date:'2026-10-20',label:'Supper club, October',tables:split(shuffle(pool).slice(0,18).map(function(m){return m.id}))});
var seeAgain={};
hist.forEach(function(n){n.tables.forEach(function(t){t.forEach(function(a){if(R()<0.5){var b=pick(t);if(b!==a)seeAgain[a+'>'+b]=1}})})});
delete seeAgain[C[0].id+'>'+C[1].id];delete seeAgain[C[1].id+'>'+C[0].id];
seeAgain[C[2].id+'>'+C[3].id]=1;seeAgain[C[3].id+'>'+C[2].id]=1;

/* a second random stream for everything added later, so the original demo data stays put */
var R2=rng(4410);
var pick2=function(a){return a[Math.floor(R2()*a.length)]};
var shuffle2=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R2()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
var ids_=function(l){return l.map(function(m){return m.id})};
var sepPool=pool.filter(function(m){return m.joined<='2026-09-15'&&[0,1,2,3].indexOf(C.indexOf(m))<0});
var sepTables=split(ids_(shuffle2(sepPool).slice(0,18)));
hist.push({date:'2026-09-15',label:'Supper club, September',tables:sepTables});
sepTables.forEach(function(t){t.forEach(function(a){if(R2()<0.4){var b=pick2(t);if(b!==a)seeAgain[a+'>'+b]=1}})});
hist.sort(function(a,b){return a.date<b.date?-1:1});

/* do-not-seat requests (private) */
var avoid={};
function setAvoid(a,b,why){avoid[a+'>'+b]=why;delete seeAgain[a+'>'+b];delete seeAgain[b+'>'+a]}
setAvoid(C[8].id,C[9].id,'Business conflict');
setAvoid(C[12].id,C[15].id,'Direct competitors');
setAvoid(C[10].id,C[18].id,'Past personal dispute');
var octT=hist[1].tables[0];setAvoid(octT[0],octT[1],'Asked after the October dinner');
['Competing firms','Prefers not to say','Past business dispute','Prefers not to say','Competing firms','Personal'].forEach(function(why){
  var a=pick2(pool),b=pick2(pool);if(a!==b&&C.indexOf(a)>3&&C.indexOf(b)>3)setAvoid(a.id,b.id,why);
});
function avoidPair(a,b){return avoid[a+'>'+b]||avoid[b+'>'+a]||''}
function avoidList(id){var o=[];Object.keys(avoid).forEach(function(k){var p=k.split('>');if(p[0]===id)o.push({id:p[1],why:avoid[k],by:'her'});else if(p[1]===id)o.push({id:p[0],why:avoid[k],by:'them'})});return o}
function pairInfo(a,b){var ds=[];hist.forEach(function(h){h.tables.forEach(function(t){if(t.indexOf(a)>=0&&t.indexOf(b)>=0)ds.push(h)})});
  return {a:a,b:b,dinners:ds,n:ds.length,again:flagged(a,b),aToB:!!seeAgain[a+'>'+b],bToA:!!seeAgain[b+'>'+a],avoid:avoidPair(a,b),ind:!!(byId[a].industry&&byId[a].industry===byId[b].industry)}}
function met(a,b){var p=pairInfo(a,b);return p.n?p.dinners[p.n-1]:null}
function flagged(a,b){return !!(seeAgain[a+'>'+b]||seeAgain[b+'>'+a])}
function sat(id){var o={};hist.forEach(function(n){n.tables.forEach(function(t){if(t.indexOf(id)>=0)t.forEach(function(x){if(x!==id)o[x]=1})})});return Object.keys(o)}
function seeList(id){return Object.keys(seeAgain).filter(function(k){return k.split('>')[0]===id}).map(function(k){return k.split('>')[1]})}

/* richer CRM fields */
var STREETS=['Alder Row','Linden Court','Harbor Lane','Meridian Place','Larkspur Street','Cobalt Avenue','Ember Street','Gable Way','Wren Terrace','Isle Road'];
var ASSIST=['Dana Whitcombe','Priya Lenox','Marguerite Hale','Ines Calder','Josephine Park','Talia Brandt','Noor Castellane','Mira Delacroix'];
var PREFER=['Text','Email','Email','Phone call'];
var slug=function(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'')};
members.forEach(function(m,i){
  var sl=slug(m.company);
  m.pemail=m.email;m.wemail=m.first.toLowerCase()+'@'+sl+'.example';
  m.wphone='(212) 555-0'+(200+i);m.web=sl+'.example';
  m.addr=(10+Math.floor(R2()*480))+' '+pick2(STREETS)+(R2()<0.5?', Floor '+(2+Math.floor(R2()*18)):'');
  m.cityline=m.city==='NYC'?'New York, NY 100'+(10+Math.floor(R2()*20)):(m.city==='Denver'?'Denver, CO 80202':'Austin, TX 78701');
  m.linkedin='linkedin.com/in/'+m.first.toLowerCase()+'-'+m.last.toLowerCase()+'-demo';
  m.assist=R2()<0.25?pick2(ASSIST):'';m.prefer=pick2(PREFER);
  m.tier=m.status==='Access tier'?'Access tier':'Member';
  var rf=pick2(pool);m.referrer=(m.entered==='Referred by a member'&&rf!==m)?rf.id:'';
});

/* spread the January 19 guests across industries so a table can hold seven different ones */
C.slice(0,21).forEach(function(m,i){m.industry=INDUSTRIES[i%8]});
var IND_COL={'Technology':'#3B6E8F','Health and life sciences':'#5E9A7A','Finance and investing':'#C2913E','Consumer and retail':'#B5605A','Media and creative':'#8E6AA6','Legal and professional services':'#6D7480','Real estate':'#9A7B4F','Nonprofit and education':'#4C8F8B'};
var JAN='2027-01-19';
var events=[],evById={};
function addEv(e){events.push(e);evById[e.id]=e}
function salon(id,name,date,n,reg,test){
  var ok=function(m){return m.status!=='Declined'&&(!m.joined||m.joined<=date)};
  var a=shuffle2(members.filter(function(m){return ok(m)&&test(m)})).concat(shuffle2(members.filter(function(m){return ok(m)&&!test(m)}))).slice(0,n);
  addEv({id:id,name:name,date:date,kind:'Salon',cap:30,price:45,done:true,reg:reg,att:n,attendees:ids_(a)});
}
salon('s1','Founders salon, October','2026-10-14',24,27,function(m){return /Founder/.test(m.role)});
salon('s2','Executives salon, November','2026-11-12',21,24,function(m){return m.ctype!=='Her own venture'});
salon('s3','Investors evening, December','2026-12-03',17,19,function(m){return m.customer==='Investors'||/Investor|Principal|Venture/.test(m.role)});
hist.forEach(function(h,k){addEv({id:['d1','d2','d3'][k],name:h.label,date:h.date,kind:'Supper club',cap:18,price:0,done:true,reg:18,att:18,hist:h,
  attendees:h.tables.reduce(function(a,t){return a.concat(t)},[])})});
addEv({id:'jan',name:'Supper club, January',date:JAN,kind:'Supper club',reg:21,att:0,cap:42,price:0,done:false,attendees:[]});
addEv({id:'feb',name:'Supper club, February',date:'2027-02-16',kind:'Supper club',reg:0,att:0,cap:42,price:0,done:false,attendees:[]});
addEv({id:'mar',name:'Supper club, March',date:'2027-03-16',kind:'Supper club',reg:0,att:0,cap:42,price:0,done:false,attendees:[]});
members.forEach(function(m){
  m.events=events.filter(function(e){return e.done&&e.attendees.indexOf(m.id)>=0}).sort(function(a,b){return a.date<b.date?-1:1});
  m.nEvents=m.events.length;m.lastEvent=m.nEvents?m.events[m.nEvents-1].date:'';
  var d=[],c=0;hist.forEach(function(n){n.tables.forEach(function(t){if(t.indexOf(m.id)>=0){c++;d.push(n.date)}})});m.dinners=c;m.lastDinner=d.sort().slice(-1)[0]||'';
});

/* January 19 night */
var TABLES={T1:{name:'Table 1',rest:'Marlowe and Finch',hood:'Tribeca',noise:'Quiet',host:C[4].id},
 T2:{name:'Table 2',rest:'The Larder Room',hood:'West Village',noise:'Moderate',host:C[5].id,stairs:true},
 T3:{name:'Table 3',rest:'Osteria Verde',hood:'Flatiron',noise:'Moderate',host:C[6].id}};
var seat={};C.slice(0,21).forEach(function(m){seat[m.id]='U'});
var attend={};C.slice(0,21).forEach(function(m){attend[m.id]='Confirmed'});
var others=C.slice(21);others.forEach(function(m,k){attend[m.id]=k<9?'Declined':'Invited'});
var confirmed=C.slice(0,21);

/* Luma registrations whose email matches no member */
var unmatched=[
 {id:'u1',first:'Rosalind',last:'Beaumont',email:'rosalind@beaumontstudio.example',company:'Beaumont Studio',role:'Founder',ev:'jan',at:'Dec 6, 7:42 pm',how:'Referred by',ref:C[11].id},
 {id:'u2',first:'Tessa',last:'Marchetti',email:'tessa.marchetti@example.com',company:'Marchetti Legal',role:'Managing Partner',ev:'jan',at:'Dec 6, 9:15 pm',how:'Found the event on Luma',ref:''},
 {id:'u3',first:'Annika',last:'Solberg',email:'annika@solbergfoods.example',company:'Solberg Foods',role:'Co-founder',ev:'jan',at:'Dec 7, 8:03 am',how:'Referred by',ref:C[14].id}];
