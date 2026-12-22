/* צידה לדרך: תחזית 10 ימים. נתונים: Open-Meteo.com (CC BY 4.0). ללא מפתח. */
(function(){
var el=document.getElementById('tzw');if(!el)return;
var LAT=el.getAttribute('data-lat'),LNG=el.getAttribute('data-lng'),CITY=el.getAttribute('data-city')||'';
var css='.tzw{max-width:56rem;margin:0 auto 1.5rem;background:#faf6ea;border-radius:16px;border-right:6px solid #4a7a86;padding:.9rem 1.1rem;font-family:Rubik,sans-serif;color:#2b2a24}'
+'.tzw h2{margin:0 0 .6rem;font-size:1.15rem}'
+'.tzw .sc{overflow-x:auto;-webkit-overflow-scrolling:touch}.tzw .in{min-width:540px}.tzw .wr{display:block}.tzw .rc{margin-top:.6rem}.tzw .rc h3{margin:.7rem 0 .25rem;font-size:.95rem}.tzw .rc ul{margin:0;padding-inline-start:1.2rem;line-height:1.65;font-size:.93rem}@media(min-width:900px){.tzw .wr{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:1.2rem;align-items:start}.tzw .rc{margin-top:0}}'
+'.tzw .g{display:grid;grid-template-columns:repeat(10,1fr);direction:rtl;text-align:center}'
+'.tzw .g button{font:inherit;color:inherit;background:none;border:0;border-radius:12px;padding:.35rem 0;cursor:pointer;min-height:48px}'
+'.tzw .g button[aria-pressed=true]{background:#efe6d2}'
+'.tzw .g button:focus-visible{outline:3px solid #c98a2b;outline-offset:1px}'
+'.tzw .dn{display:block;font-size:.82rem;font-weight:500}.tzw .ic{display:block;font-size:1.5rem;line-height:1.3}'
+'.tzw .rn{display:block;font-size:.8rem;color:#6d6552}.tzw .rn.hi{color:#2563eb;font-weight:700}'
+'.tzw svg{display:block;width:100%;height:auto;direction:ltr}'
+'.tzw .dt{display:block;font-size:.78rem;color:#6d6552}'
+'.tzw .lg{display:flex;flex-wrap:wrap;gap:.4rem 1.1rem;margin:.5rem 0;font-size:.85rem;color:#544e40}'
+'.tzw .lg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-inline-end:.35rem;vertical-align:-1px}'
+'.tzw .dd{background:#efe6d2;border-radius:12px;padding:.6rem .9rem;font-size:.95rem;line-height:1.6}'
+'.tzw .sm{display:block;margin-top:.5rem;color:#6d6552;font-size:.78rem;line-height:1.5}.tzw .sm a{color:#8c3b24;text-decoration:underline}'
+'.tzw .ms{color:#6d6552;padding:.4rem 0}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
el.className='tzw';el.setAttribute('aria-label','תחזית מזג אוויר ל־10 ימים');
el.innerHTML='<h2>תחזית ל־10 ימים: '+CITY+'</h2><p class="ms" id="tzw-ms">טוען תחזית…</p>';
function ic(c){if(c===0)return'☀️';if(c===1)return'🌤️';if(c===2)return'⛅';if(c===3)return'☁️';if(c===45||c===48)return'🌫️';if(c>=51&&c<=57)return'🌦️';if(c>=61&&c<=67)return'🌧️';if(c>=71&&c<=77)return'🌨️';if(c>=80&&c<=82)return'🌦️';if(c===85||c===86)return'🌨️';if(c>=95)return'⛈️';return'☁️'}
function pad(n){return(n<10?'0':'')+n}
function draw(d){
 var n=d.time.length,mx=-99,mn=99,i;
 for(i=0;i<n;i++){mx=Math.max(mx,d.temperature_2m_max[i]);mn=Math.min(mn,d.temperature_2m_min[i])}
 var span=Math.max(mx-mn,1);
 function X(k){return 665-70*k}
 function Y(t){return 38+(mx-t)/span*112}
 var pd='',pn='',cd='',cn='',gr='',k,x,yd,yn;
 for(k=0;k<n;k++){
  x=X(k);yd=Y(d.temperature_2m_max[k]);yn=Y(d.temperature_2m_min[k]);
  pd+=(k?' ':'')+x+','+yd.toFixed(1);pn+=(k?' ':'')+x+','+yn.toFixed(1);
  cd+='<circle cx="'+x+'" cy="'+yd.toFixed(1)+'" r="4.5" fill="#f97316"/><text x="'+x+'" y="'+(yd-10).toFixed(1)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#c2410c">'+Math.round(d.temperature_2m_max[k])+'°</text>';
  cn+='<circle cx="'+x+'" cy="'+yn.toFixed(1)+'" r="4.5" fill="#2563eb"/><text x="'+x+'" y="'+(yn+22).toFixed(1)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">'+Math.round(d.temperature_2m_min[k])+'°</text>';
 }
 for(k=0;k<4;k++){var gy=30+k*46;gr+='<line x1="0" x2="700" y1="'+gy+'" y2="'+gy+'" stroke="#d9cfb4" stroke-dasharray="4 5"/>'}
 var top='',bot='';
 for(k=0;k<n;k++){
  var p=d.time[k].split('-'),dt=new Date(+p[0],+p[1]-1,+p[2]);
  var wd=k===0?'היום':dt.toLocaleDateString('he-IL',{weekday:'short'});
  var pr=d.precipitation_probability_max[k];if(pr==null)pr=0;
  top+='<button type="button" data-k="'+k+'" aria-pressed="'+(k===0)+'" aria-label="'+wd+' '+pad(+p[2])+'/'+pad(+p[1])+'"><span class="dn">'+wd+'</span><span class="ic">'+ic(d.weathercode[k])+'</span><span class="rn'+(pr>=20?' hi':'')+'">'+pr+'%</span></button>';
  bot+='<span class="dt">'+pad(+p[2])+'/'+pad(+p[1])+'</span>';
 }
 function det(k){
  var p=d.time[k].split('-'),dt=new Date(+p[0],+p[1]-1,+p[2]);
  var wd=k===0?'היום':dt.toLocaleDateString('he-IL',{weekday:'long'});
  var uv=d.uv_index_max&&d.uv_index_max[k]!=null?Math.round(d.uv_index_max[k]):null,pr=d.precipitation_probability_max[k];
  return '<b>'+wd+', '+pad(+p[2])+'/'+pad(+p[1])+'</b>: '+'\u2066'+Math.round(d.temperature_2m_min[k])+'°\u2069 עד \u2066'+Math.round(d.temperature_2m_max[k])+'°\u2069'
   +' · גשם: '+(pr==null?'—':pr+'%')+' · רוח: עד '+Math.round(d.windspeed_10m_max[k])+' קמ״ש'+(uv==null?'':' · UV: '+uv);
 }
 function rec(k){
  var mx=d.temperature_2m_max[k],mn=d.temperature_2m_min[k],pr=d.precipitation_probability_max[k]||0,w=d.windspeed_10m_max[k]||0,uv=d.uv_index_max&&d.uv_index_max[k]!=null?d.uv_index_max[k]:0,c=[],t=[];
  if(mx>=30){c.push('בגדים קלים ונושמים בצבע בהיר, כובע ומשקפי שמש');t.push('תכננו הליכה ארוכה לשעות הבוקר והערב, ובצהריים עברו למקומות מוצלים או ממוזגים: מוזיאונים, בתי קפה וקניונים');t.push('מלאו בקבוק מים בכל הזדמנות ושתו לפני שמרגישים צמא')}
  else if(mx>=22){c.push('בגדים קלים, ושכבה דקה לערב');t.push('לקראת צהריים חפשו צל והפסקות שתייה')}
  else if(mx>=12){c.push('שכבה בינונית וז׳קט או סווטשירט, ונעליים נוחות וסגורות');t.push('ערב קריר: שימו בתיק שכבה נוספת')}
  else if(mx>=4){c.push('מעיל חם, צעיף וכובע');t.push('תכננו הפסקות חימום בבתי קפה, מוזיאונים ובתי כנסת או מבנים מחוממים אחרים')}
  else{c.push('מעיל חם מאוד, שכבה תרמית מתחת, כובע, צעיף וכפפות (עדיף כפפות שמתאימות למסך מגע)');t.push('הליכה ארוכה בקור מתישה: חלקו את היום להליכות קצרות עם הפסקות חימום בפנים, כל שעה בערך');t.push('הקור מרוקן סוללת טלפון מהר: החזיקו אותו בכיס פנימי וקחו מטען נייד')}
  if(mn<=0){c.push('נעליים עם אחיזה: ייתכן קרח בבוקר ובערב')}
  if(pr>=40){c.push('מעיל גשם או מטרייה, ונעליים שלא נרטבות')}else if(pr>=20){c.push('מטרייה קטנה בתיק')}
  if(w>=30){c.push('מעיל רוח, ושימו לב שהרוח מגבירה את תחושת הקור')}
  if(uv>=6){c.push('קרם הגנה')}else if(mx>=22&&uv>=3){c.push('קרם הגנה לפנים ולידיים')}
  return '<h3>מה ללבוש</h3><ul><li>'+c.join('</li><li>')+'</li></ul>'+(t.length?'<h3>טיפים להתמודדות</h3><ul><li>'+t.join('</li><li>')+'</li></ul>':'')+'<small class="sm">המלצה כללית לפי התחזית של היום שנבחר, לא לפי מקום מסוים.</small>';
 }
 el.innerHTML='<h2>תחזית ל־10 ימים: '+CITY+'</h2><div class="wr"><div class="gp"><div class="sc"><div class="in"><div class="g" id="tzw-top">'+top+'</div>'
 +'<svg viewBox="0 0 700 190" role="img" aria-label="גרף טמפרטורות יום ולילה ל־10 ימים">'+gr+'<polyline points="'+pn+'" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><polyline points="'+pd+'" fill="none" stroke="#f97316" stroke-width="3" stroke-linejoin="round"/>'+cn+cd+'</svg>'
 +'<div class="g">'+bot+'</div></div></div>'
 +'<div class="lg"><span><i style="background:#f97316"></i>טמפרטורת יום</span><span><i style="background:#2563eb"></i>טמפרטורת לילה</span><span><span style="color:#2563eb;font-weight:700">%</span> סיכוי לגשם</span></div>'
 +'</div><div class="rc"><div class="dd" id="tzw-dd" aria-live="polite">'+det(0)+'</div><div id="tzw-rec">'+rec(0)+'</div></div></div>'
 +'<small class="sm">הערכה בלבד. נתונים: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0). מתעדכן בכל טעינה של הדף.</small>';
 var btns=el.querySelectorAll('#tzw-top button');
 for(var b=0;b<btns.length;b++)btns[b].addEventListener('click',function(){
  var kk=+this.getAttribute('data-k');for(var c=0;c<btns.length;c++)btns[c].setAttribute('aria-pressed',c===kk);
  document.getElementById('tzw-dd').innerHTML=det(kk);document.getElementById('tzw-rec').innerHTML=rec(kk)});
}
var KEY='tzw-'+LAT+','+LNG;
function fail(){var c=null;try{c=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 if(c&&c.time){draw(c);var s=el.querySelector('.sm');if(s)s.insertAdjacentHTML('afterbegin','<b>אין חיבור: מוצגת תחזית שמורה.</b> ')}
 else{var m=document.getElementById('tzw-ms');if(m)m.textContent='התחזית זמינה כשיש חיבור לאינטרנט.'}}
if(!window.fetch){fail();return}
fetch('https://api.open-meteo.com/v1/forecast?latitude='+LAT+'&longitude='+LNG+'&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max,uv_index_max&timezone=auto&forecast_days=10&windspeed_unit=kmh')
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(j){if(!j||!j.daily||!j.daily.time||j.daily.time.length<2)throw 0;draw(j.daily);try{localStorage.setItem(KEY,JSON.stringify(j.daily))}catch(e){}})
 .catch(fail);
})();
