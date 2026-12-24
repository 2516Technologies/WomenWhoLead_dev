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
  if(a==='out'){closeDrawer();$('#drawer').innerHTML='';LE=null;lvStore('');LV.data=null;LV.tok=null;LV.open='';lvDone();return}
  if(LV.busy)return;
  var fail=function(e){lvDone(e.message)};
  if(a==='reload'){var r=null;try{r=localStorage.getItem('wwl-hub')}catch(x){}LV.busy=true;(r?lvCall({action:'refresh',refresh_token:r}).then(lvSession):lvLoad()).catch(function(e){if(e.status===401){lvStore('');LV.data=null}fail(e)});return}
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
V.payments=function(){return lvSoon('Dues and payments','Membership dues open in 2027. No payment provider is connected to the Hub, so there are no payments on record.')};
V.email=function(){return lvSoon('Email','Composing and tracking email from the Hub has not been built. No sending history is stored here.')};
V.surveys=function(){return lvSoon('Surveys','Guest surveys have not been built, so no answers have been collected.')};
var soonPublic=function(t,p){return '<div class="card" style="max-width:520px;margin:40px auto"><h1 style="font-size:24px;margin-bottom:6px">'+t+'</h1><p class="lead" style="margin:0">'+p+'</p></div>'};
var PUB={
  join:function(){return V.join()},
  pay:function(){return soonPublic('Member payment page','Not live yet. Membership dues open in 2027.')},
  'survey/first':function(){return soonPublic('First-time guest survey','Not live yet.')},
  'survey/returning':function(){return soonPublic('Returning guest survey','Not live yet.')}
};
var TITLES={join:'New guest intake',overview:'Overview',members:'Members',events:'Events',payments:'Dues and payments',email:'Email',surveys:'Surveys',reports:'Reports',pay:'Member payment page','survey/first':'First-time survey','survey/returning':'Returning survey'};
function closeDrawer(){$('#drawer').className='drawer';$('#nav').className='nav';$('#scrim').className='scrim';$('#burger').setAttribute('aria-expanded','false')}
function toggleNav(){var open=$('#nav').className.indexOf('open')<0;closeDrawer();if(open){$('#nav').className='nav open';$('#scrim').className='scrim open';$('#burger').setAttribute('aria-expanded','true')}}
function render(){
  var join=S.view==='join',data=LV.data&&LV.data.members;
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
