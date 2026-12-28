import fs from 'node:fs';
const [,,out,port='3111']=process.argv;const B=`http://localhost:${port}`;
const sm=await (await fetch(B+'/sitemap.xml')).text();
const u=new Set([...sm.matchAll(/<loc>([^<]+)/g)].map(m=>m[1].replace(/&amp;/g,'&').replace('https://boaappstudio.com','')||'/'));
for(const x of ['/privacy-policy/rollbye','/terms-of-service/rollbye','/privacy-policy/fake-incoming-call-prank','/terms-of-service/fake-incoming-call-prank','/apps/fake-incoming-call-prank','/apps/cengelbulmaca','/apps/cengelbulmaca/privacy','/apps/cengelbulmaca/terms','/apps/cengelbulmaca/delete-data','/apps/sanayuruyorum/yol','/outdex/av','/app-ads.txt','/.well-known/assetlinks.json','/.well-known/apple-app-site-association','/robots.txt','/sitemap.xml','/llms.txt','/manifest.webmanifest','/site.webmanifest','/favicon.ico','/logo.png','/og-image.jpg','/apps/nope','/privacy-policy/kasetro','/terms-of-service/outdex','/api/sanayuruyorum/yol/x',...['rollbye','fakeincomingcall','cengel-bulmaca','sanayuruyorum','kasetro','outdex','lumpalarm'].map(a=>`/apps/${a}?lang=tr`)])u.add(x);
const r={};
await Promise.all([...u].map(async p=>{const f=await fetch(B+p,{redirect:'manual'});const t=await f.text();const h=/html/.test(f.headers.get('content-type')||'');
const main=h?(t.match(/<main[^>]*>([\s\S]*?)<\/main>/)||[,''])[1]:'';
r[p]={status:f.status,loc:f.headers.get('location'),ct:f.headers.get('content-type'),robots:f.headers.get('x-robots-tag'),title:(t.match(/<title>([^<]*)/)||[])[1],desc:(t.match(/name="description" content="([^"]*)/)||[])[1],canon:(t.match(/rel="canonical" href="([^"]*)/)||[])[1],lang:[...t.matchAll(/hrefLang="([^"]*)" href="([^"]*)"/g)].map(m=>m[1]+' '+m[2]),
hrefs:h?[...new Set([...t.matchAll(/<a [^>]*href="([^"]*)"/g)].map(m=>m[1]))].sort():[],ids:[...main.matchAll(/<(?:section|div)[^>]* id="([^"]+)"/g)].map(m=>m[1]),
text:main.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'\n').replace(/\s*\n\s*/g,'\n').trim(),h1:[...t.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m=>m[1].replace(/<[^>]+>/g,' ')),raw:h?undefined:t.slice(0,4000)}}));
fs.writeFileSync(out,JSON.stringify(r,null,1));console.log(Object.keys(r).length,Object.entries(r).filter(([,v])=>v.status!=200).map(([k,v])=>k+' '+v.status+' '+(v.loc||'')).join('\n'));
