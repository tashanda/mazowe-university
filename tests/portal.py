import os
from playwright.sync_api import sync_playwright
import time
url='http://127.0.0.1:3100'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('TEST_CHROMIUM'),args=['--no-sandbox'])
 def page(width):
  p=b.new_page(viewport={'width':width,'height':820})
  p.set_default_timeout(8500)
  p.on('pageerror',lambda e:print('error',str(e)[:250]))
  p.on('response',lambda r:print(r.status,r.url[:85]) if r.status>=400 or r.request.method=='POST' else None)
  return p
 def field(p,k):return p.locator('[name="'+k+'"]').first
 def go(p,path):
  p.goto(url+path,timeout=30000);p.wait_for_timeout(700)
 def hit(p,label):
  p.get_by_role('button',name=label,exact=True).first.click()
  p.wait_for_timeout(600)
 def login(p,email):
  go(p,'/apply')
  p.locator('input[type=email]').first.fill(email+'@example.test')
  hit(p,'Email me a sign-in code')
  field(p,'code').fill('123456')
  hit(p,'Verify code')
  p.wait_for_timeout(500)
 a=page(1300)
 p=a
 try:
  go(a,'/admin/login')
  field(a,'email').fill('staff@example.test');field(a,'password').fill('synthetic')
  a.locator('button[type=submit]').click()
  a.wait_for_url(url+'/admin')
  go(a,'/admin/intake')
  for k,v in dict(email='help@example.test',requirements='Test only',privacy='Synthetic records only').items():field(a,k).fill(v)
  for k in ['offerings','approved','open']:field(a,k).check()
  hit(a,'Save intake settings')
  a.get_by_text('Settings saved.').wait_for()
  p=page(390)
  go(p,'/')
  hit(p,'Ask Mazowe');hit(p,'Check my status')
  assert 'I cannot access' in p.locator('body').inner_text()
  hit(p,'Close')
  email='test'+str(int(time.time()))
  login(p,email)
  field(p,'firstName').fill('Synthetic')
  hit(p,'Save draft')
  p.get_by_text('Draft saved.',exact=False).wait_for()
  go(p,'/apply')
  assert field(p,'firstName').input_value()=='Synthetic'
  for k,v in dict(lastName='Tester',dateOfBirth='2001-05-01',nationality='Test',phone='000',address='Sample',previousSchool='Test',qualification='Test',completionYear='2023',academicResults='Sample results').items():field(p,k).fill(v)
  for k in ['program','studyLevel','intendedIntake']:field(p,k).select_option(index=1)
  field(p,'confirmedAccuracy').check()
  hit(p,'Review application');hit(p,'Submit application')
  p.get_by_text('Application submitted').wait_for()
  ref=p.locator('p.font-mono').inner_text().split()[-1]
  print('receipt',ref)
  student=p
  for status in ['UNDER_REVIEW','MORE_INFORMATION_REQUIRED','ACCEPTED']:
   p=a
   go(a,'/admin/applications/'+ref)
   field(a,'status').select_option(status)
   field(a,'message').fill('Test '+status)
   hit(a,'Publish update to applicant portal')
   p=student
   go(p,'/apply')
   p.get_by_text('Test '+status,exact=True).wait_for()
   if status=='MORE_INFORMATION_REQUIRED':
    field(p,'message').fill('Sample extra details')
    hit(p,'Send response for review')
  hit(p,'Confirm my offer')
  p.get_by_text('Offer confirmed.',exact=False).wait_for()
  p=page(360)
  login(p,email+'other')
  field(p,'firstName').wait_for()
  assert ref not in p.locator('body').inner_text()
  assert p.request.get(url+'/admin',max_redirects=0).status in (303,307)
  go(p,'/contact')
  for k,v in dict(name='Sample Test',email=email+'@example.test',subject='Test subject',message='Test inquiry').items():field(p,k).fill(v)
  hit(p,'Send Message')
  p.get_by_text('Message received').wait_for()
  p=a
  go(a,'/admin/inquiries')
  field(a,'status').select_option('CONTACTED')
  a.get_by_role('button',name='Update status').first.click();a.wait_for_timeout(500)
  go(a,'/admin/homepage')
  field(a,'title').fill('Synthetic homepage test')
  hit(a,'Publish homepage text')
  go(a,'/')
  a.get_by_text('Synthetic homepage test').wait_for()
  go(a,'/admin/intake')
  field(a,'open').uncheck()
  hit(a,'Save intake settings')
  a.get_by_text('Settings saved.').wait_for()
  assert student.request.post(url+'/api/applications',data={'test':'closed'}).status==409
  assert b.new_context().request.post(url+'/api/applications',data={}).status==401
  print('PASS')
 except:
  print(p.url,p.locator('body').inner_text()[:800]);raise
