
/* ---------- member profile ---------- */
function egoSvg(id){
  var m=byId[id],map={},cx=210,cy=210,Rr=138;
  sat(id).forEach(function(x){map[x]={id:x,sat:1}});
  seeList(id).forEach(function(x){(map[x]=map[x]||{id:x}).again=1});
  avoidList(id).forEach(function(o){(map[o.id]=map[o.id]||{id:o.id}).avoid=o.why});
  var nodes=Object.keys(map).map(function(k){return map[k]});
  if(!nodes.length)return '<p class="sub">No connections yet. They appear after her first dinner.</p>';
  nodes.sort(function(a,b){return (byId[a.id].last).localeCompare(byId[b.id].last)});
  var n=nodes.length,lines=[],dots=[],labels=[];
  nodes.forEach(function(o,i){
    var ang=i/n*Math.PI*2-Math.PI/2,x=cx+Rr*Math.cos(ang),y=cy+Rr*Math.sin(ang),lx=cx+(Rr+14)*Math.cos(ang),ly=cy+(Rr+14)*Math.sin(ang);
    var p=pairInfo(id,o.id),col=o.avoid?'#B3412F':(o.sat?'#D4AEAA':'#2F7D5B');
    if(o.sat)lines.push('<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#D4AEAA" stroke-width="'+(1.2+p.n*1.2)+'"/>');
    if(o.again)lines.push('<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#2F7D5B" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>');
    if(o.avoid!==undefined)lines.push('<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#B3412F" stroke-width="2" stroke-dasharray="6 4"/>');
    dots.push('<circle data-open="'+o.id+'" cx="'+x+'" cy="'+y+'" r="8" fill="'+col+'" stroke="'+(o.again&&o.sat?'#2F7D5B':'#fff')+'" stroke-width="'+(o.again&&o.sat?3:1.5)+'" style="cursor:pointer"><title>'+esc(byId[o.id].name)+'</title></circle>');
    var right=Math.cos(ang)>=-0.15,anchor=Math.abs(Math.cos(ang))<0.15?'middle':(right?'start':'end');
    labels.push('<text data-open="'+o.id+'" x="'+lx+'" y="'+(ly+3.5)+'" text-anchor="'+anchor+'" style="cursor:pointer">'+esc(short(byId[o.id]))+'</text>');
  });
  var ini=m.first.charAt(0)+m.last.charAt(0);
  return '<svg class="ego" viewBox="0 0 420 420" role="img" aria-label="Connections for '+esc(m.name)+'">'+lines.join('')+dots.join('')+labels.join('')+'<circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#041434"/><text x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" style="font-size:14px;fill:#fff">'+ini+'</text></svg>'+
   '<div class="leg"><span><i style="background:#D4AEAA"></i>Sat together (thicker means more dinners)</span><span><i style="background:#2F7D5B;border-radius:50%"></i>Would see again</span><span><i style="background:#B3412F"></i>Do not seat</span></div>';
}
function renewal(j){return j?fmt((parseInt(j.slice(0,4),10)+1)+j.slice(4)):'None yet'}
function memberHtml(){
  var m=byId[S.dm];if(!m)return '';
  var pay=payments.filter(function(p){return p.id===m.id}).pop();
  var head='<button class="x" data-act="close" aria-label="Close">&times;</button><h3>'+esc(m.name)+'</h3><div class="sub" style="margin:4px 0 8px">'+esc(m.role)+', '+esc(m.company)+'</div>'+sp(m.status)+(m.tier!==m.status?' <span class="pill mute">'+m.tier+'</span>':'')+
   '<div class="tabs sm" style="margin-top:14px"><button data-dtab="overview" aria-pressed="'+(S.dtab==='overview')+'">Profile</button><button data-dtab="events" aria-pressed="'+(S.dtab==='events')+'">Events ('+m.nEvents+')</button><button data-dtab="tables" aria-pressed="'+(S.dtab==='tables')+'">Tables</button></div>';
  var body='';
  if(S.dtab==='overview'){
    body='<div class="sec">Company</div><dl class="dl"><dt>Company</dt><dd><b>'+esc(m.company)+'</b></dd><dt>Title</dt><dd>'+esc(m.role)+'</dd><dt>Industry</dt><dd>'+esc(m.industry)+'</dd><dt>Business address</dt><dd>'+esc(m.addr)+'<br>'+esc(m.cityline)+'</dd><dt>Website</dt><dd>'+esc(m.web)+'</dd><dt>LinkedIn</dt><dd>'+esc(m.linkedin)+'</dd></dl>'+
    '<div class="sec">Contact</div><dl class="dl"><dt>Work email</dt><dd>'+esc(m.wemail)+'</dd><dt>Personal email</dt><dd>'+esc(m.pemail)+'</dd><dt>Mobile</dt><dd>'+esc(m.mobile)+'</dd><dt>Work phone</dt><dd>'+esc(m.wphone)+'</dd><dt>Prefers</dt><dd>'+esc(m.prefer)+'</dd><dt>Assistant</dt><dd>'+(m.assist?esc(m.assist)+'<div class="sub">'+esc(m.assist.split(' ')[0].toLowerCase())+'@'+esc(m.web)+'</div>':'None')+'</dd><dt>Lives in</dt><dd>'+esc(m.hood)+', '+esc(m.city)+'</dd></dl>'+
    '<div class="sec">Membership</div><dl class="dl"><dt>Status</dt><dd>'+esc(m.status)+'</dd><dt>Joined</dt><dd>'+fmt(m.joined)+'</dd><dt>Renews</dt><dd>'+renewal(m.joined)+'</dd><dt>Dues</dt><dd>'+(pay?(pay.amt?money(pay.amt):'No charge')+' · '+pay.st+' · '+fmt(pay.date):'None yet')+'</dd><dt>How she entered</dt><dd>'+esc(m.entered)+(m.referrer?' <span class="chip" data-open="'+m.referrer+'">'+nm(m.referrer)+'</span>':'')+'</dd></dl>'+
    '<div class="sec">Matching</div><dl class="dl"><dt>Her customer</dt><dd>'+esc(m.customer)+'</dd><dt>Operator or provider</dt><dd>'+esc(m.opr)+'</dd><dt>Stage</dt><dd>'+esc(m.stage)+'</dd><dt>Next 90 days</dt><dd>'+esc(m.next90)+'</dd><dt>Can help with</dt><dd>'+esc(m.help)+'</dd><dt>Outside of work</dt><dd>'+esc(m.outside)+'</dd></dl>'+
    '<div class="sec">Dinner logistics</div><dl class="dl"><dt>Dietary and access</dt><dd>'+(esc(m.diet)||'None noted')+'</dd><dt>Nights that never work</dt><dd>'+(m.never.length?m.never.join(', '):'Any night')+'</dd><dt>Would host a table</dt><dd>'+esc(m.host)+'</dd><dt>Photo release</dt><dd>'+(m.release?'Yes':'Not given')+'</dd></dl>'+
    '<div class="sec">Internal notes</div>'+(owner()?'<p style="margin:4px 0 14px">'+(esc(m.notes)||'No notes')+'</p>':'<p class="sub">Hidden for the admin team role.</p>');
  }else if(S.dtab==='events'){
    var salons=m.events.filter(function(e){return e.kind==='Salon'}).length;
    body='<div class="sec">Summary</div><dl class="dl"><dt>Events attended</dt><dd>'+m.nEvents+'</dd><dt>Supper clubs</dt><dd>'+m.dinners+'</dd><dt>Salons</dt><dd>'+salons+'</dd><dt>First event</dt><dd>'+(m.events[0]?fmt(m.events[0].date):'None yet')+'</dd><dt>Last event</dt><dd>'+(m.lastEvent?fmt(m.lastEvent):'None yet')+'</dd>'+
     (attend[m.id]?'<dt>January 19</dt><dd>'+attend[m.id]+(attend[m.id]==='Confirmed'?(seat[m.id]!=='U'?' · '+TABLES[seat[m.id]].name:' · not seated yet'):'')+'</dd>':'')+'</dl>'+
     '<div class="sec">History</div>'+(m.events.length?'<div class="tl">'+m.events.slice().reverse().map(function(e){return '<div class="tli"><span class="dot"></span><div><b>'+esc(e.name)+'</b><div class="sub">'+fmt(e.date)+' · '+e.kind+'</div></div></div>'}).join('')+'</div>':'<p class="sub">No events attended yet.</p>');
  }else{
    var s=sat(m.id),w=seeList(m.id),av=avoidList(m.id);
    body='<div class="sec">Connection map</div>'+egoSvg(m.id)+
     '<div class="sec">Has sat with ('+s.length+')</div><p class="chipbox">'+(s.length?s.map(function(id){var p=pairInfo(m.id,id);return chip(id)}).join(''):'<span class="sub">None yet</span>')+'</p>'+
     '<div class="sec">Would see again ('+w.length+')</div><p class="chipbox">'+(w.length?w.map(chip).join(''):'<span class="sub">None yet</span>')+'</p>'+
     '<div class="sec">Do not seat with ('+av.length+')</div><p class="chipbox">'+(av.length?av.map(function(o){return chip(o.id)+(owner()&&o.why?'<span class="sub">'+esc(o.why)+(o.by==='them'?' · asked by her':' · her request')+'</span> ':'')}).join(''):'<span class="sub">No requests</span>')+'</p>'+(av.length&&!owner()?'<p class="sub">Reasons are hidden for the admin team role.</p>':'');
  }
  return head+body+'<div style="margin-top:16px"><button class="btn" data-act="mail" data-id="'+m.id+'">Email '+esc(m.first)+'</button></div>';
}
function renderDrawer(){var d=$('#drawer'),keep=d.scrollTop;d.innerHTML=memberHtml();d.scrollTop=keep}
function openMember(id){if(!byId[id])return;S.dm=id;S.dtab='overview';renderDrawer();$('#drawer').scrollTop=0;$('#drawer').className='drawer open';$('#scrim').className='scrim open'}
function closeDrawer(){$('#drawer').className='drawer';$('#nav').className='nav';$('#scrim').className='scrim';var b=$('#burger');if(b)b.setAttribute('aria-expanded','false')}
function toggleNav(){var open=$('#nav').className.indexOf('open')<0;closeDrawer();if(open){$('#nav').className='nav open';$('#scrim').className='scrim open';$('#burger').setAttribute('aria-expanded','true')}}


