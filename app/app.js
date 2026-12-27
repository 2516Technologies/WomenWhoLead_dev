(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var toastT;function toast(t){var e=$('#toast');e.textContent=t;e.className='toast show';clearTimeout(toastT);toastT=setTimeout(function(){e.className='toast'},4200)}
var sel=function(opts,val,attrs,blank){var o='<select '+attrs+'>';if(blank!==false)o+='<option value=""'+(val?'':' selected')+'>'+(blank||'')+'</option>';opts.forEach(function(x){var v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;o+='<option value="'+esc(v)+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(l)+'</option>'});if(val&&opts.map(function(x){return Array.isArray(x)?x[0]:x}).indexOf(val)<0)o+='<option value="'+esc(val)+'" selected>'+esc(val)+'</option>';return o+'</select>'};
var LOGO=function(){var i=$('.brand .mark img');return i?i.src:''};
var V={},S={view:'overview',jn:null};

/* ---------- first-time registration (public) ---------- */
V.join=function(){
  var j=S.jn=S.jn||{id:'',f:{},done:'',err:''};
  var h='<div class="mpay" style="max-width:600px"><div class="mp-head"><img alt="" src="'+LOGO()+'"><div><b>Women Who Lead</b><span>New First-Time Registration</span></div></div><div class="card mp-card">';
  if(j.done){return h+'<div style="text-align:center;padding:8px 0"><div class="okc">&#10003;</div><h1 style="font-size:24px;margin:10px 0 6px">Thank you'+(j.f.first?', '+esc(j.f.first):'')+'</h1><p class="lead" style="margin:0 auto 12px">We have your answers and will confirm your registration as soon as we can. You only fill this in once. It carries over to any future events.</p></div><div class="btns" style="justify-content:center"><button class="btn ghost" data-act="jnagain">Start over</button></div></div></div>'}
  var f=j.f;
  var JCITY=['NYC','Chicago','Denver'],JREF=['Jamie','Angela','Chicago Tech Week','Entrepenista','Friend','Colleague','Friend - YPO','Celeste Victoria','Epic Angels','HBS - Jamie','LinkedIn - Jamie','LinkedIn - Angela','LinkedIn - Other','TAA',"Jamie's vendor",'Jenny Zhu','Mark Henning','Mary Lemmer','Stealth','Jeff Guberman','Samir Goel','YPO member','YPO spouse/parther'],JDIET=['Vegetarian','Vegan','No red meat','No pork','Gluten-free','Dairy-free','Nut allergy','Pescetarian','NONE'],JIND=['Beauty & Fashion','Consumer & Retail','Education','Events/Hospitality','Finance and/or Investing, Wealth Management','Legal','Marketing & Media','Non-profit/Public-sector','Real estate','Professional services','Tech'];
    var R=function(l,req){return '<span class="rq">'+l+(req?' <i>*</i>':'')+'</span>'};
  var T=function(k,l,ph,req){return '<label>'+R(l,req)+'<input data-jf="'+k+'" value="'+esc(f[k]||'')+'" placeholder="'+esc(ph||'')+'" ></label>'};
  var Pk=function(k,l,opts,req,other){var o=opts.slice();if(other)o.push('Other');return '<label>'+R(l,req)+sel(o,f[k]||'','data-jf="'+k+'"','Choose')+'</label>'+(other&&f[k]==='Other'?'<label>Other<input data-jf="'+k+'Other" value="'+esc(f[k+'Other']||'')+'" placeholder="Please specify"></label>':'')};
  var DT=function(){var d=f.diet||[];return '<div class="chkgrp">'+R('Dietary restrictions',true)+JDIET.concat(['Other']).map(function(o){return '<label class="chk"><input type="checkbox" data-jd="'+esc(o)+'"'+(d.indexOf(o)>=0?' checked':'')+'> '+esc(o)+'</label>'}).join('')+(d.indexOf('Other')>=0?'<input data-jf="dietOther" value="'+esc(f.dietOther||'')+'" placeholder="Please specify" style="margin-top:6px">':'')+'</div>'};
  h+='<h1 style="font-size:24px;margin:6px 0 4px">Tell us about you</h1><p class="lead">This is the Women Who Lead first-time attendee form. Your answers help us confirm your registration. You only fill this in for your first event.</p><p class="sub" style="margin:0 0 4px"><i style="color:#B3261E;font-style:normal">*</i> Required</p>'+
   '<div class="f" style="margin-top:10px">'+T('first','First name','',true)+T('last','Last name','',true)+'<label>'+R('Email (the one you use on Luma)',true)+'<input type="email" data-jf="email" autocomplete="email" value="'+esc(f.email||'')+'" placeholder="you@company.com"></label>'+T('company','Company name','',true)+T('size','Company size','',true)+T('title','Role/Title','',true)+Pk('city','What city are you based in?',JCITY,true,true)+Pk('ref','Referred by',JREF,true,true)+DT()+Pk('industry','Industry',JIND,true,true)+'</div>'+
   '<div class="tcbox"><b>Terms and conditions: media release</b><p>Women Who Lead photographs and sometimes films its events. By registering, you agree that we may record your image, likeness and voice at this event, and use those recordings to promote Women Who Lead and to report to event partners on the evening.</p><p>This covers our website, social channels, newsletter, video content, and recaps sent to event partners. We do not sell images and we do not pass them to partners for the partners\' own advertising without asking you first.</p><p>You will not be identified by name without your agreement. If you would rather not be photographed, tell us at registration or on the night and we will make sure you are not. If an image of you is already published and you want it taken down, email us and we will remove it.</p><p>This permission does not expire and you are not paid for it.</p></div>'+
   '<div class="f">'+Pk('release','Do you agree to the media release?',['Yes','No'],true)+'</div>'+
   '<div class="tcbox"><b>Terms and conditions: non-solicitation of attendees and members</b><p>One of the things we protect most at Women Who Lead is the spirit of the room. These evenings are about building real community, the kind of relationships that grow into genuine, no-strings support for one another over time. To keep it that way, our gatherings are completely free of soliciting and pitching. Please leave the sales conversations at the door and come ready to connect simply as yourselves.</p><p>Violation of this policy may result in disqualification from attending future events and/or membership eligibility.</p><p>If a professional connection grows naturally out of the friendships you make here, that is wonderful, and we trust you to let it unfold on its own time, outside of our events. Every woman should be able to walk in, relax, and know she will not be on the receiving end of a pitch. Thank you for helping us keep this space what it is meant to be.</p></div>'+
   '<label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" data-jf="terms"'+(f.terms?' checked':'')+'> '+R('I have read and accept these terms.',true)+'</label>'+
   '<div class="f" style="margin-top:12px">'+T('linkedin','LinkedIn profile','linkedin.com/in/yourname',true)+T('insta','Instagram handle','@yourhandle',false)+Pk('news','Would you like to be added to our newsletter and new event announcements?',['Yes','No'],true)+'</div>'+
   (j.err?'<p class="bn warn" style="margin:12px 0 0">'+esc(j.err)+'</p>':'')+'<div class="btns" style="margin-top:16px"><button class="btn" data-act="jnsubmit"'+(j.busy?' disabled':'')+'>'+(j.busy?'Sending...':'Submit')+'</button></div>';
  return h+'</div></div>';
};
/* ---------- live data, admins only ---------- */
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
  return '<div class="card" style="max-width:520px;margin:40px auto"><h1 style="font-size:24px;margin-bottom:6px">Admin sign-in</h1><p class="lead">'+(code?'If that address is an admin, a code is on its way. Enter it here.':'Enter your email and we will send you a sign-in code.')+'</p>'+
   '<div class="btns" style="margin-top:12px">'+(code?'<input data-lvf="code" inputmode="numeric" autocomplete="one-time-code" placeholder="Code from email" aria-label="Sign-in code" value="'+esc(LV.code)+'">':'<input data-lvf="email" type="email" autocomplete="email" placeholder="Your work email" aria-label="Email" value="'+esc(LV.email)+'">')+
   '<button class="btn" data-lv="'+(code?'verify':'request')+'"'+(LV.busy?' disabled':'')+'>'+(LV.busy?'Working...':code?'Sign in':'Email me a code')+'</button>'+(code?'<button class="btn ghost" data-lv="back">Start again</button>':'')+'</div>'+
   (LV.err?'<p class="bn warn" style="margin:10px 0 0">'+esc(LV.err)+'</p>':'')+'</div>';
}
function lvName(m){return [m.first_name,m.last_name].filter(Boolean).join(' ')||'(no name)'}
function lvGuests(e,regs){
  var d=LV.data,byId={},byMail={},rows=[],seen={};
  d.members.forEach(function(m){byId[m.id]=m;if(m.email)byMail[m.email.toLowerCase()]=m});
  regs.forEach(function(r){var m=byMail[String(r.email||'').toLowerCase()];if(m)seen[m.id]=rows.length;rows.push({m:m,name:m?lvName(m):r.name,email:r.email,status:String(r.approval_status||'').replace(/_/g,' '),came:!!r.checked_in_at,answers:r.answers})});
  d.attendance.forEach(function(a){if(a.event_id!==e.event_id)return;var m=byId[a.member_id];if(!m)return;if(seen[m.id]!==undefined)rows[seen[m.id]].came=true;else rows.push({m:m,name:lvName(m),email:m.email,status:'',came:true})});
  return rows.sort(function(x,y){return String(x.name).localeCompare(String(y.name))});
}
function lvEvents(){
  var d=LV.data,by={},now=Date.now();
  d.registrations.forEach(function(r){(by[r.event_id]=by[r.event_id]||[]).push(r)});
  var evs=d.events.filter(function(e){return !/template/i.test(e.name||'')});
  var row=function(e){
    var regs=by[e.event_id]||[],g=lvGuests(e,regs),open=LV.open===e.event_id,came=g.filter(function(r){return r.came}).length,luma=e.created_via==='luma';
    var count=function(s){return regs.filter(function(r){return r.approval_status===s}).length};
    var bits=[lvDay(e)];
    if(luma)bits.push(regs.length+' registered',count('approved')+' approved',count('pending_approval')+' pending');
    if(Date.parse(e.start_at)<now)bits.push(came+' attended');
    var h='<div class="evrow" data-lv="open" data-ev="'+esc(e.event_id)+'" role="button" tabindex="0" aria-expanded="'+open+'"><div class="t"><b>'+esc(e.name)+'</b><span class="sub">'+esc(bits.join(' · '))+'</span></div><span class="pill good">'+(open?'Hide':'People')+'</span></div>';
    if(!open)return h;
    if(!g.length)return h+'<p class="sub" style="margin:6px 0 12px">No one yet.</p>';
    return h+'<div class="tw" style="margin:6px 0 14px"><table><thead><tr><th>Name</th><th>Email</th><th>Registration</th><th>Attended</th><th>Answers</th></tr></thead><tbody>'+g.map(function(r){
      var ans=(Array.isArray(r.answers)?r.answers:[]).map(function(a){var v=a.value;if(v&&typeof v==='object')v=Array.isArray(v)?v.join(', '):[v.company,v.job_title].filter(Boolean).join(', ');return v===null||v===undefined||v===''?'':'<div><span class="sub">'+esc(a.label)+':</span> '+esc(v===true?'Yes':v===false?'No':v)+'</div>'}).join('');
      return '<tr><td>'+(r.m?'<a data-lv="edit" data-id="'+esc(r.m.id)+'" role="button" tabindex="0" style="font-weight:700;text-decoration:underline;cursor:pointer">'+esc(r.name)+'</a>':esc(r.name))+'</td><td>'+esc(r.email)+'</td><td>'+esc(r.status)+'</td><td>'+(r.came?'Yes':'')+'</td><td>'+(ans?'<details><summary>View</summary>'+ans+'</details>':'')+'</td></tr>'}).join('')+'</tbody></table></div>';
  };
  var up=evs.filter(function(e){return Date.parse(e.start_at)>=now}),past=evs.filter(function(e){return Date.parse(e.start_at)<now}).reverse();
  var synced=d.events.map(function(e){return Date.parse(e.synced_at)||0}).reduce(function(a,b){return Math.max(a,b)},0);
  return lvHead('Events','Luma data updated '+esc(synced?new Date(synced).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'never')+'.')+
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
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-lm');if(!k)return;LM[k]=e.target.value;var p=lvPeople();$('#lmbody').innerHTML=lvRows(p);$('#lmcount').textContent=lvCount(p)});
function lvAct(t){
  var a=t.getAttribute('data-lv');
  if(a==='open'){var id=t.getAttribute('data-ev');LV.open=LV.open===id?'':id;render();return}
  if(a==='back'){LV.step='email';LV.code='';lvDone();return}
  if(a==='edit'){lvEdit(t.getAttribute('data-id'));return}
  if(a==='new'){lvEdit('');return}
  if(a==='save'){lvSave();return}
  if(a==='out'){closeDrawer();$('#drawer').innerHTML='';LE=null;lvStore('');LV.data=null;LV.tok=null;LV.open='';DU.data=null;DU.fee=null;SV.data=null;SV.ev='';SV.msg='';SV.link='';DU.msg='';EM.log=null;EM.addr=null;EM.sub='';EM.body='';EM.reply='';EM.msg='';lvDone();return}
  if(LV.busy)return;
  var fail=function(e){lvDone(e.message)};
  if(a==='reload'){SV.data=null;SV.msg='';var r=null;try{r=localStorage.getItem('wwl-hub')}catch(x){}LV.busy=true;(r?lvCall({action:'refresh',refresh_token:r}).then(lvSession):lvLoad()).catch(function(e){if(e.status===401){lvStore('');LV.data=null}fail(e)});return}
  if(a==='request'){if(!/^\S+@\S+\.\S+$/.test(LV.email.trim())){lvDone('Enter your email address.');return}LV.busy=true;LV.err='';render();lvCall({action:'request',email:LV.email.trim()}).then(function(){LV.step='code';lvDone()}).catch(fail);return}
  if(a==='verify'){if(!LV.code.trim()){lvDone('Enter the code from the email.');return}LV.busy=true;LV.err='';render();lvCall({action:'verify',email:LV.email.trim(),code:LV.code}).then(lvSession).catch(fail)}
}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-lv]');if(t)lvAct(t)});
document.addEventListener('keydown',function(e){var t=e.target;if(e.key!=='Enter'||!t.getAttribute)return;if(t.getAttribute('data-lvf'))lvAct(document.querySelector('[data-lv="'+(LV.step==='code'?'verify':'request')+'"]'));else if(/^(open|edit)$/.test(t.getAttribute('data-lv')))lvAct(t)});
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-lvf');if(k)LV[k]=e.target.value});
/* ---------- screens ---------- */
function lvStats(){
  var d=LV.data,by={},now=Date.now(),seen={};
  d.registrations.forEach(function(r){(by[r.event_id]=by[r.event_id]||[]).push(r)});
  var evs=d.events.filter(function(e){return !/template/i.test(e.name||'')}).map(function(e){
    var regs=by[e.event_id]||[],came=lvGuests(e,regs).filter(function(r){return r.came});
    came.forEach(function(r){seen[r.m?r.m.id:String(r.email||r.name).toLowerCase()]=r.m||{}});
    return {e:e,regs:regs.length,came:came.length,past:Date.parse(e.start_at)<now};
  });
  return {up:evs.filter(function(x){return !x.past}),past:evs.filter(function(x){return x.past}).reverse(),people:Object.keys(seen).map(function(k){return seen[k]})};
}
function lvTable(head,rows){return '<div class="tw"><table><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function lvCard(title,body){return '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">'+title+'</h2>'+body+'</div>'}
function lvSoon(title,lead){return lvHead(title,'Not live yet.')+lvCard('Nothing to show yet','<p class="lead" style="margin:0">'+lead+'</p>')}
V.members=function(){return lvMembers()};
V.events=function(){return lvEvents()};
V.overview=function(){
  var s=lvStats(),m=LV.data.members;
  var kpi=function(l,v){return '<div class="kpi"><div class="l">'+l+'</div><div class="v">'+v+'</div></div>'};
  return lvHead('Overview','Live from your members and events.')+
   '<div class="kpis">'+kpi('People in the Hub',m.length)+kpi('Previous attendees',s.people.length)+kpi('Members',m.filter(function(x){return x.member_type==='Member'}).length)+kpi('Upcoming events',s.up.length)+'</div>'+
   lvCard('Upcoming events',s.up.length?lvTable(['Event','Date','Registered'],s.up.map(function(x){return [x.e.name,lvDay(x.e),x.regs]})):'<p class="sub">None.</p>')+
   lvCard('Recent events',s.past.length?lvTable(['Event','Date','Attended'],s.past.slice(0,5).map(function(x){return [x.e.name,lvDay(x.e),x.came]})):'<p class="sub">None.</p>');
};
V.reports=function(){
  var s=lvStats();
  var group=function(key,label){var o={};s.people.forEach(function(m){var k=m[key]||'Not recorded';o[k]=(o[k]||0)+1});return lvCard('Attendees by '+label.toLowerCase(),lvTable([label,'People'],Object.keys(o).sort(function(a,b){return o[b]-o[a]}).map(function(k){return [k,o[k]]})))};
  return lvHead('Reports','Counted from registrations and attendance on record.')+
   lvCard('By event',lvTable(['Event','Date','Luma registrations','Attended'],s.past.map(function(x){return [x.e.name,lvDay(x.e),x.e.created_via==='luma'?x.regs:'Not on Luma',x.came]})))+
   group('city','City')+group('industry','Industry');
};
/* ---------- dues: card payments happen on Stripe's page, never here ---------- */
var DU={api:'https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-dues',data:null,q:'',show:'all',fee:null,busy:'',msg:'',bad:false,err:'',sure:''};
function duPost(body){return fetch(DU.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||'Something went wrong');e.status=r.status;throw e}return j})})}
function duCall(body){var send=function(){body.access_token=LV.tok;return duPost(body)};return send().catch(function(e){if(e.status!==401)throw e;return lvRenew().then(send)})}
function duDraw(){if(S.view==='payments'&&LV.data){var y=$('.main')?$('.main').scrollTop:0;render();if($('.main'))$('.main').scrollTop=y}}
function duLoad(){if(DU.loading)return;DU.loading=true;DU.err='';duCall({action:'list'}).then(function(d){DU.loading=false;DU.data=d;if(DU.fee===null)DU.fee=String(d.fee);duDraw()}).catch(function(e){DU.loading=false;DU.err=e.message;duDraw()})}
function duMoney(cents){return '$'+(cents/100).toLocaleString('en-US')}
function duBy(){var by={};DU.data.payments.forEach(function(p){by[p.member_id]=p});return by}
function duList(){
  var by=duBy(),q=DU.q.toLowerCase();
  return LV.data.members.filter(function(m){
    var p=by[m.id],paid=p&&p.status==='paid';
    if(DU.show==='paid'&&!paid)return false;
    if(DU.show==='asked'&&!(p&&!paid&&p.emailed_at))return false;
    if(DU.show==='unpaid'&&paid)return false;
    return !q||(lvName(m)+' '+m.email+' '+m.company).toLowerCase().indexOf(q)>=0;
  }).sort(function(a,b){return lvName(a).localeCompare(lvName(b))});
}
function duRows(){
  var by=duBy(),day=function(d){return new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'})};
  return duList().slice(0,300).map(function(m){
    var p=by[m.id],paid=p&&p.status==='paid',id=esc(m.id),off=DU.busy?' disabled':'';
    var st=paid?'<span class="pill good">Paid '+duMoney(p.amount_cents)+'</span> <span class="sub">'+(p.method==='card'?'by card':'recorded by hand')+', '+day(p.paid_at)+(p.test?', test':'')+'</span>':p&&p.status==='refunded'?'Refunded':p&&p.emailed_at?'Link emailed '+day(p.emailed_at):'<span class="sub">Not asked</span>';
    var b=function(a,l){return '<button class="btn sm ghost" data-du="'+a+'" data-id="'+id+'"'+off+'>'+l+'</button>'};
    var act=paid?(p.method==='offline'?b('unmark',DU.sure==='unmark'+m.id?'Yes, undo':'Undo'):''):
      (m.email&&!m.opted_out?b('email',DU.sure==='email'+m.id?'Yes, email her':'Email link'):'')+' '+b('link','Copy link')+' '+b('mark',DU.sure==='mark'+m.id?'Yes, mark paid':'Mark paid');
    return '<tr><td>'+esc(lvName(m))+'</td><td>'+esc(m.email)+'</td><td>'+st+'</td><td>'+act+'</td></tr>';
  }).join('');
}
V.payments=function(){
  if(!DU.data&&!DU.err)setTimeout(duLoad,0);
  var head=lvHead('Dues and payments','Card payments go through Stripe. The Hub never sees card numbers.');
  if(!DU.data)return head+(DU.err?'<p class="bn warn">'+esc(DU.err)+'</p>':'<p class="sub">Loading...</p>');
  var d=DU.data,paid=d.payments.filter(function(p){return p.status==='paid'&&!p.test}),sum=paid.reduce(function(a,p){return a+p.amount_cents},0);
  var asked=d.payments.filter(function(p){return p.status==='requested'&&p.emailed_at}).length;
  var kpi=function(l,v){return '<div class="kpi"><div class="l">'+l+'</div><div class="v">'+v+'</div></div>'};
  var note=d.mode==='off'?'<p class="bn warn">Stripe is not connected yet, so card payments are closed. You can still record payments by hand.</p>':d.mode==='test'?'<p class="bn warn">Stripe is in test mode. No real money moves, and test payments do not make anyone a member.</p>':!d.webhook?'<p class="bn warn">The Stripe webhook secret is missing, so card payments will not be marked paid.</p>':'';
  return head+note+
    '<div class="kpis">'+kpi('Collected for '+d.year,duMoney(sum))+kpi('Paid',paid.length)+kpi('Asked, not paid',asked)+kpi('Yearly fee',duMoney(d.fee*100))+'</div>'+
    lvCard('Yearly fee','<div class="btns" style="align-items:center"><span>$</span><input data-duin="fee" type="number" min="1" step="1" aria-label="Yearly fee in dollars" value="'+esc(DU.fee)+'" style="width:110px"><button class="btn ghost" data-du="fee">Save fee</button></div><p class="sub" style="margin:8px 0 0">Charged once for '+d.year+', with no automatic renewal. A new fee applies to links emailed or copied from now on.</p>')+
    (DU.msg?'<p class="bn '+(DU.bad?'warn':'good')+'" role="status">'+esc(DU.msg)+'</p>':'')+
    '<div class="tools"><input data-duin="q" type="search" placeholder="Search name, company, email" aria-label="Search" value="'+esc(DU.q)+'"><select data-duin="show" aria-label="Show">'+emOpts([['all','Everyone'],['paid','Paid'],['asked','Asked, not paid'],['unpaid','Not paid']],DU.show)+'</select></div>'+
    '<div class="sheet"><table><thead><tr><th class="n">Name</th><th>Email</th><th>'+d.year+' dues</th><th>Actions</th></tr></thead><tbody id="dubody">'+duRows()+'</tbody></table></div>';
};
function duDone(msg,bad){DU.busy='';DU.sure='';DU.msg=msg||'';DU.bad=!!bad;duDraw()}
function duReload(msg){duCall({action:'list'}).then(function(d){DU.data=d;return lvLoad()}).then(function(){duDone(msg)}).catch(function(e){duDone(e.message,true)})}
function duAct(t){
  var a=t.getAttribute('data-du'),id=t.getAttribute('data-id');
  if(DU.busy)return;
  var fail=function(e){duDone(e.message,true)};
  if(/^(email|mark|unmark)$/.test(a)&&DU.sure!==a+id){DU.sure=a+id;DU.msg='';duDraw();return}
  DU.busy=a;DU.sure='';DU.msg='';
  if(a==='fee')duCall({action:'fee',fee:Number(DU.fee)}).then(function(){duReload('Fee saved.')}).catch(fail);
  if(a==='email')duCall({action:'email',member_id:id}).then(function(r){duReload('Payment link emailed to '+r.sent+'.')}).catch(fail);
  if(a==='mark')duCall({action:'mark',member_id:id}).then(function(){duReload('Marked paid. She is now a Member.')}).catch(fail);
  if(a==='unmark')duCall({action:'unmark',member_id:id}).then(function(){duReload('Payment removed.')}).catch(fail);
  if(a==='link')duCall({action:'link',member_id:id}).then(function(r){var shown=function(){duDone('Payment link: '+r.link)};if(navigator.clipboard)navigator.clipboard.writeText(r.link).then(function(){duDone('Link copied: '+r.link)},shown);else shown()}).catch(fail);
  duDraw();
}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-du]');if(t&&LV.data)duAct(t)});
function duIn(e){var k=e.target.getAttribute&&e.target.getAttribute('data-duin');if(!k)return;DU[k]=e.target.value;if(k!=='fee')$('#dubody').innerHTML=duRows()}
document.addEventListener('input',duIn);
/* ---------- the member's own payment page ---------- */
var PY={id:'',info:null,err:'',busy:false};
function payView(){
  var card=function(h,p){return '<div class="card" style="max-width:520px;margin:40px auto"><h1 style="font-size:24px;margin-bottom:6px">'+h+'</h1>'+p+'</div>'};
  var lead=function(t){return '<p class="lead" style="margin:0">'+t+'</p>'};
  var parts=location.hash.split('/'),id=parts[1]||'',done=parts[2]==='done';
  if(!id)return card('Member payment page',lead('Members pay from the personal link in their email.'));
  if(PY.id!==id){PY={id:id,info:null,err:'',busy:false};duPost({action:'info',id:id}).then(function(i){PY.info=i;if(S.view==='pay')render()}).catch(function(e){PY.err=e.message;if(S.view==='pay')render()})}
  var i=PY.info;
  if(!i)return card('Membership dues',PY.err?'<p class="bn warn">'+esc(PY.err)+'</p>':'<p class="sub">Loading...</p>');
  var test=i.mode==='test'?'<p class="bn warn">Test mode: no real money moves.</p>':'';
  if(i.paid||done)return card('Thank you, '+esc(i.first_name||'and welcome'),test+lead(i.paid?'Your '+i.year+' membership is paid.':'Stripe has your payment. It can take a moment to show here.'));
  return card('Membership '+i.year,test+'<p class="lead">'+(i.first_name?'Hi '+esc(i.first_name)+'. ':'')+'Your yearly membership is <b>'+duMoney(i.amount_cents)+'</b>.</p>'+(PY.err?'<p class="bn warn">'+esc(PY.err)+'</p>':'')+
    (i.mode==='off'?'<p class="bn warn">Card payments are not open yet.</p>':'<button class="btn" data-pay="'+esc(id)+'"'+(PY.busy?' disabled':'')+'>Pay by card</button><p class="sub" style="margin:10px 0 0">You will pay on Stripe’s secure page.</p>'));
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-pay]');if(!t)return;
  PY.busy=true;PY.err='';render();
  duPost({action:'checkout',id:t.getAttribute('data-pay')}).then(function(r){PY.busy=false;location.href=r.url}).catch(function(x){PY.busy=false;PY.err=x.message;render()});
});
/* ---------- email: written here, sent by the wwl-email function ---------- */
var EM={api:'https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-email',tab:'compose',aud:'all',city:'All',industry:'All',one:'',tpl:'',ev:'',sub:'',body:'',reply:'',addr:null,confirm:false,busy:false,msg:'',bad:false,log:null,err:'',open:''};
var EMTPL=[["Event invitation","You are invited: {event_name}, {event_date}","Hi {first_name},\n\nWomen Who Lead is hosting {event_name} on {event_date}. Tables of six, and everyone pays their own check.\n\nWould you like to join us? Reply YES or NO and we will save you a seat.\n\nWarmly,\nJamie"],["Are you in? (confirmation check)","Are you in for {event_date}?","Hi {first_name},\n\nThe next Women Who Lead supper club is {event_date}. Can you join us? Reply YES or NO.\n\nWarmly,\nJamie"],["Registration received","You are registered: {event_name}, {event_date}","Hi {first_name},\n\nYou are registered for {event_name} on {event_date}. We are glad you are coming.\n\n{event_details}\n\nTables of six, and everyone pays their own check. If your plans change, reply to this email so we can offer your seat to someone on the waitlist.\n\nWarmly,\nJamie"],["Welcome, first-time guest","Thanks for registering, {first_name}","Hi {first_name},\n\nThank you for registering for {event_name} on {event_date}. I am Jamie, and I run Women Who Lead. I am looking forward to meeting you.\n\nWarmly,\nJamie"],["One week to go","One week to go: {event_name}","Hi {first_name},\n\n{event_name} is one week away, on {event_date}.\n\n{event_details}\n\nPlease let us know right away if you can no longer make it. A seat at a table of six is hard to fill at the last minute.\n\nWarmly,\nJamie"],["Tomorrow night","Tomorrow night: {event_name}","Hi {first_name},\n\nWe see you tomorrow for {event_name}.\n\n{event_details}\n\nWe will seat you with a good mix of women. Come as you are, and bring your appetite.\n\nWarmly,\nJamie"],["You are on the waitlist","You are on the waitlist: {event_name}","Hi {first_name},\n\nThank you for your interest in {event_name} on {event_date}. The dinner is full right now, so we have put you on the waitlist. If a seat opens up, you will be the first to hear.\n\nWarmly,\nJamie"],["A seat opened up","A seat opened up: {event_name}","Hi {first_name},\n\nGood news. A seat opened up for {event_name} on {event_date}. It is yours if you want it. Reply YES within 48 hours and we will confirm it.\n\nWarmly,\nJamie"],["Thank you for joining us","Thank you for joining us, {first_name}","Hi {first_name},\n\nThank you for joining us at {event_name}. It meant a lot to have you at the table.\n\nIf you met someone you would like to see again, tell us in the short survey we will send shortly.\n\nWarmly,\nJamie"],["We missed you","We missed you at {event_name}","Hi {first_name},\n\nWe missed you at {event_name}. We hope everything is okay. We would love to see you at the next dinner, and I will be in touch with the date.\n\nWarmly,\nJamie"],["It has been a while","It has been a while, {first_name}","Hi {first_name},\n\nIt has been a while since we saw you at a Women Who Lead dinner. We would love to have you back. The next one is {event_name} on {event_date}. Reply YES and I will save you a seat.\n\nWarmly,\nJamie"],["Personal note","","Hi {first_name},\n\n\n\nWarmly,\nJamie"],["Welcome to Women Who Lead","Welcome to Women Who Lead, {first_name}","Hi {first_name},\n\nWelcome to Women Who Lead. You are now on our member list, and you will hear from us about upcoming dinners.\n\nIf anything about your details is off, reply and we will fix it.\n\nWarmly,\nJamie"]];
function emCall(body){
  var send=function(){body.access_token=LV.tok;return fetch(EM.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||'Something went wrong');e.status=r.status;throw e}return j})})};
  return send().catch(function(e){if(e.status!==401)throw e;return lvRenew().then(send)});
}
function emDraw(){if(S.view==='email'&&LV.data){var y=$('.main')?$('.main').scrollTop:0;render();if($('.main'))$('.main').scrollTop=y}}
function emLoad(){
  if(EM.loading)return;EM.loading=true;EM.err='';
  emCall({action:'list'}).then(function(d){EM.loading=false;EM.log=d;if(EM.addr===null)EM.addr=d.address;emDraw()}).catch(function(e){EM.loading=false;EM.err=e.message;emDraw()});
}
function emEvents(){return LV.data.events.filter(function(e){return !/template/i.test(e.name||'')}).sort(function(a,b){return Date.parse(b.start_at)-Date.parse(a.start_at)})}
function emLast(){return emEvents().filter(function(e){return Date.parse(e.start_at)<Date.now()})[0]}
function emPeople(){
  var d=LV.data,att={},reg={},a=EM.aud.split(':');
  d.attendance.forEach(function(x){(att[x.member_id]=att[x.member_id]||{})[x.event_id]=1});
  d.registrations.forEach(function(r){if(r.approval_status!=='declined')(reg[r.event_id]=reg[r.event_id]||{})[String(r.email||'').toLowerCase()]=1;if(r.checked_in_at)d.members.forEach(function(m){if(m.email&&m.email.toLowerCase()===String(r.email||'').toLowerCase())(att[m.id]=att[m.id]||{})[r.event_id]=1})});
  var list=d.members.filter(function(m){
    if(a[0]==='one')return m.id===EM.one;
    if(EM.city!=='All'&&m.city!==EM.city)return false;
    if(EM.industry!=='All'&&m.industry!==EM.industry)return false;
    if(a[0]==='any')return !!att[m.id];
    if(a[0]==='never')return !att[m.id];
    if(a[0]==='notlast'){var last=emLast();return !!last&&!(att[m.id]&&att[m.id][last.event_id])}
    if(a[0]==='att')return !!(att[m.id]&&att[m.id][a[1]]);
    if(a[0]==='reg')return !!(m.email&&reg[a[1]]&&reg[a[1]][m.email.toLowerCase()]);
    return true;
  });
  var ok=list.filter(function(m){return m.email&&!m.opted_out});
  return {ok:ok,none:list.filter(function(m){return !m.email}).length,out:list.filter(function(m){return m.email&&m.opted_out}).length};
}
function emAudLabel(){var s=$('[data-em="aud"]'),t=s?s.options[s.selectedIndex].text:'';if(EM.aud!=='one'){if(EM.city!=='All')t+=', '+EM.city;if(EM.industry!=='All')t+=', '+EM.industry}return t}
function emFill(){
  var t=EMTPL[EM.tpl];if(!t)return;
  var e=emEvents().filter(function(x){return x.event_id===EM.ev})[0];
  var f=function(s){if(!e)return s;var when=new Date(e.start_at).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:e.timezone||'America/New_York'});var time=new Date(e.start_at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:e.timezone||'America/New_York'});
    var details=[when+' at '+time,e.location,e.url].filter(function(x){return x&&typeof x==='string'}).join('\n');
    return s.split('{event_name}').join(String(e.name||'').replace(/^Women Who Lead:\s*/,'')).split('{event_date}').join(when).split('{event_details}').join(details)};
  EM.sub=f(t[1]);EM.body=f(t[2]);
}
function emMerge(s){var p=emPeople().ok[0];return String(s).split('{first_name}').join(p&&p.first_name||'there')}
function emBlanks(){return ((EM.sub+' '+EM.body).split('{first_name}').join('').match(/\{\w+\}/g)||[]).filter(function(x,i,a){return a.indexOf(x)===i})}
function emOpts(list,cur){return list.map(function(o){return '<option value="'+esc(o[0])+'"'+(o[0]===cur?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')}
function emUniq(key){return LV.data.members.map(function(m){return m[key]}).filter(function(c,i,all){return c&&all.indexOf(c)===i}).sort()}
function emSendArea(){
  var n=emPeople().ok.length,left=EM.log?EM.log.left:0,blanks=emBlanks(),h='';
  if(blanks.length)h+='<p class="bn warn">Fill in '+esc(blanks.join(', '))+' before sending. Pick an event above, or type over it.</p>';
  if(EM.log&&!EM.log.address)h+='<p class="bn warn">Save a mailing address below before sending to members. Test emails work without it.</p>';
  if(EM.log&&n>left)h+='<p class="bn warn">'+left+' can be sent in the next 24 hours. The other '+(n-left)+' will wait under Sent until you send them.</p>';
  if(EM.msg)h+='<p class="bn '+(EM.bad?'warn':'good')+'" role="status">'+esc(EM.msg)+'</p>';
  var off=EM.busy||!EM.sub.trim()||!EM.body.trim()||blanks.length;
  h+='<div class="btns">'+(EM.confirm?'<button class="btn" data-ema="send"'+(off?' disabled':'')+'>Yes, send to '+n+'</button><button class="btn ghost" data-ema="cancel">Cancel</button>':
    '<button class="btn" data-ema="ask"'+(off||!n||!EM.log||!EM.log.address?' disabled':'')+'>'+(EM.busy?'Working...':'Send to '+n)+'</button><button class="btn ghost" data-ema="test"'+(off?' disabled':'')+'>Send a test to me</button>')+'</div>';
  return h;
}
function emCompose(){
  var p=emPeople(),evs=emEvents(),now=Date.now();
  var auds=[['all','Everyone'],['any','Previous attendees'],['never','No event on record'],['one','One person']]
    .concat(evs.filter(function(e){return Date.parse(e.start_at)>=now}).map(function(e){return ['reg:'+e.event_id,'Registered for '+lvTitle(e)]}))
    .concat(evs.filter(function(e){return Date.parse(e.start_at)<now}).map(function(e){return ['att:'+e.event_id,'Attended '+lvTitle(e)]}));
  var last=emLast();if(last)auds.splice(3,0,['notlast','Did not attend the last event: '+lvTitle(last)]);
  var people=LV.data.members.filter(function(m){return m.email&&!m.opted_out}).sort(function(a,b){return lvName(a).localeCompare(lvName(b))}).map(function(m){return [m.id,lvName(m)+' ('+m.email+')']});
  var nobody=EM.aud==='notlast'&&last&&!LV.data.attendance.some(function(x){return x.event_id===last.event_id})&&!LV.data.registrations.some(function(r){return r.event_id===last.event_id&&r.checked_in_at});
  var all=function(label,key){return [['All',label]].concat(emUniq(key).map(function(c){return [c,c]}))};
  return '<div class="grid g2"><div class="card"><h2 style="margin-bottom:10px">Who gets it</h2><div class="f">'+
    '<label>People<select data-em="aud">'+emOpts(auds,EM.aud)+'</select></label>'+
    (EM.aud==='one'?'<label>Person<select data-em="one">'+emOpts([['','Choose a person']].concat(people),EM.one)+'</select></label>':
      '<label>City<select data-em="city">'+emOpts(all('All cities','city'),EM.city)+'</select></label><label>Industry<select data-em="industry">'+emOpts(all('All industries','industry'),EM.industry)+'</select></label>')+
    '</div><p style="margin:12px 0 4px"><b class="num">'+p.ok.length+'</b> will receive it'+(p.none||p.out?' <span class="sub">('+[p.none?p.none+' with no email':'',p.out?p.out+' opted out':''].filter(Boolean).join(', ')+')</span>':'')+'</p>'+(nobody?'<p class="bn warn">No attendance is recorded for that event, so this includes everyone.</p>':'')+
    '<p class="sub" style="margin:0 0 14px">'+p.ok.slice(0,5).map(function(m){return esc(lvName(m))}).join(', ')+(p.ok.length>5?' and '+(p.ok.length-5)+' more':'')+'</p>'+
    '<div class="f"><label>Start from<select data-em="tpl">'+emOpts([['','Blank message']].concat(EMTPL.map(function(t,i){return [String(i),t[0]]})),EM.tpl)+'</select></label>'+
    '<label>About event<select data-em="ev">'+emOpts([['','None']].concat(evs.map(function(e){return [e.event_id,lvTitle(e)]})),EM.ev)+'</select></label>'+
    '<label>Subject<input data-em="sub" value="'+esc(EM.sub)+'" maxlength="200"></label><label>Message<textarea data-em="body" rows="12">'+esc(EM.body)+'</textarea></label>'+
    '<p class="sub" style="margin:0">{first_name} becomes each person’s first name.</p>'+
    '<label>Replies go to<input data-em="reply" type="email" value="'+esc(EM.reply||LV.data.who)+'"></label></div>'+
    '<div id="emsend" style="margin-top:14px">'+emSendArea()+'</div></div>'+
    '<div><div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">Preview</h2><p class="sub" style="margin:0 0 8px">From Women Who Lead &lt;donotreply@yourwwl.com&gt;</p><div class="prev" id="emprev">'+emPrev()+'</div></div>'+
    '<div class="card"><h2 style="margin-bottom:8px">Mailing address</h2><p class="sub" style="margin:0 0 8px">Printed at the bottom of every email, with an unsubscribe link. US law requires it on promotional email. A PO box works.</p><div class="f"><label>Address<input data-em="addr" value="'+esc(EM.addr||'')+'" maxlength="200" placeholder="Street or PO box, city, state, ZIP"></label></div><div class="btns" style="margin-top:8px"><button class="btn ghost" data-ema="addr">Save address</button></div></div></div></div>';
}
function emPrev(){return '<b>'+esc(emMerge(EM.sub)||'No subject yet')+'</b>\n\n'+esc(emMerge(EM.body))}
function emCount(rs){
  var n={sent:0,delivered:0,opened:0,clicked:0,bounced:0};
  rs.forEach(function(r){var s=r.status;
    if(/^(sent|delayed|delivered|opened|clicked|bounced|complained)$/.test(s))n.sent++;
    if(/^(delivered|opened|clicked|complained)$/.test(s))n.delivered++;
    if(s==='opened'||s==='clicked')n.opened++;
    if(s==='clicked')n.clicked++;
    if(s==='bounced')n.bounced++;});
  return n;
}
function emRate(a,b){return b?Math.round(100*a/b)+'%':'n/a'}
function emKpis(){
  var n=emCount(EM.log.recipients);
  var kpi=function(l,v,sub){return '<div class="kpi"><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="sub">'+sub+'</div></div>'};
  return '<div class="kpis">'+kpi('Open rate',emRate(n.opened,n.delivered),n.opened+' opened of '+n.delivered+' delivered')+kpi('Click rate',emRate(n.clicked,n.delivered),n.clicked+' clicked a link')+
    kpi('Delivered',emRate(n.delivered,n.sent),n.delivered+' of '+n.sent+' sent')+kpi('Bounced',n.bounced,'did not arrive')+'</div>'+
    '<p class="sub" style="margin:0 0 14px">Across the emails listed below. Opens are approximate: some mail apps load them automatically and others block them.</p>';
}
function emSent(){
  if(!EM.log)return '<p class="sub">Loading...</p>';
  var by={};EM.log.recipients.forEach(function(r){(by[r.message_id]=by[r.message_id]||[]).push(r)});
  var note=EM.log.tracking?'':'<p class="bn warn">Delivery and bounce notices are not connected yet, so emails stay at "sent".</p>';
  if(!EM.log.messages.length)return note+lvCard('Sent emails','<p class="sub" style="margin:0">Nothing has been sent from the Hub yet. Test emails are not listed.</p>');
  return note+emKpis()+lvCard('Sent emails',EM.log.messages.map(function(m){
    var rs=by[m.id]||[],n={},open=EM.open===m.id;rs.forEach(function(r){n[r.status]=(n[r.status]||0)+1});
    var waiting=(n.queued||0)+(n.failed||0);
    var bits=[new Date(m.created_at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}),m.created_by,m.audience,rs.length+' people',emCount(rs).delivered?emRate(emCount(rs).opened,emCount(rs).delivered)+' opened':''].concat(Object.keys(n).map(function(k){return n[k]+' '+k})).filter(Boolean);
    return '<div class="evrow" data-ema="open" data-id="'+esc(m.id)+'" role="button" tabindex="0" aria-expanded="'+open+'"><div class="t"><b>'+esc(m.subject)+'</b><span class="sub">'+esc(bits.join(' · '))+'</span></div><span class="pill good">'+(open?'Hide':'Show')+'</span></div>'+
      (waiting?'<div class="btns" style="margin:6px 0"><button class="btn sm" data-ema="more" data-id="'+esc(m.id)+'"'+(EM.busy||!EM.log.left?' disabled':'')+'>Send the remaining '+waiting+'</button></div>':'')+
      (open?'<div class="tw" style="margin:6px 0 14px">'+lvTable(['Name','Email','Status'],rs.map(function(r){return [esc(r.first_name),esc(r.email),esc(r.status)]}))+'</div>':'');
  }).join('')+(EM.msg?'<p class="bn '+(EM.bad?'warn':'good')+'">'+esc(EM.msg)+'</p>':''));
}
V.email=function(){
  if(!EM.log&&!EM.err)setTimeout(emLoad,0);
  return lvHead('Email','Nothing sends until you press Send.')+(EM.err?'<p class="bn warn">'+esc(EM.err)+'</p>':'')+
    '<div class="tabs sm" style="margin-bottom:14px">'+[['compose','Compose'],['sent','Sent']].map(function(t){return '<button data-ema="tab" data-id="'+t[0]+'" aria-pressed="'+(EM.tab===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>'+
    (EM.tab==='sent'?emSent():emCompose());
};
function emDone(msg,bad){EM.busy=false;EM.confirm=false;EM.msg=msg||'';EM.bad=!!bad;emDraw()}
function emSummary(r){return r.sent+' sent.'+(r.failed?' '+r.failed+' did not go through; see Sent.':'')+(r.waiting>(r.failed||0)?' '+(r.waiting-r.failed)+' are waiting under Sent.':'')}
function emAct(t){
  var a=t.getAttribute('data-ema'),id=t.getAttribute('data-id');
  if(a==='tab'){EM.tab=id;EM.msg='';EM.confirm=false;if(id==='sent')emLoad();emDraw();return}
  if(a==='open'){EM.open=EM.open===id?'':id;emDraw();return}
  if(EM.busy)return;
  var fail=function(e){emDone(e.message,true)};
  if(a==='ask'){EM.confirm=true;EM.msg='';emDraw();return}
  if(a==='cancel'){emDone();return}
  var msg={action:'send',subject:EM.sub,body:EM.body,reply_to:EM.reply||LV.data.who};
  if(a==='test'){msg.test=true;EM.busy=true;emCall(msg).then(function(r){emDone('Test sent to '+r.test+'.')}).catch(fail)}
  if(a==='send'){msg.member_ids=emPeople().ok.map(function(m){return m.id});msg.audience=EM.aud==='one'?'One person':emAudLabel();EM.busy=true;EM.confirm=false;emCall(msg).then(function(r){EM.sub='';EM.body='';EM.tpl='';EM.ev='';EM.log=null;emDone(emSummary(r),r.failed)}).catch(fail)}
  if(a==='more'){EM.busy=true;emCall({action:'more',id:id}).then(function(r){EM.log=null;emDone(r.sent+' sent.'+(r.failed?' '+r.failed+' did not go through.':''),r.failed)}).catch(fail)}
  if(a==='addr'){EM.busy=true;emCall({action:'address',address:EM.addr||''}).then(function(){EM.log.address=(EM.addr||'').trim();emDone('Address saved.')}).catch(fail)}
  emDraw();
}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-ema]');if(t&&LV.data)emAct(t)});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.getAttribute&&e.target.getAttribute('data-ema')==='open')emAct(e.target)});
document.addEventListener('input',function(e){
  var k=e.target.getAttribute&&e.target.getAttribute('data-em');if(!k||!/^(sub|body|reply|addr)$/.test(k))return;
  EM[k]=e.target.value;if(k==='addr')return;EM.confirm=false;EM.msg='';$('#emprev').innerHTML=emPrev();$('#emsend').innerHTML=emSendArea();
});
document.addEventListener('change',function(e){
  var k=e.target.getAttribute&&e.target.getAttribute('data-em');if(!k||/^(sub|body|reply|addr)$/.test(k))return;
  EM[k]=e.target.value;EM.confirm=false;EM.msg='';if(k==='tpl'||k==='ev')emFill();if(k==='tpl'&&e.target.value===''){EM.sub='';EM.body=''}emDraw();
});
/* ---------- unsubscribe, reached from a link in an email ---------- */
var UN={state:''};
function unsubView(){
  var card=function(h,p){return '<div class="card" style="max-width:520px;margin:40px auto"><h1 style="font-size:24px;margin-bottom:6px">'+h+'</h1>'+p+'</div>'};
  var id=location.hash.split('/')[1]||'';
  if(id==='test')return card('Test link','<p class="lead" style="margin:0">This is where a member would unsubscribe.</p>');
  if(UN.state==='done')return card('You are unsubscribed','<p class="lead" style="margin:0">You will not get more email from Women Who Lead.</p>');
  return card('Unsubscribe','<p class="lead">Stop getting email from Women Who Lead?</p>'+(UN.state==='bad'?'<p class="bn warn">That did not work. Please try the link again.</p>':'')+'<button class="btn" data-unsub="'+esc(id)+'"'+(UN.state==='busy'?' disabled':'')+'>Unsubscribe me</button>');
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-unsub]');if(!t)return;
  UN.state='busy';render();
  fetch(EM.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'unsubscribe',id:t.getAttribute('data-unsub')})}).then(function(r){UN.state=r.ok?'done':'bad';render()}).catch(function(){UN.state='bad';render()});
});
/* ---------- guest surveys ---------- */
var SV={api:'https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-survey',ev:'',data:null,f:'All',msg:'',bad:false,busy:false,loading:false,confirm:false,link:''};
var CMS=['Exceeded','Met','Neutral','Disappointed'],CMC={Exceeded:'#041434',Met:'#6B7A99',Neutral:'#D9D3DC',Disappointed:'#B3261E'};
var SVQ={first:{title:'First-time guest survey',qs:[
  {k:'heard',t:'How did you hear about us?',kind:'pick',opts:['A member introduced me','Jamie','LinkedIn','Luma','Another event','Somewhere else']},
  {k:'welcome',t:'How welcome did you feel?',kind:'scale',lo:'Not at all',hi:'Very welcome'},
  {k:'likely',t:'How likely are you to join us again?',kind:'pick',opts:['Definitely','Probably','Not sure','Unlikely']}]},
 returning:{title:'Returning guest survey',qs:[
  {k:'cmp',t:'Compared with previous Women Who Lead events, this one:',kind:'cmp',opts:[['Exceeded','Exceeded my expectations'],['Met','Met my expectations'],['Neutral','Felt about the same, neither better nor worse'],['Disappointed','Disappointed me']]},
  {k:'convo',t:'How was the conversation at your table?',kind:'scale',lo:'Flat',hi:'Great'},
  {k:'mix',t:'The mix of people at your table was:',kind:'pick',opts:['Too similar','Just right','Too different']}]}};
