"""Single source for every email Women Who Lead sends, and the survey questions.
Run: python3 templates.py  -> writes templates.js (used by the app) and templates.md (used for Jamie's approval doc)."""
import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
W='\n\nWarmly,\nJamie'
T=[
# ---------------- Events ----------------
('invite','Events','Event invitation','Sent to the people you choose, about three to four weeks before an event.','Everyone, or a segment (city, industry, attended before)',
 'You are invited: {event_name}, {event_date}',
 'Hi {first_name},\n\nWomen Who Lead is hosting {event_name} on {event_date}. Tables of six, and everyone pays their own check.\n\nWould you like to join us? Reply YES or NO and we will save you a seat.'+W),
('confirm','Events','Are you in? (confirmation check)','A second nudge to people who have not answered the invitation.','Invitees who have not replied',
 'Are you in for {event_date}?',
 'Hi {first_name},\n\nThe next Women Who Lead supper club is {event_date}. Can you join us? Reply YES or NO.'+W),
('registered','Events','Registration received','Sent automatically when a Luma registration is approved.','Each approved registrant',
 'You are registered: {event_name}, {event_date}',
 'Hi {first_name},\n\nYou are registered for {event_name} on {event_date}. We are glad you are coming.\n\n{event_details}\n\nTables of six, and everyone pays their own check. If your plans change, reply to this email so we can offer your seat to someone on the waitlist.'+W),
('intake_invite','Events','First-time registration: tell us about you','Sent by Luma when a first-time attendee registers and is waiting for approval. It links to the intake page on the hub.','Each first-time registrant',
 'Registration pending approval for {event_name}',
 "We're thrilled you want to join us! Your registration is pending while we verify you are a female founder, entrepreneur, or executive. Please fill out this short form:\n\n{intake_link}\n\nand we'll confirm your registration ASAP.\n\n*You'll only have to complete this your first event. The info will carry over to any future registrations.\n\nWarmly,\nWomen Who Lead"),
('welcome_first','Events','Welcome, first-time guest','Sent by hand to a first-time registrant who is waiting for approval.','One first-time registrant',
 'Thanks for registering, {first_name}',
 'Hi {first_name},\n\nThank you for registering for {event_name} on {event_date}. I am Jamie, and I run Women Who Lead. I am looking forward to meeting you.'+W),
('find_email','Events','Returning guest, we could not find you','Sent by hand when a returning guest registers with an email we do not have on file.','One returning registrant',
 'We could not find your registration, {first_name}',
 'Hi {first_name},\n\nThank you for registering for {event_name} as a returning guest. I could not match this email to our list. Which email did you use before?'+W),
('reminder_week','Events','One week to go','Sent automatically seven days before the event.','Everyone registered',
 'One week to go: {event_name}',
 'Hi {first_name},\n\n{event_name} is one week away, on {event_date}.\n\n{event_details}\n\nPlease let us know right away if you can no longer make it. A seat at a table of six is hard to fill at the last minute.'+W),
('reminder_day','Events','Tomorrow night','Sent automatically the day before the event.','Everyone registered',
 'Tomorrow night: {event_name}',
 'Hi {first_name},\n\nWe see you tomorrow for {event_name}.\n\n{event_details}\n\nWe will seat you with a good mix of women. Come as you are, and bring your appetite.'+W),
('waitlist','Events','You are on the waitlist','Sent when an event is full and someone registers.','Each waitlisted registrant',
 'You are on the waitlist: {event_name}',
 'Hi {first_name},\n\nThank you for your interest in {event_name} on {event_date}. The dinner is full right now, so we have put you on the waitlist. If a seat opens up, you will be the first to hear.'+W),
('waitlist_open','Events','A seat opened up','Sent when someone cancels and a waitlisted guest can come.','The next person on the waitlist',
 'A seat opened up: {event_name}',
 'Hi {first_name},\n\nGood news. A seat opened up for {event_name} on {event_date}. It is yours if you want it. Reply YES within 48 hours and we will confirm it.'+W),
('cancel_ack','Events','We got your cancellation','Sent when a guest cancels or asks to be removed from an event.','The guest who cancelled',
 'We got your cancellation: {event_name}',
 'Hi {first_name},\n\nWe have taken you off the list for {event_name}. We will miss you, and we hope to see you at the next one.'+W),
('thanks','Events','Thank you for joining us','Sent the morning after to everyone who attended.','Everyone who attended',
 'Thank you for joining us, {first_name}',
 'Hi {first_name},\n\nThank you for joining us at {event_name}. It meant a lot to have you at the table.\n\nIf you met someone you would like to see again, tell us in the short survey we will send shortly.'+W),
('missed','Events','We missed you','Sent the morning after to people who registered but did not come.','Registered, did not attend',
 'We missed you at {event_name}',
 'Hi {first_name},\n\nWe missed you at {event_name}. We hope everything is okay. We would love to see you at the next dinner, and I will be in touch with the date.'+W),
('reconnect','Events','It has been a while','Sent to members who have not attended in a year or more.','Members with no attendance in 12 months',
 'It has been a while, {first_name}',
 'Hi {first_name},\n\nIt has been a while since we saw you at a Women Who Lead dinner. We would love to have you back. The next one is {event_name} on {event_date}. Reply YES and I will save you a seat.'+W),
('note','Events','Personal note','A blank note for anything else. You write it, the template adds the greeting and sign-off.','One person',
 '',
 'Hi {first_name},\n\n\n\nWarmly,\nJamie'),
# ---------------- Surveys ----------------
('survey_first','Surveys','Survey: first-time guests','Sent the morning after to guests who came for the first time.','First-time attendees',
 'How was your first Women Who Lead dinner, {first_name}?',
 'Hi {first_name},\n\nThank you for joining us at {event_name}. It would help us to hear how your first dinner went. It takes two minutes.\n\nYour answers about who you would rather not sit with are confidential. Only our admin team sees them, and they are used only to plan seating.\n\n{survey_link}'+W),
('survey_repeat','Surveys','Survey: returning guests','Sent the morning after to guests who have been to a dinner before.','Returning attendees',
 'How did {event_name} compare, {first_name}?',
 'Hi {first_name},\n\nThank you for joining us again at {event_name}. We would like to know how this one compared with the dinners you have been to before. It takes two minutes.\n\nYour answers about who you would rather not sit with are confidential. Only our admin team sees them, and they are used only to plan seating.\n\n{survey_link}'+W),
('survey_nudge','Surveys','Survey reminder','Sent once, three days later, to guests who have not answered.','Attendees who have not responded',
 'Two minutes for {event_name}?',
 'Hi {first_name},\n\nA quick reminder about the short survey for {event_name}. Your answers shape who we seat you with next time.\n\n{survey_link}'+W),
# ---------------- Dues ----------------
('dues_invoice','Dues','Annual dues notice','Sent once a year when dues open.','Every member',
 'Your Women Who Lead dues, {first_name}',
 'Hi {first_name},\n\nIt is time for this year\'s Women Who Lead dues: {amount}, due {due_date}.\n\nYou can pay by card in about a minute here:\n{payment_link}\n\nThank you for being part of this community.'+W),
('dues_receipt','Dues','Payment received','Sent automatically when a payment lands, by card or recorded by hand.','The member who paid',
 'Thank you, we received your dues',
 'Hi {first_name},\n\nWe received your dues payment of {amount}. Thank you. This is your receipt.\n\nWe are glad you are with us.'+W),
('dues_pending','Dues','Payment pending (follow-up)','Sent by hand when a payment is still pending.','One member with a pending payment',
 'A quick note about your dues, {first_name}',
 'Hi {first_name},\n\nYour dues payment of {amount} is still showing as pending on our side. It may just be a delay. If you have already paid, thank you, and you can ignore this note.\n\nIf not, you can pay by card here:\n{payment_link}'+W),
('dues_failed','Dues','Card payment did not go through','Sent by hand when a card payment fails.','One member with a failed payment',
 'Your card did not go through, {first_name}',
 'Hi {first_name},\n\nYour dues payment of {amount} did not go through. This usually means the card expired or the bank declined it.\n\nYou can try again, or use another card, here:\n{payment_link}'+W),
('dues_overdue','Dues','Dues reminder (overdue)','Sent by hand when dues are past due and nothing has been received.','One member with no payment',
 'Your Women Who Lead dues, {first_name}',
 'Hi {first_name},\n\nI am following up on your dues of {amount}, which were due {due_date}. We have not seen a payment yet.\n\nYou can pay by card here:\n{payment_link}\n\nIf something is in the way, just reply and we will sort it out together.'+W),
('dues_final','Dues','Final notice','Sent by hand after earlier reminders.','One member, third reminder',
 'Final reminder about your dues, {first_name}',
 'Hi {first_name},\n\nThis is a final reminder about your dues of {amount}. To keep your seat at upcoming dinners, please pay here by {due_date}:\n{payment_link}\n\nIf you would like to step away from Women Who Lead, reply and I will take care of it. No hard feelings.'+W),
# ---------------- Sponsors ----------------
('sp_event','Sponsors','Thank you, event sponsor','Sent after a sponsorship is recorded for a single event.','The event sponsor',
 'Thank you for sponsoring {event_name}',
 'Hi {first_name},\n\nThank you for sponsoring {event_name} with {sponsor_company}. Your support makes these dinners possible, and we will thank you at the table.'+W),
('sp_corner','Sponsors','Welcome, Cornerstone Partner','Sent when a sponsor covers the whole calendar year.','The Cornerstone Partner',
 'Welcome, Cornerstone Partner',
 'Hi {first_name},\n\nThank you for becoming a Cornerstone Partner of Women Who Lead with {sponsor_company}. You are supporting every dinner this year, and we are grateful. I will be in touch about how we recognize you at each event.'+W),
('sp_pledge','Sponsors','Pledge reminder','Sent by hand when a pledged sponsorship has not been received.','A sponsor with a pledge outstanding',
 'About your pledge to {event_name}',
 'Hi {first_name},\n\nThank you again for pledging to support {event_name}. I wanted to check in on the timing of the payment. Let me know if you need an invoice or a different way to pay.'+W),
# ---------------- Members ----------------
('welcome_member','Members','Welcome to Women Who Lead','Sent when a registrant is added to the member list.','The new member',
 'Welcome to Women Who Lead, {first_name}',
 'Hi {first_name},\n\nWelcome to Women Who Lead. You are now on our member list, and you will hear from us about upcoming dinners.\n\nIf anything about your details is off, reply and we will fix it.'+W),
('referral_thanks','Members','Thank you for the introduction','Sent to a member whose referral registered.','The member who referred someone',
 'Thank you for introducing {referrer_name}',
 'Hi {first_name},\n\nThank you for introducing {referrer_name} to Women Who Lead. Introductions from members are how this community grows, and we are grateful for yours.'+W),
('unsub','Members','You are unsubscribed','Sent automatically when someone opts out of email.','The member who opted out',
 'You are unsubscribed',
 'Hi {first_name},\n\nWe have taken you off the Women Who Lead email list. You will not hear from us by email again unless you ask. If this was a mistake, reply and we will add you back.'+W),
# ---------------- Internal ----------------
('int_luma','Internal','Luma alert: new registration','Goes to Jamie when a Luma registration needs approval.','Jamie',
 'Luma alert: {first_name} registered for {event_name}',
 'Hi Jamie,\n\n{first_name} registered for {event_name} through Luma. Open the Member Hub to approve her and add her to the member list.'),
('int_report','Internal','Morning-after attendance report','Goes to Jamie and Gail the morning after every event.','Jamie and Gail',
 'Attendance report: {event_name}',
 'Hi Jamie and Gail,\n\nHere is the attendance report for {event_name}: who registered, who came, and who did not. The full list is attached as a CSV.'),
('int_export','Internal','Your export is attached','Goes to the person who chose Email to me on any export.','Whoever asked for the export',
 'Your export: {export_name}',
 'Hi {first_name},\n\nYour export, {export_name}, is attached as a CSV. It has the same rows you were looking at in the Member Hub.'),
]
keys=['key','cat','n','when','to','sub','body']
TPL=[dict(zip(keys,t)) for t in T]
for t in TPL:t['status']='Draft'
SVQ={
 'first':{'title':'First-time guests','intro':'Thank you for joining us. Your answers about seating are confidential. Only our admin team sees them.','qs':[
  {'k':'heard','t':'How did you hear about Women Who Lead?','kind':'pick','opts':['A member introduced me','Jamie','LinkedIn','Luma','Another event','Somewhere else']},
  {'k':'welcome','t':'How welcome did you feel?','kind':'scale','lo':'Not at all','hi':'Very welcome'},
  {'k':'likely','t':'How likely are you to join us again?','kind':'pick','opts':['Definitely','Probably','Not sure','Unlikely']},
  {'k':'avoid','t':'Is there anyone you would rather not sit with at future dinners?','kind':'people','why':'If you like, tell us briefly why. This helps us spot a bigger issue we should address, beyond personality differences.','note':'Confidential. Never shown to other guests. Only our admin team sees this, and it is used only to plan seating.'},
  {'k':'again','t':'Is there anyone you would like to sit with again?','kind':'people','note':''},
  {'k':'comment','t':'Any other feedback or comments?','kind':'text'}]},
 'repeat':{'title':'Returning guests','intro':'Thank you for joining us again. Your answers about seating are confidential. Only our admin team sees them.','qs':[
  {'k':'cmp','t':'Compared with previous Women Who Lead events, this one:','kind':'cmp','opts':[['Exceeded','Exceeded my expectations'],['Met','Met my expectations'],['Neutral','Felt about the same, neither better nor worse'],['Disappointed','Disappointed me']]},
  {'k':'convo','t':'How was the conversation at your table?','kind':'scale','lo':'Flat','hi':'Great'},
  {'k':'mix','t':'The mix of people at your table was:','kind':'pick','opts':['Too similar','Just right','Too different']},
  {'k':'avoid','t':'Is there anyone you would rather not sit with at future dinners?','kind':'people','why':'If you like, tell us briefly why. This helps us spot a bigger issue we should address, beyond personality differences.','note':'Confidential. Never shown to other guests. Only our admin team sees this, and it is used only to plan seating.'},
  {'k':'again','t':'Is there anyone you would like to sit with again?','kind':'people','note':''},
  {'k':'comment','t':'Any other feedback or comments?','kind':'text'}]}}
open('templates.js','w').write('var TPL0=%s;\nvar SVQ0=%s;\n'%(json.dumps(TPL,ensure_ascii=False),json.dumps(SVQ,ensure_ascii=False)))
print(len(TPL),'templates')
# markdown for the approval doc
md=[]
cats=[]
for t in TPL:
    if t['cat'] not in cats:cats.append(t['cat'])
open('templates.json','w').write(json.dumps({'tpl':TPL,'svq':SVQ},ensure_ascii=False,indent=1))
