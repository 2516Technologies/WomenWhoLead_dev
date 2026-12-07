
/* ---------- seating logic ---------- */
function at(t){return confirmed.filter(function(m){return seat[m.id]===t}).map(function(m){return m.id})}
function analyze(ids,t){
  var prov=0,ind={},stairs=[],pairs=[];
  ids.forEach(function(id){var m=byId[id];if(m.opr==='Service provider')prov++;ind[m.industry]=(ind[m.industry]||0)+1;
    if(t&&TABLES[t]&&TABLES[t].stairs&&m.diet==='Step-free access needed')stairs.push(id)});
  for(var a=0;a<ids.length;a++)for(var b=a+1;b<ids.length;b++){var p=pairInfo(ids[a],ids[b]);if(p.n||p.again||p.avoid||p.ind)pairs.push(p)}
  return {prov:prov,pairs:pairs,stairs:stairs,ind:ind};
}
function tableScore(t,ids){
  var a=analyze(ids,t),s=0;
  if(a.prov>2)s-=30*(a.prov-2);
  s-=500*a.stairs.length;
  a.pairs.forEach(function(p){if(p.avoid)s-=1000;else{if(p.again)s+=60;else if(p.n)s-=40;if(p.ind)s-=90}});
  s+=(ids.length*(ids.length-1)/2-a.pairs.filter(function(p){return p.n}).length); /* small reward for every brand new pairing */
  return s;
}
function recommendOnce(seed){
  var rr=rng(seed),T=['T1','T2','T3'],asg={T1:[],T2:[],T3:[]};
  T.forEach(function(t){asg[t].push(TABLES[t].host)});
  var hostSet={};T.forEach(function(t){hostSet[TABLES[t].host]=1});
  var rest=confirmed.map(function(m){return m.id}).filter(function(id){return !hostSet[id]});
  for(var i=rest.length-1;i>0;i--){var j=Math.floor(rr()*(i+1)),x=rest[i];rest[i]=rest[j];rest[j]=x}
  rest.forEach(function(id,k){asg[T[k%3]].push(id)});
  var sc={};T.forEach(function(t){sc[t]=tableScore(t,asg[t])});
  var N=7000;
  for(var it=0;it<N;it++){
    var t1=T[Math.floor(rr()*3)],t2=T[Math.floor(rr()*3)];if(t1===t2)continue;
    var i1=1+Math.floor(rr()*(asg[t1].length-1)),i2=1+Math.floor(rr()*(asg[t2].length-1));
    var a=asg[t1][i1],b=asg[t2][i2];asg[t1][i1]=b;asg[t2][i2]=a;
    var n1=tableScore(t1,asg[t1]),n2=tableScore(t2,asg[t2]),d=n1+n2-sc[t1]-sc[t2],temp=14*(1-it/N);
    if(d>=0||(temp>0.5&&rr()<Math.exp(d/temp))){sc[t1]=n1;sc[t2]=n2}else{asg[t1][i1]=a;asg[t2][i2]=b}
  }
  return {asg:asg,score:sc.T1+sc.T2+sc.T3};
}
function recommend(){
  var best=null;
  for(var k=0;k<8;k++){var r=recommendOnce(31+k*17);if(!best||r.score>best.score)best=r}
  confirmed.forEach(function(m){seat[m.id]='U'});
  ['T1','T2','T3'].forEach(function(t){best.asg[t].forEach(function(id){seat[id]=t})});
}
function check(){
  var r={repeatList:[],agMiss:[],indList:[],over:0,prov:0,repeat:0,avoid:0,agKept:0,agTotal:0,avTotal:0,host:0,stairs:0,ind:0,needs:0,unseated:at('U').length};
  ['T1','T2','T3'].forEach(function(t){var ids=at(t),a=analyze(ids,t);
    if(ids.length>7)r.over++;if(a.prov>2)r.prov++;
    a.pairs.forEach(function(p){if(p.n&&!p.again&&!p.avoid){r.repeat++;r.repeatList.push(p)}});
    r.avoid+=a.pairs.filter(function(p){return p.avoid}).length;
    r.agKept+=a.pairs.filter(function(p){return p.again&&!p.avoid}).length;
    if(ids.indexOf(TABLES[t].host)<0)r.host++;r.stairs+=a.stairs.length;a.pairs.forEach(function(p){if(p.ind){r.ind++;r.indList.push(p)}})});
  for(var a=0;a<confirmed.length;a++){var m=confirmed[a];if(m.diet==='Step-free access needed')r.needs++;
    for(var b=a+1;b<confirmed.length;b++){if(flagged(m.id,confirmed[b].id)){r.agTotal++;if(!(seat[m.id]!=='U'&&seat[m.id]===seat[confirmed[b].id]))r.agMiss.push([m.id,confirmed[b].id])}if(avoidPair(m.id,confirmed[b].id))r.avTotal++}}
  return r;
}
recommend();

