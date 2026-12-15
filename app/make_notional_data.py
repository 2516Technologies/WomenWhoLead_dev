"""Generates notional (fictional) data for the demo. Run: python3 make_notional_data.py > data.js"""
import random,json,re,sys
R=random.Random(2027)
FIRST="Amara Beatrix Camille Dalia Elena Farah Greta Hana Imani Junia Kiara Leona Mireille Nadia Odalys Priya Quinn Rosalind Sabine Talia Una Valentina Wren Ximena Yara Zora Adele Brielle Cleo Delphine Esme Freya Gwen Harlow Ingrid Jolene Katya Lena Marguerite Noor Oona Paloma Renata Saoirse Thea Ursula Vera Willa Xiomara Yvette Zelda Alina Bianca Corinne Dahlia Eleni Fiona Giselle Hollis Isla Jasmine Keiko Lucia Maren Nico Ottilie Petra Rhea Selene Tamsin Uma Vivian Winona Yasmin Zaria Anika Bronte Cosima Davina Eliane Florence Gabriela Henrietta Ines Josette Kalinda Lorna Marisol Nerys Orla Philippa Romy Sunniva Tabitha Unity Verity".split()
LAST="Ashworth Bellamy Castellano Delacroix Eastwood Fairbanks Galvan Hargrove Idowu Jankowski Kapoor Lindqvist Moreau Nakamura Okafor Pemberton Quillen Radcliffe Sandoval Thackeray Underhill Vasquez Whitlock Xu Yilmaz Zielinski Abernathy Brightwater Calloway Dunmore Ellison Fontaine Grantham Halvorsen Iverson Jessop Kingsley Lockhart Montclair Northcott Osei Prescott Rowntree Sterling Tillman Upshaw Valmont Wexler Yardley Zephyr Armitage Blackwell Cortez Devereaux Everhart Fitzgerald Gallagher Hawthorne Ingram Jovanovic Kowalczyk Lambert Mitchell Novak Oakes Pruitt Ramsey Salinas Trevino Voss Whitaker Yamada Zhang Alcott Barlow Crane Dalton Eckert Frasier Gilmore Haines Irving Jernigan Keller Landry Mercer Nolan Ortega Pryce Quigley Rhodes Soto Tanaka Unger Vance Wolfe Yates".split()
IND=['Beauty & fashion','Consumer & retail','Education','Events & hospitality','Finance & investing','Health & wellness','Legal','Marketing & media','Nonprofit & public sector','Professional services','Real estate','Tech','Unknown']
IW=[4,9,3,4,9,5,3,13,4,28,4,9,5]
SUF={'Beauty & fashion':['Atelier','Beauty Co','Studio'],'Consumer & retail':['Goods','Market','Provisions'],'Education':['Academy','Learning','Institute'],'Events & hospitality':['Events','Hospitality','Collective'],'Finance & investing':['Capital','Partners','Advisors'],'Health & wellness':['Wellness','Health','Therapeutics'],'Legal':['Law','Legal Group','& Associates'],'Marketing & media':['Media','Creative','Communications'],'Nonprofit & public sector':['Foundation','Initiative','Alliance'],'Professional services':['Consulting','Advisory','Group'],'Real estate':['Realty','Properties','Development'],'Tech':['Labs','Software','Systems'],'Unknown':['Ventures','Works','Co']}
TITLE={'Founder or owner':['Founder','Founder and CEO','Owner','Co-founder','Principal'],'Corporate leader':['VP of Operations','Chief Marketing Officer','Managing Director','General Counsel'],'Nonprofit leader':['Executive Director','Program Director'],'WWL co-founder':['Co-founder, Women Who Lead'],'Other':['Consultant','Board advisor'],'Unknown':['']}
SIZE=['1-10','1-10','1-10','11-50','11-50','51-200','201-500','501-1000','1001+']
REF_LIST=["Jamie","Angela","Chicago Tech Week","Entreprenista","Friend","Colleague","Friend/YPO","Jamie - Celeste Victoria","Jamie - Epic Angels","Jamie - HBS","Jamie - LinkedIn/YPO","Jamie - Meeja Kinsey","Jamie - TAA","Jamie's vendor","Jenny Zhu/Jamie","Jamie randomly in Las Vegas","LinkedIn - Jamie","Mark Henning","Mary Lemmer","Jenny Zhu","Stealth","TAA","YPO - Jeff Guberman","YPO - Samir Goel","YPO member","YPO partner"]
DIET=['Vegan','Vegetarian','No red meat','Gluten-free','Dairy-free','Nut allergy','No pork','Pescetarian','Other - email the host','NONE','NONE','NONE','NONE']
EVS=[dict(id='e1',name='Launch Salon',label='Mar 24 (Launch Salon)',year=2024,month=3,idx=0,city='NYC'),
 dict(id='e2',name='Fall Dinner',label='Oct 24 (Fall Dinner)',year=2024,month=10,idx=1,city='NYC'),
 dict(id='e3',name='Printemps',label='Oct 25 (Printemps)',year=2025,month=10,idx=2,city='NYC'),
 dict(id="e4",name="Chef's Dinner Table",label="May 26 (Chef's Dinner Table)",year=2026,month=5,idx=3,city='NYC'),
 dict(id='e5',name='Chicago',label='July 26 (Chicago)',year=2026,month=7,idx=4,city='Chicago'),
 dict(id='e6',name='Harvard Club',label='Nov 26 (Harvard Club)',year=2026,month=11,idx=5,city='NYC')]
