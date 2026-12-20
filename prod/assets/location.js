/* Location lookup shared by the calculators. Data is approximate and for testing only. */
window.Loc=(function(){
const CITIES={'Miami Beach':25.79,'Miami':25.76,'Phoenix':33.45,'Los Angeles':34.05,'San Francisco':37.77,'Seattle':47.61,'Portland':45.52,'Denver':39.74,'Billings':45.78,'Boise':43.62,'Salt Lake City':40.76,'Albuquerque':35.08,'Dallas':32.78,'Houston':29.76,'Austin':30.27,'Chicago':41.88,'Minneapolis':44.98,'Atlanta':33.75,'New York':40.71,'Boston':42.36,'Anchorage':61.22,'Honolulu':21.31,'Vancouver':49.28,'Toronto':43.65,'Calgary':51.05,'London':51.51,'Berlin':52.52,'Madrid':40.42,'Dubai':25.2,'Karachi':24.86,'Delhi':28.61,'Singapore':1.35,'Nairobi':-1.29,'Sao Paulo':-23.55,'Johannesburg':-26.2,'Sydney':-33.87,'Cape Town':-33.92,'Melbourne':-37.81};
const STL={};'AL32.8 AK61.2 AZ33.4 AR34.8 CA36.0 CO39.0 CT41.6 DE39.1 DC38.9 FL28.5 GA33.0 HI21.3 ID44.0 IL40.0 IN40.0 IA42.0 KS38.5 KY37.8 LA31.0 ME45.0 MD39.0 MA42.3 MI43.0 MN45.5 MS32.7 MO38.5 MT47.0 NE41.5 NV39.0 NH43.5 NJ40.2 NM34.5 NY42.5 NC35.5 ND47.5 OH40.3 OK35.5 OR44.0 PA40.8 RI41.7 SC33.9 SD44.4 TN35.8 TX31.5 UT39.5 VT44.0 VA37.5 WA47.4 WV38.6 WI44.5 WY43.0'.split(' ').forEach(x=>STL[x.slice(0,2)]=+x.slice(2));
const ZR='005NY 006XX 010MA 028RI 030NH 039ME 050VT 060CT 070NJ 090XX 100NY 150PA 197DE 200DC 206MD 220VA 247WV 270NC 290SC 300GA 320FL 340XX 341FL 350AL 370TN 386MS 398GA 400KY 430OH 460IN 480MI 500IA 530WI 550MN 570SD 580ND 590MT 600IL 630MO 660KS 680NE 700LA 716AR 730OK 750TX 800CO 820WY 832ID 840UT 850AZ 870NM 885TX 889NV 900CA 962XX 967HI 969XX 970OR 980WA 995AK'.split(' ').map(x=>[+x.slice(0,3),x.slice(3)]);
const US={};'Birmingham|AL|33.52;Montgomery|AL|32.38;Anchorage|AK|61.22;Fairbanks|AK|64.84;Phoenix|AZ|33.45;Tucson|AZ|32.22;Flagstaff|AZ|35.2;Little Rock|AR|34.75;Los Angeles|CA|34.05;San Diego|CA|32.72;San Francisco|CA|37.77;Sacramento|CA|38.58;Fresno|CA|36.74;Denver|CO|39.74;Colorado Springs|CO|38.83;Hartford|CT|41.76;Wilmington|DE|39.74;Washington|DC|38.9;Miami|FL|25.76;Tampa|FL|27.95;Orlando|FL|28.54;Jacksonville|FL|30.33;Atlanta|GA|33.75;Savannah|GA|32.08;Honolulu|HI|21.31;Boise|ID|43.62;Chicago|IL|41.88;Indianapolis|IN|39.77;Des Moines|IA|41.59;Wichita|KS|37.69;Louisville|KY|38.25;New Orleans|LA|29.95;Portland|ME|43.66;Baltimore|MD|39.29;Boston|MA|42.36;Detroit|MI|42.33;Minneapolis|MN|44.98;Jackson|MS|32.3;Kansas City|MO|39.1;St Louis|MO|38.63;Billings|MT|45.78;Missoula|MT|46.87;Bozeman|MT|45.68;Helena|MT|46.59;Great Falls|MT|47.5;Omaha|NE|41.26;Las Vegas|NV|36.17;Reno|NV|39.53;Manchester|NH|42.99;Newark|NJ|40.74;Albuquerque|NM|35.08;New York|NY|40.71;Buffalo|NY|42.89;Charlotte|NC|35.23;Raleigh|NC|35.78;Fargo|ND|46.88;Columbus|OH|39.96;Cleveland|OH|41.5;Oklahoma City|OK|35.47;Portland|OR|45.52;Bend|OR|44.06;Philadelphia|PA|39.95;Pittsburgh|PA|40.44;Providence|RI|41.82;Charleston|SC|32.78;Sioux Falls|SD|43.55;Nashville|TN|36.16;Memphis|TN|35.15;Houston|TX|29.76;Dallas|TX|32.78;Austin|TX|30.27;San Antonio|TX|29.42;El Paso|TX|31.76;Salt Lake City|UT|40.76;Burlington|VT|44.48;Richmond|VA|37.54;Seattle|WA|47.61;Spokane|WA|47.66;Charleston|WV|38.35;Milwaukee|WI|43.04;Madison|WI|43.07;Cheyenne|WY|41.14;Jackson|WY|43.48'.split(';').forEach(s=>{const p=s.split('|');US[(p[0]+' '+p[1]).toLowerCase()]=[+p[2],p[0]+', '+p[1],p[1]]});
const PSH={AL:4.6,AK:3.0,AZ:6.2,AR:4.7,CA:5.6,CO:5.5,CT:4.2,DE:4.4,DC:4.4,FL:5.0,GA:4.8,HI:5.6,ID:4.9,IL:4.3,IN:4.2,IA:4.5,KS:5.2,KY:4.3,LA:4.8,ME:4.2,MD:4.4,MA:4.2,MI:4.0,MN:4.5,MS:4.8,MO:4.7,MT:4.8,NE:5.0,NV:6.0,NH:4.2,NJ:4.4,NM:6.2,NY:4.0,NC:4.7,ND:4.8,OH:4.1,OK:5.0,OR:4.2,PA:4.2,RI:4.3,SC:4.8,SD:4.9,TN:4.5,TX:5.3,UT:5.6,VT:4.1,VA:4.5,WA:3.8,WV:4.0,WI:4.3,WY:5.3};
function find(raw){
 raw=(raw||'').trim();
 if(!raw)return {error:'Enter a ZIP, a city and state, or a latitude.'};
 const key=raw.toLowerCase().replace(/[,.]/g,' ').replace(/\s+/g,' ').trim();
 let m;
 if(US[key])return {lat:US[key][0],st:US[key][2],note:'Using '+US[key][0].toFixed(2)+'\u00b0 for '+US[key][1]+'.'};
 m=key.match(/^(\d{5})(?:[ -]?\d{4})?$/);
 if(m){
  const z=+m[1].slice(0,3);let st=null;ZR.forEach(r=>{if(r[0]<=z)st=r[1]});
  if(z<5||!st||!STL[st])return {error:'That ZIP is outside the 50-state table. Type your latitude instead.'};
  return {lat:STL[st],st:st,note:'ZIP '+m[1]+' is in '+st+'. Using an approximate state-level latitude of '+STL[st].toFixed(1)+'\u00b0. Type your latitude for an exact value.'};
 }
 m=key.match(/^(.+) ([a-z]{2})$/);
 if(m&&STL[m[2].toUpperCase()]){
  const st=m[2].toUpperCase();
  return {lat:STL[st],st:st,note:'That city is not in my list. Using an approximate state-level latitude of '+STL[st].toFixed(1)+'\u00b0 for '+st+'. Type your latitude for an exact value.'};
 }
 const ck=Object.keys(CITIES).find(c=>c.toLowerCase()===raw.toLowerCase());
 let v=ck?CITIES[ck]:parseFloat(raw);
 if(!ck&&/^[\d.\s]+\s*s$/i.test(raw))v=-Math.abs(parseFloat(raw));
 if(isNaN(v)||Math.abs(v)>90)return {error:'That place is not in my short list. Type your latitude instead (negative for south). Any map app shows it.'};
 return {lat:v,st:null,note:'Using '+v.toFixed(2)+'\u00b0.'};
}
function site(lat,st){
 const a=Math.abs(lat);let psh,tempF,region;
 if(st&&PSH[st]){psh=PSH[st];tempF=Math.round((36-0.5*a+(psh>=5.8?5:0))*9/5+32);region='custom'}
 else{region=a<15?'5.5,86':a<30?'5,79':a<55?'4.2,59':'3,41';const b=region.split(',');psh=+b[0];tempF=+b[1]}
 tempF=Math.max(32,Math.min(100,tempF));
 return {psh:psh,tempF:tempF,region:region};
}
function names(){return Object.keys(CITIES).concat(Object.values(US).map(v=>v[1]))}
const BASE='/assets/data/';
const cache={};
function load(name){
 if(!cache[name])cache[name]=fetch(BASE+name+'.json').then(r=>r.ok?r.json():null).catch(()=>null);
 return cache[name];
}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function bucket(n){const c=n[0];return /[a-z]/.test(c)?c:null}
const ALIAS={uk:'gb'};
function zipState(z3){let st=null;ZR.forEach(r=>{if(r[0]<=z3)st=r[1]});return STL[st]?st:null}
let DN=null;try{DN=new Intl.DisplayNames(['en'],{type:'region'})}catch(e){}
function country(cc){try{return DN&&DN.of(cc)||cc}catch(e){return cc}}
function label(r){return r[2]?r[0]+', '+r[2]:r[0]+', '+country(r[1])}
function qmatch(r,q){return r[2].toLowerCase()===q||r[1].toLowerCase()===q||norm(country(r[1]))===q}
async function city(raw){
 const parts=raw.split(',').map(norm).filter(Boolean);
 if(!parts.length)return null;
 let name=parts[0],qual=ALIAS[parts.slice(1).join(' ')]||parts.slice(1).join(' ');
 const tryName=async(n,q)=>{
  const b=bucket(n);if(!b||n.length<2)return [];
  const d=await load('c-'+b);if(!d)return [];
  let rows=d.filter(r=>norm(r[0])===n);
  if(q)rows=rows.filter(r=>qmatch(r,q));
  return rows;
 };
 let rows=await tryName(name,qual);
 if(!rows.length&&!qual){
  const m=name.match(/^(.+) ([a-z]{2})$/);
  if(m){const q2=ALIAS[m[2]]||m[2];rows=await tryName(m[1],q2);if(rows.length)qual=q2}
 }
 if(!rows.length)return null;
 const r=rows[0],st=r[1]==='US'&&STL[r[2]]?r[2]:null;
 return {lat:r[3],lon:r[4],st:st,note:'Using '+r[3].toFixed(2)+'\u00b0 for '+label(r)+'.'+(rows.length>1&&!qual?' Other places share this name, such as '+rows.slice(1).sort((a,b)=>(b[1]==='US')-(a[1]==='US')).slice(0,3).map(label).join('; ')+'. Type one of those, with its state or country, to choose another.':'')};
}
async function resolve(raw){
 raw=(raw||'').trim();
 if(!raw)return find(raw);
 const m=raw.match(/^(\d{5})(?:[ -]?\d{4})?$/);
 if(m){
  const z=m[1],d=await load('zip-'+z[0]);
  if(d&&d[z]!=null){const lat=d[z][0]/100,lon=d[z][1]/100,st=lat>0?zipState(+z.slice(0,3)):null;return {lat:lat,lon:lon,st:st,note:'ZIP '+z+' is at latitude '+lat.toFixed(2)+'\u00b0'+(st?' ('+st+')':'')+'.'}}
  return find(raw);
 }
 if(/^-?[\d.]+\s*[nsNS]?$/.test(raw))return find(raw);
 return (await city(raw))||find(raw);
}
async function suggest(raw){
 const n=norm(String(raw||'').split(',')[0]);
 if(n.length<2)return [];
 const b=bucket(n);if(!b)return [];
 const d=await load('c-'+b);if(!d)return [];
 const out=[],seen={};
 const hits=d.filter(r=>norm(r[0]).indexOf(n)===0);
 hits.sort((a,b)=>(b[1]==='US')-(a[1]==='US'));
 for(let i=0;i<hits.length&&out.length<8;i++){const l=label(hits[i]);if(!seen[l]){seen[l]=1;out.push(l)}}
 return out;
}
async function sun(lat,lon){
 if(lat==null||lon==null||typeof fetch!=='function')return null;
 try{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
  const r=await fetch('/api/sun?lat='+lat+'&lon='+lon,{signal:c.signal});clearTimeout(t);
  if(!r.ok)return null;
  const d=await r.json();
  return d&&d.ok&&d.monthly&&d.monthly.length===12?d:null;
 }catch(e){return null}
}
return {find:find,site:site,names:names,resolve:resolve,suggest:suggest,sun:sun};
})();
