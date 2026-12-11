(()=>{'use strict';
document.getElementById('openCostumeShop').addEventListener('click',()=>document.getElementById('costumeShopSection').scrollIntoView({block:'start',behavior:'smooth'}));
for(const id of ['portion','meal','phase','formulaSex','activity']){
 const select=document.getElementById(id);if(!select)continue;
 const group=document.createElement('div');group.className='choiceButtons';group.setAttribute('role','group');group.setAttribute('aria-label',select.parentElement.firstChild?.textContent?.trim()||id);select.after(group);select.hidden=true;select.tabIndex=-1;
 function sync(){const opts=Array.from(select.options);if(group.children.length!==opts.length||opts.some((o,i)=>group.children[i]?.textContent!==o.textContent)){group.replaceChildren();opts.forEach(o=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=o.textContent;b.onclick=()=>{select.value=o.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync()};group.append(b)})}opts.forEach((o,i)=>group.children[i].setAttribute('aria-pressed',String(o.selected)))}
 new MutationObserver(sync).observe(select,{childList:true,subtree:true});select.addEventListener('change',sync);document.addEventListener('input',sync);document.addEventListener('click',()=>queueMicrotask(sync));sync();
}
document.getElementById('clearInputs').onclick=()=>{cancelSearch();editing=null;selectedServing=null;for(const id of ['search','name','grams','kcal','protein','carbs','fat'])document.getElementById(id).value='';setupPortions();updateFavorite();document.getElementById('results').replaceChildren();document.getElementById('food').querySelector('[type=submit]').textContent='+ Eintragen';document.getElementById('entryStatus').textContent='Eingaben geleert. Gespeicherte Einträge bleiben erhalten.';document.getElementById('search').focus();previewPortion()};
})();
