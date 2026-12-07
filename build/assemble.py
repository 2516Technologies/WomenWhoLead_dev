import re
old=open('base.html').read()
L=open('old.js').read().split('\n')
S_old='\n'.join(L[120:124]).replace('emailSent:[',"emailSent:[{t:'Dec 6, 7:43 pm',sub:'Luma alert: 3 registrants are not in the CRM',n:2,seg:'To Jamie and Angela'},",1).replace("var S={view:'overview',role:'owner',","var S={view:'overview',role:'owner',mtab:'directory',cscope:'jan',klist:'',cu:false,cfocus:'',ev:'',etab:'seating',dm:'',dtab:'overview',cur:'overview',cm:'',")
js='\n'.join(L[0:58])+'\n'+open('new_data.js').read()+'\n'+'\n'.join(L[89:100])+'\n'+'\n'.join(L[109:119])+'\n'+S_old+'\n'+'\n'.join(L[124:126])+'\n'+'\n'.join(L[126:131])+'\n'+open('new_logic.js').read()+'\n'+'\n'.join(L[209:227])+'\n'+'\n'.join(L[227:265])+'\n'+'\n'.join(L[265:277])+'\n'+open('new_ui.js').read()
# logo src
b64=re.search(r'<div class="mark"><img alt="Women Who Lead logo" src="(data:image/png;base64,[^"]+)"',old).group(1)
css1=open('shell.css').read()
nav=f'''<header class="topbar"><div class="tb-mark"><img alt="" src="{b64}"></div><div class="tb-text"><b>Women Who Lead</b><span id="tbTitle"></span></div><button class="burger" id="burger" data-act="menu" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="#041434" stroke-width="2" stroke-linecap="round"/></svg></button></header>
<nav class="nav" id="nav" aria-label="Main">
  <button class="nav-close" data-act="close" aria-label="Close menu">&times;</button>
  <div class="brand"><div class="mark"><img alt="Women Who Lead logo" src="{b64}"></div><div><b>Women Who Lead</b><span>Member Hub</span></div></div>
  <a data-nav="overview" href="#overview">Overview</a>
  <a data-nav="members" href="#members">Members <small id="nMembers"></small></a>
  <a data-nav="events" href="#events">Events</a>
  <a data-nav="payments" href="#payments">Dues and payments</a>
  <a data-nav="email" href="#email">Email</a>
  <a data-nav="sponsors" href="#sponsors">Sponsors <small id="lockTag"></small></a>
  <div class="sp"></div>
  <div class="role"><label>Viewing as</label>
    <div class="seg"><button data-role="owner" aria-pressed="true">Owner</button><button data-role="admin" aria-pressed="false">Admin team</button></div>
  </div>
</nav>
'''
a=old.index('<div class="app" id="app">')+len('<div class="app" id="app">\n')
b=old.index('<main class="main">')
out=old[:a]+'<style>\n'+css1+'</style>\n'+nav+old[b:]
# script
i=out.index('<script>');j=out.index('</script>')
out=out[:i]+'<script>\n'+js+'\n'+out[j:]
# extra css before scrim
extra=open('extra.css').read()
out=out.replace('<div class="toast" id="toast" role="status"></div>','<div class="mscrim" id="mscrim"></div>\n<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"></div>\n<div class="toast" id="toast" role="status"></div>',1)
out=out.replace('<div class="scrim" id="scrim"></div>','<style>\n'+extra+'</style>\n<div class="scrim" id="scrim"></div>',1)
out=out.replace('.g2{grid-template-columns:repeat(auto-fit,minmax(340px,1fr))}','.g2{grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))}')
out=out.replace('width:min(460px,100%)','width:min(580px,100%)')
open('../index.html','w').write(out)
print(len(out))
