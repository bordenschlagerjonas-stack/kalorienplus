(()=>{
const fields=['targetWeight','targetProtein','targetCarbs','targetFat','phase','ageYears','heightCm','estimateWeight','formulaSex','activity'];
const mode=()=>s.journeyMode==='berry'?'berry':'classic';
const config=()=>s.journeySettings?.[mode()]||{};
function load(){const c=config();$('adultConfirm').checked=c.adult===true;$('adultFields').hidden=!$('adultConfirm').checked;for(const k of fields)$(k).value=c[k]??(k==='phase'?'maintain':k==='activity'?'1.2':'');$('estimateResult').textContent='';$('recommendResult').textContent='';$('journeyStatus').textContent='';checkTarget();}
function store(c){s.journeySettings={...s.journeySettings,[mode()]:c};save();}
function checkTarget(){
 const out=$('targetSafety'), a=Number($('ageYears').value), h=Number($('heightCm').value)/100,w=Number($('estimateWeight').value),t=Number($('targetWeight').value);
 if(!$('adultConfirm').checked||a<18||!h||!w||!['ageYears','heightCm','estimateWeight'].every(k=>$(k).checkValidity())){out.textContent='Für eine Orientierung bitte Alter, Größe und aktuelles Gewicht eingeben.';return false;}
 const lo=18.5*h*h,hi=24.9*h*h;out.textContent=`Grobe BMI-Orientierung für Erwachsene: ${lo.toFixed(1)}–${hi.toFixed(1)} kg. Kein individuell empfohlenes Zielgewicht.`;
 if(!t)return true;
 if(t<lo||t>hi||Math.abs(t-w)>w*.05||(mode()==='berry'?t>w:t<w)){out.textContent+=' Das gewünschte Ziel liegt außerhalb der Orientierung, passt nicht zum Modus oder bedeutet eine größere Veränderung. Bitte Ziel fachlich prüfen und in Etappen planen. Es wird nicht automatisch geändert.';return false;}
 return true;
}
for(const k of ['ageYears','heightCm','estimateWeight','targetWeight'])$(k).addEventListener('input',checkTarget);
$('adultConfirm').onchange=()=>{if(!$('adultConfirm').checked){store({});load()}else{ store({...config(),adult:true});$('adultFields').hidden=false; }};
$('saveJourney').onclick=()=>{if(!$('adultConfirm').checked)return;if($('targetWeight').value&&!checkTarget()){$('journeyStatus').textContent='Bitte Zielgewicht überprüfen oder leer lassen.';return;}let c={adult:true};for(const k of fields){if(!$(k).checkValidity()){ $(k).reportValidity();return;}c[k]=k==='phase'?$(k).value:$(k).value===''?null:Number($(k).value);}store(c);$('journeyStatus').textContent='Gespeichert.';};
$('estimateBtn').onclick=()=>{if(!$('adultConfirm').checked)return;let ids=['ageYears','heightCm','estimateWeight','formulaSex','activity'];if(ids.some(k=>!$(k).value||!$(k).checkValidity())){$('estimateResult').textContent='Bitte alle Angaben gültig ausfüllen.';return;}let [a,h,w,f,p]=ids.map(k=>Number($(k).value));let n=(10*w+6.25*h-5*a+f)*p;$('estimateResult').textContent='Geschätzter Erhaltungsbedarf: rund '+Math.round(n/50)*50+' kcal/Tag. Individueller Bedarf kann abweichen; kein automatisches Defizit.';};
$('recommendGoals').onclick=()=>{
 const out=$('recommendResult');const ids=['ageYears','heightCm','estimateWeight','formulaSex','activity'];
 if(!$('adultConfirm').checked||ids.some(k=>!$(k).value||!$(k).checkValidity())){out.textContent='Bitte alle Angaben gültig ausfüllen.';return;}
 const [a,h,w,f,p]=ids.map(k=>Number($(k).value));
 if(a<18||!checkTarget()||w/((h/100)**2)<18.5||w/((h/100)**2)>30){out.textContent='Für diese Angaben bitte individuelle fachliche Beratung nutzen.';return;}
 const maintenance=(10*w+6.25*h-5*a+f)*p;
 const changing=$('phase').value==='journey';
 const adjustment=changing?(mode()==='classic'?200:-200):0;
 if(changing&&(!$('targetWeight').value|| (mode()==='classic'?Number($('targetWeight').value)<=w:Number($('targetWeight').value)>=w))){out.textContent='Bitte ein passendes Zielgewicht eingeben oder Gewicht halten wählen.';return;}
 const kcal=Math.round((maintenance+adjustment)/50)*50;
 const protein=Math.round(kcal*.20/4),fat=Math.round(kcal*.30/9),carbs=Math.round((kcal-protein*4-fat*9)/4);
 if(!Number.isFinite(kcal)||kcal<1600||kcal>6000||protein>500||fat>500||carbs>1000){out.textContent='Keine passende allgemeine Schätzung möglich.';return;}
 const message=`Geschätzte Ziele (${changing?(mode()==='classic'?'Zunahme':'Abnahme'):'Gewichtserhaltung'}): ${kcal} kcal, ${protein} g Eiweiß, ${fat} g Fett, ${carbs} g Kohlenhydrate. Allgemeine Schätzung, kein medizinisch geprüftes Ziel. Werte übernehmen?`;
 out.textContent=message;
 if(!confirm(message))return;
 $('goal').value=kcal; $('targetProtein').value=protein; $('targetFat').value=fat; $('targetCarbs').value=carbs;
 s.goal=kcal;store({...config(),adult:true,...Object.fromEntries(['ageYears','heightCm','estimateWeight','formulaSex','activity','targetWeight','phase'].map(k=>[k,$(k).value])),targetProtein:protein,targetFat:fat,targetCarbs:carbs});render();out.textContent='Ziele übernommen. Alle Werte bleiben manuell änderbar.';
};
function draw(){const blue=mode()==='berry';$('brandSuffix').textContent=blue?'Minus':'Plus';document.title=(blue?'KalorienMinus':'KalorienPlus')+' · Bordicode';let chart=$('weightChart');chart.hidden=false;chart.replaceChildren(el('h3',blue?'Abnehmverlauf':'Zunehmverlauf'));let rows=Object.entries(s.days).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k))&&Number(v.weight)>0&&Number(v.weight)<=500).sort((a,b)=>a[0].localeCompare(b[0])).slice(-90).map(([k,v])=>[k,Number(v.weight)]);if(!rows.length){chart.append(el('p','Noch keine Gewichtseinträge.'));return;}let groups=new Map();for(let [k,v] of rows){let d=new Date(k+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);let key=d.toISOString().slice(0,10);let g=groups.get(key)||[];g.push(v);groups.set(key,g);}let avg=[...groups].map(([k,v])=>[k,v.reduce((a,b)=>a+b,0)/v.length]);let lo=Math.min(...rows.map(r=>r[1])),hi=Math.max(...rows.map(r=>r[1]));let span=Math.max(1,hi-lo);let start=Date.parse(avg[0][0]),end=Date.parse(rows.at(-1)[0]);let x=k=>40+265*(Date.parse(k)-start)/Math.max(86400000,end-start),y=v=>110-85*(v-lo)/span;let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 140');svg.setAttribute('role','img');svg.setAttribute('aria-label','Gewichtsmessungen und Wochendurchschnitt in kg');svg.style.width='100%';function node(tag,attrs,t){let e=document.createElementNS(svg.namespaceURI,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(t)e.textContent=t;svg.append(e);}for(let v of [lo,lo+span/2,lo+span]){node('line',{x1:40,x2:305,y1:y(v),y2:y(v),stroke:'#aab8b5','stroke-opacity':'.4'});node('text',{x:2,y:y(v)+4,fill:'currentColor','font-size':10},v.toFixed(1));}for(let [k,v] of rows)node('circle',{cx:x(k),cy:y(v),r:3,fill:'var(--accent)',opacity:.5});node('polyline',{points:avg.map(([k,v])=>`${x(k)},${y(v)}`).join(' '),fill:'none',stroke:'var(--accent)','stroke-width':2.5});for(let [k,v] of avg)node('circle',{cx:x(k),cy:y(v),r:3,fill:'var(--accent)'});chart.append(svg,el('small','Punkte: Messwerte · Linie: Wochendurchschnitt (ab Montag) · '+rows[0][0]+' – '+rows.at(-1)[0]),el('p','Letzter Wochendurchschnitt: '+avg.at(-1)[1].toFixed(1)+' kg'));let c=config();if(c.adult&&c.targetWeight>0)chart.append(el('p','Persönliches Ziel: '+c.targetWeight+' kg'));if(c.adult){let d=day();let labels=[['protein','targetProtein','Eiweiß'],['carbs','targetCarbs','Kohlenhydrate'],['fat','targetFat','Fett']];for(let [k,t,l] of labels)if(Number(c[t])>0)chart.append(el('small',l+': '+fmt(d.entries.reduce((a,e)=>a+e[k]*e.grams/100,0))+' / '+c[t]+' g'));}}
let last=mode();const previous=render;render=function(){previous();if(last!==mode()){last=mode();load();}draw();};load();draw();
})();
