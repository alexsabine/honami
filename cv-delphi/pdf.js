const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage(); await p.goto('file://' + __dirname + '/Alexander_Sabine_CV_Design_Lead.html'); await p.evaluate(() => document.fonts.ready);
  console.log(await p.evaluate(() => [...document.querySelectorAll('.page')].map(pg => { const f = pg.querySelector('.foot').getBoundingClientRect().top, last = [...pg.querySelectorAll('section')].pop().getBoundingClientRect().bottom; return Math.round(f - last); })));
  await p.pdf({ path: __dirname + '/Alexander_Sabine_CV_Design_Lead.pdf', format: 'A4', printBackground: true }); await b.close(); })();
