
// ---------- תפריט ראשי ----------
let GMODE='';const START=(l,m)=>{GMODE=m||'';$('home').hidden=true;$('menu').hidden=false;$('go').disabled=true;$('go').textContent='טוען...';const h=HOMES[l];$('mt').textContent=h[0];$('mp').textContent=h[1];requestAnimationFrame(()=>setTimeout(()=>{try{LEVELS[l]()}catch(e){$('mp').textContent='משהו השתבש בטעינה. רענן את הדף ונסה שוב.';throw e}},40))};
const HOMES={hermon:['החרמון','21 באוקטובר 1973. סמל נועם מגולני עולה עם כוח קטן לכבוש את המוצב מחדש, ולגלות מה קרה לאחיו.'],
 mezach:['המזח','6 עד 13 באוקטובר 1973. שבוע של מצור במוצב הדרומי ביותר על תעלת סואץ, מוקף מים משלושה צדדים.'],
 suez:['סואץ','24 באוקטובר 1973. כוח צנחנים נכנס לעיר שאמרו לו שהיא ריקה. עכשיו צריך לשרוד בה עד הלילה, ולצאת.'],
 souk:['השוק','קרב מהיר ברחובות סואץ, נגד בוטים.'],port:['הנמל','קרב מהיר בין מחסנים ורציפים, נגד בוטים.']};
{const pick=(l,m)=>START(l,m),auto=window.__lev||(navigator.webdriver&&window.__lev==null?'hermon':'');
 document.querySelectorAll('#home [data-l]').forEach(b=>{if(!LEVELS[b.dataset.l]){(b.closest('.crd')||b).hidden=true;return}b.disabled=false;b.onclick=()=>pick(b.dataset.l,b.dataset.m)});
 document.querySelectorAll('#home .crds').forEach(c=>{if(![...c.children].some(q=>!q.hidden))c.previousElementSibling.hidden=c.hidden=true});$('hl').textContent='';$('back').onclick=()=>location.reload();layout();if(auto){const[a,m]=auto.split(':');pick(a,m)}}
}))
