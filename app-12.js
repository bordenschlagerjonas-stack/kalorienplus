(()=>{
// Language selection: only presentation is translated. Stored meal keys and product names stay intact.
const rows=`Start|Home|Home|Accueil
Tagebuch|Diary|Diario|Journal
Haustiere|Pets|Animali|Animaux
Profil|Profile|Profilo|Profil
Heller Modus|Light mode|Modalità chiara|Mode clair
Dunkler Modus|Dark mode|Modalità scura|Mode sombre
🌙 Dunkler Modus|🌙 Dark mode|🌙 Modalità scura|🌙 Mode sombre
☀️ Heller Modus|☀️ Light mode|☀️ Modalità chiara|☀️ Mode clair
Sprache|Language|Lingua|Langue
Tagesübersicht|Daily overview|Riepilogo giornaliero|Résumé du jour
Lebensmittel hinzufügen|Add food|Aggiungi alimento|Ajouter un aliment
Lebensmittel eintragen|Log food|Registra alimento|Enregistrer un aliment
Lebensmittel suchen …|Search foods …|Cerca alimenti …|Rechercher des aliments …
Lebensmittel suchen|Search foods|Cerca alimenti|Rechercher des aliments
Online suchen|Search online|Cerca online|Rechercher en ligne
Selbst anlegen|Create food|Crea alimento|Créer un aliment
Zuletzt|Recent|Recenti|Récents
Favoriten|Favorites|Preferiti|Favoris
🎙 Sprechen|🎙 Speak|🎙 Parla|🎙 Parler
■ Stoppen|■ Stop|■ Ferma|■ Arrêter
▣ Foto / Barcode|▣ Photo / barcode|▣ Foto / codice a barre|▣ Photo / code-barres
✎ Manuell|✎ Manual entry|✎ Manuale|✎ Saisie manuelle
Barcode-Nummer|Barcode number|Numero del codice|Numéro du code-barres
Barcode suchen|Find barcode|Cerca codice|Rechercher le code-barres
Live-Barcode scannen|Scan live barcode|Scansiona codice|Scanner le code-barres
Foto schließen|Close photo|Chiudi foto|Fermer la photo
Nährwerttabelle auslesen|Read nutrition label|Leggi tabella nutrizionale|Lire le tableau nutritionnel
Erkannter Text (bearbeitbar)|Recognized text (editable)|Testo riconosciuto (modificabile)|Texte reconnu (modifiable)
Werte prüfen|Check values|Controlla valori|Vérifier les valeurs
Werte übernehmen|Apply values|Usa valori|Appliquer les valeurs
Lebensmittel|Food|Alimento|Aliment
Name des Lebensmittels|Food name|Nome dell’alimento|Nom de l’aliment
Portionsgröße|Serving size|Dimensione porzione|Taille de la portion
Anzahl der Portionen|Number of servings|Numero di porzioni|Nombre de portions
Gramm pro Portion|Grams per serving|Grammi per porzione|Grammes par portion
Menge (g)|Amount (g)|Quantità (g)|Quantité (g)
Menge eingeben|Enter amount|Inserisci quantità|Saisir la quantité
Eiweiß (g / 100 g)|Protein (g / 100 g)|Proteine (g / 100 g)|Protéines (g / 100 g)
KH (g / 100 g)|Carbs (g / 100 g)|Carboidrati (g / 100 g)|Glucides (g / 100 g)
Fett (g / 100 g)|Fat (g / 100 g)|Grassi (g / 100 g)|Lipides (g / 100 g)
Eiweiß|Protein|Proteine|Protéines
Kohlenhydrate|Carbohydrates|Carboidrati|Glucides
Fett|Fat|Grassi|Lipides
Mahlzeit|Meal|Pasto|Repas
Frühstück|Breakfast|Colazione|Petit-déjeuner
Mittagessen|Lunch|Pranzo|Déjeuner
Abendessen|Dinner|Cena|Dîner
Snacks|Snacks|Spuntini|Collations
+ Eintragen|+ Add entry|+ Registra|+ Ajouter
Eingaben leeren|Clear fields|Cancella campi|Effacer les champs
☆ Als Favorit speichern|☆ Add to favorites|☆ Aggiungi ai preferiti|☆ Ajouter aux favoris
★ Favorit entfernen|★ Remove favorite|★ Rimuovi preferito|★ Retirer des favoris
Meine Gerichte|My meals|I miei piatti|Mes plats
Name des Gerichts|Meal name|Nome del piatto|Nom du plat
Aktuelle Mahlzeit als Vorlage speichern|Save current meal as template|Salva il pasto come modello|Enregistrer le repas comme modèle
Vorlage aktualisieren|Update template|Aggiorna modello|Mettre à jour le modèle
Hinzufügen|Add|Aggiungi|Ajouter
Bearbeiten|Edit|Modifica|Modifier
Entfernen|Remove|Rimuovi|Supprimer
Eintrag löschen|Delete entry|Elimina voce|Supprimer l’entrée
Rückgängig|Undo|Annulla|Annuler
Noch keine Einträge|No entries yet|Nessuna voce|Aucune entrée
Deine Avocado|Your avocado|Il tuo avocado|Ton avocat
Deine Blaubeere|Your blueberry|Il tuo mirtillo|Ta myrtille
Haustierwelt|Pet world|Mondo degli animali|Monde des animaux
Kostümshop öffnen|Open costume shop|Apri negozio costumi|Ouvrir la boutique de costumes
Kostümshop & Kleiderschrank|Costume shop & wardrobe|Negozio e guardaroba|Boutique et garde-robe
Minispiele|Mini games|Minigiochi|Mini-jeux
Wissensquiz|Quiz|Quiz|Quiz
Obst-Memory|Fruit memory|Memory della frutta|Memory des fruits
4 Paare|4 pairs|4 coppie|4 paires
8 Paare|8 pairs|8 coppie|8 paires
Tägliche Besuchs-Coins abholen|Collect daily visit coins|Ritira monete giornaliere|Récupérer les pièces quotidiennes
Deine Woche|Your week|La tua settimana|Ta semaine
Ernährungsübersicht|Nutrition overview|Riepilogo alimentare|Aperçu nutritionnel
Zeitraum der Statistik|Statistics period|Periodo statistico|Période statistique
7 Tage|7 days|7 giorni|7 jours
30 Tage|30 days|30 giorni|30 jours
90 Tage|90 days|90 giorni|90 jours
365 Tage|365 days|365 giorni|365 jours
Kalender|Calendar|Calendario|Calendrier
Monatsübersicht|Monthly view|Vista mensile|Vue mensuelle
Jahresübersicht|Yearly view|Vista annuale|Vue annuelle
Mahlzeit kopieren|Copy meal|Copia pasto|Copier le repas
Quelldatum|Source date|Data di origine|Date source
In ausgewählten Tag kopieren|Copy to selected day|Copia nel giorno scelto|Copier au jour sélectionné
Wasser|Water|Acqua|Eau
Glasgröße (ml)|Glass size (ml)|Dimensione bicchiere (ml)|Taille du verre (ml)
Gewichtstagebuch|Weight diary|Diario del peso|Journal du poids
Gewicht in kg|Weight in kg|Peso in kg|Poids en kg
Gewichtsverlauf|Weight history|Andamento del peso|Évolution du poids
Speichern|Save|Salva|Enregistrer
Persönliche Ziele (optional)|Personal goals (optional)|Obiettivi personali (facoltativi)|Objectifs personnels (facultatifs)
Ziele bearbeiten|Edit goals|Modifica obiettivi|Modifier les objectifs
Persönliches Kalorienziel (optional)|Personal calorie target (optional)|Obiettivo calorico personale (facoltativo)|Objectif calorique personnel (facultatif)
Kalorienziel speichern|Save calorie target|Salva obiettivo calorico|Enregistrer l’objectif calorique
Ziel in kcal|Target in kcal|Obiettivo in kcal|Objectif en kcal
Ich bin mindestens 18 Jahre alt|I am at least 18 years old|Ho almeno 18 anni|J’ai au moins 18 ans
Alter|Age|Età|Âge
Größe (cm)|Height (cm)|Altezza (cm)|Taille (cm)
Gewicht (kg)|Weight (kg)|Peso (kg)|Poids (kg)
Formelvariante|Formula variant|Variante formula|Variante de la formule
Bitte wählen|Please select|Seleziona|Veuillez choisir
Männlich|Male|Maschile|Masculin
Weiblich|Female|Femminile|Féminin
Aktivität|Activity|Attività|Activité
Wenig aktiv|Low activity|Poco attivo|Peu actif
Leicht aktiv|Light activity|Leggermente attivo|Légèrement actif
Mäßig aktiv|Moderate activity|Moderatamente attivo|Modérément actif
Sehr aktiv|Very active|Molto attivo|Très actif
Phase|Phase|Fase|Phase
Gewicht halten|Maintain weight|Mantieni peso|Maintenir le poids
Gewicht verändern|Change weight|Modifica peso|Modifier le poids
Zielgewicht (kg)|Target weight (kg)|Peso obiettivo (kg)|Poids cible (kg)
Tempo|Pace|Ritmo|Rythme
Langsam (200 kcal)|Slow (200 kcal)|Lento (200 kcal)|Lent (200 kcal)
Normal (350 kcal)|Normal (350 kcal)|Normale (350 kcal)|Normal (350 kcal)
Schnell (500 kcal)|Fast (500 kcal)|Veloce (500 kcal)|Rapide (500 kcal)
Bedarf schätzen|Estimate needs|Stima fabbisogno|Estimer les besoins
Schätzung als Ziel übernehmen|Use estimate as target|Usa stima come obiettivo|Utiliser l’estimation comme objectif
Eigene Nährstoffziele (g/Tag)|Personal nutrient goals (g/day)|Obiettivi nutrizionali (g/giorno)|Objectifs nutritionnels (g/jour)
Ziele speichern|Save goals|Salva obiettivi|Enregistrer les objectifs
Bearbeitung schließen|Close editor|Chiudi modifica|Fermer l’éditeur
Weiter|Next|Avanti|Suivant
Zurück|Back|Indietro|Retour
Über dich|About you|Su di te|À propos de toi
Ziel|Goal|Obiettivo|Objectif
Ernährungsideen|Nutrition ideas|Idee alimentari|Idées nutritionnelles
Kalorienziel-Hinweis|Calorie target notice|Avviso obiettivo calorico|Indication d’objectif calorique
App & Daten|App & data|App e dati|Application et données
App teilen|Share app|Condividi app|Partager l’application
Sicherung exportieren|Export backup|Esporta backup|Exporter la sauvegarde
Sicherung importieren|Import backup|Importa backup|Importer la sauvegarde
Datenschutz und Portionsangaben|Privacy and servings|Privacy e porzioni|Confidentialité et portions
✓ Aktiv|✓ Active|✓ Attivo|✓ Actif
Für Erwachsene|For adults|Per adulti|Pour adultes
Antippen zum Wechseln|Tap to switch|Tocca per cambiare|Toucher pour changer
Kein Kalorienziel festgelegt|No calorie target set|Nessun obiettivo calorico|Aucun objectif calorique défini
Gespeichert ✓|Saved ✓|Salvato ✓|Enregistré ✓
Kalorienziel entfernt.|Calorie target removed.|Obiettivo calorico rimosso.|Objectif calorique supprimé.
Online-Suche läuft …|Searching online …|Ricerca online …|Recherche en ligne …
Offline · Nur gespeicherte Lebensmittel.|Offline · Saved foods only.|Offline · Solo alimenti salvati.|Hors ligne · Aliments enregistrés uniquement.
USDA API-Schlüssel (optional)|USDA API key (optional)|Chiave API USDA (facoltativa)|Clé API USDA (facultative)
Schlüssel speichern|Save key|Salva chiave|Enregistrer la clé
Produktdaten von Open Food Facts, ODbL|Product data from Open Food Facts, ODbL|Dati dei prodotti di Open Food Facts, ODbL|Données produits d’Open Food Facts, ODbL`;
const dictionary=new Map(rows.split('\n').map(l=>{const [de,en,it,fr]=l.split('|');return [de,{en,it,fr}];}));
const settings=$('settings');const language=document.createElement('select');language.id='kpLanguage';for(const [v,n] of [['de','Deutsch'],['en','English'],['it','Italiano'],['fr','Français']])language.add(new Option(n,v));const langLabel=el('label','Sprache');langLabel.append(language);settings.querySelector('h2').after(langLabel);const langHint=el('small','Deutsch ist vollständig. Englisch, Italienisch und Französisch übersetzen die wichtigsten Bedienelemente; einige Texte bleiben Deutsch. Spracheingabe versteht Deutsch.');langLabel.after(langHint);
const key=document.createElement('input');key.type='password';key.id='kpUsdaKey';key.autocomplete='off';key.placeholder='DEMO_KEY';try{key.value=localStorage.getItem('kalorienplus-usda-key')||'';}catch{}const kl=el('label','USDA API-Schlüssel (optional)');kl.append(key);const kb=el('button','Schlüssel speichern');kb.type='button';const ks=el('small','');ks.setAttribute('role','status');kb.onclick=()=>{try{if(key.value.trim())localStorage.setItem('kalorienplus-usda-key',key.value.trim());else localStorage.removeItem('kalorienplus-usda-key');ks.textContent='Gespeichert ✓';}catch{ks.textContent='Speicherung nicht möglich.';}};const desc=el('small','Ohne eigenen Schlüssel wird der begrenzte DEMO_KEY verwendet. Der eigene Schlüssel bleibt in diesem Browser, wird nicht exportiert und bei der USDA-Suche an api.nal.usda.gov gesendet. Suchbegriffe und IP-Adresse werden bei Online-Abfragen an den jeweiligen Dienst übertragen.');const license=el('a','Produktdaten von Open Food Facts, ODbL');license.href='https://world.openfoodfacts.org/terms-of-use';license.target='_blank';license.rel='noopener noreferrer';const keyLink=el('a','USDA FoodData Central – API-Key');keyLink.href='https://fdc.nal.usda.gov/api-key-signup/';keyLink.target='_blank';keyLink.rel='noopener noreferrer';settings.append(kl,kb,ks,desc,keyLink,document.createElement('br'),license);
const css=el('style','#kpLanguage{display:block!important;width:100%}#kpUsdaKey{width:100%}#settings>small,#settings>a{display:block;margin:8px 0}');document.head.append(css);
let lang=['de','en','it','fr'].includes(s.uiLanguage)?s.uiLanguage:'de';language.value=lang;
const originals=new WeakMap(),attrOriginals=new WeakMap();
function translate(t){return lang==='de'?t:dictionary.get(t)?.[lang]||t;}
function translateNode(n){const p=n.parentElement;if(!p||p.closest('script,style,svg,#results,#quickFoods,#browse,#portion,#pwGame,#recipeList strong,.entry span,#history,#kpLanguage'))return;const old=originals.get(n);let raw=n.nodeValue;if(old&&raw===old.output)raw=old.raw;const clean=raw.trim();if(!clean)return;let out=translate(clean);if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.textContent;const value=raw.replace(clean,()=>out);originals.set(n,{raw,output:value});if(n.nodeValue!==value)n.nodeValue=value;}
function attrs(root){for(const e of root.querySelectorAll?.('[placeholder],[aria-label]')||[]){if(e.closest('#results,#browse,#portion'))continue;for(const a of ['placeholder','aria-label']){if(!e.hasAttribute(a))continue;let raw=e.getAttribute(a),rec=attrOriginals.get(e)||{};if(rec[a]&&raw===rec[a].output)raw=rec[a].raw;const out=translate(raw);rec[a]={raw,output:out};attrOriginals.set(e,rec);if(e.getAttribute(a)!==out)e.setAttribute(a,out);}}}
function refresh(){document.documentElement.lang=lang;const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode())translateNode(walker.currentNode);attrs(document.body);}
let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();refresh();observe();});});function observe(){observer.observe(document.body,{subtree:true,childList:true,characterData:true});}language.onchange=()=>{lang=language.value;s.uiLanguage=lang;try{localStorage.setItem('kalorienplus',JSON.stringify(s));}catch{}observer.disconnect();refresh();observe();};refresh();observe();
})();