/* ---------- helpers for views ---------- */
var short=function(m){return m.first+' '+m.last.charAt(0)+'.'};
var nm=function(id){return esc(byId[id].name)};
var chip=function(id){return '<span class="chip" data-open="'+id+'">'+nm(id)+'</span>'};
var dshort=function(d){return d?new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}):''};
var issuesFor=function(t){var a=analyze(at(t),t);return (a.prov>2?1:0)+a.pairs.filter(function(p){return p.avoid||(p.n&&!p.again)||p.ind}).length+a.stairs.length};
function why(p){return owner()&&p.avoid?' ('+esc(p.avoid)+')':''}
function labelTables(){
  $$('.tw table').forEach(function(t){var heads=$$('th',t).map(function(h){return h.textContent});
    $$('tbody tr',t).forEach(function(tr){$$('td',tr).forEach(function(td,i){td.setAttribute('data-label',heads[i]||'');
      if(!(td.firstElementChild&&td.firstElementChild.classList.contains('cv')))td.innerHTML='<div class="cv">'+td.innerHTML+'</div>'})})});
}


function unmatchedHtml(){
  if(!unmatched.length)return '';
  var n=unmatched.length;
  var rows=unmatched.map(function(u){return '<div class="row"><div class="t"><b>'+esc(u.first+' '+u.last)+'</b><span class="sub">'+esc(u.role)+', '+esc(u.company)+' · '+esc(u.email)+'</span><span class="sub">Registered for '+esc(evById[u.ev].name)+' · '+esc(u.at)+' · '+esc(u.how)+(u.ref?' '+esc(byId[u.ref].name):'')+'</span></div><span class="btns"><button class="btn sm" data-act="mailu" data-id="'+u.id+'">'+(u.emailed?'Emailed \u2713':'Email')+'</button> <button class="btn sm" data-act="addu" data-id="'+u.id+'">Add as Prospect</button> <button class="btn sm ghost" data-act="dismissu" data-id="'+u.id+'">Dismiss</button></span></div>'}).join('');
  var mail='From: Women Who Lead <donotreply@womenwholead.info>\nTo: jamie@jforcellc.com\nSubject: '+n+' Luma registration'+(n>1?'s are':' is')+' not in your member list\n\nHi Jamie,\n\nThese people registered for '+evById.jan.name+' on Luma, but their email address matches nobody in the hub:\n\n'+unmatched.map(function(u){return '  \u2022 '+u.first+' '+u.last+', '+u.email+' ('+u.at+')'}).join('\n')+'\n\nOpen the hub and go to Overview to add them as prospects or dismiss them.\n\nThe hub';
  return '<div class="card alert"><h2>'+n+' Luma registration'+(n>1?'s':'')+' not in the CRM <span class="pill warn">Needs a look</span></h2>'+
   '<p class="lead">Luma tells the hub about every new registration as it happens. These emails match no member, so they are flagged here and an alert email went to jamie@jforcellc.com from donotreply@womenwholead.info.</p>'+rows+
   '<details class="al"><summary>See the alert email</summary><div class="prev" style="margin-top:8px">'+esc(mail)+'</div></details></div>';
}
function newProspect(u){
  var id='m'+members.length,m={id:id,first:u.first,last:u.last,name:u.first+' '+u.last,email:u.email,pemail:u.email,wemail:u.email,mobile:'',wphone:'',
   company:u.company,role:u.role,industry:'',stage:'',customer:'',opr:'Operator',ctype:'Her own venture',city:'NYC',hood:'',status:'Prospect',joined:'',entered:'Registered on Luma',
   next90:'',help:'',outside:'',diet:'',never:[],host:'No',hosting:false,notes:'',release:false,tier:'Member',addr:'',cityline:'',web:'',linkedin:'',assist:'',prefer:'Email',
   referrer:u.ref||'',events:[],nEvents:0,lastEvent:'',dinners:0,lastDinner:''};
  members.push(m);byId[id]=m;return m;
}

