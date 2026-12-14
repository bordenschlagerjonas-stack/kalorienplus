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
Menge (ml)|Amount (ml)|Quantità (ml)|Quantité (ml)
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
Gewichtsverlauf (bis zu 30 Einträge)|Weight history (up to 30 entries)|Andamento del peso (fino a 30 voci)|Évolution du poids (jusqu’à 30 mesures)
Trag noch ein Gewicht ein, dann siehst du deinen Verlauf 📈|Log one more weight to see your progress 📈|Registra un altro peso per vedere il tuo andamento 📈|Ajoute une autre mesure de poids pour voir ton évolution 📈
Trag noch ein Gewicht ein, dann siehst du deinen Verlauf.|Log one more weight to see your progress.|Registra un altro peso per vedere il tuo andamento.|Ajoute une autre mesure de poids pour voir ton évolution.
Trag dein erstes Gewicht ein, um deinen Verlauf zu starten.|Log your first weight to start your progress chart.|Registra il tuo primo peso per iniziare a vedere il tuo andamento.|Enregistre ton premier poids pour commencer à voir ton évolution.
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
▤ Live-Barcode|▤ Live barcode|▤ Codice a barre dal vivo|▤ Code-barres en direct
Kamera schließen|Close camera|Chiudi fotocamera|Fermer la caméra
Strichcode waagrecht in den Rahmen halten. Abstand und Licht bei Bedarf ändern.|Hold the barcode horizontally in the frame. Adjust distance and lighting if needed.|Tieni il codice orizzontale nel riquadro. Regola distanza e luce se necessario.|Placez le code-barres horizontalement dans le cadre. Ajustez la distance et la lumière si nécessaire.
Werte beziehen sich auf 100 g bzw. 100 ml.|Values refer to 100 g or 100 ml.|I valori si riferiscono a 100 g o 100 ml.|Les valeurs correspondent à 100 g ou 100 ml.
Fotos bleiben lokal. Keine automatische Erkennung von Gerichten oder Kalorien. Sprache kann vom Browserdienst verarbeitet werden.|Photos stay on your device. No automatic meal or calorie recognition. Speech may be processed by the browser service.|Le foto restano sul dispositivo. Nessun riconoscimento automatico di piatti o calorie. La voce può essere elaborata dal browser.|Les photos restent sur l’appareil. Pas de reconnaissance automatique des plats ou des calories. La voix peut être traitée par le navigateur.
560 Lebensmittel offline verfügbar (allgemeine Richtwerte, keine exakten Markenprodukte). Suche sofort beim Tippen, auch mit Tippfehlern und Synonymen. Online suchen lädt zusätzliche Markenprodukte. Neue Gerichte: teils USDA-Referenzwerte, sonst geschätzte Rezeptwerte. Online-Suche benötigt Internet und einen Browser, der externe Anfragen erlaubt.|560 foods available offline (general estimates, not exact branded products). Search as you type, with typo and synonym support. Online search adds branded products. New dishes use USDA reference values or recipe estimates. Online search requires internet and a browser allowing external requests.|560 alimenti disponibili offline (stime generali, non prodotti di marca esatti). Cerca durante la digitazione, anche con errori e sinonimi. La ricerca online aggiunge prodotti di marca. I nuovi piatti usano valori USDA o stime delle ricette. Serve Internet e un browser che consenta richieste esterne.|560 aliments disponibles hors ligne (estimations générales, non spécifiques aux marques). Recherche dès la saisie, avec fautes et synonymes. La recherche en ligne ajoute des produits de marque. Les nouveaux plats utilisent des références USDA ou des estimations. Internet et un navigateur autorisant les requêtes externes sont nécessaires.
Geschätzte Portionsgewichte – bei Bedarf anpassen.|Estimated serving weights – adjust if needed.|Pesi delle porzioni stimati – modifica se necessario.|Poids des portions estimés – ajustez si nécessaire.
Gramm direkt eingeben|Enter grams directly|Inserisci grammi direttamente|Saisir les grammes directement
Änderungen speichern|Save changes|Salva modifiche|Enregistrer les modifications
Open Food Facts derzeit nicht erreichbar.|Open Food Facts is currently unavailable.|Open Food Facts non è disponibile al momento.|Open Food Facts est actuellement indisponible.
USDA derzeit nicht erreichbar oder Anfrage-Limit erreicht.|USDA unavailable or request limit reached.|USDA non disponibile o limite richieste raggiunto.|USDA indisponible ou limite de requêtes atteinte.
Was hast du gegessen?|What did you eat?|Che cosa hai mangiato?|Qu’as-tu mangé ?
z. B. 2 Semmeln|e.g. 2 bread rolls|es. 2 panini|p. ex. 2 petits pains
Schließen|Close|Chiudi|Fermer
Suchen|Search|Cerca|Rechercher
Produkt|Product|Prodotto|Produit
Eintragen|Add entry|Registra|Ajouter
Weitere Produkte suchen|Find more products|Cerca altri prodotti|Rechercher plus de produits
Bitte Produkt, Menge und Mahlzeit prüfen.|Please check the product, amount and meal.|Controlla prodotto, quantità e pasto.|Vérifiez le produit, la quantité et le repas.
Keine lokalen Treffer.|No local results.|Nessun risultato locale.|Aucun résultat local.
Keine Treffer. Du kannst das Lebensmittel selbst anlegen.|No results. You can create the food yourself.|Nessun risultato. Puoi creare l’alimento.|Aucun résultat. Vous pouvez créer l’aliment.
Noch kein Gewicht eingetragen.|No weight entered yet.|Nessun peso inserito.|Aucun poids enregistré.
Gewicht eintragen|Enter weight|Inserisci peso|Saisir le poids
Keine Lebensmitteleinträge in diesem Zeitraum.|No food entries in this period.|Nessun alimento registrato in questo periodo.|Aucune entrée alimentaire sur cette période.
Teile KalorienPlus mit deinen Freunden.|Share KalorienPlus with your friends.|Condividi KalorienPlus con i tuoi amici.|Partagez KalorienPlus avec vos amis.
Frühstück hinzufügen|Add breakfast|Aggiungi colazione|Ajouter le petit-déjeuner
Mittagessen hinzufügen|Add lunch|Aggiungi pranzo|Ajouter le déjeuner
Abendessen hinzufügen|Add dinner|Aggiungi cena|Ajouter le dîner
Snacks hinzufügen|Add snacks|Aggiungi spuntini|Ajouter des collations
Kalorien der Menge: –|Calories for this amount: –|Calorie per questa quantità: –|Calories pour cette quantité : –
Noch keine Gerichte gespeichert. Trage eine Mahlzeit ein und speichere sie hier als Vorlage.|No meals saved yet. Log a meal and save it here as a template.|Nessun piatto salvato. Registra un pasto e salvalo qui come modello.|Aucun plat enregistré. Ajoutez un repas et enregistrez-le ici comme modèle.
Noch keine bisherigen Einträge|No recent entries|Nessun elemento recente|Aucune entrée récente
Keine Favoriten|No favorites|Nessun preferito|Aucun favori
Portion vorgeschlagen – bitte Größe und Menge prüfen.|Serving suggested – check the size and amount.|Porzione suggerita: controlla dimensione e quantità.|Portion suggérée : vérifiez la taille et la quantité.
Daten bleiben in diesem Browser. Online-Suche sendet den Suchbegriff an Open Food Facts. Nährwerte sind Näherungswerte. Neue Gerichte: teilweise|Data stays in this browser. Online search sends the search term to Open Food Facts. Nutrition values are estimates. New foods: partly|I dati restano in questo browser. La ricerca online invia il termine a Open Food Facts. I valori nutrizionali sono stime. Nuovi piatti: in parte|Les données restent dans ce navigateur. La recherche en ligne envoie le terme à Open Food Facts. Les valeurs nutritionnelles sont des estimations. Nouveaux plats : en partie
, übrige geschätzte Rezeptwerte. Portionsgewichte sind frei anpassbare Annahmen.|, the remaining values are recipe estimates. Portion weights are adjustable assumptions.|, i valori restanti sono stime delle ricette. I pesi delle porzioni sono stime modificabili.|, les autres valeurs sont des estimations de recettes. Les poids des portions sont ajustables.
(ODbL).|(ODbL).|(ODbL).|(ODbL).
Tagebuch und Einstellungen bleiben im Browser gespeichert. Bei der freiwilligen Online-Suche werden Suchbegriff und IP-Adresse an Open Food Facts übermittelt. Sicherungsdateien enthalten persönliche Daten. Lokale Nährwerte und Portionsgewichte sind Schätzwerte; Verpackungsangaben haben Vorrang. Browserdaten können beim Löschen verloren gehen.|Your diary and settings are stored in this browser. Voluntary online searches send the search term and IP address to Open Food Facts. Backup files contain personal data. Local nutrition values and portion weights are estimates; package information takes priority. Browser data may be lost if deleted.|Il diario e le impostazioni sono salvati in questo browser. Le ricerche online facoltative inviano il termine di ricerca e l’indirizzo IP a Open Food Facts. I backup contengono dati personali. I valori nutrizionali locali e i pesi delle porzioni sono stime; prevalgono i dati sulla confezione. I dati del browser possono andare persi se vengono eliminati.|Le journal et les paramètres sont enregistrés dans ce navigateur. Les recherches en ligne facultatives transmettent le terme de recherche et l’adresse IP à Open Food Facts. Les sauvegardes contiennent des données personnelles. Les valeurs nutritionnelles locales et les poids des portions sont estimatifs ; les informations de l’emballage prévalent. Les données du navigateur peuvent être perdues si elles sont supprimées.
Produktdaten von Open Food Facts, ODbL|Product data from Open Food Facts, ODbL|Dati dei prodotti di Open Food Facts, ODbL|Données produits d’Open Food Facts, ODbL
Live-Barcode|Live barcode|Codice a barre dal vivo|Code-barres en direct
▤ Live-Barcode|▤ Live barcode|▤ Codice a barre dal vivo|▤ Code-barres en direct
• = Einträge vorhanden. Datum antippen, um es zu öffnen.|• = Entries available. Tap a date to open it.|• = Voci presenti. Tocca una data per aprirla.|• = Entrées disponibles. Touchez une date pour l’ouvrir.
Alle Gerichte|All foods|Tutti gli alimenti|Tous les aliments
Asiatisch|Asian|Asiatico|Asiatique
Hausmannskost|Home cooking|Cucina casalinga|Cuisine familiale
International|International|Internazionale|International
App-Modus wählen|Choose app mode|Scegli la modalità|Choisir le mode
ERNÄHRUNGSTAGEBUCH|FOOD DIARY|DIARIO ALIMENTARE|JOURNAL ALIMENTAIRE
BORDLAB EDITION / 26.8|BORDLAB EDITION / 26.8|EDIZIONE BORDLAB / 26.8|ÉDITION BORDLAB / 26.8
Deutsch ist vollständig. Englisch, Italienisch und Französisch übersetzen die wichtigsten Bedienelemente; einige Texte bleiben Deutsch. Spracheingabe versteht Deutsch.|German is complete. English, Italian and French translate the main controls; some texts may remain in German. Speech input understands German.|Il tedesco è completo. Inglese, italiano e francese traducono i comandi principali; alcuni testi possono restare in tedesco. Il riconoscimento vocale comprende il tedesco.|L’allemand est complet. L’anglais, l’italien et le français traduisent les commandes principales ; certains textes peuvent rester en allemand. La saisie vocale comprend l’allemand.
Keine Sprache erkannt. Bitte erneut versuchen.|No speech detected. Please try again.|Nessuna voce rilevata. Riprova.|Aucune voix détectée. Réessayez.
Kamera wird geöffnet …|Opening camera …|Apertura fotocamera …|Ouverture de la caméra …
Barcode wird erkannt …|Scanning barcode …|Rilevamento codice a barre …|Détection du code-barres …
Kamera nicht verfügbar. Berechtigung prüfen oder Barcode manuell eingeben.|Camera unavailable. Check permission or enter the barcode manually.|Fotocamera non disponibile. Controlla i permessi o inserisci il codice manualmente.|Caméra indisponible. Vérifiez l’autorisation ou saisissez le code manuellement.
Kalorienziel muss zwischen 1600 und 6000 kcal liegen.|Calorie target must be between 1600 and 6000 kcal.|L’obiettivo calorico deve essere tra 1600 e 6000 kcal.|L’objectif calorique doit être compris entre 1600 et 6000 kcal.
Bitte mindestens 3 Buchstaben eingeben.|Please enter at least 3 letters.|Inserisci almeno 3 lettere.|Veuillez saisir au moins 3 lettres.
Lokal|Local|Locale|Local
Meine Gerichte|My meals|I miei piatti|Mes plats
Cache|Cache|Cache|Cache
Herstellerangabe|Manufacturer data|Dati del produttore|Données du fabricant
BordLab × ChatGPT × Grok|BordLab × ChatGPT × Grok|BordLab × ChatGPT × Grok|BordLab × ChatGPT × Grok
Hallo! Schön, dass du da bist.|Hello! Nice to see you.|Ciao! Che bello vederti.|Bonjour ! Ravi de vous voir.
Richtig!|Correct!|Corretto!|Correct !
Falsch. Versuch es noch einmal.|Not quite. Try again.|Non è corretto. Riprova.|Pas tout à fait. Réessayez.
Spiel beendet.|Game finished.|Partita terminata.|Partie terminée.
Noch keine Gerichte gespeichert.|No meals saved yet.|Nessun piatto salvato.|Aucun plat enregistré pour le moment.
Kalorien: kein Ziel · Gewicht: kein Ziel · Eiweiß: kein Ziel · Kohlenhydrate: kein Ziel · Fett: kein Ziel|Calories: no goal · Weight: no goal · Protein: no goal · Carbs: no goal · Fat: no goal|Calorie: nessun obiettivo · Peso: nessun obiettivo · Proteine: nessun obiettivo · Carboidrati: nessun obiettivo · Grassi: nessun obiettivo|Calories : aucun objectif · Poids : aucun objectif · Protéines : aucun objectif · Glucides : aucun objectif · Lipides : aucun objectif
Ohne eigenen Schlüssel wird der begrenzte DEMO_KEY verwendet. Der eigene Schlüssel bleibt in diesem Browser, wird nicht exportiert und bei der USDA-Suche an api.nal.usda.gov gesendet. Suchbegriffe und IP-Adresse werden bei Online-Abfragen an den jeweiligen Dienst übertragen.|Without your own key, the rate-limited DEMO_KEY is used. Your own key stays in this browser, is not exported, and is sent to api.nal.usda.gov for USDA searches. Search terms and your IP address are sent to the respective service during online searches.|Senza una chiave personale viene usata la DEMO_KEY con limiti di richiesta. La tua chiave resta in questo browser, non viene esportata e viene inviata a api.nal.usda.gov per le ricerche USDA. Durante le ricerche online, i termini e l’indirizzo IP vengono trasmessi al relativo servizio.|Sans clé personnelle, la DEMO_KEY limitée est utilisée. Votre clé reste dans ce navigateur, n’est pas exportée et est envoyée à api.nal.usda.gov pour les recherches USDA. Lors des recherches en ligne, les termes saisis et l’adresse IP sont transmis au service concerné.
Speichere eine Mahlzeit aus dem gewählten Tag als Vorlage und füge sie später erneut hinzu.|Save a meal from the selected day as a template and add it again later.|Salva come modello un pasto del giorno selezionato e aggiungilo di nuovo in seguito.|Enregistrez un repas du jour sélectionné comme modèle pour l’ajouter à nouveau plus tard.
z. B. Mein Frühstück|e.g. My breakfast|es. La mia colazione|ex. Mon petit-déjeuner
Sprache auswählen|Choose language|Scegli la lingua|Choisir la langue
Lokale und Online-Treffer · Nährwerte prüfen.|Local and online results · Check nutrition values.|Risultati locali e online · Controlla i valori nutrizionali.|Résultats locaux et en ligne · Vérifiez les valeurs nutritionnelles.
Lokale und USDA-Treffer · Weitere Markenprodukte über Online suchen.|Local and USDA results · Search online for more branded products.|Risultati locali e USDA · Cerca online altri prodotti di marca.|Résultats locaux et USDA · Recherchez d’autres marques en ligne.
Online-Treffer · Nährwerte prüfen.|Online results · Check nutrition values.|Risultati online · Controlla i valori nutrizionali.|Résultats en ligne · Vérifiez les valeurs nutritionnelles.
Bitte kurz warten, bevor erneut online gesucht wird.|Please wait briefly before searching online again.|Attendi qualche istante prima di ripetere la ricerca online.|Veuillez patienter un instant avant de relancer la recherche en ligne.
Cache konnte nicht gespeichert werden.|Could not save the cache.|Impossibile salvare la cache.|Impossible d’enregistrer le cache.
Bitte mindestens 3 Buchstaben eingeben.|Please enter at least 3 letters.|Inserisci almeno 3 lettere.|Veuillez saisir au moins 3 lettres.
🥑 Avocado-Suche|🥑 Avocado search|🥑 Ricerca avocado|🥑 Recherche avocat
🫐 Blaubeer-Suche|🫐 Blueberry search|🫐 Ricerca mirtillo|🫐 Recherche myrtille
z. B. 2 Semmeln|e.g. 2 bread rolls|es. 2 panini|ex. 2 petits pains
Was hast du gegessen?|What did you eat?|Che cosa hai mangiato?|Qu’avez-vous mangé ?
Bitte Lebensmittel, gültige Menge und Mahlzeit prüfen.|Please check the food, a valid amount and a meal.|Controlla l’alimento, una quantità valida e il pasto.|Vérifiez l’aliment, une quantité valide et le repas.
Speicherung nicht möglich. Bitte Sicherung exportieren.|Could not save. Please export a backup.|Impossibile salvare. Esporta una copia di sicurezza.|Enregistrement impossible. Veuillez exporter une sauvegarde.
Ungültige Nährwerte. Bitte Produkt prüfen.|Invalid nutrition values. Please check the product.|Valori nutrizionali non validi. Controlla il prodotto.|Valeurs nutritionnelles invalides. Vérifiez le produit.
Bitte ein Lebensmittel eingeben.|Please enter a food.|Inserisci un alimento.|Veuillez saisir un aliment.
(.+) wurde hinzugefügt.|$1 was added.|$1 è stato aggiunto.|$1 a été ajouté.
Noch keine Gewichtseinträge.|No weight entries yet.|Nessuna registrazione del peso.|Aucune mesure de poids pour le moment.
Optionales Ziel festlegen|Set an optional goal|Imposta un obiettivo facoltativo|Définir un objectif facultatif
◎ Persönliche Ziele · schätzen & bearbeiten|◎ Personal goals · estimate & edit|◎ Obiettivi personali · stima e modifica|◎ Objectifs personnels · estimer et modifier
Tippe mich an für einen Ernährungstipp.|Tap me for a nutrition tip.|Toccami per un consiglio nutrizionale.|Touchez-moi pour un conseil nutritionnel.
Kurz streicheln oder ruhig gedrückt halten und dann ziehen.|Give me a short stroke, or press and hold gently, then drag.|Accarezzami brevemente oppure tieni premuto delicatamente e trascina.|Caressez-moi brièvement ou maintenez doucement, puis faites glisser.
Wächst mit Tagen, an denen du dein Tagebuch nutzt oder dein Pet besuchst. Keine Kalorienvorgaben, kein Verlust bei Pausen.|Grows on days when you use your diary or visit your pet. No calorie targets and no penalty for breaks.|Cresce nei giorni in cui usi il diario o fai visita al tuo animaletto. Nessun obiettivo calorico e nessuna penalità per le pause.|Grandit les jours où vous utilisez votre journal ou rendez visite à votre animal. Aucun objectif calorique et aucune pénalité en cas de pause.
Wächst mit Tagen, an denen du dein Tagebuch nutzt …|Grows on days when you use your diary …|Cresce nei giorni in cui usi il diario …|Grandit les jours où vous utilisez votre journal …
Kostüme für beide Haustiere. Nicht gekaufte Kostüme bleiben verborgen. Keine Echtgeldkäufe.|Costumes for both pets. Unpurchased costumes stay hidden. No real-money purchases.|Costumi per entrambi gli animaletti. I costumi non acquistati restano nascosti. Nessun acquisto con denaro reale.|Des costumes pour les deux animaux. Les costumes non achetés restent masqués. Aucun achat avec de l’argent réel.
Spiele ohne Zeitdruck. Pro Spiel einmal täglich Coins.|Play without time pressure. Earn coins once per game each day.|Gioca senza fretta. Puoi ottenere monete una volta al giorno per ogni gioco.|Jouez sans limite de temps. Des pièces sont disponibles une fois par jeu et par jour.
Kopfhörer|Headphones|Cuffie|Casque audio
Blütenkranz|Flower crown|Corona di fiori|Couronne de fleurs
Feenflügel|Fairy wings|Ali da fata|Ailes de fée
Schmetterlingsflügel|Butterfly wings|Ali di farfalla|Ailes de papillon
Wolkenmütze|Cloud hat|Cappello a nuvola|Bonnet nuage
Königsmantel|Royal cape|Mantello regale|Cape royal
Gärtner|Gardener|Giardiniere|Jardinier
Piratenkapitän|Pirate captain|Capitano pirata|Capitaine pirate
Regenbogenhüter|Rainbow guardian|Guardiano dell’arcobaleno|Gardien de l’arc-en-ciel
Avocado antippen oder streicheln|Tap or stroke the avocado|Tocca o accarezza l’avocado|Touchez ou caressez l’avocat
Blaubeere antippen oder streicheln|Tap or stroke the blueberry|Tocca o accarezza il mirtillo|Touchez ou caressez la myrtille
Avocado antippen für Ernährungstipp oder gedrückt bewegen zum Streicheln|Tap the avocado for a nutrition tip, or press and move to stroke it|Tocca l’avocado per un consiglio nutrizionale oppure tieni premuto e muovi per accarezzarlo|Touchez l’avocat pour un conseil nutritionnel, ou maintenez et déplacez pour le caresser
Blaubeere antippen für Ernährungstipp oder gedrückt bewegen zum Streicheln|Tap the blueberry for a nutrition tip, or press and move to stroke it|Tocca il mirtillo per un consiglio nutrizionale oppure tieni premuto e muovi per accarezzarlo|Touchez la myrtille pour un conseil nutritionnel, ou maintenez et déplacez pour la caresser
Fortschritt zur nächsten Stufe|Progress to the next level|Progresso verso il livello successivo|Progression vers le niveau suivant
Noch nicht freigeschaltet|Not unlocked yet|Non ancora sbloccato|Pas encore débloqué
kein Ziel|no goal|nessun obiettivo|aucun objectif
Kalorien: kein Ziel · Gewicht: kein Ziel · Eiweiß: kein Ziel · Kohlenhydrate: kein Ziel · Fett: kein Ziel|Calories: no goal · Weight: no goal · Protein: no goal · Carbs: no goal · Fat: no goal|Calorie: nessun obiettivo · Peso: nessun obiettivo · Proteine: nessun obiettivo · Carboidrati: nessun obiettivo · Grassi: nessun obiettivo|Calories : aucun objectif · Poids : aucun objectif · Protéines : aucun objectif · Glucides : aucun objectif · Lipides : aucun objectif
Ohne eigenen Schlüssel wird der begrenzte DEMO_KEY verwendet. Der eigene Schlüssel bleibt in diesem Browser, wird nicht exportiert und bei der USDA-Suche an api.nal.usda.gov gesendet. Suchbegriffe und IP-Adresse werden bei Online-Abfragen an den jeweiligen Dienst übertragen.|Without your own key, the rate-limited DEMO_KEY is used. Your key stays in this browser, is not exported, and is sent to api.nal.usda.gov for USDA searches. Search terms and IP address are sent to the relevant service during online searches.|Senza una chiave personale viene usata la DEMO_KEY con limiti di richiesta. La tua chiave resta in questo browser, non viene esportata e viene inviata a api.nal.usda.gov per le ricerche USDA. I termini di ricerca e l’indirizzo IP vengono trasmessi al servizio interessato durante le ricerche online.|Sans clé personnelle, la DEMO_KEY limitée est utilisée. Votre clé reste dans ce navigateur, n’est pas exportée et est envoyée à api.nal.usda.gov pour les recherches USDA. Les termes de recherche et l’adresse IP sont transmis au service concerné lors des recherches en ligne.
Speichere eine Mahlzeit aus dem gewählten Tag als Vorlage und füge sie später erneut hinzu.|Save a meal from the selected day as a template and add it again later.|Salva un pasto del giorno selezionato come modello per aggiungerlo di nuovo in seguito.|Enregistrez un repas du jour sélectionné comme modèle pour l’ajouter à nouveau plus tard.
z. B. Mein Frühstück|e.g. My breakfast|es. La mia colazione|ex. Mon petit-déjeuner
🥑 Avocado-Suche|🥑 Avocado search|🥑 Ricerca avocado|🥑 Recherche avocat
🫐 Blaubeer-Suche|🫐 Blueberry search|🫐 Ricerca mirtillo|🫐 Recherche myrtille
Fortschritt zur nächsten Stufe|Progress to the next level|Progresso verso il livello successivo|Progression vers le niveau suivant
Kalendertag|Calendar day|Giorno del calendario|Jour du calendrier
Bewegung pausieren|Pause movement|Metti in pausa il movimento|Mettre les mouvements en pause
Im Inventar|In inventory|Nell’inventario|Dans l’inventaire
Anlegen|Equip|Indossa|Équiper
Ablegen|Unequip|Togli|Retirer
Kaufen|Buy|Acquista|Acheter
Haustier ansehen|View pet|Visualizza animaletto|Voir l’animal
Lokale Treffer · Markenprodukte über Online suchen.|Local results · Search online for branded products.|Risultati locali · Cerca online prodotti di marca.|Résultats locaux · Recherchez des produits de marque en ligne.
Eintrag gelöscht.|Entry deleted.|Voce eliminata.|Entrée supprimée.
Krone|Crown|Corona|Couronne
Sonnenbrille|Sunglasses|Occhiali da sole|Lunettes de soleil
Schleife|Bow|Fiocco|Nœud
Zylinder|Top hat|Cilindro|Haut-de-forme
Schal|Scarf|Sciarpa|Écharpe
Zauberhut|Wizard hat|Cappello da mago|Chapeau de magicien
Sonnenblume|Sunflower|Girasole|Tournesol
Absolventenhut|Graduation cap|Tocco|Chapeau de diplômé
Sternenstaub|Stardust|Polvere di stelle|Poussière d’étoiles
Herzchen|Little hearts|Cuoricini|Petits cœurs
Mondschein|Moonlight|Chiaro di luna|Clair de lune
Regenbogen|Rainbow|Arcobaleno|Arc-en-ciel
Schneekristall|Snowflake|Fiocco di neve|Cristal de neige
Ritter|Knight|Cavaliere|Chevalier
Biene|Bee|Ape|Abeille
Magier|Wizard|Mago|Magicien
Waldfee|Forest fairy|Fata del bosco|Fée des bois
Konditor|Pastry chef|Pasticciere|Pâtissier
Drachenritter|Dragon knight|Cavaliere drago|Chevalier-dragon
Sternenforscher|Star explorer|Esploratore stellare|Explorateur des étoiles
`;
const dictionary=new Map(rows.split('\n').map(l=>{const [de,en,it,fr]=l.split('|');return [de,{en,it,fr}];}));
const settings=$('settings');const language=document.createElement('div');language.id='kpLanguageFlags';language.setAttribute('role','group');language.setAttribute('aria-label','Sprache auswählen');const langLabel=el('p','Sprache');langLabel.id='kpLanguageLabel';settings.querySelector('h2').after(langLabel,language);const langHint=el('small','Deutsch ist vollständig. Englisch, Italienisch und Französisch übersetzen die wichtigsten Bedienelemente; einige Texte bleiben Deutsch. Spracheingabe versteht Deutsch.');language.after(langHint);
const key=document.createElement('input');key.type='password';key.id='kpUsdaKey';key.autocomplete='off';key.placeholder='DEMO_KEY';try{key.value=localStorage.getItem('kalorienplus-usda-key')||'';}catch{}const kl=el('label','USDA API-Schlüssel (optional)');kl.append(key);const kb=el('button','Schlüssel speichern');kb.type='button';const ks=el('small','');ks.setAttribute('role','status');kb.onclick=()=>{try{if(key.value.trim())localStorage.setItem('kalorienplus-usda-key',key.value.trim());else localStorage.removeItem('kalorienplus-usda-key');ks.textContent='Gespeichert ✓';}catch{ks.textContent='Speicherung nicht möglich.';}};const desc=el('small','Ohne eigenen Schlüssel wird der begrenzte DEMO_KEY verwendet. Der eigene Schlüssel bleibt in diesem Browser, wird nicht exportiert und bei der USDA-Suche an api.nal.usda.gov gesendet. Suchbegriffe und IP-Adresse werden bei Online-Abfragen an den jeweiligen Dienst übertragen.');const license=el('a','Produktdaten von Open Food Facts, ODbL');license.href='https://world.openfoodfacts.org/terms-of-use';license.target='_blank';license.rel='noopener noreferrer';const keyLink=el('a','USDA FoodData Central – API-Key');keyLink.href='https://fdc.nal.usda.gov/api-key-signup/';keyLink.target='_blank';keyLink.rel='noopener noreferrer';settings.append(kl,kb,ks,desc,keyLink,document.createElement('br'),license);
const css=el('style','#kpLanguageFlags{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}#kpUsdaKey{width:100%}#settings>small,#settings>a{display:block;margin:8px 0}');document.head.append(css);
let lang=['de','en','it','fr'].includes(s.uiLanguage)?s.uiLanguage:'de';
const languageChoices=[['de','🇩🇪','DE','Deutsch'],['en','🇬🇧','EN','English'],['it','🇮🇹','IT','Italiano'],['fr','🇫🇷','FR','Français']];
const languageButtons=[];
for(const [value,flag,code,name] of languageChoices){const b=document.createElement('button');b.type='button';b.className='secondary';b.dataset.language=value;b.setAttribute('aria-label',name);b.innerHTML=`<span class="flag" aria-hidden="true">${flag}</span><span>${code}</span>`;b.onclick=()=>setLanguage(value);language.append(b);languageButtons.push(b);}
function syncLanguageButtons(){for(const b of languageButtons)b.setAttribute('aria-pressed',String(b.dataset.language===lang));}
syncLanguageButtons();
window.kpLanguage=()=>lang;

const originals=new WeakMap(),attrOriginals=new WeakMap();
const foodLexicon={
 apfel:['apple','mela','pomme'],aepfel:['apples','mele','pommes'],banane:['banana','banana','banane'],bananen:['bananas','banane','bananes'],haferflocken:['oats','fiocchi d’avena','flocons d’avoine'],reis:['rice','riso','riz'],nudeln:['pasta','pasta','pâtes'],huehnchenbrust:['chicken breast','petto di pollo','blanc de poulet'],huhn:['chicken','pollo','poulet'],huehnchen:['chicken','pollo','poulet'],ei:['egg','uovo','œuf'],eier:['eggs','uova','œufs'],vollmilch:['whole milk','latte intero','lait entier'],milch:['milk','latte','lait'],skyr:['skyr','skyr','skyr'],kartoffel:['potato','patata','pomme de terre'],kartoffeln:['potatoes','patate','pommes de terre'],vollkornbrot:['wholegrain bread','pane integrale','pain complet'],brot:['bread','pane','pain'],semmel:['bread roll','panino','petit pain'],semmeln:['bread rolls','panini','petits pains'],gurke:['cucumber','cetriolo','concombre'],tomate:['tomato','pomodoro','tomate'],tomaten:['tomatoes','pomodori','tomates'],topfen:['quark','quark','fromage blanc'],quark:['quark','quark','fromage blanc'],birne:['pear','pera','poire'],orange:['orange','arancia','orange'],erdbeeren:['strawberries','fragole','fraises'],heidelbeeren:['blueberries','mirtilli','myrtilles'],himbeeren:['raspberries','lamponi','framboises'],weintrauben:['grapes','uva','raisins'],avocado:['avocado','avocado','avocat'],brokkoli:['broccoli','broccoli','brocoli'],karotte:['carrot','carota','carotte'],karotten:['carrots','carote','carottes'],paprika:['pepper','peperone','poivron'],zucchini:['zucchini','zucchina','courgette'],mais:['corn','mais','maïs'],linsen:['lentils','lenticchie','lentilles'],kichererbsen:['chickpeas','ceci','pois chiches'],tofu:['tofu','tofu','tofu'],lachs:['salmon','salmone','saumon'],thunfisch:['tuna','tonno','thon'],rinderhack:['ground beef','carne macinata','bœuf haché'],faschiertes:['ground meat','carne macinata','viande hachée'],putenbrust:['turkey breast','petto di tacchino','blanc de dinde'],toastbrot:['toast bread','pane tostato','pain de mie'],butter:['butter','burro','beurre'],olivenoel:['olive oil','olio d’oliva','huile d’olive'],gouda:['Gouda','Gouda','Gouda'],mozzarella:['mozzarella','mozzarella','mozzarella'],joghurt:['yogurt','yogurt','yaourt'],mandeln:['almonds','mandorle','amandes'],walnuesse:['walnuts','noci','noix'],schokolade:['chocolate','cioccolato','chocolat'],honig:['honey','miele','miel'],zucker:['sugar','zucchero','sucre'],kaffee:['coffee','caffè','café'],apfelsaft:['apple juice','succo di mela','jus de pomme'],salami:['salami','salame','salami'],feta:['feta','feta','feta'],huettenkaese:['cottage cheese','fiocchi di latte','fromage cottage'],muesli:['muesli','muesli','muesli'],cornflakes:['cornflakes','corn flakes','corn flakes'],granola:['granola','granola','granola'],pommes:['fries','patatine fritte','frites'],pizza:['pizza','pizza','pizza'],schnitzel:['schnitzel','cotoletta','escalope'],protein:['protein','proteine','protéines'],pudding:['pudding','budino','flan'],allgemein:['generic','generico','générique'],gekocht:['cooked','cotto','cuit'],gegart:['cooked','cotto','cuit'],roh:['raw','crudo','cru'],trocken:['dry','secco','sec'],getrocknet:['dried','essiccato','séché'],natur:['plain','naturale','nature'],mager:['low fat','magro','maigre'],ungesuesst:['unsweetened','senza zucchero','sans sucre'],frisch:['fresh','fresco','frais'],gesalzen:['salted','salato','salé'],ungesalzen:['unsalted','non salato','non salé'],schwarz:['black','nero','noir'],gekochte:['cooked','cotte','cuites'],gebraten:['fried','fritto','frit'],sauerrahm:['sour cream','panna acida','crème aigre'],schlagobers:['heavy cream','panna da montare','crème entière'],buttermilch:['buttermilk','latticello','babeurre'],marille:['apricot','albicocca','abricot'],pfirsich:['peach','pesca','pêche'],nektarine:['nectarine','nettarina','nectarine'],zwetschke:['plum','prugna','prune'],kirschen:['cherries','ciliegie','cerises'],mango:['mango','mango','mangue'],ananas:['pineapple','ananas','ananas'],kiwi:['kiwi','kiwi','kiwi'],wassermelone:['watermelon','anguria','pastèque'],spinat:['spinach','spinaci','épinards'],blumenkohl:['cauliflower','cavolfiore','chou-fleur'],karfiol:['cauliflower','cavolfiore','chou-fleur'],zwiebel:['onion','cipolla','oignon'],knoblauch:['garlic','aglio','ail'],kürbis:['pumpkin','zucca','citrouille'],kuerbis:['pumpkin','zucca','citrouille'],erbsen:['peas','piselli','pois'],fisolen:['green beans','fagiolini','haricots verts'],champignons:['mushrooms','funghi','champignons'],haferdrink:['oat drink','bevanda d’avena','boisson à l’avoine'],sojadrink:['soy drink','bevanda di soia','boisson au soja'],mandeldrink:['almond drink','bevanda di mandorla','boisson à l’amande'],kefir:['kefir','kefir','kéfir'],hummus:['hummus','hummus','houmous'],marmelade:['jam','marmellata','confiture'],chips:['crisps','patatine','chips'],gummibaerchen:['gummy bears','orsetti gommosi','oursons en gélatine'],salzstangen:['pretzel sticks','bastoncini salati','bâtonnets salés'],popcorn:['popcorn','popcorn','pop-corn'],croissant:['croissant','cornetto','croissant'],pancakes:['pancakes','pancake','pancakes'],krapfen:['jam doughnut','bombolone','beignet'],
};
Object.assign(foodLexicon,{
 haferkleie:['oat bran','crusca d’avena','son d’avoine'],melone:['melon','melone','melon'],voll:['whole','intero','entier'],weiss:['white','bianco','blanc'],braun:['brown','integrale','brun'],tiefgekuehlt:['frozen','surgelato','surgelé'],gedaempft:['steamed','al vapore','à la vapeur'],geroestet:['roasted','tostato','grillé'],gegrillt:['grilled','grigliato','grillé'],gebacken:['baked','al forno','cuit au four'],niedrig:['low','basso','faible'],fett:['fat','grasso','gras'],faschiert:['ground','macinato','haché'],saft:['juice','succo','jus'],oel:['oil','olio','huile'],pulver:['powder','polvere','poudre'],gesuesst:['sweetened','zuccherato','sucré'],mehl:['flour','farina','farine'],kleie:['bran','crusca','son'],samen:['seeds','semi','graines'],creme:['cream','crema','crème'],milchfett:['milk fat','grasso del latte','matière grasse du lait'],hafer:['oat','avena','avoine'],haut:['skin','pelle','peau'],knochen:['bone','osso','os'],ohne:['without','senza','sans'],ueberreif:['overripe','molto maturo','très mûre'],
 kaese:['cheese','formaggio','fromage'],emmentaler:['Emmental cheese','emmental','emmental'],bergkaese:['mountain cheese','formaggio di montagna','fromage de montagne'],parmesan:['Parmesan','parmigiano','parmesan'],camembert:['Camembert','camembert','camembert'],frischkaese:['cream cheese','formaggio spalmabile','fromage frais'],ricotta:['ricotta','ricotta','ricotta'],mascarpone:['mascarpone','mascarpone','mascarpone'],schlagobers:['heavy cream','panna da montare','crème entière'],sauerrahm:['sour cream','panna acida','crème aigre'],buttermilch:['buttermilk','latticello','babeurre'],kefir:['kefir','kefir','kéfir'],rindersteak:['beef steak','bistecca di manzo','steak de bœuf'],schweinsfilet:['pork tenderloin','filetto di maiale','filet de porc'],schweinsbraten:['roast pork','arrosto di maiale','rôti de porc'],huehnerkeule:['chicken leg','coscia di pollo','cuisse de poulet'],frankfurter:['Frankfurter sausage','würstel','saucisse de Francfort'],wuerstel:['sausages','salsicce','saucisses'],leberkaese:['meatloaf','polpettone','pain de viande'],extrawurst:['sausage meat','salume','saucisson'],kaesekrainer:['cheese sausage','salsiccia al formaggio','saucisse au fromage'],speck:['bacon','pancetta','lard'],prosciutto:['prosciutto','prosciutto','jambon cru'],forelle:['trout','trota','truite'],kabeljau:['cod','merluzzo','cabillaud'],garnelen:['shrimp','gamberi','crevettes'],fischstaebchen:['fish fingers','bastoncini di pesce','bâtonnets de poisson'],sardinen:['sardines','sardine','sardines'],makrele:['mackerel','sgombro','maquereau'],raeucherlachs:['smoked salmon','salmone affumicato','saumon fumé'],tempeh:['tempeh','tempeh','tempeh'],seitan:['seitan','seitan','seitan'],cashewkerne:['cashews','anacardi','noix de cajou'],haselnuesse:['hazelnuts','nocciole','noisettes'],pistazien:['pistachios','pistacchi','pistaches'],kuerbiskerne:['pumpkin seeds','semi di zucca','graines de courge'],sonnenblumenkerne:['sunflower seeds','semi di girasole','graines de tournesol'],chiasamen:['chia seeds','semi di chia','graines de chia'],leinsamen:['flaxseed','semi di lino','graines de lin'],sesam:['sesame','sesamo','sésame'],rapsoel:['rapeseed oil','olio di colza','huile de colza'],kokosoel:['coconut oil','olio di cocco','huile de coco'],margarine:['margarine','margarina','margarine'],mayonnaise:['mayonnaise','maionese','mayonnaise'],ketchup:['ketchup','ketchup','ketchup'],senf:['mustard','senape','moutarde'],pesto:['pesto','pesto','pesto'],sojasauce:['soy sauce','salsa di soia','sauce soja'],ahornsirup:['maple syrup','sciroppo d’acero','sirop d’érable'],zartbitterschokolade:['dark chocolate','cioccolato fondente','chocolat noir'],weisse:['white','bianco','blanc'],schokolade:['chocolate','cioccolato','chocolat'],gummibaerchen:['gummy bears','orsetti gommosi','oursons en gélatine'],salzstangen:['pretzel sticks','bastoncini salati','bâtonnets salés'],butterkekse:['shortbread biscuits','biscotti al burro','biscuits au beurre'],muesliriegel:['muesli bar','barretta ai cereali','barre de céréales'],proteinriegel:['protein bar','barretta proteica','barre protéinée'],vanilleeis:['vanilla ice cream','gelato alla vaniglia','glace à la vanille'],schokoeis:['chocolate ice cream','gelato al cioccolato','glace au chocolat'],marmelade:['jam','marmellata','confiture'],frisch:['fresh','fresco','frais'],gebratener:['fried','saltato','sauté'],geraeuchert:['smoked','affumicato','fumé'],gemuese:['vegetables','verdure','légumes'],mit:['with','con','avec'],ohne:['without','senza','sans'],ueberreif:['overripe','molto maturo','très mûre'],salat:['salad','insalata','salade'],kartoffelsalat:['potato salad','insalata di patate','salade de pommes de terre'],sauce:['sauce','salsa','sauce'],sosse:['sauce','salsa','sauce'],bolognese:['Bolognese','bolognese','bolognaise'],lasagne:['lasagna','lasagne','lasagnes'],risotto:['risotto','risotto','risotto'],pizza:['pizza','pizza','pizza'],curry:['curry','curry','curry'],thai:['Thai','thai','thaï'],sushi:['sushi','sushi','sushi'],maki:['maki','maki','maki'],nigiri:['nigiri','nigiri','nigiri'],ramen:['ramen','ramen','ramen'],pho:['pho','pho','pho'],udon:['udon','udon','udon'],gyoza:['gyoza','gyoza','gyoza'],bao:['bao bun','bao','bao'],bowl:['bowl','bowl','bol'],falafel:['falafel','falafel','falafel'],kebap:['kebab','kebab','kebab'],kebab:['kebab','kebab','kebab'],dueruem:['dürüm','dürüm','dürüm'],doener:['doner kebab','doner kebab','kebab döner'],steak:['steak','bistecca','steak'],fisch:['fish','pesce','poisson'],suppe:['soup','zuppa','soupe'],braten:['roast','arrosto','rôti'],chili:['chili','chili','chili'],carne:['meat','carne','viande'],paella:['paella','paella','paella'],moussaka:['moussaka','moussaka','moussaka'],couscous:['couscous','couscous','couscous'],spätzle:['spaetzle','spätzle','spätzle'],nockerl:['dumplings','gnocchetti','quenelles'],auflauf:['casserole','sformato','gratin'],eintopf:['stew','stufato','ragoût'],meeresfruechte:['seafood','frutti di mare','fruits de mer'],reisdrink:['rice drink','bevanda di riso','boisson au riz']
});
const foodPhrases={
 'skyr natur':['plain skyr','skyr naturale','skyr nature'],'topfen mager':['low-fat quark','quark magro','fromage blanc maigre'],'joghurt natur 3,5%':['plain yogurt 3.5%','yogurt naturale 3,5%','yaourt nature 3,5%'],'joghurt natur 3.5%':['plain yogurt 3.5%','yogurt naturale 3,5%','yaourt nature 3,5%'],'griechisches joghurt 10%':['Greek yogurt 10%','yogurt greco 10%','yaourt grec 10%'],'griechisches joghurt 0%':['Greek yogurt 0%','yogurt greco 0%','yaourt grec 0%'],'hühnchenbrust gegart':['cooked chicken breast','petto di pollo cotto','blanc de poulet cuit'],'huehnchenbrust gegart':['cooked chicken breast','petto di pollo cotto','blanc de poulet cuit'],'pommes frites':['French fries','patatine fritte','frites'],'bananen roh':['raw bananas','banane crude','bananes crues'],'apfel roh':['raw apple','mela cruda','pomme crue'],'haferkleie':['oat bran','crusca d’avena','son d’avoine'],'haferkleie gekocht':['cooked oat bran','crusca d’avena cotta','son d’avoine cuit'],'haferflocken gekocht':['cooked oats','fiocchi d’avena cotti','flocons d’avoine cuits'],'nuss-nougat-creme':['hazelnut cocoa spread','crema di nocciole e cacao','pâte à tartiner cacao-noisette'],'protein pudding allgemein':['generic protein pudding','budino proteico generico','dessert protéiné générique'],'nudeln gekocht':['cooked pasta','pasta cotta','pâtes cuites'],'reis gekocht':['cooked rice','riso cotto','riz cuit'],'kartoffeln gekocht':['boiled potatoes','patate lesse','pommes de terre bouillies'],'linsen gekocht':['cooked lentils','lenticchie cotte','lentilles cuites'],'kichererbsen gekocht':['cooked chickpeas','ceci cotti','pois chiches cuits'],'couscous gekocht':['cooked couscous','couscous cotto','couscous cuit'],'schweinsfilet gegart':['cooked pork tenderloin','filetto di maiale cotto','filet de porc cuit'],'schweinsbraten':['roast pork','arrosto di maiale','rôti de porc'],'pommes frites':['French fries','patatine fritte','frites'],'bananen roh':['raw bananas','banane crude','bananes crues'],'apfel roh':['raw apple','mela cruda','pomme crue'],'haferkleie':['oat bran','crusca d’avena','son d’avoine'],'haferkleie gekocht':['cooked oat bran','crusca d’avena cotta','son d’avoine cuit'],'haferflocken gekocht':['cooked oats','fiocchi d’avena cotti','flocons d’avoine cuits']
};
function foodNorm(v){return String(v||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
const foodPhraseMap=new Map(Object.entries(foodPhrases).map(([k,v])=>[foodNorm(k),v]));
const langIndex={en:0,it:1,fr:2};
const reverseFood={en:{},it:{},fr:{}};for(const [de,vals] of Object.entries(foodLexicon)){for(const [i,l] of ['en','it','fr'].entries()){const k=foodNorm(vals[i]);if(k&&!reverseFood[l][k])reverseFood[l][k]=de;}}
Object.assign(reverseFood.en,{apples:'apfel',bread:'brot',wholemilk:'vollmilch',potatoes:'kartoffeln',fries:'pommes',pasta:'nudeln',yogurt:'joghurt',oatmeal:'haferflocken','whole milk':'vollmilch'});
Object.assign(reverseFood.it,{pasta:'nudeln',patatine:'pommes',latte:'milch',pane:'brot',mele:'aepfel'});
Object.assign(reverseFood.fr,{pates:'nudeln',lait:'milch',pain:'brot',pommes:'apfel'});
const reverseFoodPhrases={en:{'whole milk':'vollmilch','chicken breast':'huehnchenbrust','bread roll':'semmel','bread rolls':'semmeln','oatmeal':'haferflocken','wholegrain bread':'vollkornbrot','chicken breast':'huehnchenbrust','bread roll':'semmel','bread rolls':'semmeln','plain skyr':'skyr natur','ground beef':'rinderhack','ground meat':'faschiertes','apple juice':'apfelsaft','low fat quark':'topfen mager','low fat yogurt':'joghurt mager','plain skyr':'skyr natur','french fries':'pommes frites','oat bran':'haferkleie','banana raw':'banane roh','apple raw':'apfel roh','bananas raw':'bananen roh','oat bran cooked':'haferkleie gekocht','low fat yogurt':'joghurt mager'},it:{'fiocchi d avena':'haferflocken','pane integrale':'vollkornbrot','latte intero':'vollmilch','petto di pollo':'huehnchenbrust','pane integrale':'vollkornbrot','patatine fritte':'pommes frites','succo di mela':'apfelsaft','crusca d avena':'haferkleie'},fr:{'flocons d avoine':'haferflocken','pain complet':'vollkornbrot','lait entier':'vollmilch','blanc de poulet':'huehnchenbrust','pain complet':'vollkornbrot','frites':'pommes frites','jus de pomme':'apfelsaft','son d avoine':'haferkleie'}};
const usdaDescriptors={raw:'roh',cooked:'gekocht',dry:'trocken',dried:'getrocknet',plain:'natur',fresh:'frisch',frozen:'tiefgekühlt',whole:'Voll',with:'mit',without:'ohne',skin:'Haut',white:'weiß',brown:'braun',unsalted:'ungesalzen',salted:'gesalzen',roasted:'geröstet',grilled:'gegrillt',baked:'gebacken',boiled:'gekocht',steamed:'gedämpft',low:'niedrig',fat:'Fett',lean:'mager',boneless:'ohne Knochen',skinless:'ohne Haut',ground:'faschiert',juice:'Saft',oil:'Öl',powder:'Pulver',sweetened:'gesüßt',unsweetened:'ungesüßt',flour:'Mehl',bran:'Kleie',seed:'Samen',seeds:'Samen',cream:'Creme',milkfat:'Milchfett',oat:'Hafer',melon:'Melone',peach:'Pfirsich',pear:'Birne',orange:'Orange',corn:'Mais',apple:'Apfel',banana:'Banane',bananas:'Bananen',rice:'Reis',pasta:'Nudeln',potato:'Kartoffel',potatoes:'Kartoffeln',chicken:'Huhn',egg:'Ei',eggs:'Eier',beans:'Bohnen',carrot:'Karotte',tomato:'Tomate',tomatoes:'Tomaten',salmon:'Lachs',tuna:'Thunfisch',beef:'Rindfleisch',pork:'Schweinefleisch',lentils:'Linsen',butter:'Butter',cheese:'Käse',mozzarella:'Mozzarella',milk:'Milch',yogurt:'Joghurt',bread:'Brot',oats:'Haferflocken',quark:'Topfen',overripe:'überreif'};
const usdaGermanPhrases={
 'cheese mozzarella whole milk':'Mozzarella Vollmilch',
 'oat bran raw':'Haferkleie, roh',
 'oat bran cooked':'Haferkleie, gekocht',
 'banana overripe raw':'Banane, überreif, roh','bananas overripe raw':'Bananen, überreif, roh','banane ueberreif roh':'Banane, überreif, roh','bananen ueberreif roh':'Bananen, überreif, roh'
};
const usdaLocalizedPhrases={it:{'cheese mozzarella whole milk':'Mozzarella con latte intero','oat bran raw':'Crusca d’avena cruda','oat bran cooked':'Crusca d’avena cotta','banana overripe raw':'Banana molto matura, cruda'},fr:{'cheese mozzarella whole milk':'Mozzarella au lait entier','oat bran raw':'Son d’avoine cru','oat bran cooked':'Son d’avoine cuit','banana overripe raw':'Banane très mûre, crue'}};
function polishGermanUSDA(value){
 const ueWords={ueber:'über',ueberreif:'überreif',ueberreife:'überreife',ueberreifen:'überreifen',ueberreifem:'überreifem',ueberreifer:'überreifer',gemuese:'Gemüse',suess:'süß',suesse:'süße',suesser:'süßer',suesses:'süßes',suessem:'süßem',suessen:'süßen',suesslich:'süßlich',suesskartoffel:'Süßkartoffel',suesskartoffeln:'Süßkartoffeln',kaese:'Käse',huehnchen:'Hühnchen',huehner:'Hühner',huehnerbrust:'Hühnerbrust',moehre:'Möhre',moehren:'Möhren',ruebe:'Rübe',rueben:'Rüben',gruen:'grün',gruene:'grüne',gruener:'grüner',gruenes:'grünes',gruenen:'grünen',gruenkohl:'Grünkohl',frueh:'früh',fruehstueck:'Frühstück',muesli:'Müsli',nuss:'Nuss',nuesse:'Nüsse',fuer:'für'};
 return String(value||'').replace(/\b[a-z]+\b/gi,word=>ueWords[word.toLowerCase()]||word).replace(/\bhafer\s+kleie\b/gi,'Haferkleie').replace(/\bvoll\s+milch\b/gi,'Vollmilch').replace(/\bmozzarella\b/gi,'Mozzarella').replace(/\bhaferflocken\b/gi,'Haferflocken').replace(/\bbananen?\b/gi,m=>m[0].toLocaleUpperCase('de-AT')+m.slice(1)).replace(/\b(Bananen?|Banane)\s+(überreif)\s+(roh)\b/gi,'$1, $2, $3').replace(/\bmilch\b/gi,'Milch').replace(/\bkleie\b/gi,'Kleie').replace(/\bkäse\b/gi,'Käse').replace(/\s+/g,' ').trim();
}
function usdaFoodName(name){if(lang==='en')return String(name||'').slice(0,200);const whole=foodNorm(name),localizedPhrase=usdaLocalizedPhrases[lang]?.[whole];if(localizedPhrase)return localizedPhrase;const phrase=usdaGermanPhrases[whole]||reverseFoodPhrases.en[whole];let german=phrase||'',ok=true;if(!german){german=foodTokens(name).map(part=>{if(/^\s+$/.test(part)||!part)return part;if(!/[A-Za-zÀ-ÿÄÖÜäöüß]/.test(part))return part;const key=foodNorm(part),mapped=reverseFood.en[key]||usdaDescriptors[key];if(!mapped){ok=false;return part;}return mapped;}).join(' ');}if(!ok)return '';german=polishGermanUSDA(german);if(lang==='de'){if(whole==='cheese mozzarella whole milk')german='Mozzarella aus Vollmilch';return german.charAt(0).toLocaleUpperCase('de-AT')+german.slice(1);}const localized=localFoodName(german);return localized?localized.charAt(0).toLocaleUpperCase(window.kpLocale?.()||'de-AT')+localized.slice(1):'';}
window.kpUSDAFoodName=usdaFoodName;
window.kpLocale=()=>({de:'de-AT',en:'en-GB',it:'it-IT',fr:'fr-FR'}[lang]||'de-AT');
function foodTokens(v){return String(v||'').split(/(\s+)/);}
function localFoodName(name){if(lang==='de')return name;const idx=langIndex[lang],whole=foodNorm(name),phrase=foodPhraseMap.get(whole);if(phrase)return phrase[idx];let ok=true;const out=foodTokens(name).map(part=>{if(/^\s+$/.test(part)||!part)return part;if(!/[A-Za-zÀ-ÿÄÖÜäöüß]/.test(part))return part;const key=foodNorm(part);const val=foodLexicon[key]?.[idx];if(!val){ok=false;return part;}return val;});return ok?out.join(''):'';}
function foodQueryGerman(q){if(lang==='de')return q;const phrase=reverseFoodPhrases[lang]?.[foodNorm(q)];if(phrase)return phrase;return foodTokens(q).map(part=>{if(/^\s+$/.test(part)||!part||!/[A-Za-zÀ-ÿÄÖÜäöüß]/.test(part))return part;return reverseFood[lang][foodNorm(part)]||part;}).join('');}
function searchQueryForLanguage(q){if(lang==='de')return q;const de=foodQueryGerman(q),idx=langIndex[lang];return foodTokens(de).map(part=>{if(/^\s+$/.test(part)||!part||!/[A-Za-zÀ-ÿÄÖÜäöüß]/.test(part))return part;return foodLexicon[foodNorm(part)]?.[idx]||part;}).join('');}
window.kpLocalFoodName=localFoodName;window.kpFoodQueryGerman=foodQueryGerman;window.kpSearchQueryForLanguage=searchQueryForLanguage;
window.kpMealName=m=>({Frühstück:{en:'Breakfast',it:'Colazione',fr:'Petit-déjeuner'},Mittagessen:{en:'Lunch',it:'Pranzo',fr:'Déjeuner'},Abendessen:{en:'Dinner',it:'Cena',fr:'Dîner'},Snacks:{en:'Snacks',it:'Spuntini',fr:'Collations'}}[m]?.[lang]||m);
window.kpFoodSourceLabel=(source,cache)=>{const labels={'Lokal':{en:'Local',it:'Locale',fr:'Local'},'Meine Gerichte':{en:'My meals',it:'I miei piatti',fr:'Mes plats'},'Open Food Facts':{en:'Open Food Facts',it:'Open Food Facts',fr:'Open Food Facts'},'USDA FoodData Central':{en:'USDA FoodData Central',it:'USDA FoodData Central',fr:'USDA FoodData Central'},'Herstellerangabe':{en:'Manufacturer data',it:'Dati del produttore',fr:'Données du fabricant'}};const v=lang==='de'?(source||'Lokal'):(labels[source]?.[lang]||source||labels.Lokal[lang]);return (cache?(lang==='de'?'Cache': 'Cache')+' · ':'')+v;};
function setLanguage(value){if(!['de','en','it','fr'].includes(value)||value===lang)return;lang=value;s.uiLanguage=value;try{localStorage.setItem('kalorienplus',JSON.stringify(s));}catch{}syncLanguageButtons();observer.disconnect();refresh();observe();window.dispatchEvent(new Event('kp-language-change'));}
function translate(t){
 if(lang==='de')return t;
 const exact=dictionary.get(t)?.[lang];if(exact)return exact;
 // Goal summaries may be a single line or separate text nodes; translate both shapes.
 const goalLabels={en:{cal:'Calories:',weight:'Weight:',protein:'Protein:',carbs:'Carbs:',fat:'Fat:',none:'no goal'},it:{cal:'Calorie:',weight:'Peso:',protein:'Proteine:',carbs:'Carboidrati:',fat:'Grassi:',none:'nessun obiettivo'},fr:{cal:'Calories :',weight:'Poids :',protein:'Protéines :',carbs:'Glucides :',fat:'Lipides :',none:'aucun objectif'}}[lang];
 if(t.includes('Kalorien:')&&t.includes('Gewicht:')){
  return t.replace(/Kalorien:/g,goalLabels.cal).replace(/Gewicht:/g,goalLabels.weight).replace(/Eiweiß:/g,goalLabels.protein).replace(/Kohlenhydrate:/g,goalLabels.carbs).replace(/KH:/g,goalLabels.carbs).replace(/Fett:/g,goalLabels.fat).replace(/kein Ziel/gi,goalLabels.none);
 }
 let pet=t.match(/^(\d+) aktive Tage · (\d+) Streicheleinheiten · (\d+) Tage bis zum nächsten Level$/);if(pet){const [days,strokes,left]=pet.slice(1).map(Number);if(lang==='en')return `${days} active day${days===1?'':'s'} · ${strokes} petting${strokes===1?'':'s'} · ${left} day${left===1?'':'s'} until the next level`;if(lang==='it')return `${days} ${days===1?'giorno attivo':'giorni attivi'} · ${strokes} ${strokes===1?'carezza':'carezze'} · ${left} ${left===1?'giorno':'giorni'} al livello successivo`;return `${days} ${days===1?'jour actif':'jours actifs'} · ${strokes} ${strokes===1?'caresse':'caresses'} · ${left} ${left===1?'jour':'jours'} avant le niveau suivant`;}
 let visits=t.match(/^Haustierbesuche in Folge:\s*(\d+)$/);if(visits){const n=Number(visits[1]);if(lang==='en')return `${n} consecutive pet visit${n===1?'':'s'}`;if(lang==='it')return `${n} ${n===1?'visita consecutiva dell’animale':'visite consecutive dell’animale'}`;return `${n} ${n===1?'visite consécutive de l’animal':'visites consécutives de l’animal'}`;}
 let calendar=t.match(/^(\d{4})-(\d{2})-(\d{2}), Einträge vorhanden$/);if(calendar){const [,y,mo,d]=calendar;const dt=new Date(Number(y),Number(mo)-1,Number(d),12);const locale={en:'en-GB',it:'it-IT',fr:'fr-FR'}[lang];return dt.toLocaleDateString(locale,{day:'2-digit',month:'short',year:'numeric'})+({en:', entries available',it:', voci presenti',fr:', entrées présentes'}[lang]);}
 let serving=t.match(/^(Kleine|Normale|Große) Portion \(Schätzung\) \(ca\. (\d+(?:[.,]\d+)?) g\)$/);if(serving){const size=serving[1],grams=serving[2],labels={en:{Kleine:'Small',Normale:'Regular',Große:'Large'},it:{Kleine:'Piccola',Normale:'Normale',Große:'Grande'},fr:{Kleine:'Petite',Normale:'Normale',Große:'Grande'}}[lang];if(lang==='en')return `${labels[size]} portion (estimate) (approx. ${grams} g)`;if(lang==='it')return `Porzione ${labels[size].toLowerCase()} (stima) (circa ${grams} g)`;return `${labels[size]} portion (estimation) (env. ${grams} g)`;}
 let macro=t.match(/^Ø Eiweiß:?\s+(.+?)\s*·\s*Kohlenhydrate:?\s+(.+?)\s*·\s*Fett:?\s+(.+?)(?:\s*\((teilweise unvollständig)\))?$/);if(macro){const [,protein,carbs,fat,incomplete]=macro;const suffix=incomplete?{en:' (partially incomplete)',it:' (parzialmente incompleto)',fr:' (partiellement incomplet)'}[lang]:'';if(lang==='en')return `Avg. protein ${protein} · Carbs ${carbs} · Fat ${fat}${suffix}`;if(lang==='it')return `Media proteine ${protein} · Carboidrati ${carbs} · Grassi ${fat}${suffix}`;return `Moy. protéines ${protein} · Glucides ${carbs} · Lipides ${fat}${suffix}`;}
 const mealNames={Frühstück:{en:'Breakfast',it:'Colazione',fr:'Petit-déjeuner'},Mittagessen:{en:'Lunch',it:'Pranzo',fr:'Déjeuner'},Abendessen:{en:'Dinner',it:'Cena',fr:'Dîner'},Snacks:{en:'Snacks',it:'Spuntini',fr:'Collations'}};
 let m=t.match(/^Kalorien der Menge:\s*(.*)$/);if(m){const prefix={en:'Calories for this amount:',it:'Calorie per questa quantità:',fr:'Calories pour cette quantité :'}[lang];let rest=m[1].replace(/Eiweiß/g,{en:'Protein',it:'Proteine',fr:'Protéines'}[lang]).replace(/Kohlenhydrate/g,{en:'Carbohydrates',it:'Carboidrati',fr:'Glucides'}[lang]).replace(/\bKH\b/g,{en:'Carbs',it:'Carboidrati',fr:'Glucides'}[lang]).replace(/Fett/g,{en:'Fat',it:'Grassi',fr:'Lipides'}[lang]);return prefix+(rest?' '+rest:'');}
 m=t.match(/^Menge erkannt: (.*)\. Bitte Produkt auswählen und Menge prüfen\.$/);if(m){const forms={en:`Amount recognized: ${m[1]}. Please select a product and check the amount.`,it:`Quantità riconosciuta: ${m[1]}. Seleziona un prodotto e controlla la quantità.`,fr:`Quantité reconnue : ${m[1]}. Sélectionnez un produit et vérifiez la quantité.`};return forms[lang];}
 m=t.match(/^([\d.,]+) Gläser \(à (\d+) ml\)$/);if(m){const forms={en:`${m[1]} glasses (${m[2]} ml each)`,it:`${m[1]} bicchieri (${m[2]} ml ciascuno)`,fr:`${m[1]} verres (${m[2]} ml chacun)`};return forms[lang];}
 m=t.match(/^(.+) wurde hinzugefügt\.$/);if(m){return {en:`${m[1]} was added.`,it:`${m[1]} è stato aggiunto.`,fr:`${m[1]} a été ajouté.`}[lang];}
 m=t.match(/^Gewicht: ([\d.,]+) kg$/);if(m){return {en:`Weight: ${m[1]} kg`,it:`Peso: ${m[1]} kg`,fr:`Poids : ${m[1]} kg`}[lang];}
 m=t.match(/^(.+) wurde zu (Frühstück|Mittagessen|Abendessen|Snacks) hinzugefügt\.$/);if(m){const suffix={en:'was added to',it:'è stato aggiunto a',fr:'a été ajouté à'}[lang];return `${m[1]} ${suffix} ${mealNames[m[2]][lang]}.`;}
 m=t.match(/^(\d+) Tage mit Lebensmitteln · Ø (\d+) kcal pro erfasstem Tag$/);if(m){const labels={en:`${m[1]} days with food · avg. ${m[2]} kcal per tracked day`,it:`${m[1]} giorni con alimenti · media ${m[2]} kcal per giorno registrato`,fr:`${m[1]} jours avec aliments · moy. ${m[2]} kcal par jour suivi`};return labels[lang];}
 return t;
}
window.kpTranslateText=translate;
function translateNode(n){const p=n.parentElement;if(!p)return;const old=originals.get(n);let raw=n.nodeValue;if(old&&raw===old.output)raw=old.raw;const clean=raw.trim();if(!clean)return;const macroSummary=/^Ø Eiweiß:?\s+.+?\s*·\s*Kohlenhydrate:?\s+.+?\s*·\s*Fett:?\s+.+/.test(clean);if(p.closest('script,style,svg,#recipeList strong,#kpLanguageFlags'))return;if(p.closest('#results')&&clean!=='Lokale Treffer · Markenprodukte über Online suchen.')return;if(p.closest('#quickFoods')&&clean!=='Noch keine bisherigen Einträge')return;if((p.closest('.entry span')||p.closest('#history'))&&!macroSummary)return;let out=translate(clean);if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.textContent;const value=raw.replace(clean,()=>out);originals.set(n,{raw,output:value});if(n.nodeValue!==value)n.nodeValue=value;}
function attrs(root){for(const e of root.querySelectorAll?.('[placeholder],[aria-label],[title]')||[]){if(e.closest('#results,#quickFoods'))continue;for(const a of ['placeholder','aria-label','title']){if(!e.hasAttribute(a))continue;let raw=e.getAttribute(a),rec=attrOriginals.get(e)||{};if(rec[a]&&raw===rec[a].output)raw=rec[a].raw;const out=translate(raw);rec[a]={raw,output:out};attrOriginals.set(e,rec);if(e.getAttribute(a)!==out)e.setAttribute(a,out);}}}
function refresh(){document.documentElement.lang=lang;const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode())translateNode(walker.currentNode);attrs(document.body);}
let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();refresh();observe();});});function observe(){observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});}refresh();observe();window.dispatchEvent(new Event('kp-language-change'));
})();
