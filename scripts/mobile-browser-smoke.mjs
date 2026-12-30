import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = 'http://127.0.0.1:3100';
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE || undefined });
const sizes = [{width:320,height:568},{width:360,height:800},{width:412,height:915}];
const pages = [
  ['/', 'Driving Digital Innovation with Cybernetics'],
  ['/services','Technical services, clearly scoped.'],
  ['/services/web-development','Web Development'],
  ['/services/app-development','App Development'],
  ['/services/software-development','Software Development'],
  ['/services/graphics-design','Graphics Design'],
  ['/services/seo-service','SEO Service'],
  ['/our-work','Example project scopes'],
  ['/contact-us','Contact Us'],
];
try {
  for (const viewport of sizes) {
    const context = await browser.newContext({ viewport, isMobile:true, hasTouch:true, deviceScaleFactor:2 });
    // No third-party requests, no email delivery, no customer data.
    await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
    const page = await context.newPage();
    for(const [path,title] of pages) {
      const response = await page.goto(base+path, {waitUntil:'domcontentloaded'});
      assert.ok(response?.ok(), path+' HTTP '+response?.status());
      await page.getByRole('heading',{name:title,exact:true}).first().waitFor({state:'visible'});
      const width = await page.evaluate(() => ({ viewport:window.innerWidth, content:document.documentElement.scrollWidth }));
      assert.ok(width.content <= width.viewport+2, `${path} horizontal overflow ${width.content} > ${width.viewport} at ${viewport.width}`);
      console.log(`PASS ${viewport.width}×${viewport.height} ${path}`);
    }
    // Check the contact form without submitting or opening an email client.
    await page.getByLabel('Full Name').fill('Synthetic Reviewer');
    await page.getByLabel('Email Address').fill('reviewer@example.invalid');
    await page.getByLabel('Subject').fill('Synthetic service inquiry');
    await page.getByLabel('Message').fill('Local-only mobile form check. Do not send.');
    assert.ok(await page.locator('form').evaluate(form=>form.checkValidity()));
    await page.getByRole('button',{name:'Prepare email draft'}).click();
    const draft=page.getByRole('link',{name:'Open email draft'});
    const url=new URL(await draft.getAttribute('href'));
    assert.equal(url.protocol,'mailto:');
    assert.equal(url.pathname,'cyberneticstech001@gmail.com');
    assert.equal(url.searchParams.get('subject'),'Synthetic service inquiry');
    assert.ok(url.searchParams.get('body').includes('Local-only mobile form check. Do not send.'));
    await page.getByLabel('Email Address').fill('invalid');
    assert.equal(await draft.count(),0);
    assert.equal(await page.locator('form').evaluate(form=>form.checkValidity()),false);
    const sitemap=await context.request.get(base+'/sitemap.xml');
    assert.ok(sitemap.ok());
    const xml=await sitemap.text();
    for (const [path] of pages) assert.ok(xml.includes('https://cybernetics-tech.vercel.app'+(path==='/'?'':path)),path);
    const robots=await context.request.get(base+'/robots.txt');
    assert.ok((await robots.text()).includes('https://cybernetics-tech.vercel.app/sitemap.xml'));
    const menu = page.getByRole('button',{name:'Open navigation'});
    await menu.tap();
    await page.getByRole('button',{name:'Close navigation'}).waitFor({state:'visible'});
    await page.locator('#mobile-navigation').getByRole('link',{name:'Our Work',exact:true}).tap();
    await page.waitForURL(base+'/our-work');
    await page.getByRole('heading',{name:'Example project scopes'}).waitFor({state:'visible'});
    console.log(`PASS ${viewport.width} mobile navigation and contact validation (no email sent)`);
    await context.close();
  }
} finally { await browser.close(); }