/* ---------- views ---------- */
var V={};
V.overview=function(){
  var app=members.filter(function(m){return m.status==='Applied'});
  var out=payments.filter(function(p){return p.st==='Pending'||p.st==='Failed'}).reduce(function(s,p){return s+p.amt},0);
  var active=members.filter(function(m){return m.status==='Active'}).length;
  var notSeated=pool.slice().sort(function(a,b){return (a.lastDinner||'')<(b.lastDinner||'')?-1:(a.lastDinner===b.lastDinner?a.last.localeCompare(b.last):1)}).slice(0,6);
  var unseated=at('U').length;
  var tabs=['T1','T2','T3'].map(function(t){var issues=issuesFor(t);
    return '<div class="row"><div class="t"><b>'+TABLES[t].name+' · '+esc(TABLES[t].rest)+'</b><span class="sub">'+at(t).length+' seated · host '+nm(TABLES[t].host)+'</span></div>'+(issues?'<span class="pill warn">'+issues+' to review</span>':'<span class="pill good">Looks good</span>')+'</div>'}).join('');
  return '<div class="top"><div><h1>Good morning, Jamie</h1><p>Monday, December 7, 2026. Here is where things stand.</p></div></div>'+unmatchedHtml()+
  '<div class="kpis">'+
  '<div class="kpi"><div class="l">Active members</div><div class="v num">'+active+'</div><div class="s">'+pool.length+' in the seating pool</div></div>'+
  '<div class="kpi"><div class="l">Applications to review</div><div class="v num">'+app.length+'</div><div class="s">oldest first</div></div>'+
  '<div class="kpi"><div class="l">January 19 confirmed</div><div class="v num">'+confirmed.length+'</div><div class="s">of '+pool.length+' invited · '+unseated+' not yet seated</div></div>'+
  '<div class="kpi"><div class="l">Dues outstanding</div><div class="v num">'+money(out)+'</div><div class="s">pending or failed</div></div></div>'+
  '<div class="grid g2"><div class="card"><h2>Applications to review</h2>'+
  (app.length?app.map(function(m){return '<div class="row"><div class="t"><b>'+esc(m.name)+'</b><span class="sub">'+esc(m.role)+', '+esc(m.company)+' · '+esc(m.entered)+'</span></div><span class="btns"><button class="btn sm" data-act="approve" data-id="'+m.id+'">Approve</button> <button class="btn sm ghost" data-act="decline" data-id="'+m.id+'">Decline</button></span></div>'}).join(''):'<p class="sub">Nothing waiting. Applications land here from the form.</p>')+'</div>'+
  '<div class="card"><h2>January 19 dinner night</h2>'+tabs+'<div style="margin-top:12px"><button class="btn sm" data-go="events/jan">Open the event and seating</button></div></div>'+
  '<div class="card"><h2>Not seated in a while</h2><p class="lead">Active members sorted by last dinner, blanks first.</p>'+
  notSeated.map(function(m){return '<div class="row click" data-open="'+m.id+'" style="cursor:pointer"><div class="t"><b>'+esc(m.name)+'</b><span class="sub">'+esc(m.company)+'</span></div><span class="sub">'+(m.lastDinner?'Last '+fmt(m.lastDinner):'Never seated')+'</span></div>'}).join('')+'</div>'+
  '<div class="card"><h2>What this demo covers</h2><p class="lead">Full member profiles, a map of who has sat with whom and who asked not to, events with recommended seating, dues, email to segments, and a sponsor pipeline. Switch to Admin team in the menu to see what stays owner-only.</p><div class="chips"><span class="pill">100 fictional members</span><span class="pill">3 dinners of history</span><span class="pill">No real emails sent</span></div></div></div>';
};