/* ---------- compose window (one person) ---------- */
var CT={note:{n:'Personal note',sub:'',body:'Hi {first_name},\n\n\n\nWarmly,\nJamie'},confirm:TPL.confirm,details:TPL.details,pulse:TPL.pulse,dues:TPL.dues};
var CU={hello:{n:'Welcome and introduction',sub:'Thanks for registering, {first_name}',body:'Hi {first_name},\n\nThank you for registering for the Women Who Lead supper club on January 19. I am Jamie, and I run the community. I would love to know a little more about you and what brought you to us.\n\nCould you reply with a line or two about your work and what you hope to get out of the evening? I will make sure you are seated with people worth meeting.\n\nWarmly,\nJamie'},
  join:{n:'Invite to join',sub:'Would you like to join Women Who Lead?',body:'Hi {first_name},\n\nI saw that you registered for our January 19 supper club. Women Who Lead is a membership community of women founders and leaders, and I think you would fit right in.\n\nIf you would like to hear about membership, just reply and I will send details.\n\nWarmly,\nJamie'},
  blank:{n:'Blank',sub:'',body:'Hi {first_name},\n\n\n\nWarmly,\nJamie'}};
function mergeU(u,s){return s.replace(/\{first_name\}/g,u.first)}
function fillCompose(k){var t=S.cu?CU[k]:CT[k],m=S.cu?byId0(S.cm):byId[S.cm];$('#cmsub').value=S.cu?mergeU(m,t.sub):mergeFor(m,t.sub);$('#cmbody').value=S.cu?mergeU(m,t.body):mergeFor(m,t.body)}
function byId0(id){return unmatched.filter(function(x){return x.id===id})[0]||byId[id]}
var FROMLINE='<div class="sub">From <b>Women Who Lead &lt;donotreply@womenwholead.info&gt;</b>. Replies go to jamie@jforcellc.com. Edit anything above. Nothing is delivered in this demo.</div>';
function openCompose(id){
  var m=byId[id];if(!m)return;S.cm=id;S.cu=false;
  var as=m.assist?'<label class="chk"><input type="checkbox" id="cmas"> Also send to her assistant, '+esc(m.assist)+' ('+esc(m.assist.split(' ')[0].toLowerCase()+'@'+m.web)+')</label>':'';
  $('#modal').innerHTML='<div class="mhead"><h3 id="mtitle">New email to '+esc(m.first)+'</h3><button class="x" data-act="mclose" aria-label="Close">&times;</button></div>'+
   '<div class="f"><label>To<select id="cmto"><option>'+esc(m.name)+' · work · '+esc(m.wemail)+'</option><option>'+esc(m.name)+' · personal · '+esc(m.pemail)+'</option></select></label>'+as+
   '<label>Start from<select id="cmtpl">'+Object.keys(CT).map(function(k){return '<option value="'+k+'">'+CT[k].n+'</option>'}).join('')+'</select></label>'+
   '<label>Subject<input id="cmsub" placeholder="Subject"></label><label>Message<textarea id="cmbody"></textarea></label>'+FROMLINE+
   '<div class="btns"><button class="btn" data-act="msend">Send to '+esc(m.first)+'</button><button class="btn ghost" data-act="mclose">Cancel</button></div></div>';
  fillCompose('note');showModal();
}
function openComposeU(id){
  var u=byId0(id);if(!u)return;S.cm=id;S.cu=true;
  $('#modal').innerHTML='<div class="mhead"><h3 id="mtitle">New email to '+esc(u.first)+'</h3><button class="x" data-act="mclose" aria-label="Close">&times;</button></div>'+
   '<div class="f"><label>To<input id="cmto" value="'+esc(u.first+' '+u.last+' · '+u.email)+'" readonly></label>'+
   '<label>Start from<select id="cmtpl">'+Object.keys(CU).map(function(k){return '<option value="'+k+'">'+CU[k].n+'</option>'}).join('')+'</select></label>'+
   '<label>Subject<input id="cmsub" placeholder="Subject"></label><label>Message<textarea id="cmbody"></textarea></label>'+FROMLINE+
   '<div class="btns"><button class="btn" data-act="msend">Send to '+esc(u.first)+'</button><button class="btn ghost" data-act="mclose">Cancel</button></div></div>';
  fillCompose('hello');showModal();
}
function showModal(){
  $('#modal').className='modal open';$('#mscrim').className='mscrim open';
  setTimeout(function(){var b=$('#cmbody');if(b){var i=b.value.indexOf('\n\n\n');if(i>=0){b.focus();b.setSelectionRange(i+2,i+2)}else b.focus()}},30);
}
function closeModal(){$('#modal').className='modal';$('#mscrim').className='mscrim'}