used=set();M=[]
N=104
cities=['NYC']*72+['Chicago']*22+['Denver']*4+['Other']*6
R.shuffle(cities)
roles=['Founder or owner']*78+['Corporate leader']*10+['Nonprofit leader']*4+['Other']*4+['Unknown']*6+['WWL co-founder']*2
R.shuffle(roles)
while len(M)<N:
    f,l=R.choice(FIRST),R.choice(LAST)
    if (f,l) in used:continue
    used.add((f,l));i=len(M)
    ind=R.choices(IND,IW)[0];co=l+' '+R.choice(SUF[ind]) if R.random()<.85 else f+' '+l+' '+R.choice(['Studio','Consulting','Co'])
    slug=re.sub(r'[^a-z]','',co.lower())
    role=roles[i];city=cities[i]
    m=dict(id='m%d'%(i+1),first=f,last=l,email='%s.%s@%s.example'%(f.lower(),l.lower(),slug),company=co,size=R.choice(SIZE),title=R.choice(TITLE[role]),city=city,ref=R.choice(REF_LIST),diet=R.choice(DIET),industry=ind,terms='Signed' if R.random()<.85 else '',linkedin='linkedin.com/in/%s-%s'%(f.lower(),l.lower()),news='Yes' if R.random()<.8 else 'No',role=role,status='Likely' if R.random()<.5 else 'Needs check',opt=False,notes='')
    if city=='Chicago':m['ref']='Chicago Tech Week' if R.random()<.7 else m['ref']
    M.append(m)
for m in R.sample(M,7):m['email']=''
for m in R.sample([x for x in M if x['email']],3):m['opt']=True
# attendance
base=[.2,.25,.25,.2,.2,.3]
for m in M:
    loyal=R.random()<.35
    m['att']=[]
    for e in EVS:
        p=base[e['idx']]*(2.2 if loyal else .55)
        if e['city']=='Chicago':p=.7 if m['city']=='Chicago' else .02
        elif m['city']=='Chicago':p*=.1
        if e['year']==2024 and m['id']>'m80':p*=.3
        m['att'].append(R.random()<min(p,.95))
# ensure some Denver/Other attendance variety
ids=[m['id'] for m in M]
# flags
def pick(n,pool):return R.sample(pool,n)
elig=[m for m in M if m['email'] and not m['opt']]
G=[m['id'] for m in R.sample(elig,21)]
FL0={'avoid':[],'again':[],'sat':[]}
FL0['avoid']=[dict(a=G[0],b=G[1],why='Past business dispute'),dict(a=G[4],b=G[9],why='Asked not to be seated together'),dict(a=ids[3],b=ids[40],why='Competing firms'),dict(a=G[12],b=ids[60],why='Personal')]
FL0['again']=[dict(a=G[2],b=G[3]),dict(a=G[5],b=G[6]),dict(a=G[7],b=G[8]),dict(a=G[10],b=G[11]),dict(a=ids[8],b=ids[30])]
FL0['sat']=[dict(a=G[13],b=G[14]),dict(a=G[15],b=G[16]),dict(a=G[2],b=G[17]),dict(a=G[18],b=G[19]),dict(a=ids[15],b=ids[16]),dict(a=ids[20],b=ids[21])]
for m in M:
    if m['id']==G[0]:m['notes']='Prefers a table near the entrance.'
GU=[dict(id=g,ticket='Returning attendee' if any(byid['att']) else 'First time attendee') for g in G for byid in [next(x for x in M if x['id']==g)]]
P0=[dict(id='p1',first='Ivy',last='Pemberley',email='ivy.pemberley@brightlane.example',ticket='First time attendee',ev='u1',at='Dec 10, 9:12 am',a=dict(company='Brightlane Studio',size='11-50',title='Founder',city='NYC',ref='Jamie',diet='Vegetarian',industry='Marketing & media',terms='Signed',linkedin='linkedin.com/in/ivy-pemberley',news='Yes')),
 dict(id='p2',first='Noelle',last='Fairweather',email='noelle@fairweatherco.example',ticket='First time attendee',ev='u1',at='Dec 9, 4:40 pm',a=dict(company='Fairweather Co',size='1-10',title='Owner',city='Chicago',ref='Chicago Tech Week',diet='NONE',industry='Consumer & retail',terms='Signed',linkedin='linkedin.com/in/noelle-fairweather',news='Yes')),
 dict(id='p3',first='Greer',last='Lindsay',email='greer.lindsay@personal.example',ticket='Returning attendee',ev='u1',at='Dec 9, 11:05 am',a={})]
PAY=[]
for i,m in enumerate(R.sample([x for x in M if x['email']],22)):
    PAY.append(dict(id=m['id'],date='2026-%02d-%02d'%(R.randint(6,12),R.randint(1,28)) if True else '',amt=250,st=R.choices(['Paid','Pending','Failed'],[14,5,3])[0]))
PAY.sort(key=lambda p:p['date'],reverse=True)
out='var M0=%s;\nvar REF_LIST=%s;\nvar REF_EXTRA=[];\nvar EV0=%s;\nvar FL0=%s;\nvar GU0=%s;\nvar P0=%s;\nvar PAY0=%s;\n'%tuple(json.dumps(x,ensure_ascii=False) for x in (M,REF_LIST,EVS,FL0,GU,P0,PAY))
sys.stdout.write(out)
