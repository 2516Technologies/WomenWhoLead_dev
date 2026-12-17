import re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
base=open('../build/base.html').read()
styles=re.findall(r'<style>(.*?)</style>',base,re.S)
b64=re.search(r'<div class="mark"><img alt="Women Who Lead logo" src="(data:image/png;base64,[^"]+)"',base).group(1)
favicon=re.search(r'<link rel="icon"[^>]+>',base).group(0)
U='https://2516technologies.github.io/WomenWhoLead_dev/'
head=f'''<!DOCTYPE html>
<html lang="en" data-theme="navy-side">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Women Who Lead Member Hub</title>
<meta name="description" content="Women Who Lead Member Hub: members, events, seating and email in one place.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Women Who Lead">
<meta property="og:title" content="Women Who Lead Member Hub">
<meta property="og:description" content="Members, events, seating and email in one place.">
<meta property="og:url" content="{U}">
<meta property="og:image" content="{U}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{U}og-image.png">
<link rel="icon" type="image/png" href="{U}favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Mulish:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{styles[0]}
</style>
<style>
{styles[2]}
</style>
<style>
{open('app.css').read()}
</style>
</head>
'''
body=f'''<body>
<div class="app" id="app">
<header class="topbar"><div class="tb-mark"><img alt="" src="{b64}"></div><div class="tb-text"><b>Women Who Lead</b><span id="tbTitle"></span></div><button class="burger" id="burger" data-act="menu" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#041434" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></header>
<nav class="nav" id="nav" aria-label="Main">
  <button class="nav-close" data-act="close" aria-label="Close menu">&times;</button>
  <div class="brand"><div class="mark"><img alt="Women Who Lead logo" src="{b64}"></div><div><b>Women Who Lead</b><span>Member Hub</span></div></div>
  <a class="hubback" href="https://2516technologies.github.io/JForce-App-Hub/" target="_blank" rel="noopener">&larr; Back to Homepage</a>
  <a data-nav="overview" href="#overview">Overview <small id="nPend"></small></a>
  <a data-nav="members" href="#members">Members <small id="nMembers"></small></a>
  <a data-nav="events" href="#events">Events</a>
  <a data-nav="payments" href="#payments">Dues and payments</a>
  <a data-nav="email" href="#email">Email</a>
  <a data-nav="surveys" href="#surveys">Surveys</a>
  <a data-nav="reports" href="#reports">Reports</a>
  <div class="sp"></div>
  <div class="nbox mem">What members see</div>
  <a data-nav="pay" href="#pay">Member payment page</a>
  <a data-nav="survey/first" href="#survey/first">First-time survey</a>
  <a data-nav="survey/returning" href="#survey/returning">Returning survey</a>
  <a data-nav="join" href="#join">New guest intake</a>
</nav>
<main class="main"><div class="wrap" id="view"></div></main>
</div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Member profile"></aside>
<div class="mscrim" id="mscrim"></div>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"></div>
<div class="toast" id="toast" role="status"></div>
<script>
{open('data.js').read()}
{open('templates.js').read()}
{open('app.js').read()}
</script>
</body>
</html>
'''
open('../index.html','w').write(head+body)
print(len(head+body))
