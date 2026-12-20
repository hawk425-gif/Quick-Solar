/* Builds the location lookup files in dev/assets/data/ (and later prod/assets/data/).
   Run:  npm i us-zips all-the-cities   then   NODE_PATH=node_modules node docs/data-build/build.js dev/assets/data
   Do not commit node_modules. */
const fs=require('fs');
const out=process.argv[2]||'dev/assets/data';
fs.mkdirSync(out,{recursive:true});
// same normalisation as assets/location.js
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();

// 1. US ZIP (Census ZCTA centre), files zip-0.json ... zip-9.json, value = [latitude x 100, longitude x 100]
const zips=require('us-zips/array');
const zb={};
zips.forEach(z=>{(zb[z.zipCode[0]]=zb[z.zipCode[0]]||{})[z.zipCode]=[Math.round(z.latitude*100),Math.round(z.longitude*100)]});
Object.keys(zb).forEach(d=>fs.writeFileSync(`${out}/zip-${d}.json`,JSON.stringify(zb[d])));

// 2. Cities (GeoNames): US places 1,500+ people, rest of world 15,000+. Files c-a.json ... c-z.json, c-_.json
const cities=require('all-the-cities');
const seen=new Set(),rows=[];
cities.filter(c=>c.country==='US'?c.population>=1500:c.population>=15000)
 .sort((a,b)=>b.population-a.population)
 .forEach(c=>{
   const ad=c.country==='US'?c.adminCode:'';
   const key=norm(c.name)+'|'+c.country+'|'+ad;
   if(seen.has(key)||!norm(c.name))return; seen.add(key);
   rows.push([c.name,c.country,ad,Math.round(c.loc.coordinates[1]*100)/100,Math.round(c.loc.coordinates[0]*100)/100]);
 });
const cb={};
rows.forEach(r=>{const ch=norm(r[0])[0];const b=/[a-z]/.test(ch)?ch:'_';(cb[b]=cb[b]||[]).push(r)});
Object.keys(cb).forEach(b=>fs.writeFileSync(`${out}/c-${b}.json`,JSON.stringify(cb[b])));
console.log('zip files:',Object.keys(zb).length,'zips:',zips.length,'| city files:',Object.keys(cb).length,'cities:',rows.length);