/* members: directory */
function memberRows(){
  var q=S.q.toLowerCase();
  return members.filter(function(m){return (!S.fs||m.status===S.fs)&&(!S.fi||m.industry===S.fi)&&(!S.fc||m.city===S.fc)&&(!q||(m.name+' '+m.company+' '+m.role+' '+m.wemail+' '+m.pemail).toLowerCase().indexOf(q)>=0)});
}
function rowsHtml(list){return list.map(function(m){return '<tr class="click" data-open="'+m.id+'"><td><b>'+esc(m.name)+'</b><div class="sub">'+esc(m.role)+'</div></td><td>'+esc(m.company)+'<div class="sub">'+esc(m.industry)+'</div></td><td>'+esc(m.wemail)+'<div class="sub">'+esc(m.mobile)+'</div></td><td>'+sp(m.status)+'</td><td>'+esc(m.city)+'<div class="sub">'+esc(m.hood)+'</div></td><td class="num">'+m.nEvents+'</td><td class="sub">'+(m.lastEvent?fmt(m.lastEvent):'None')+'</td></tr>'}).join('')}
function directoryHtml(){
  var list=memberRows();
  var opt=function(a,v,lbl){return '<option value="">All '+lbl+'</option>'+a.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')};
  return '<div class="tools"><input id="q" type="search" placeholder="Search name, company, role, or email" value="'+esc(S.q)+'" aria-label="Search members">'+
  '<select id="fs" aria-label="Status">'+opt(plan.map(function(p){return p[0]}),S.fs,'statuses')+'</select>'+
  '<select id="fi" aria-label="Industry">'+opt(INDUSTRIES,S.fi,'industries')+'</select>'+
  '<select id="fc" aria-label="City">'+opt(['NYC','Denver','Other'],S.fc,'cities')+'</select><span class="sub" id="cnt">'+list.length+' shown</span></div>'+
  '<div class="tw scroll"><table><thead><tr><th>Member</th><th>Company</th><th>Email and mobile</th><th>Status</th><th>City</th><th>Events</th><th>Last event</th></tr></thead><tbody id="mrows">'+rowsHtml(list)+'</tbody></table></div>';
}

/* members: connections map */
function mxOrder(){
  if(S.cscope==='jan'){var o={T1:0,T2:1,T3:2,U:3};return confirmed.slice().sort(function(a,b){return o[seat[a.id]]-o[seat[b.id]]||a.last.localeCompare(b.last)})}
  return pool.slice().sort(function(a,b){return a.last.localeCompare(b.last)||a.first.localeCompare(b.first)});
}
function mxSvg(){
  var ms=mxOrder(),n=ms.length,jan=S.cscope==='jan',cs=jan?30:11,L=jan?150:4,Tp=jan?100:4,W=L+n*cs+4,H=Tp+n*cs+4,o=[];
  var fi=-1;ms.forEach(function(m,i){if(m.id===S.cfocus)fi=i});
  o.push('<svg class="mx" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Grid of who has sat with whom">');
  var lastGroup='';
  ms.forEach(function(m,i){
    if(jan){var g=seat[m.id],col=IND_COL[m.industry]||'#999';
      o.push('<circle cx="'+(L-8)+'" cy="'+(Tp+i*cs+cs/2)+'" r="4.5" fill="'+col+'"><title>'+esc(m.industry)+'</title></circle>');
      o.push('<text x="'+(L-19)+'" y="'+(Tp+i*cs+cs/2+4)+'" text-anchor="end"'+(m.id===S.cfocus?' font-weight="700"':'')+'>'+(g==='U'?'—':g)+' · '+esc(short(m))+'</text>');
      o.push('<circle cx="'+(L+i*cs+cs/2)+'" cy="'+(Tp-5)+'" r="4.5" fill="'+col+'"/>');
      o.push('<text transform="translate('+(L+i*cs+cs/2+4)+','+(Tp-14)+') rotate(-55)"'+(m.id===S.cfocus?' font-weight="700"':'')+'>'+esc(short(m))+'</text>');
      if(g!==lastGroup&&i>0){o.push('<line x1="0" x2="'+W+'" y1="'+(Tp+i*cs)+'" y2="'+(Tp+i*cs)+'" stroke="#041434" stroke-opacity=".28"/><line y1="0" y2="'+H+'" x1="'+(L+i*cs)+'" x2="'+(L+i*cs)+'" stroke="#041434" stroke-opacity=".28"/>')}
      lastGroup=g}
  });
  ms.forEach(function(a,i){ms.forEach(function(b,j){
    var x=L+j*cs+1,y=Tp+i*cs+1,w=cs-2,fill;
    if(i===j){o.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="2" fill="#E6D8D5"/>');return}
    var p=pairInfo(a.id,b.id);
    fill=p.avoid?'#B3412F':(p.n>=3?'#8C4F49':(p.n===2?'#B97F78':(p.n===1?'#D4AEAA':'#F6EEED')));
    var same=jan&&seat[a.id]!=='U'&&seat[a.id]===seat[b.id];
    o.push('<rect data-pa="'+a.id+'" data-pb="'+b.id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="2" fill="'+fill+'"'+(same?' stroke="#041434" stroke-width="1.6"':'')+'/>');
    if(p.ind){var tz=jan?9:4;o.push('<path d="M'+(x+w-tz)+' '+y+'L'+(x+w)+' '+y+'L'+(x+w)+' '+(y+tz)+'Z" fill="#E0A100" pointer-events="none"/>')}
    if(p.again&&!p.avoid)o.push('<circle cx="'+(x+w/2)+'" cy="'+(y+w/2)+'" r="'+(jan?5:2.4)+'" fill="#2F7D5B" stroke="#fff" stroke-width="'+(jan?1.2:.6)+'" pointer-events="none"/>');
    if(p.avoid)o.push('<path d="M'+(x+w*.28)+' '+(y+w*.28)+'L'+(x+w*.72)+' '+(y+w*.72)+'M'+(x+w*.72)+' '+(y+w*.28)+'L'+(x+w*.28)+' '+(y+w*.72)+'" stroke="#fff" stroke-width="'+(jan?2:1.2)+'" pointer-events="none"/>');
  })});
  if(fi>=0){o.push('<rect x="'+L+'" y="'+(Tp+fi*cs)+'" width="'+(n*cs)+'" height="'+cs+'" fill="#041434" fill-opacity=".08" pointer-events="none"/><rect x="'+(L+fi*cs)+'" y="'+Tp+'" width="'+cs+'" height="'+(n*cs)+'" fill="#041434" fill-opacity=".08" pointer-events="none"/>')}
  o.push('</svg>');return o.join('');
}
function pairText(a,b){
  var p=pairInfo(a,b),A=byId[a],B=byId[b],lines=[];
  lines.push('<b>'+esc(A.name)+' and '+esc(B.name)+'</b>');
  lines.push(p.n?'Sat together '+p.n+(p.n>1?' times':' time')+': '+p.dinners.map(function(h){return dshort(h.date)}).join(', ')+'.':'Have never sat together.');
  lines.push(p.aToB&&p.bToA?'Each asked to see the other again.':(p.aToB?esc(A.first)+' asked to see '+esc(B.first)+' again.':(p.bToA?esc(B.first)+' asked to see '+esc(A.first)+' again.':'No request to meet again.')));
  lines.push(p.ind?'<span class="amber">Same industry: '+esc(A.industry)+'.</span>':'Different industries: '+esc(A.industry)+' and '+esc(B.industry)+'.');
  if(p.avoid)lines.push('<span class="neg">Do not seat together.</span>'+why(p));
  if(seat[a]&&seat[b]&&seat[a]!=='U'&&seat[a]===seat[b])lines.push('January 19: currently at '+TABLES[seat[a]].name+' together.');
  return lines.join('<br>');
}
function focusText(id){
  var m=byId[id],s=sat(id),w=seeList(id),av=avoidList(id);
  return '<b>'+esc(m.name)+'</b> · '+esc(m.company)+'<br><i class="idot" style="background:'+(IND_COL[m.industry]||'#999')+'"></i>'+esc(m.industry)+'<br>Sat with '+s.length+' people across '+m.dinners+' dinner'+(m.dinners===1?'':'s')+'.'+
   '<div class="grp"><span class="sub">Would see again</span><br>'+(w.length?w.map(chip).join(''):'<span class="sub">No one yet</span>')+'</div>'+
   '<div class="grp"><span class="sub">Do not seat with</span><br>'+(av.length?av.map(function(o){return chip(o.id)+(owner()&&o.why?'<span class="sub">'+esc(o.why)+'</span> ':'')}).join(''):'<span class="sub">No requests</span>')+'</div>'+
   '<div style="margin-top:8px"><button class="btn sm ghost" data-open="'+id+'">Open profile</button></div>';
}
var KL={sat:'Pairs who have sat together',again:'Pairs who asked to meet again',avoid:'Do-not-seat requests',repeat:'Repeat pairs at January 19 tables',ind:'Same industry at January 19 tables'};
function pairLists(ms){
  var o={sat:[],again:[],avoid:[],repeat:[],ind:[]},jan=S.cscope==='jan';
  for(var a=0;a<ms.length;a++)for(var b=a+1;b<ms.length;b++){var p=pairInfo(ms[a].id,ms[b].id),same=jan&&seat[ms[a].id]!=='U'&&seat[ms[a].id]===seat[ms[b].id];
    if(p.n)o.sat.push(p);if(p.again)o.again.push(p);if(p.avoid)o.avoid.push(p);
    if(same&&p.n&&!p.again&&!p.avoid)o.repeat.push(p);if(same&&p.ind)o.ind.push(p)}
  return o;
}
function kdetail(k,p){
  var A=byId[p.a],B=byId[p.b];
  if(k==='sat')return 'Sat together: '+p.dinners.map(function(h){return dshort(h.date)}).join(', ');
  if(k==='again')return p.aToB&&p.bToA?'Each asked to see the other again':esc((p.aToB?A:B).first)+' asked to see '+esc((p.aToB?B:A).first)+' again';
  if(k==='avoid')return 'Do not seat together'+(owner()?(p.avoid?' · '+esc(p.avoid):''):' · reason hidden');
  if(k==='repeat')return 'Both at '+TABLES[seat[p.a]].name+' · met '+dshort(p.dinners[p.n-1].date);
  return 'Both at '+TABLES[seat[p.a]].name+' · '+esc(A.industry);
}
function klistHtml(lists){
  var k=S.klist;if(!k||!lists[k])return '';
  var rows=lists[k].slice().sort(function(x,y){return byId[x.a].last.localeCompare(byId[y.a].last)}).map(function(p){
    return '<div class="prow" data-pa="'+p.a+'" data-pb="'+p.b+'"><div class="t">'+chip(p.a)+' <span class="sub">and</span> '+chip(p.b)+'<span class="sub">'+kdetail(k,p)+'</span></div><span class="sub">Details</span></div>'}).join('');
  return '<div class="card" id="kl" style="margin-bottom:12px"><div class="khead"><h2>'+KL[k]+' ('+lists[k].length+')</h2><button class="btn sm ghost" data-klist="">Close</button></div>'+
   (rows?'<div class="klist">'+rows+'</div>':'<p class="sub" style="margin:8px 0 0">None.</p>')+'</div>';
}
function connectionsHtml(){
  var ms=mxOrder(),jan=S.cscope==='jan',lists=pairLists(ms);
  var sel='<select id="cfocus" aria-label="Focus on a member"><option value="">Focus on a member</option>'+ms.slice().sort(function(x,y){return x.name.localeCompare(y.name)}).map(function(m){return '<option value="'+m.id+'"'+(m.id===S.cfocus?' selected':'')+'>'+esc(m.name)+'</option>'}).join('')+'</select>';
  var kp=function(k,label){return '<button class="kpi click" data-klist="'+k+'" aria-pressed="'+(S.klist===k)+'"><div class="l">'+label+'</div><div class="v num">'+lists[k].length+'</div><div class="s">View the list</div></button>'};
  var inds=Object.keys(IND_COL).filter(function(k){return ms.some(function(m){return m.industry===k})});
  return '<p class="lead">Each square is a pair of members. Tap a square for the details, tap a number to see its list, or pick a member to highlight their row.</p>'+
  '<div class="tools"><div class="tabs sm"><button data-cscope="jan" aria-pressed="'+jan+'">January 19 guests (21)</button><button data-cscope="pool" aria-pressed="'+(!jan)+'">All active members ('+pool.length+')</button></div>'+sel+'</div>'+
  '<div class="kpis">'+kp('sat','Pairs seated together before')+kp('again','Asked to meet again')+kp('avoid','Do-not-seat requests')+(jan?kp('repeat','Repeat pairs at Jan 19 tables')+kp('ind','Same industry at Jan 19 tables'):'')+'</div>'+
  klistHtml(lists)+
  '<div class="card"><div class="leg"><span><i style="background:#F6EEED;border:1px solid #E8DEDC"></i>Never met</span><span><i style="background:#D4AEAA"></i>Sat once</span><span><i style="background:#B97F78"></i>Twice</span><span><i style="background:#8C4F49"></i>Three times</span><span><i style="background:#2F7D5B;border-radius:50%"></i>Would see again</span><span><i style="background:#B3412F"></i>Do not seat</span><span><i class="tri"></i>Same industry</span>'+(jan?'<span><i style="background:#fff;border:2px solid #041434"></i>Same table on Jan 19</span>':'')+'</div>'+
  (jan?'<div class="leg">'+inds.map(function(k){return '<span><i class="idot" style="background:'+IND_COL[k]+'"></i>'+esc(k)+'</span>'}).join('')+'</div>':'')+
  '<div class="mx-scroll" id="mx">'+mxSvg()+'</div></div>'+
  '<div class="card" id="pairinfo" style="margin-top:12px">'+(S.cfocus?focusText(S.cfocus):'<span class="sub">Tap a square to see that pair, or pick a member above.</span>')+'</div>';
}
V.members=function(){
  return '<div class="top"><div><h1>Members</h1><p>Everyone who has applied, attended, or been invited.</p></div><button class="btn ghost" data-act="export"'+(owner()?'':' disabled title="Owner only"')+'>Export CSV</button></div>'+
  '<div class="tabs"><button data-mtab="directory" aria-pressed="'+(S.mtab==='directory')+'">Directory</button><button data-mtab="connections" aria-pressed="'+(S.mtab==='connections')+'">Connections</button></div>'+
  (S.mtab==='connections'?connectionsHtml():directoryHtml());
};

/* events */
function evStatus(e){return e.done?'<span class="pill mute">Held</span>':(e.reg?'<span class="pill good">Open</span>':'<span class="pill mute">Planned</span>')}
function evRows(list){return list.map(function(e){var pct=Math.round(e.reg/e.cap*100);
  return '<tr class="click" data-go="events/'+e.id+'"><td><b>'+esc(e.name)+'</b><div class="sub">'+e.kind+(e.kind==='Supper club'?' · seating inside':'')+'</div>'+(e.id==='jan'&&unmatched.length?'<span class="pill warn">'+unmatched.length+' not in CRM</span>':'')+'</td><td>'+fmt(e.date)+'</td><td class="num">'+(e.done?e.att+' attended':e.reg+' of '+e.cap)+'<div class="meter" style="width:120px;margin-top:4px"><i style="width:'+pct+'%"></i></div></td><td>'+(e.price?money(e.price)+' per ticket':'Members pay at the table')+'</td><td>'+evStatus(e)+'</td></tr>'}).join('')}
function evTable(list){return '<div class="tw"><table><thead><tr><th>Event</th><th>Date</th><th>Guests</th><th>Ticket</th><th>Status</th></tr></thead><tbody>'+evRows(list)+'</tbody></table></div>'}
function card(m,edit){
  var t=seat[m.id],ids=at(t),tags='';
  tags+='<span class="pill '+(m.opr==='Service provider'?'warn':'mute')+'">'+esc(m.opr)+'</span><span class="pill mute"><i class="idot" style="background:'+(IND_COL[m.industry]||'#999')+'"></i>'+esc(m.industry)+'</span>';
  if(TABLES[t]&&TABLES[t].host===m.id)tags+='<span class="pill good">Host</span>';
  if(m.diet)tags+='<span class="pill '+(m.diet==='Step-free access needed'&&TABLES[t]&&TABLES[t].stairs?'crit':'mute')+'">'+esc(m.diet)+'</span>';
  var metN=0,again=[],av=[];ids.forEach(function(x){if(x===m.id)return;var p=pairInfo(x,m.id);if(p.avoid)av.push(x);else if(p.again)again.push(x);else if(p.n)metN++});
  if(metN)tags+='<span class="pill mute" title="Has already sat with '+metN+' at this table">met '+metN+'</span>';
  again.forEach(function(x){tags+='<span class="pill good" title="Asked to see again">with '+esc(byId[x].first)+'</span>'});
  av.forEach(function(x){tags+='<span class="pill crit">avoid '+esc(byId[x].first)+'</span>'});
  var mv=edit?'<label class="mv">Move to <select data-move="'+m.id+'" aria-label="Move '+esc(m.name)+'">'+['U','T1','T2','T3'].map(function(k){return '<option value="'+k+'"'+(k===t?' selected':'')+'>'+(k==='U'?'Unseated':TABLES[k].name)+'</option>'}).join('')+'</select></label>':'';
  return '<div class="mc" '+(edit?'draggable="true" ':'')+'data-id="'+m.id+'"><b>'+esc(m.name)+'</b><span>'+esc(m.role)+', '+esc(m.company)+'</span><div class="tags">'+tags+'</div>'+mv+'</div>';
}
function notesFor(t,ids){
  var a=analyze(ids,t),notes='';
  a.pairs.forEach(function(p){var A=nm(p.a),B=nm(p.b);
    if(p.avoid)notes+='<div class="note crit">Do not seat together: '+A+' and '+B+why(p)+'</div>';
    else if(p.again)notes+='<div class="note good">Asked to see each other again: '+A+' and '+B+(p.n?' (met '+p.n+'x)':' (new connection)')+'</div>';
    else if(p.n)notes+='<div class="note warn">Already sat together ('+esc(dshort(p.dinners[p.n-1].date))+'): '+A+' and '+B+'</div>';
    if(p.ind)notes+='<div class="note warn">Same industry ('+esc(byId[p.a].industry)+'): '+A+' and '+B+'</div>'});
  a.stairs.forEach(function(id){notes+='<div class="note crit">'+nm(id)+' needs step-free access and this venue has stairs.</div>'});
  if(a.prov>2)notes+='<div class="note warn">More than two service providers. Move one to another table.</div>';
  if(ids.length>7)notes+='<div class="note crit">Over seven guests at this table.</div>';
  var diets={};ids.forEach(function(id){var d=byId[id].diet;if(d)diets[d]=(diets[d]||0)+1});
  var dk=Object.keys(diets);if(dk.length)notes+='<div class="note info">Tell the restaurant: '+dk.map(function(k){return esc(k.toLowerCase())+' ×'+diets[k]}).join(', ')+'</div>';
  if(!notes||!/note (crit|warn)/.test(notes))notes='<div class="note good">No repeats, no do-not-seat conflicts, no provider overload.</div>'+notes;
  return notes;
}
function boardHtml(){
  var cols=['U','T1','T2','T3'].map(function(t){
    var ids=at(t),head;
    if(t==='U')head='<b>Unseated</b><span class="sub">'+ids.length+' confirmed, waiting for a table</span>';
    else{var a=analyze(ids,t),T=TABLES[t];
      head='<b>'+T.name+'</b><span class="sub">'+esc(T.rest)+', '+esc(T.hood)+' · '+T.noise+(T.stairs?' · stairs':' · step-free')+'</span><div class="chips"><span class="pill '+(ids.length>7?'crit':'mute')+'">'+ids.length+' of 7</span><span class="pill '+(a.prov>2?'warn':'mute')+'">'+a.prov+' provider'+(a.prov===1?'':'s')+'</span></div>'}
    return '<section class="col" data-col="'+t+'"><header>'+head+'</header><div class="cards">'+ids.map(function(id){return card(byId[id],true)}).join('')+'</div>'+(t==='U'?'':'<div class="notes">'+notesFor(t,ids)+'</div>')+'</section>';
  }).join('');
  return '<div class="board" id="board">'+cols+'</div>';
}
function criteriaHtml(){
  var c=check();
  var rows=[
   [c.unseated===0,'Everyone confirmed has a seat',c.unseated?c.unseated+' still unseated':'All '+confirmed.length+' seated'],
   [c.over===0,'Seven or fewer at each table',c.over?c.over+' table over seven':'Every table at seven or fewer'],
   [c.prov===0,'Two or fewer service providers per table',c.prov?c.prov+' table with too many':'Providers spread out'],
   [c.repeat===0,'No repeat table-mates, unless one asked to see the other again',c.repeat?c.repeatList.map(function(p){return byId[p.a].name+' and '+byId[p.b].name+' (met '+dshort(p.dinners[p.n-1].date)+')'}).join('; '):'No repeats'],
   [c.agKept===c.agTotal,'Pairs who asked to meet again sit together',c.agKept+' of '+c.agTotal+' pairs together'+(c.agMiss.length?'. Apart: '+c.agMiss.map(function(p){return byId[p[0]].name+' and '+byId[p[1]].name}).join('; '):'')],
   [c.avoid===0,'Do-not-seat requests honored',c.avoid?c.avoid+' broken':'None broken ('+c.avTotal+' on file among these guests)'],
   [c.host===0,'Each table has its host',c.host?c.host+' table missing its host':'Hosts at all three tables'],
   [c.stairs===0,'Step-free venue for guests who need it',c.stairs?c.stairs+' guest at a venue with stairs':c.needs+' guest'+(c.needs===1?'':'s')+' need step-free; Table 2 has stairs'],
   [c.ind===0,'No two guests from the same industry at a table',c.ind?c.indList.map(function(p){return byId[p.a].name+' and '+byId[p.b].name+' ('+byId[p.a].industry+')'}).join('; '):'Every table has seven different industries']];
  var bad=rows.filter(function(r){return !r[0]}).length;
  return '<div class="card"><h2>Seating checks <span class="pill '+(bad?'warn':'good')+'">'+(bad?bad+' to review':'All pass')+'</span></h2>'+
   rows.map(function(r){return '<div class="crit-row"><span class="ic '+(r[0]?'ok':'no')+'" aria-hidden="true">'+(r[0]?'✓':'!')+'</span><div><b>'+esc(r[1])+'</b><div class="sub">'+esc(r[2])+'</div></div></div>'}).join('')+'</div>';
}
function seatingTab(){
  return '<div class="seatbar"><div><b>Recommended seating</b><p class="lead" style="margin:2px 0 0">Fills tables of seven, pins each host to a table, then swaps guests until the checks pass and as many requested pairs as possible are together. Adjust by dragging or with Move to, and the checks update live.</p></div>'+
   '<div class="btns"><button class="btn" data-act="recommend">Recommend seating</button> <button class="btn ghost" data-act="clear">Clear tables</button></div></div>'+
   '<div class="grid g2 seatgrid">'+criteriaHtml()+'<div class="card"><h2>See the history</h2><p class="lead">The connections map shows who has already sat together and who asked not to, with this evening\'s tables outlined.</p><button class="btn sm ghost" data-act="gotoconn">Open the connections map</button></div></div>'+boardHtml();
}
function pastSeating(e){
  var cols=e.hist.tables.map(function(t,k){
    var cards=t.map(function(id){var m=byId[id],tags='<span class="pill '+(m.opr==='Service provider'?'warn':'mute')+'">'+esc(m.opr)+'</span>';
      t.forEach(function(x){if(x!==id&&seeAgain[id+'>'+x])tags+='<span class="pill good">asked to see '+esc(byId[x].first)+' again</span>'});
      return '<div class="mc ro" data-open="'+id+'"><b>'+esc(m.name)+'</b><span>'+esc(m.role)+', '+esc(m.company)+'</span><div class="tags">'+tags+'</div></div>'}).join('');
    return '<section class="col"><header><b>Table '+(k+1)+'</b><span class="sub">'+t.length+' guests</span></header><div class="cards">'+cards+'</div></section>'}).join('');
  return '<p class="lead">Who sat where on this night, and who asked to see whom again afterwards. This feeds the connections map and the repeat check for future dinners.</p><div class="board past">'+cols+'</div>';
}
function guestsTab(e){
  if(e.id==='jan'){
    var ord={Confirmed:0,Invited:1,Declined:2};
    var list=pool.slice().sort(function(a,b){return ord[attend[a.id]]-ord[attend[b.id]]||a.last.localeCompare(b.last)});
    var cls={Confirmed:'good',Invited:'mute',Declined:'crit'};
    var cnt={Confirmed:0,Invited:0,Declined:0};pool.forEach(function(m){cnt[attend[m.id]]++});
    return unmatchedHtml()+'<div class="kpis"><div class="kpi"><div class="l">Confirmed</div><div class="v num">'+cnt.Confirmed+'</div></div><div class="kpi"><div class="l">No answer yet</div><div class="v num">'+cnt.Invited+'</div></div><div class="kpi"><div class="l">Declined</div><div class="v num">'+cnt.Declined+'</div></div></div>'+
     '<div class="tw scroll"><table><thead><tr><th>Member</th><th>RSVP</th><th>Table</th><th>Role</th><th>Dietary</th></tr></thead><tbody>'+list.map(function(m){return '<tr class="click" data-open="'+m.id+'"><td><b>'+esc(m.name)+'</b><div class="sub">'+esc(m.company)+'</div></td><td><span class="pill '+cls[attend[m.id]]+'">'+attend[m.id]+'</span></td><td>'+(attend[m.id]==='Confirmed'?(seat[m.id]==='U'?'Not seated':TABLES[seat[m.id]].name):'')+'</td><td>'+esc(m.opr)+'</td><td class="sub">'+(esc(m.diet)||'None noted')+'</td></tr>'}).join('')+'</tbody></table></div>';
  }
  if(!e.attendees.length)return '<div class="card"><p class="sub" style="margin:0">No registrations yet. They arrive from Luma once the event is published, matched to members by email.</p></div>';
  return '<div class="kpis"><div class="kpi"><div class="l">Registered</div><div class="v num">'+e.reg+'</div></div><div class="kpi"><div class="l">Attended</div><div class="v num">'+e.att+'</div></div></div>'+
   '<div class="tw scroll"><table><thead><tr><th>Member</th><th>Company</th><th>Status</th><th>Email</th></tr></thead><tbody>'+e.attendees.map(function(id){var m=byId[id];return '<tr class="click" data-open="'+id+'"><td><b>'+esc(m.name)+'</b><div class="sub">'+esc(m.role)+'</div></td><td>'+esc(m.company)+'</td><td>'+sp(m.status)+'</td><td class="sub">'+esc(m.wemail)+'</td></tr>'}).join('')+'</tbody></table></div>';
}
function eventDetail(e){
  var sup=e.kind==='Supper club',seatable=sup&&(e.id==='jan'||e.hist);
  var tab=S.etab;if(tab==='seating'&&!seatable)tab='guests';
  var tabs='<div class="tabs"><button data-etab="guests" aria-pressed="'+(tab==='guests')+'">Guests</button>'+(seatable?'<button data-etab="seating" aria-pressed="'+(tab==='seating')+'">Seating</button>':'')+'</div>';
  var body=tab==='seating'?(e.id==='jan'?seatingTab():pastSeating(e)):guestsTab(e);
  return '<a class="back" data-go="events">← All events</a><div class="top"><div><h1>'+esc(e.name)+'</h1><p>'+fmt(e.date)+' · '+e.kind+(e.price?' · '+money(e.price)+' per ticket':' · members pay their own check')+'</p></div>'+evStatus(e)+'</div>'+tabs+body;
}
V.events=function(){
  if(S.ev&&evById[S.ev])return eventDetail(evById[S.ev]);
  var up=events.filter(function(e){return !e.done}),past=events.filter(function(e){return e.done}).sort(function(a,b){return a.date<b.date?1:-1});
  return '<div class="top"><div><h1>Events</h1><p>Luma stays the place events and registrations live. Open a supper club to see its guests and recommended seating.</p></div><button class="btn" data-act="sync">Sync from Luma</button></div>'+
  '<h2 class="gh">Upcoming</h2>'+evTable(up)+'<h2 class="gh">Past</h2>'+evTable(past)+
  '<div class="card" style="margin-top:16px"><h2>How the sync behaves</h2><p class="lead" style="margin-bottom:0">Each registration is matched to a member by email, never by name. Empty fields are filled from the registration, existing answers are never overwritten, and a registrant with no record becomes a Prospect with every answer kept.</p></div>';
};