/* ---------- router ---------- */
var TITLES={overview:'Overview',members:'Members',events:'Events',payments:'Dues and payments',email:'Email',sponsors:'Sponsors'};
function render(){
  $$('[data-nav]').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('data-nav')===S.view?'page':'false')});
  $$('[data-role]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-role')===S.role?'true':'false')});
  $('#nMembers').textContent=members.length;
  $('#lockTag').textContent=owner()?'':'locked';$('#lockTag').style.display=owner()?'none':'';
  $('#tbTitle').textContent=TITLES[S.view]||'';
  $('#view').innerHTML='<div class="demo"><b>Demo</b> All 100 members, firms, and figures are fictional. Nothing here sends email or moves money.</div>'+V[S.view]();
  labelTables();
}
function top0(){var m=$('.main');if(m)m.scrollTop=0;try{window.scrollTo(0,0)}catch(e){}}
function apply(v){var p=v.split('/'),prev=S.ev;S.view=p[0];S.ev=p[1]||'';S.cur=v;
  if(S.view==='events'&&S.ev&&S.ev!==prev&&evById[S.ev])S.etab=evById[S.ev].kind==='Supper club'?'seating':'guests'}
function go(v){apply(v);if(location.hash!=='#'+v){try{location.hash=v}catch(e){}}closeDrawer();render();top0()}
window.addEventListener('hashchange',function(){var v=location.hash.slice(1);if(V[v.split('/')[0]]&&v!==S.cur){apply(v);closeDrawer();render();top0()}});

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  if(e.target.id==='scrim'){closeDrawer();return}
  if(e.target.id==='mscrim'){closeModal();return}
  var t=e.target.closest('[data-nav],[data-go],[data-open],[data-act],[data-role],[data-mtab],[data-cscope],[data-etab],[data-dtab],[data-pa],[data-klist]');
  if(!t)return;
  if(t.hasAttribute('data-nav')){go(t.getAttribute('data-nav'));return}
  if(t.hasAttribute('data-go')){go(t.getAttribute('data-go'));return}
  if(t.hasAttribute('data-role')){S.role=t.getAttribute('data-role');closeDrawer();if(S.view==='email'&&!owner()&&S.comp.tpl==='sponsor'){S.comp.tpl='confirm';S.comp.touched=false;S.comp.seg='invited'}render();return}
  if(t.hasAttribute('data-mtab')){S.mtab=t.getAttribute('data-mtab');render();return}
  if(t.hasAttribute('data-cscope')){S.cscope=t.getAttribute('data-cscope');S.cfocus='';S.klist='';render();return}
  if(t.hasAttribute('data-etab')){S.etab=t.getAttribute('data-etab');render();return}
  if(t.hasAttribute('data-dtab')){S.dtab=t.getAttribute('data-dtab');renderDrawer();return}
  if(t.hasAttribute('data-klist')){var kk=t.getAttribute('data-klist');S.klist=(kk&&S.klist!==kk)?kk:'';render();if(S.klist){var kl=$('#kl');if(kl)try{kl.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(x){}}return}
  if(t.hasAttribute('data-pa')){var pi=$('#pairinfo');if(pi){pi.innerHTML=pairText(t.getAttribute('data-pa'),t.getAttribute('data-pb'));try{pi.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(x){}}return}
  if(t.hasAttribute('data-open')){openMember(t.getAttribute('data-open'));return}
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  if(a==='close')closeDrawer();
  else if(a==='menu')toggleNav();
  else if(a==='approve'){byId[id].status='Approved, awaiting payment';payments.push({id:id,date:TODAY,amt:DUES,st:'Pending'});toast(byId[id].name+' approved. A payment request is now pending.');render()}
  else if(a==='decline'){byId[id].status='Declined';toast(byId[id].name+' declined.');render()}
  else if(a==='export'){toast('Export logged for the owner. Demo only, no file created.')}
  else if(a==='sync'){toast('Checked '+(21+unmatched.length)+' registrations: 21 matched by email, '+unmatched.length+' not in the CRM and flagged on Overview with an alert email, 0 answers overwritten.')}
  else if(a==='recommend'){recommend();var c=check();render();toast('Seating recommended: '+c.agKept+' of '+c.agTotal+' requested pairs together, '+c.repeat+' repeats, '+c.avoid+' do-not-seat conflicts.')}
  else if(a==='clear'){confirmed.forEach(function(m){seat[m.id]='U'});render();toast('Tables cleared. Press Recommend seating to fill them again.')}
  else if(a==='gotoconn'){S.mtab='connections';S.cscope='jan';S.cfocus='';go('members')}
  else if(a==='paid'){payments.forEach(function(p){if(p.id===id&&(p.st==='Pending'||p.st==='Failed')){p.st='Paid';p.date=TODAY;byId[id].status='Active';if(!byId[id].joined)byId[id].joined=TODAY}});toast('Marked paid. '+byId[id].name+' is now Active.');render()}
  else if(a==='remind'){S.comp={tpl:'dues',seg:'dues',sub:'',body:'',custom:null,touched:false};go('email')}
  else if(a==='mail'){closeDrawer();openCompose(id)}
  else if(a==='mailu'){openComposeU(id)}
  else if(a==='mclose')closeModal();
  else if(a==='msend'){var mm=byId0(S.cm),sub=$('#cmsub').value.trim(),n=1+($('#cmas')&&$('#cmas').checked?1:0);
    if(!sub){toast('Add a subject first.');return}
    if(LIMIT-S.sentToday<n){toast('No sends left today on the free plan.');return}
    S.sentToday+=n;S.emailSent.unshift({t:'Today',sub:sub,n:n,seg:(mm.name||mm.first+' '+mm.last)});if(S.cu)mm.emailed=true;closeModal();if(S.cu)render();toast('Queued 1 email to '+(mm.name||mm.first)+(n>1?' and her assistant':'')+'. Demo only, nothing was sent.');if(S.view==='email')render()}
  else if(a==='addu'){var uu=unmatched.filter(function(x){return x.id===id})[0],nm0=newProspect(uu);unmatched.splice(unmatched.indexOf(uu),1);toast(nm0.name+' added as a Prospect. Her Luma answers are kept on her record.');render()}
  else if(a==='dismissu'){var u2=unmatched.filter(function(x){return x.id===id})[0];unmatched.splice(unmatched.indexOf(u2),1);toast('Dismissed. '+u2.first+' stays on the Luma guest list only.');render()}
  else if(a==='draft'){var f=t.getAttribute('data-firm'),sp0=sponsors.filter(function(x){return x.firm===f})[0];
    S.comp={tpl:'sponsor',seg:'custom',sub:'',body:'',custom:{first:sp0.buyer.split(' ')[0],org:f},touched:false};go('email')}
  else if(a==='addp'){var f2=t.getAttribute('data-firm');sponsors.push({firm:f2,tier:3,cat:'Employer of a member',buyer:'To be identified',warm:empl.filter(function(m){return m.company===f2})[0].id,st:'Identified',ask:0});toast(f2+' added as Identified.');render()}
  else if(a==='send'){var list=SEG[S.comp.seg].f(),left=LIMIT-S.sentToday;
    if(list.length>left){toast('That is '+list.length+' emails and only '+left+' are left today on the free plan. Pick a smaller segment or send tomorrow.');return}
    S.sentToday+=list.length;S.emailSent.unshift({t:'Today',sub:S.comp.sub,n:list.length,seg:SEG[S.comp.seg].n});toast('Queued '+list.length+' emails. Demo only, nothing was sent.');render()}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();closeDrawer()}});
