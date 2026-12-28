import fs from 'node:fs';const [,,eski,yeni]=process.argv;const a=JSON.parse(fs.readFileSync(eski)),b=JSON.parse(fs.readFileSync(yeni));
let bad=0;const legal=/privacy|terms|delete-data|cookie|\/support/;
for(const [p,o] of Object.entries(a)){const n=b[p];if(!n){console.log('MISSING',p);bad++;continue}
for(const k of ['status','loc','robots'])if(o[k]!==n[k]){console.log(k,p,o[k],'->',n[k]);bad++}
if(o.raw!==n.raw&&!/sitemap|llms|manifest|logo|og-|favicon/.test(p)){console.log('RAW',p);bad++}
if(legal.test(p)&&p!='/support'){if(o.text!==n.text){const O=o.text.split('\n'),N=n.text.split('\n');console.log('TEXT',p,JSON.stringify(O.filter(x=>!N.includes(x)).slice(0,6)),JSON.stringify(N.filter(x=>!O.includes(x)).slice(0,6)))}
if(o.ids.join()!==n.ids.join()){console.log('IDS',p);bad++}}
if((o.title!==n.title))console.log('title',p,'|',o.title,'->',n.title);
if(o.canon!==n.canon&&!p.includes('lang=tr'))console.log('canon',p,o.canon,'->',n.canon)}
console.log('extra',Object.keys(b).filter(p=>!a[p]));
const all=new Set(Object.values(b).flatMap(v=>v.hrefs).filter(h=>h[0]=='/').map(h=>h.split('#')[0].replace(/&amp;/g,'&')||'/'));
console.log('internal links not crawled:',[...all].filter(h=>!b[h]));const lost=new Set(Object.values(a).flatMap(v=>v.hrefs));Object.values(b).flatMap(v=>v.hrefs).forEach(h=>lost.delete(h));console.log('links gone:',[...lost]);
console.log('tr sample',b['/apps/outdex?lang=tr'].canon,b['/apps/outdex?lang=tr'].lang);console.log('h1!=1',Object.entries(b).filter(([,v])=>v.hrefs.length&&v.h1.length!=1).map(x=>x[0]));console.log('BAD',bad)
