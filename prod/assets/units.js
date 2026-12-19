/* US / Metric toggle shared by the calculators. Remembers the choice in the browser. */
window.Units=(function(){
 function read(){
  try{const u=new URLSearchParams(location.search).get('u');if(u==='m'||u==='us')return u;return localStorage.getItem('units')||'us'}
  catch(e){return 'us'}
 }
 let cur=read();
 function render(){
  const b=document.getElementById('unitbox');if(!b)return;
  b.innerHTML='<span class="ulabel">Units</span><button type="button" data-u="us" aria-pressed="'+(cur==='us')+'">US</button><button type="button" data-u="m" aria-pressed="'+(cur==='m')+'">Metric</button>';
  b.querySelectorAll('button').forEach(x=>x.onclick=()=>set(x.dataset.u));
 }
 function set(u){
  if(u===cur)return;cur=u;
  try{localStorage.setItem('units',u)}catch(e){}
  render();window.dispatchEvent(new Event('unitschange'));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
 return {get:function(){return cur},set:set};
})();