document.addEventListener('input',function(e){
  var id=e.target.id;
  if(id==='q'){S.q=e.target.value;var l=memberRows();$('#mrows').innerHTML=rowsHtml(l);$('#cnt').textContent=l.length+' shown';labelTables()}
  else if(id==='sub'){S.comp.sub=e.target.value;S.comp.touched=true;refreshPrev()}
  else if(id==='body'){S.comp.body=e.target.value;S.comp.touched=true;refreshPrev()}
});
function refreshPrev(){var list=SEG[S.comp.seg].f(),first=list[0],p=$('.prev');if(p)p.innerHTML='<b>'+esc(mergeFor(first,S.comp.sub))+'</b>\n\n'+esc(mergeFor(first,S.comp.body))}
document.addEventListener('change',function(e){
  var id=e.target.id,v=e.target.value;
  if(e.target.hasAttribute&&e.target.hasAttribute('data-move')){seat[e.target.getAttribute('data-move')]=v;render();return}
  if(id==='fs'){S.fs=v;render()}else if(id==='fi'){S.fi=v;render()}else if(id==='fc'){S.fc=v;render()}
  else if(id==='cfocus'){S.cfocus=v;$('#mx').innerHTML=mxSvg();$('#pairinfo').innerHTML=v?focusText(v):'<span class="sub">Tap a square to see that pair, or pick a member above.</span>'}
  else if(id==='cmtpl'){fillCompose(v)}
  else if(id==='tpl'){S.comp.tpl=v;S.comp.touched=false;if(v==='dues')S.comp.seg='dues';else if(v==='pulse'||v==='details')S.comp.seg='confirmed';else if(v==='confirm')S.comp.seg='invited';render()}
  else if(id==='seg'){S.comp.seg=v;render()}
});
/* drag and drop on the seating board (desktop). Touch screens use the Move to menu. */
var dragId=null;
document.addEventListener('dragstart',function(e){var c=e.target.closest&&e.target.closest('.mc[data-id]');if(!c)return;dragId=c.getAttribute('data-id');c.classList.add('dragging');try{e.dataTransfer.setData('text/plain',dragId);e.dataTransfer.effectAllowed='move'}catch(x){}});
document.addEventListener('dragend',function(){dragId=null;$$('.dragging').forEach(function(x){x.classList.remove('dragging')});$$('.over').forEach(function(x){x.classList.remove('over')})});
document.addEventListener('dragover',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(c&&dragId){e.preventDefault();c.classList.add('over')}});
document.addEventListener('dragleave',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(c&&!c.contains(e.relatedTarget))c.classList.remove('over')});
document.addEventListener('drop',function(e){var c=e.target.closest&&e.target.closest('[data-col]');if(!c||!dragId)return;e.preventDefault();seat[dragId]=c.getAttribute('data-col');dragId=null;render()});

apply((location.hash||'').slice(1)&&V[(location.hash||'').slice(1).split('/')[0]]?(location.hash||'').slice(1):'overview');
render();
window.__hub={members:members,hist:hist,events:events,S:S,go:go,analyze:analyze,check:check,recommend:recommend,seat:seat,confirmed:confirmed,pairInfo:pairInfo,avoid:avoid,TABLES:TABLES};
})();