var SVEND=[{k:'avoid',t:'Is there anyone you would rather not sit with at future dinners?',kind:'people',note:'Confidential. Never shown to other guests. Only our admin team sees this, and it is used only to plan seating.',why:'If you like, tell us briefly why. This helps us spot a bigger issue we should address, beyond personality differences.'},
 {k:'again',t:'Is there anyone you would like to sit with again?',kind:'people'},
 {k:'comment',t:'Any other feedback or comments?',kind:'text'}];
/* the guest's page, reached from her own link */
var SP={id:'',info:null,f:{},err:'',loading:false,busy:false,done:false,open:''};
var SAMPLE=[{id:'a',name:'Sample Guest One'},{id:'b',name:'Sample Guest Two'},{id:'c',name:'Sample Guest Three'}];
function svPost(body){return fetch(SV.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||'Something went wrong');e.status=r.status;throw e}return j})})}
function svRedraw(){if(!/^survey/.test(S.view))return;var m=$('.main'),y=m?m.scrollTop:0,w=window.scrollY,ml=$('.msel[open] .mlist'),my=ml?ml.scrollTop:0;render();if($('.main'))$('.main').scrollTop=y;window.scrollTo(0,w);if($('.msel[open] .mlist'))$('.msel[open] .mlist').scrollTop=my}
function svQuestion(q,i,people){
  var f=SP.f,k=q.k,body='';
  if(q.kind==='pick')body=sel(q.opts,f[k]||'','data-sf="'+k+'" aria-label="'+esc(q.t)+'"','Choose');
  else if(q.kind==='scale')body='<div class="scale">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-sv="scale" data-k="'+k+'" data-v="'+n+'" aria-pressed="'+(f[k]===n)+'">'+n+'</button>'}).join('')+'</div><span class="sub">1 = '+q.lo+' · 5 = '+q.hi+'</span>';
  else if(q.kind==='cmp')body='<div class="opt4">'+q.opts.map(function(o){return '<button type="button" data-sv="cmp" data-v="'+o[0]+'" aria-pressed="'+(f.cmp===o[0])+'"><i style="background:'+CMC[o[0]]+'"></i>'+o[1]+'</button>'}).join('')+'</div>';
  else if(q.kind==='people'){
    var picked=f[k]||[];
    body=(q.note?'<div class="conf"><span>'+q.note+'</span></div>':'')+'<details class="msel" data-k="'+k+'"'+(SP.open===k?' open':'')+'><summary>'+(picked.length?picked.length+' selected. Tick more or untick to change.':'Choose one or more names')+'</summary><div class="mlist">'+(people.map(function(o){return '<label><input type="checkbox" data-ms="'+k+'" value="'+esc(o.id)+'"'+(picked.indexOf(o.id)>=0?' checked':'')+'> '+esc(o.name)+'</label>'}).join('')||'<span class="sub">No other names are listed yet.</span>')+'</div></details>'+
      '<div class="fchips">'+picked.map(function(id){var p=people.filter(function(o){return o.id===id})[0];return p?'<span class="fchip">'+esc(p.name)+'<button type="button" data-sv="rm" data-k="'+k+'" data-v="'+esc(id)+'" aria-label="Remove '+esc(p.name)+'">&times;</button></span>':''}).join('')+'</div>';
    if(q.why&&picked.length)body+='<label class="sub" style="display:block;margin-top:8px">'+q.why+'<textarea data-sf="avoidwhy" maxlength="2000" style="min-height:56px;margin-top:4px">'+esc(f.avoidwhy||'')+'</textarea></label>';
  }
  else body='<textarea data-sf="'+k+'" maxlength="2000" style="min-height:80px" aria-label="'+esc(q.t)+'">'+esc(f[k]||'')+'</textarea>';
  return '<div class="q"><b>'+(i+1)+'. '+q.t+'</b>'+body+'</div>';
}
function svPage(kind,inner){return '<div class="mpay" style="max-width:600px"><div class="mp-head"><img alt="" src="'+LOGO()+'"><div><b>Women Who Lead</b><span>'+(kind?SVQ[kind].title:'Guest survey')+'</span></div></div><div class="card mp-card">'+inner+'</div></div>'}
function svForm(info,preview){
  return '<p style="margin:4px 0 2px"><b>Thank you for joining us'+(info.kind==='returning'?' again':'')+(info.event?' at '+esc(info.event):'')+(info.first_name&&info.first_name!=='there'?', '+esc(info.first_name):'')+'</b></p><p class="sub" style="margin:0">Your answers about seating are confidential. Only our admin team sees them.</p>'+
    SVQ[info.kind].qs.concat(SVEND).map(function(q,i){return svQuestion(q,i,info.people)}).join('')+
    (SP.err?'<p class="bn warn" style="margin:12px 0 0">'+esc(SP.err)+'</p>':'')+
    '<div class="btns" style="margin-top:16px"><button class="btn" data-sv="submit"'+(preview||SP.busy?' disabled':'')+'>'+(SP.busy?'Sending...':'Submit answers')+'</button></div>';
}
function svPreview(kind){
  if(SP.id!=='preview-'+kind){SP.id='preview-'+kind;SP.f={};SP.err='';SP.done=false;SP.open=''}
  return svPage(kind,'<p class="bn warn">Preview. Names are made up and nothing is saved.</p>'+svForm({kind:kind,event:'',first_name:'',people:SAMPLE},true));
}
function svGuest(){
  var id=location.hash.split('/')[1]||'';
  if(id==='first'||id==='returning')return svPreview(id);
  if(SP.id!==id){SP.id=id;SP.info=null;SP.f={};SP.err='';SP.done=false;SP.open='';SP.loading=false}
  if(!SP.info&&!SP.err&&!SP.loading){SP.loading=true;svPost({action:'open',id:id}).then(function(d){if(SP.id!==id)return;SP.loading=false;SP.info=d;SP.done=d.done;svRedraw()}).catch(function(e){if(SP.id!==id)return;SP.loading=false;SP.err=e.message;svRedraw()})}
  if(!SP.info)return svPage('',SP.err?'<p class="bn warn">'+esc(SP.err)+'</p><button class="btn ghost" data-sv="retry">Try again</button>':'<p class="sub">Loading...</p>');
  if(SP.done)return svPage(SP.info.kind,'<div style="text-align:center;padding:8px 0"><div class="okc">&#10003;</div><h1 style="font-size:24px;margin:10px 0 6px">Thank you, '+esc(SP.info.first_name||'')+'</h1><p class="lead" style="margin:0 auto">Your answers are in. Anything you said about seating stays confidential.</p></div>');
  return svPage(SP.info.kind,svForm(SP.info,false));
}
/* admin side */
function svCall(body){var send=function(){body.access_token=LV.tok;return svPost(body)};return send().catch(function(e){if(e.status!==401)throw e;return lvRenew().then(send)})}
function svEvents(){return emEvents().filter(function(e){return Date.parse(e.start_at)<Date.now()})}
function svCame(id){return LV.data.attendance.some(function(a){return a.event_id===id})||LV.data.registrations.some(function(r){return r.event_id===id&&r.checked_in_at})}
function svLoad(){
  var ev=SV.ev;if(SV.loading===ev)return;SV.loading=ev;
  svCall({action:'list',event_id:ev}).then(function(d){if(SV.ev!==ev)return;SV.loading=false;SV.data=d;svRedraw()}).catch(function(e){if(SV.ev!==ev)return;SV.loading=false;SV.data={guests:[],history:[],left:0,failed:true};SV.msg=e.message;SV.bad=true;svRedraw()});
}
function svBar(list,thin){
  var c={},n=list.length;list.forEach(function(v){c[v]=(c[v]||0)+1});
  if(!n)return '<span class="sub">No answers yet</span>';
  return '<div class="seg4'+(thin?' thin':'')+'" role="img" aria-label="'+CMS.map(function(k){return k+' '+(c[k]||0)}).join(', ')+'">'+CMS.map(function(k){return c[k]?'<i style="width:'+(100*c[k]/n)+'%;background:'+CMC[k]+'" title="'+k+': '+c[k]+'">'+(thin?'':c[k])+'</i>':''}).join('')+'</div>'+
    (thin?'':'<div class="legend">'+CMS.map(function(k){return '<span style="--c:'+CMC[k]+'">'+k+' '+(c[k]||0)+'</span>'}).join('')+'</div>');
}
function svResults(ev){
  var d=SV.data,all=d.guests.filter(function(g){return g.responded_at}),first=all.filter(function(g){return g.kind==='first'}),ret=all.filter(function(g){return g.kind==='returning'});
  var cmp=ret.map(function(g){return g.answers.cmp}).filter(Boolean),n=function(v){return cmp.filter(function(x){return x===v}).length},net=cmp.length?Math.round(100*(n('Exceeded')-n('Disappointed'))/cmp.length):null;
  var avg=function(list,k){var v=list.map(function(g){return g.answers[k]}).filter(Boolean);return v.length?(v.reduce(function(a,b){return a+b},0)/v.length).toFixed(1)+' of 5':'n/a'};
  var tally=function(list,k){var c={};list.forEach(function(g){var v=g.answers[k];if(v)c[v]=(c[v]||0)+1});return Object.keys(c).sort(function(a,b){return c[b]-c[a]}).map(function(x){return esc(x)+' '+c[x]}).join(' · ')||'No answers yet'};
  var kpi=function(l,v,sub){return '<div class="kpi"><div class="l">'+l+'</div><div class="v num">'+v+'</div><div class="sub">'+sub+'</div></div>'};
  var by={};d.history.forEach(function(h){(by[h.event_id]=by[h.event_id]||[]).push(h.cmp)});
  var trend=svEvents().slice().reverse().filter(function(e){return by[e.event_id]}).map(function(e){return '<div class="trend"><span>'+esc(lvTitle(e))+'</span>'+svBar(by[e.event_id],true)+'<span class="sub">'+by[e.event_id].length+'</span></div>'}).join('');
  var h='<div class="kpis">'+kpi('Responses',all.length,'of '+d.guests.length+' guests')+kpi('First-time',first.length,'of '+d.guests.filter(function(g){return g.kind==='first'}).length)+kpi('Returning',ret.length,'of '+d.guests.filter(function(g){return g.kind==='returning'}).length)+kpi('Net vs earlier',net===null?'n/a':(net>0?'+':'')+net,'exceeded minus disappointed')+'</div>';
  if(!all.length)return h;
  h+='<div class="grid g2" style="margin-bottom:16px"><div class="card"><h2 style="margin-bottom:8px">Returning guests</h2><p class="lead" style="margin-bottom:8px">Compared with earlier events</p>'+svBar(cmp)+'<p class="sub" style="margin:12px 0 0">Table conversation: '+avg(ret,'convo')+'<br>Table mix: '+tally(ret,'mix')+'</p>'+(trend?'<div class="sec" style="margin-top:14px">Event by event</div>'+trend:'')+'</div>'+
    '<div class="card"><h2 style="margin-bottom:8px">First-time guests</h2><p class="sub" style="margin:0">How welcome they felt: <b>'+avg(first,'welcome')+'</b><br>Likely to return: '+tally(first,'likely')+'<br>How they heard about us: '+tally(first,'heard')+'</p></div></div>';
  var shown=all.filter(function(g){return SV.f==='All'||g.kind===SV.f}).sort(function(a,b){return a.responded_at<b.responded_at?1:-1});
  var names=function(l){return (l||[]).map(function(p){return esc(p.name)}).join(', ')};
  var wrap='style="white-space:normal;min-width:180px"';
  h+='<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">Answers</h2><div class="tabs sm" style="margin-bottom:8px">'+[['All','Everyone'],['first','First-time'],['returning','Returning']].map(function(t){return '<button data-sv="filter" data-v="'+t[0]+'" aria-pressed="'+(SV.f===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>'+
    '<div class="tw"><table><thead><tr><th>Guest</th><th>Type</th><th>Overall</th><th>Details</th><th>Rather not sit with (confidential)</th><th>Why (confidential)</th><th>Would sit with again</th><th>Comment</th></tr></thead><tbody>'+shown.map(function(g){
      var a=g.answers,overall=g.kind==='first'?(a.welcome?a.welcome+'/5 welcome':''):(a.cmp||'');
      var more=g.kind==='first'?[a.likely?a.likely+' to return':'',a.heard?'Heard: '+a.heard:'']:[a.convo?'Conversation '+a.convo+'/5':'',a.mix?'Mix: '+a.mix:''];
      return '<tr><td>'+esc(g.name)+'</td><td>'+(g.kind==='first'?'First-time':'Returning')+'</td><td>'+esc(overall)+'</td><td>'+esc(more.filter(Boolean).join(', '))+'</td><td>'+(a.avoid&&a.avoid.length?'<span class="pill crit" style="white-space:normal">'+names(a.avoid)+'</span>':'')+'</td><td '+wrap+'>'+esc(a.avoidwhy||'')+'</td><td '+wrap+'>'+names(a.again)+'</td><td '+wrap+'>'+esc(a.comment||'')+'</td></tr>'}).join('')+'</tbody></table></div></div>';
  return h;
}
function svDue(){return SV.data.guests.filter(function(g){return g.email&&!g.sent_at&&!g.responded_at&&!g.opted_out})}
function svSendCard(ev){
  var d=SV.data,due=svDue().length,have={};d.guests.forEach(function(g){if(g.member_id)have[g.member_id]=1});
  var add=LV.data.members.filter(function(m){return !have[m.id]}).sort(function(a,b){return lvName(a).localeCompare(lvName(b))}).map(function(m){return [m.id,lvName(m)+(m.email?' ('+m.email+')':'')]});
  var rows=d.guests.map(function(g){
    var st=g.responded_at?'<span class="pill good">Answered</span>':g.sent_at?'Sent':g.opted_out?'Opted out':g.email?'Not sent':'No email';
    return '<tr><td>'+esc(g.name)+'</td><td>'+esc(g.email||'')+'</td><td>'+(g.kind==='first'?'First-time':'Returning')+'</td><td>'+st+'</td><td>'+(g.responded_at?'':'<button class="btn sm ghost" data-sv="link" data-who="'+esc(g.who)+'">Copy link</button>')+'</td></tr>'}).join('');
  return '<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:4px">Who was there</h2><p class="lead" style="margin-bottom:10px">Each guest gets her own email with her first name and a private link. First-time guests get the first-time survey, returning guests get the returning one.</p>'+
    (d.guests.length?'<div class="tw" style="max-height:340px;overflow:auto"><table><thead><tr><th>Name</th><th>Email</th><th>Survey</th><th>Status</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="bn warn">Nobody is checked in for this event yet. Check guests in on Luma, or add them here.</p>')+
    '<div class="f" style="margin-top:10px"><label>Add someone who came but is not listed<select data-svin="add">'+emOpts([['','Choose a person']].concat(add),'')+'</select></label></div>'+
    (SV.msg?'<p class="bn '+(SV.bad?'warn':'good')+'" role="status" style="margin-top:10px">'+esc(SV.msg)+'</p>':'')+(SV.link?'<input readonly value="'+esc(SV.link)+'" aria-label="Survey link" style="width:100%">':'')+
    '<div class="btns" style="margin-top:12px">'+(SV.confirm?'<button class="btn" data-sv="send"'+(SV.busy?' disabled':'')+'>Yes, email '+Math.min(due,d.left)+' now</button><button class="btn ghost" data-sv="cancel">Cancel</button>':
      '<button class="btn" data-sv="ask"'+(SV.busy||!due||!d.left?' disabled':'')+'>'+(SV.busy?'Working...':(due===1?'Send the survey to 1 guest':'Send the survey to all '+due+' guests'))+'</button>')+
    '<button class="btn ghost" data-sv="test" data-v="first"'+(SV.busy?' disabled':'')+'>Test first-time survey to me</button><button class="btn ghost" data-sv="test" data-v="returning"'+(SV.busy?' disabled':'')+'>Test returning survey to me</button></div>'+
    (due>d.left?'<p class="sub" style="margin:8px 0 0">'+d.left+' more emails can go out in the next 24 hours.</p>':'')+'</div>';
}
V.surveys=function(){
  var evs=svEvents();
  if(!evs.length)return lvHead('Surveys','')+lvCard('No past events','<p class="sub" style="margin:0">Surveys open once an event has happened.</p>');
  if(!evs.some(function(e){return e.event_id===SV.ev})){SV.ev=(evs.filter(function(e){return svCame(e.event_id)})[0]||evs[0]).event_id;SV.data=null}
  if(!SV.data)setTimeout(svLoad,0);
  var ev=evs.filter(function(e){return e.event_id===SV.ev})[0];
  return lvHead('Surveys','Nothing sends until you press Send.')+'<div class="f" style="max-width:420px;margin-bottom:14px"><label>Event<select data-svin="ev">'+emOpts(evs.map(function(e){return [e.event_id,lvTitle(e)]}),SV.ev)+'</select></label></div>'+
    (!SV.data?'<p class="sub">Loading...</p>':svResults(ev)+svSendCard(ev))+
    '<div class="card"><h2 style="margin-bottom:8px">What guests see</h2><div class="btns"><a class="btn ghost" href="#survey/first">Preview first-time survey</a><a class="btn ghost" href="#survey/returning">Preview returning survey</a></div></div>';
};
function svSay(msg,bad){SV.busy=false;SV.confirm=false;SV.msg=msg||'';SV.bad=!!bad;svRedraw()}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-sv]');
  var sum=e.target.closest&&e.target.closest('.msel summary');
  if(sum){var k=sum.parentNode.getAttribute('data-k');SP.open=sum.parentNode.open?'':k;return}
  if(!t)return;
  var a=t.getAttribute('data-sv'),v=t.getAttribute('data-v'),k2=t.getAttribute('data-k');
  if(a==='scale'){SP.f[k2]=+v;svRedraw();return}
  if(a==='cmp'){SP.f.cmp=v;svRedraw();return}
  if(a==='rm'){SP.f[k2]=(SP.f[k2]||[]).filter(function(x){return x!==v});svRedraw();return}
  if(a==='retry'){SP.err='';svRedraw();return}
  if(a==='submit'){
    if(SP.busy)return;SP.busy=true;SP.err='';svRedraw();var id=SP.id;
    svPost({action:'submit',id:id,answers:SP.f}).then(function(){SP.busy=false;SP.done=true;render()}).catch(function(x){SP.busy=false;SP.err=x.message;svRedraw()});return}
  if(!LV.data)return;
  if(a==='filter'){SV.f=v;svRedraw();return}
  if(SV.busy)return;
  var ev=SV.ev,fail=function(x){svSay(x.message,true)};
  SV.link='';
  if(a==='ask'){SV.confirm=true;SV.msg='';svRedraw();return}
  if(a==='cancel'){svSay();return}
  SV.busy=true;SV.msg='';
  if(a==='send')svCall({action:'send',event_id:ev}).then(function(r){SV.data=null;svSay(r.sent+' sent.'+(r.waiting?' '+r.waiting+' are still to send.':''))}).catch(fail);
  if(a==='test')svCall({action:'test',event_id:ev,kind:v}).then(function(r){svSay('Test sent to '+r.test+'. Test answers are not counted.')}).catch(fail);
  if(a==='link')svCall({action:'link',event_id:ev,who:t.getAttribute('data-who')}).then(function(r){
    var shown=function(){SV.link=r.link;svSay('Copy the link below.')};
    if(navigator.clipboard)navigator.clipboard.writeText(r.link).then(function(){svSay('Link copied. It is private to that guest.')},shown);else shown()}).catch(fail);
  svRedraw();
});
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-sf');if(k&&e.target.tagName==='TEXTAREA')SP.f[k]=e.target.value});
document.addEventListener('change',function(e){
  var t=e.target;if(!t.getAttribute)return;
  var sf=t.getAttribute('data-sf'),ms=t.getAttribute('data-ms'),sv=t.getAttribute('data-svin');
  if(sf&&t.tagName==='SELECT'){SP.f[sf]=t.value;return}
  if(ms){var l=(SP.f[ms]||[]).filter(function(x){return x!==t.value});if(t.checked)l.push(t.value);SP.f[ms]=l;SP.open=ms;svRedraw();return}
  if(sv==='ev'){SV.ev=t.value;SV.data=null;SV.msg='';SV.link='';SV.confirm=false;SV.loading=false;svRedraw()}
  if(sv==='add'&&t.value&&!SV.busy){SV.busy=true;svCall({action:'add',event_id:SV.ev,member_id:t.value}).then(function(){SV.data=null;svSay('Added.')}).catch(function(x){svSay(x.message,true)})}
});
var PUB={
  unsubscribe:function(){return unsubView()},
  join:function(){return V.join()},
  pay:function(){return payView()},
  survey:function(){return svGuest()},
  'survey/first':function(){return svPreview('first')},
  'survey/returning':function(){return svPreview('returning')}
};
var TITLES={unsubscribe:'Unsubscribe',join:'New guest intake',overview:'Overview',members:'Members',events:'Events',payments:'Dues and payments',email:'Email',surveys:'Surveys',survey:'Guest survey',reports:'Reports',pay:'Member payment page','survey/first':'First-time survey','survey/returning':'Returning survey'};
function closeDrawer(){$('#drawer').className='drawer';$('#nav').className='nav';$('#scrim').className='scrim';$('#burger').setAttribute('aria-expanded','false')}
function toggleNav(){var open=$('#nav').className.indexOf('open')<0;closeDrawer();if(open){$('#nav').className='nav open';$('#scrim').className='scrim open';$('#burger').setAttribute('aria-expanded','true')}}
function render(){
  var join=S.view==='join'||S.view==='unsubscribe'||(S.view==='survey'&&!/^#survey\/(first|returning)$/.test(location.hash))||(S.view==='pay'&&location.hash.indexOf('/')>0),data=LV.data&&LV.data.members;
  $$('[data-nav]').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('data-nav')===S.view?'page':'false')});
  $('#nMembers').textContent=data?data.length:'';
  $('#tbTitle').textContent=TITLES[S.view];
  $('#app').className='app'+(join?' mm':'');
  $('#view').innerHTML=PUB[S.view]?PUB[S.view]():data?V[S.view]():LV.busy&&!LV.err&&LV.step==='email'&&!LV.email?'<p class="sub">Loading...</p>':lvSign();
}
function route(){var h=location.hash.slice(1),v=TITLES[h]?h:h.split('/')[0];S.view=TITLES[v]?v:'overview';closeDrawer();render();var m=$('.main');if(m)m.scrollTop=0}
function submitJoin(){
  var jf=S.jn.f,jp={};var oth=function(k){return jf[k]==='Other'?(jf[k+'Other']||''):jf[k]},dd=(jf.diet||[]).map(function(x){return x==='Other'?(jf.dietOther||'Other'):x});var need=[['first','Add your first name.'],['last','Add your last name.'],['email','Add your email.'],['company','Add your company name.'],['size','Add your company size.'],['title','Add your role or title.'],['city','Choose your city.'],['ref','Choose who referred you.'],['industry','Choose your industry.'],['release','Answer the media release question.'],['linkedin','Add your LinkedIn profile.'],['news','Answer the newsletter question.']];for(var ni=0;ni<need.length;ni++){if(!jf[need[ni][0]]){S.jn.err=need[ni][1];render();return}}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(jf.email.trim())){S.jn.err='Check your email address.';render();return}if(!dd.length){S.jn.err='Choose your dietary restrictions, or NONE.';render();return}if(['city','ref','industry'].some(function(k){return jf[k]==='Other'&&!(jf[k+'Other']||'').trim()})){S.jn.err='Please fill in the Other answer.';render();return}if(!jf.terms){S.jn.err='Please accept the non-solicitation terms.';render();return}
    jp.first=jf.first;jp.last=jf.last;jp.email=jf.email.trim();jp.a={company:jf.company,size:jf.size,title:jf.title,city:oth('city'),ref:oth('ref'),diet:dd.join(', '),industry:oth('industry'),release:jf.release,terms:'Accepted',linkedin:jf.linkedin,insta:jf.insta||'',news:jf.news};
    if(S.jn.busy)return;var st=S.jn,body={first_name:jf.first,last_name:jf.last,email:jp.email,company:jf.company,company_size:jf.size,role_title:jf.title,city:jp.a.city,referred_by:jp.a.ref,dietary:jp.a.diet,industry:jp.a.industry,media_release:jf.release,non_solicitation:'Accepted',linkedin:jf.linkedin,instagram:jf.insta||'',newsletter:jf.news};
    st.busy=true;st.err='';render();
    fetch('https://crxhkwslbhbtfnoninjc.supabase.co/functions/v1/wwl-register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw 0;st.busy=false;st.done=true;render()}).catch(function(){st.busy=false;st.err='Sorry, your answers did not go through. Please try again.';render()})
}
window.addEventListener('hashchange',route);
document.addEventListener('click',function(e){
  if(e.target.id==='scrim'){closeDrawer();return}
  var t=e.target.closest('[data-nav],[data-act]');if(!t)return;
  if(t.hasAttribute('data-nav')){e.preventDefault();var v=t.getAttribute('data-nav');if(location.hash!=='#'+v)location.hash=v;else route();return}
  var a=t.getAttribute('data-act');
  if(a==='close')closeDrawer();
  else if(a==='menu')toggleNav();
  else if(a==='jnagain'){S.jn={f:{},done:'',err:''};render()}
  else if(a==='jnsubmit')submitJoin();
});
document.addEventListener('change',function(e){
  var t=e.target;
  if(t.hasAttribute('data-jd')){var dl=S.jn.f.diet=S.jn.f.diet||[],dv=t.getAttribute('data-jd'),di=dl.indexOf(dv);if(dv==='NONE'&&t.checked){S.jn.f.diet=['NONE']}else{if(t.checked&&di<0)dl.push(dv);if(!t.checked&&di>=0)dl.splice(di,1);if(t.checked){var ni2=dl.indexOf('NONE');if(ni2>=0)dl.splice(ni2,1)}}render();return}
  if(t.hasAttribute('data-jf')){S.jn.f[t.getAttribute('data-jf')]=t.type==='checkbox'?t.checked:t.value;if(t.tagName==='SELECT')render()}
});
document.addEventListener('input',function(e){var t=e.target;if(t.hasAttribute('data-jf')&&t.type!=='checkbox'&&t.tagName!=='SELECT')S.jn.f[t.getAttribute('data-jf')]=t.value});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDrawer()});
route();if(S.view!=='join')lvResume();
})();
