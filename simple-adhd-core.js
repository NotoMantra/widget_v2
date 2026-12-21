(function(){
var P="nmSimpleADHD:v1:",mem={},timers={};
function ok(){try{var k=P+"__t";localStorage.setItem(k,"1");localStorage.removeItem(k);return true}catch(e){return false}}
var LS=ok();
function get(k,d){try{var v=LS?localStorage.getItem(P+k):mem[k];if(v==null)return d;var o=JSON.parse(v);return(o&&o.v===1)?o.d:d}catch(e){return d}}
function setNow(k,val){var s=JSON.stringify({v:1,d:val});try{if(LS)localStorage.setItem(P+k,s);else mem[k]=s}catch(e){mem[k]=s}}
function set(k,val){clearTimeout(timers[k]);timers[k]=setTimeout(function(){setNow(k,val)},150)}
function dayKey(d){d=new Date(d||Date.now());d.setHours(d.getHours()-4);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function fmtTime(d){return d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}
function fmtDate(d){return d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}
function el(t,a,c){var e=document.createElement(t);if(a)for(var k in a){if(k==="text")e.textContent=a[k];else if(k==="cls")e.className=a[k];else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k])}(c||[]).forEach(function(x){if(x)e.appendChild(typeof x==="string"?document.createTextNode(x):x)});return e}
function exportAll(){var out={app:"simple-adhd",v:1,data:{}};try{if(LS){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf(P)===0)out.data[k.slice(P.length)]=JSON.parse(localStorage.getItem(k))}}else{for(var m in mem)out.data[m]=JSON.parse(mem[m])}}catch(e){}
var b=new Blob([JSON.stringify(out,null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="simple-adhd-backup-"+dayKey()+".json";document.body.appendChild(a);a.click();a.remove()}
function importAll(after){var i=document.createElement("input");i.type="file";i.accept="application/json";i.onchange=function(){var f=i.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||o.app!=="simple-adhd")return;for(var k in o.data){var s=JSON.stringify(o.data[k]);if(LS)localStorage.setItem(P+k,s);else mem[k]=s}after&&after()}catch(e){}};r.readAsText(f)};i.click()}
function gear(card,opts){opts=opts||{};var m=el("div",{cls:"menu"});var g=el("button",{cls:"gear","aria-label":"Settings",text:"\u2699 Settings",onclick:function(){m.classList.toggle("open")}});
function add(label,fn){m.appendChild(el("button",{text:label,onclick:function(){m.classList.remove("open");fn()}}))}
add("Export backup",exportAll);add("Import backup",function(){importAll(function(){location.reload()})});
(opts.extra||[]).forEach(function(x){add(x[0],x[1])});
if(opts.reset){var rb=el("button",{text:"Reset this widget"});var armed=false;rb.onclick=function(){if(!armed){armed=true;rb.textContent="Tap again to reset";return}m.classList.remove("open");opts.reset()};m.appendChild(rb)}
card.appendChild(m);card.appendChild(g)}
function thoughts(){return get("thoughts",[])}
function saveThoughts(t){setNow("thoughts",t)}
function addWin(text){var w=get("wins",[]);w.push({text:text,day:dayKey()});setNow("wins",w)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
window.NM={get:get,set:set,setNow:setNow,dayKey:dayKey,fmtTime:fmtTime,fmtDate:fmtDate,el:el,gear:gear,thoughts:thoughts,saveThoughts:saveThoughts,addWin:addWin,uid:uid};
})();
