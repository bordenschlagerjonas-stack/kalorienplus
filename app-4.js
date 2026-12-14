(()=>{
const fields=['targetWeight','targetProtein','targetCarbs','targetFat','phase','ageYears','heightCm','estimateWeight','formulaSex','activity','pace'];
const mode=()=>s.journeyMode==='berry'?'berry':'classic';
const config=()=>s.sharedGoals||{};
if(!s.sharedGoals){const a=s.journeySettings?.classic||{},b=s.journeySettings?.berry||{};s.sharedGoals={...b,...Object.fromEntries(Object.entries(a).filter(([k,v])=>v!==null&&v!==''&&v!==undefined)),adult:a.adult===true||b.adult===true};s.journeySettings={classic:{...s.sharedGoals},berry:{...s.sharedGoals}};}
function summary(){const c=config();$('savedGoals').textContent=['Kalorien: '+(s.goal>0?s.goal+' kcal':'kein Ziel'),...([['targetWeight','Gewicht','kg'],['targetProtein','Eiweiß','g'],['targetCarbs','Kohlenhydrate','g'],['targetFat','Fett','g']].map(([k,l,u])=>l+': '+(c.adult&&c[k]!=null&&c[k]!==''?c[k]+' '+u:'kein Ziel')))].join(' · ');}
function load(){ $('goal').value=s.goal||'';$('applyEstimate').hidden=true;const c=config();$('adultConfirm').checked=c.adult===true;$('adultFields').hidden=!$('adultConfirm').checked;for(const k of fields)$(k).value=c[k]??(k==='phase'?'maintain':k==='activity'?'1.2':k==='pace'?'200':'');$('estimateResult').textContent='';$('recommendResult').textContent='';$('journeyStatus').textContent='';checkTarget();}
function store(c){s.sharedGoals=c;s.journeySettings={classic:{...c},berry:{...c}};save();}
function checkTarget(){
 const out=$('targetSafety'), a=Number($('ageYears').value), h=Number($('heightCm').value)/100,w=Number($('estimateWeight').value),t=Number($('targetWeight').value);
 if(!$('adultConfirm').checked||a<18||!h||!w||!['ageYears','heightCm','estimateWeight'].every(k=>$(k).checkValidity())){out.textContent='Für eine Orientierung bitte Alter, Größe und aktuelles Gewicht eingeben.';return false;}
 const lo=18.5*h*h,hi=24.9*h*h;out.textContent=`Grobe BMI-Orientierung für Erwachsene: ${lo.toFixed(1)}–${hi.toFixed(1)} kg. Kein individuell empfohlenes Zielgewicht.`;
 if(!t)return true;
 if(t<lo||t>hi||false){out.textContent+=' Das gewünschte Ziel liegt außerhalb der Orientierung, bitte Ziel fachlich prüfen. Es wird nicht automatisch geändert.';return false;}
 return true;
}
for(const k of ['ageYears','heightCm','estimateWeight','targetWeight'])$(k).addEventListener('input',checkTarget);
$('adultConfirm').onchange=()=>{if(!$('adultConfirm').checked){store({});load()}else{ store({...config(),adult:true});$('adultFields').hidden=false; }};
$('saveJourney').onclick=()=>{const gv=$('goal');if(gv.validity.badInput||(gv.value!==''&&(!gv.checkValidity()||Number(gv.value)<1600||Number(gv.value)>6000))){$('journeyStatus').textContent='Kalorienziel muss zwischen 1600 und 6000 kcal liegen.';return;}if(!$('adultConfirm').checked)return;if(!['ageYears','heightCm','estimateWeight'].every(k=>$(k).value&&$(k).checkValidity())||Number($('ageYears').value)<18){$('journeyStatus').textContent='Bitte gültige Angaben für Erwachsene eingeben.';return;}if($('targetWeight').value&&!checkTarget()){$('journeyStatus').textContent='Bitte Zielgewicht überprüfen oder leer lassen.';return;}let c={...config(),adult:true,autoMacros:config().autoMacros};for(const k of fields){if(!$(k).checkValidity()){ $(k).reportValidity();return;}c[k]=k==='phase'?$(k).value:$(k).value===''?null:Number($(k).value);}if(!c.targetWeight&&config().targetWeight){for(const k of ['targetProtein','targetCarbs','targetFat']){if(c.autoMacros&&Number(c[k])===Number(c.autoMacros[k])){c[k]=null;$(k).value='';}}if(s.autoGoal&&s.goal===s.autoGoal.value){s.goal=0;$('goal').value='';s.autoGoal=null;}c.autoMacros=null;}if(gv.value!==''&&Number(gv.value)!==s.goal){s.goal=Number(gv.value);s.autoGoal=null;}else if(gv.value===''&&s.goal){s.goal=0;s.autoGoal=null;}store(c);$('journeyStatus').textContent='Gespeichert.';};
$('estimateBtn').onclick=()=>{
 $('applyEstimate').hidden=true; const out=$('estimateResult'), ids=['ageYears','heightCm','estimateWeight','formulaSex','activity'];
 if(!$('adultConfirm').checked||ids.some(k=>!$(k).value||!$(k).checkValidity())){out.textContent='Bitte Alter, Größe, Gewicht, Formelvariante und Aktivität vollständig eingeben.';return;}
 const [a,h,w,f,p]=ids.map(k=>Number($(k).value));
 if(a<18){out.textContent='Keine automatische Schätzung für Minderjährige.';return;}
 const maintenance=(10*w+6.25*h-5*a+f)*p;
 const changing=$('phase').value==='journey';
 const bmi=w/(h/100)**2;
 const eligible=changing&&checkTarget()&&bmi>=18.5&&bmi<=30&&Number($('targetWeight').value)>0&&(mode()==='classic'?Number($('targetWeight').value)>w:Number($('targetWeight').value)<w);
 const kcal=Math.round((maintenance+(eligible?(mode()==='classic'?1:-1)*Number($('pace').value):0))/50)*50;
 if(!Number.isFinite(kcal)||kcal<1600||kcal>6000){out.textContent='Keine passende allgemeine Schätzung möglich. Bitte fachlich beraten lassen.';return;}
 const protein=Math.round(w*1.2),fat=Math.round(kcal*.30/9),carbs=Math.round((kcal-protein*4-fat*9)/4);
 const snapshot=JSON.stringify(fields.map(k=>$(k).value)); const selectedMode=mode();
 out.textContent=`Unverbindliche Schätzung: ${kcal} kcal pro Tag (Erhaltung ca. ${Math.round(maintenance/50)*50} kcal). ${eligible?'Mit Anpassung um '+$('pace').value+' kcal.':'Ohne Gewichtsanpassung.'} Aktivität beeinflusst die Schätzung stark. Eiweiß: ${protein} g · Fett: ${fat} g · Kohlenhydrate: ${carbs} g. Kein Pflichtziel. Bisherige Ziele bleiben bis zur Übernahme erhalten.`;
 $('applyEstimate').hidden=false; $('applyEstimate').onclick=()=>{if(mode()!==selectedMode||!$('adultConfirm').checked||snapshot!==JSON.stringify(fields.map(k=>$(k).value))){out.textContent='Angaben geändert. Bitte erneut schätzen.';$('applyEstimate').hidden=true;return;}
 $('goal').value=kcal;$('targetProtein').value=protein;$('targetFat').value=fat;$('targetCarbs').value=carbs;
 s.goal=kcal;s.autoGoal={mode:mode(),value:kcal};const c={...config(),adult:true,autoMacros:{targetProtein:protein,targetFat:fat,targetCarbs:carbs},targetProtein:protein,targetFat:fat,targetCarbs:carbs};for(const k of fields){if(k.startsWith('target')&&k!=='targetWeight')continue;c[k]=k==='targetWeight'&&!checkTarget()?null:$(k).value;}store(c);
 out.textContent=`Schätzung: ${kcal} kcal · ${protein} g Eiweiß · ${fat} g Fett · ${carbs} g Kohlenhydrate. ${eligible?'Modusspezifische Orientierung.':'Erhaltungsbedarf.'} ${changing&&!eligible?'Gewichtsänderungsziel nicht berücksichtigt; bitte fachlich prüfen. ':''}Werte übernommen und manuell änderbar.`; $('applyEstimate').hidden=true;
 };
};
function drawProgress(){const root=$('goalProgress');root.replaceChildren();const c=config(),d=day();for(const [k,label,target,color] of [['protein','Eiweiß',c.targetProtein,'#6599d5'],['carbs','Kohlenhydrate',c.targetCarbs,'#a18bd0'],['fat','Fett',c.targetFat,'#d8a44c']]){const n=d.entries.reduce((a,e)=>a+(Number(e[k])||0)*(Number(e.grams)||0)/100,0),t=Number(target),pct=t>0?Math.max(0,Math.min(100,n/t*100)):0;const item=el('div','');item.className='macro-item';const ring=el('div','');ring.className='macro-ring';ring.style.setProperty('--macro-color',color);ring.style.setProperty('--macro-pct',pct+'%');const inner=el('div','');inner.className='macro-inner';inner.append(el('strong',fmt(n)+' g'+(d.entries.some(e=>e[k]==null)?' *':'')),el('small',t>0?'von '+fmt(t)+' g':'kein Ziel'));ring.append(inner);item.append(ring,el('strong',label),el('small',t>0?(n>=t?'Richtwert erreicht':fmt(t-n)+' g Differenz'):'Optional'));root.append(item);}if(d.entries.some(e=>['protein','carbs','fat'].some(k=>e[k]==null)))root.append(el('small','* Nährwerte teilweise unbekannt.'));}
$('editGoals').onclick=()=>{load();$('goalEditor').hidden=false;};$('cancelGoals').onclick=()=>{load();$('goalEditor').hidden=true;};
$('openGoals').onclick=()=>{showTab('statsNav');const panel=$('journeySettings');$('goalEditor').hidden=false;load();panel.scrollIntoView({block:'start',behavior:'smooth'});panel.querySelector('h3').focus({preventScroll:true});};
function draw(){
 const blue=mode()==='berry';$('brandSuffix').textContent=blue?'Minus':'Plus';document.title=(blue?'KalorienMinus':'KalorienPlus')+' · BordLab';
 const chart=$('weightChart');chart.hidden=false;chart.replaceChildren(el('h3','Gewichtsverlauf'));
 const rows=Object.entries(s.days).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k))&&Number(v.weight)>0&&Number(v.weight)<=500).sort((a,b)=>a[0].localeCompare(b[0])).slice(-90).map(([k,v])=>[k,Number(v.weight)]);
 const locale=window.kpLocale?.()||'de-AT',weightFmt=v=>Number(v).toLocaleString(locale,{minimumFractionDigits:1,maximumFractionDigits:1}),dateFmt=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12).toLocaleDateString(locale,{day:'2-digit',month:'2-digit',year:'numeric'});};
 if(!rows.length){chart.append(el('p','Noch keine Gewichtseinträge.'));return;}
 if(rows.length===1){const [k,v]=rows[0],card=el('div','');card.className='weightSingleEntry';card.append(el('small',dateFmt(k)),el('strong',weightFmt(v)+' kg'),el('p','Trag noch ein Gewicht ein, dann siehst du deinen Verlauf 📈'));chart.append(card);return;}
 let groups=new Map();for(let [k,v] of rows){let d=new Date(k+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);let key=d.toISOString().slice(0,10);let g=groups.get(key)||[];g.push(v);groups.set(key,g);}let avg=[...groups].map(([k,v])=>[k,v.reduce((a,b)=>a+b,0)/v.length]);
 let lo=Math.min(...rows.map(r=>r[1])),hi=Math.max(...rows.map(r=>r[1]));let span=Math.max(1,hi-lo);let start=Date.parse(avg[0][0]),end=Date.parse(rows.at(-1)[0]);let x=k=>40+265*(Date.parse(k)-start)/Math.max(86400000,end-start),y=v=>110-85*(v-lo)/span;
 let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 140');svg.setAttribute('role','img');svg.setAttribute('aria-label','Gewichtsmessungen und Wochendurchschnitt in kg');svg.style.width='100%';
 function node(tag,attrs,t){let e=document.createElementNS(svg.namespaceURI,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(t)e.textContent=t;svg.append(e);}
 for(let v of [lo,lo+span/2,lo+span]){node('line',{x1:40,x2:305,y1:y(v),y2:y(v),stroke:'#aab8b5','stroke-opacity':'.4'});node('text',{x:2,y:y(v)+4,fill:'currentColor','font-size':10},weightFmt(v));}
 for(let [k,v] of rows)node('circle',{cx:x(k),cy:y(v),r:3,fill:'var(--accent)',opacity:.5});
 node('polyline',{points:avg.map(([k,v])=>`${x(k)},${y(v)}`).join(' '),fill:'none',stroke:'var(--accent)','stroke-width':2.5});
 for(let [k,v] of avg)node('circle',{cx:x(k),cy:y(v),r:3,fill:'var(--accent)'});
 chart.append(svg,el('small','Punkte: Messwerte · Linie: Wochendurchschnitt (ab Montag) · '+dateFmt(rows[0][0])+' – '+dateFmt(rows.at(-1)[0])),el('p','Letzter Wochendurchschnitt: '+weightFmt(avg.at(-1)[1])+' kg'));
 let c=config();if(c.adult&&c.targetWeight>0)chart.append(el('p','Persönliches Ziel: '+weightFmt(c.targetWeight)+' kg'));
 if(c.adult){let d=day();let labels=[['protein','targetProtein','Eiweiß'],['carbs','targetCarbs','Kohlenhydrate'],['fat','targetFat','Fett']];for(let [k,t,l] of labels)if(Number(c[t])>0)chart.append(el('small',l+': '+fmt(d.entries.reduce((a,e)=>a+e[k]*e.grams/100,0))+' / '+c[t]+' g'));}
}
window.addEventListener('kp-language-change',draw);
let last=mode();const previous=render;render=function(){previous();if(last!==mode()){last=mode();load();}draw();drawProgress();summary();};load();draw();drawProgress();summary();
})();
