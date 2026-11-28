// Copy for the two Cleopatra Marine Collagen landing pages. Keys are language codes.
// Languages not listed (nl, fr) fall back to English in the component.
export type CleoCopy = {
    kicker: string; label?: string; h1: string; sub?: string;
    scenes?: [string, string][]; bridge?: [string, string]; alt: string;
    ih: string; ip: string; feats: (string | [string, string])[];
    sizeL: string; sizeN: string; ingH: string; trustH: string; trust: string[];
    howH: string; how: string[]; faqH: string; faq: [string, string][];
    actH: string; l1: string; l2: string; btn: string; note: string; wa: string;
};
export const COPY: Record<'gold' | 'blue', Record<string, CleoCopy>> = {
gold: {
 "de": {
  "kicker": "ÄGYPTISCHE ANTI-FALTEN-CREME",
  "h1": "5 Angaben auf der Packung. 250 g. Ein goldener Karton.",
  "sub": "Cleopatra Marine Collagen von R&B. In der Apotheke direkt im Resort, ohne Taxi nach Port Ghalib.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, goldene Packung",
  "ih": "Das steht auf der Packung",
  "ip": "Wir erfinden nichts dazu. Das sind die Angaben des Herstellers.",
  "feats": [
   [
    "Falten & feine Linien",
    "Hilft, sie zu reduzieren und ihr Erscheinen zu verzögern."
   ],
   [
    "Augenpartie",
    "Hilft, dunkle Augenringe zu reduzieren."
   ],
   [
    "Dunkle Flecken",
    "Hilft, sie zu reduzieren und ihr Erscheinen zu verzögern."
   ],
   [
    "Festere Haut",
    "Hilft, die Haut zu straffen und ihre Elastizität zu unterstützen."
   ]
  ],
  "sizeL": "GRÖSSE",
  "sizeN": "Fünfmal so viel wie ein 50-g-Tiegel. Genug zum Teilen oder Verschenken.",
  "ingH": "Inhaltsstoffe",
  "trustH": "Sicher kaufen",
  "trust": [
   "Lizenzierte Apotheke im Resort",
   "Originalware",
   "Preis vorher klar ausgewiesen",
   "Umtausch ohne Diskussion",
   "Kein Taxi nach Port Ghalib"
  ],
  "howH": "So bekommen Sie sie",
  "how": [
   "Anfrage per WhatsApp senden.",
   "Wir bestätigen die Verfügbarkeit.",
   "Im Resort in der Apotheke abholen."
  ],
  "faqH": "Kurz gefragt",
  "faq": [
   [
    "Ist sie original?",
    "Ja. Sie halten den Karton in der Hand, bevor Sie zahlen."
   ],
   [
    "Zu teuer?",
    "Der Preis steht oben, für 250 g."
   ],
   [
    "Wie wende ich sie an?",
    "Fragen Sie uns in der Apotheke. Wir zeigen Ihnen die Packung."
   ],
   [
    "Welche Inhaltsstoffe?",
    "Die vollständige Liste steht auf der Packung. Wir zeigen sie Ihnen in der Apotheke."
   ],
   [
    "Kann ich mehrere reservieren?",
    "Ja. Schreiben Sie uns die Anzahl, zum Beispiel zwei: einer für Sie, einer als Geschenk."
   ]
  ],
  "actH": "Wir legen sie für Sie zurück.",
  "l1": "1 Tiegel",
  "l2": "2 Tiegel, einer als Geschenk",
  "btn": "Auf WhatsApp reservieren",
  "note": "Abholung in der Apotheke im Resort. Wir bestätigen die Verfügbarkeit zuerst.",
  "wa": "Hallo Dr. Corner! Ich möchte R&B Cleopatra Marine Collagen (250 g) reservieren."
 },
 "en": {
  "kicker": "EGYPTIAN ANTI-WRINKLE CREAM",
  "label": "7 a.m.",
  "h1": "Sunscreen on, hat on, towel over your shoulder.",
  "scenes": [
   [
    "Mirror",
    "Bathroom light finds the lines around your eyes."
   ],
   [
    "Then",
    "And you think: I should have packed something for this."
   ]
  ],
  "bridge": [
   "You don't need to.",
   "It's at the pharmacy inside the resort."
  ],
  "alt": "R&B Cleopatra Marine Collagen 250 g, gold box",
  "ih": "R&B Cleopatra Marine Collagen",
  "ip": "An Egyptian anti-wrinkle cream in a 250 g gold box. Here is what the pack says it does.",
  "feats": [
   [
    "Lines, even the fine ones",
    "Helps reduce them and delay their appearance."
   ],
   [
    "Around the eyes",
    "Helps reduce dark circles."
   ],
   [
    "Dark spots",
    "Helps reduce them and delay their appearance."
   ],
   [
    "A firmer feel",
    "Helps firm the skin and support its elasticity."
   ]
  ],
  "sizeL": "ONE BIG JAR",
  "sizeN": "Enough to share or give.",
  "ingH": "Ingredients",
  "trustH": "Buy with confidence",
  "trust": [
   "Licensed pharmacy inside the resort",
   "Original product",
   "Price stated up front",
   "Exchange, no questions",
   "No taxi to Port Ghalib"
  ],
  "howH": "How to get it",
  "how": [
   "Send your request on WhatsApp.",
   "We confirm availability.",
   "Collect it at the pharmacy inside the resort."
  ],
  "faqH": "Quick answers",
  "faq": [
   [
    "Is it original?",
    "Yes. You hold the box before you pay."
   ],
   [
    "Is it pricey?",
    "The price is above, for 250 g."
   ],
   [
    "How do I use it?",
    "Ask us at the pharmacy. We show you the pack."
   ],
   [
    "What's in it?",
    "The full ingredient list is printed on the pack. We show it to you at the pharmacy."
   ],
   [
    "Can I reserve two, one as a gift?",
    "Yes. Tell us the number on WhatsApp."
   ]
  ],
  "actH": "We hold it for you.",
  "l1": "1 jar",
  "l2": "2 jars, one as a gift",
  "btn": "Reserve on WhatsApp",
  "note": "Pick-up at the pharmacy inside the resort. We confirm availability first.",
  "wa": "Hello Dr. Corner! I'd like to reserve R&B Cleopatra Marine Collagen (250 g)."
 },
 "pl": {
  "kicker": "EGIPSKI KREM PRZECIWZMARSZCZKOWY",
  "h1": "Taksówka do Port Ghalib po jeden krem? Nie musisz.",
  "sub": "Cleopatra Marine Collagen marki R&B czeka w aptece na terenie resortu.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, złote pudełko",
  "ih": "Co jest napisane na opakowaniu",
  "ip": "Nie dodajemy nic od siebie. To deklaracje producenta.",
  "feats": [
   [
    "Zmarszczki i drobne linie",
    "Pomaga je zmniejszać i opóźniać ich pojawianie się."
   ],
   [
    "Okolice oczu",
    "Pomaga zmniejszać cienie pod oczami."
   ],
   [
    "Przebarwienia",
    "Pomaga je zmniejszać i opóźniać ich pojawianie się."
   ],
   [
    "Jędrniejsza skóra",
    "Pomaga ujędrniać skórę i wspiera jej elastyczność."
   ]
  ],
  "sizeL": "ROZMIAR",
  "sizeN": "Pięć razy tyle co w słoiczku 50 g. Wystarczy dla dwóch.",
  "ingH": "Skład",
  "trustH": "Kupujesz bezpiecznie",
  "trust": [
   "Licencjonowana apteka w resorcie",
   "Oryginalny produkt",
   "Cena podana z góry",
   "Wymiana bez dyskusji",
   "Bez taksówki do Port Ghalib"
  ],
  "howH": "Jak to działa",
  "how": [
   "Wyślij zapytanie przez WhatsApp.",
   "Potwierdzamy dostępność.",
   "Odbierz w aptece w resorcie."
  ],
  "faqH": "Krótko o ważnym",
  "faq": [
   [
    "Czy jest oryginalny?",
    "Tak. Bierzesz pudełko do ręki, zanim zapłacisz."
   ],
   [
    "Drogo?",
    "Cena jest wyżej, za 250 g."
   ],
   [
    "Jak stosować?",
    "Zapytaj w aptece. Pokażemy Ci opakowanie."
   ],
   [
    "Jaki ma skład?",
    "Pełny skład jest na opakowaniu. Pokażemy Ci go w aptece."
   ],
   [
    "Czy mogę zarezerwować dwa?",
    "Tak. Napisz nam na WhatsApp, ile sztuk."
   ]
  ],
  "actH": "Odłożymy go dla Ciebie.",
  "l1": "1 sztuka",
  "l2": "2 sztuki, jedna w prezencie",
  "btn": "Zarezerwuj na WhatsApp",
  "note": "Odbiór w aptece w resorcie. Najpierw potwierdzamy dostępność.",
  "wa": "Cześć Dr. Corner! Chcę zarezerwować R&B Cleopatra Marine Collagen (250 g)."
 },
 "cs": {
  "kicker": "EGYPTSKÝ KRÉM PROTI VRÁSKÁM",
  "h1": "Suvenýr, který se opravdu použije.",
  "sub": "Zlatá krabička s Kleopatrou. Pro maminku, kamarádku i pro vás. Přímo v lékárně v resortu.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, zlatá krabička",
  "ih": "Co stojí na obalu",
  "ip": "Nic nepřidáváme. Jsou to údaje výrobce.",
  "feats": [
   [
    "Vrásky a jemné linky",
    "Pomáhá je omezovat a zpomalovat jejich projev."
   ],
   [
    "Okolí očí",
    "Pomáhá omezovat tmavé kruhy."
   ],
   [
    "Tmavé skvrny",
    "Pomáhá je omezovat a zpomalovat jejich projev."
   ],
   [
    "Pevnější pleť",
    "Pomáhá zpevňovat pokožku a podporuje její pružnost."
   ]
  ],
  "sizeL": "VELIKOST",
  "sizeN": "Pětkrát víc než v 50g kelímku. Vystačí i na rozdělení.",
  "ingH": "Složení",
  "trustH": "Nakupujte v klidu",
  "trust": [
   "Licencovaná lékárna v resortu",
   "Originální výrobek",
   "Jasná cena předem",
   "Výměna bez řečí",
   "Bez taxi do Port Ghalib"
  ],
  "howH": "Jak to funguje",
  "how": [
   "Pošlete nám zprávu na WhatsApp.",
   "Potvrdíme dostupnost.",
   "Vyzvedněte v lékárně v resortu."
  ],
  "faqH": "Stručně",
  "faq": [
   [
    "Je originální?",
    "Ano. Krabičku držíte v ruce, než zaplatíte."
   ],
   [
    "Není to drahé?",
    "Cena je výše, za 250 g."
   ],
   [
    "Jak ho používat?",
    "Zeptejte se v lékárně. Ukážeme vám obal."
   ],
   [
    "Jaké má složení?",
    "Úplné složení je na obalu. Ukážeme vám ho v lékárně."
   ],
   [
    "Mohu rezervovat víc kusů?",
    "Ano. Napište nám počet na WhatsApp."
   ]
  ],
  "actH": "Odložíme ho pro vás.",
  "l1": "1 kus",
  "l2": "2 kusy, jeden jako dárek",
  "btn": "Rezervovat přes WhatsApp",
  "note": "Vyzvednutí v lékárně v resortu. Nejdřív potvrdíme dostupnost.",
  "wa": "Dobrý den, Dr. Corner! Chci si rezervovat R&B Cleopatra Marine Collagen (250 g)."
 },
 "it": {
  "kicker": "CREMA ANTIRUGHE EGIZIANA",
  "h1": "La sera, dopo il mare. Cinque minuti tutti per te.",
  "sub": "La pelle sa ancora di sole e di sale. R&B Cleopatra Marine Collagen, in farmacia dentro il resort.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, scatola dorata",
  "ih": "Cosa c'è scritto sulla confezione",
  "ip": "Non aggiungiamo nulla. Sono le indicazioni del produttore.",
  "feats": [
   [
    "Rughe e linee sottili",
    "Aiuta a ridurle e a ritardarne la comparsa."
   ],
   [
    "Contorno occhi",
    "Aiuta a ridurre le occhiaie."
   ],
   [
    "Macchie scure",
    "Aiuta a ridurle e a ritardarne la comparsa."
   ],
   [
    "Pelle più compatta",
    "Aiuta a rassodare la pelle e sostiene la sua elasticità."
   ]
  ],
  "sizeL": "FORMATO",
  "sizeN": "Cinque volte un vasetto da 50 g. Da condividere o regalare.",
  "ingH": "Ingredienti",
  "trustH": "Acquisti con tranquillità",
  "trust": [
   "Farmacia autorizzata nel resort",
   "Prodotto originale",
   "Prezzo chiaro in anticipo",
   "Cambio senza discussioni",
   "Niente taxi per Port Ghalib"
  ],
  "howH": "Come funziona",
  "how": [
   "Scrivici su WhatsApp.",
   "Confermiamo la disponibilità.",
   "Ritira in farmacia dentro il resort."
  ],
  "faqH": "In breve",
  "faq": [
   [
    "È originale?",
    "Sì. Hai la scatola in mano prima di pagare."
   ],
   [
    "Costa troppo?",
    "Il prezzo è sopra, per 250 g."
   ],
   [
    "Come si usa?",
    "Chiedici in farmacia. Ti mostriamo la confezione."
   ],
   [
    "Quali ingredienti contiene?",
    "L'elenco completo è stampato sulla confezione. Te lo mostriamo in farmacia."
   ],
   [
    "Posso prenotarne due?",
    "Sì. Scrivici quanti ne vuoi su WhatsApp."
   ]
  ],
  "actH": "Te la teniamo da parte.",
  "l1": "1 vasetto",
  "l2": "2 vasetti, uno in regalo",
  "btn": "Prenota su WhatsApp",
  "note": "Ritiro in farmacia dentro il resort. Prima confermiamo la disponibilità.",
  "wa": "Ciao Dr. Corner! Vorrei prenotare R&B Cleopatra Marine Collagen (250 g)."
 }
},
blue: {
 "de": {
  "kicker": "ÄGYPTISCHE ANTI-FALTEN-CREME · BLAUE PACKUNG",
  "h1": "Original. Lizenziert. Und Sie halten die Packung in der Hand, bevor Sie zahlen.",
  "sub": "R&B Cleopatra Marine Collagen, 250 g, in der Apotheke direkt im Resort.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, blaue Packung",
  "ih": "Skeptisch? Gut. Lesen Sie die Packung.",
  "ip": "Das ist alles, was der Hersteller darauf angibt. Mehr behaupten wir nicht.",
  "feats": [
   "Hilft, Falten zu reduzieren und ihr Erscheinen zu verzögern.",
   "Hilft, feine Linien zu reduzieren und ihr Erscheinen zu verzögern.",
   "Hilft, dunkle Augenringe zu reduzieren und ihr Erscheinen zu verzögern.",
   "Hilft, dunkle Flecken zu reduzieren und ihr Erscheinen zu verzögern.",
   "Hilft, die Haut zu straffen und ihre Elastizität zu unterstützen."
  ],
  "sizeL": "GRÖSSE",
  "sizeN": "Ein Tiegel statt fünf kleiner (50 g).",
  "ingH": "Inhaltsstoffe",
  "trustH": "Sicher kaufen",
  "trust": [
   "Lizenzierte Apotheke im Resort",
   "Originalware",
   "Preis vorher klar ausgewiesen",
   "Umtausch ohne Diskussion",
   "Kein Taxi nach Port Ghalib"
  ],
  "howH": "So bekommen Sie sie",
  "how": [
   "Anfrage per WhatsApp senden.",
   "Wir bestätigen die Verfügbarkeit.",
   "Im Resort in der Apotheke abholen."
  ],
  "faqH": "Kurz gefragt",
  "faq": [
   [
    "Ist sie original?",
    "Ja. Sie halten die Packung in der Hand, bevor Sie zahlen."
   ],
   [
    "Zu teuer?",
    "Der Preis steht oben, für 250 g."
   ],
   [
    "Wie wende ich sie an?",
    "Fragen Sie uns in der Apotheke. Wir zeigen Ihnen die Packung."
   ],
   [
    "Welche Inhaltsstoffe?",
    "Die vollständige Liste steht auf der Packung. Wir zeigen sie Ihnen in der Apotheke."
   ],
   [
    "Blau oder Gold?",
    "Beide Packungen tragen dieselben Angaben. Fragen Sie uns in der Apotheke, wir zeigen Ihnen beide."
   ]
  ],
  "actH": "Eine Nachricht genügt.",
  "l1": "1 Tiegel",
  "l2": "2 Tiegel",
  "btn": "Auf WhatsApp reservieren",
  "note": "Abholung in der Apotheke im Resort. Wir bestätigen die Verfügbarkeit zuerst.",
  "wa": "Hallo Dr. Corner! Ich möchte R&B Cleopatra Marine Collagen (blaue Packung, 250 g) reservieren."
 },
 "en": {
  "kicker": "EGYPTIAN ANTI-WRINKLE CREAM · BLUE BOX",
  "h1": "One message. Then it's waiting for you at the pharmacy.",
  "sub": "R&B Cleopatra Marine Collagen, 250 g. No taxi, no search, no guessing.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, blue box",
  "ih": "What it says on the box",
  "ip": "Five lines of benefits, printed by the maker. We add nothing.",
  "feats": [
   "Helps reduce wrinkles and delay their appearance.",
   "Helps reduce fine lines and delay their appearance.",
   "Helps reduce dark circles under the eyes and delay their appearance.",
   "Helps reduce dark spots and delay their appearance.",
   "Helps firm the skin and support its elasticity."
  ],
  "sizeL": "THE JAR",
  "sizeN": "A big jar. Share it, or keep it.",
  "ingH": "Ingredients",
  "trustH": "Buy with confidence",
  "trust": [
   "Licensed pharmacy inside the resort",
   "Original product",
   "Price stated up front",
   "Exchange, no questions",
   "No taxi to Port Ghalib"
  ],
  "howH": "How to get it",
  "how": [
   "Send your request on WhatsApp.",
   "We confirm availability.",
   "Collect it at the pharmacy inside the resort."
  ],
  "faqH": "Quick answers",
  "faq": [
   [
    "Is it original?",
    "Yes. You hold the box before you pay."
   ],
   [
    "Is it pricey?",
    "The price is above, for 250 g."
   ],
   [
    "How do I use it?",
    "Ask us at the pharmacy. We show you the pack."
   ],
   [
    "What's in it?",
    "The full ingredient list is printed on the pack. We show it to you at the pharmacy."
   ],
   [
    "Blue box or gold box?",
    "Both boxes print the same benefits. Ask us at the pharmacy and we show you both."
   ]
  ],
  "actH": "Send one message.",
  "l1": "1 jar",
  "l2": "2 jars",
  "btn": "Reserve on WhatsApp",
  "note": "Pick-up at the pharmacy inside the resort. We confirm availability first.",
  "wa": "Hello Dr. Corner! I'd like to reserve R&B Cleopatra Marine Collagen (blue box, 250 g)."
 },
 "pl": {
  "kicker": "EGIPSKI KREM PRZECIWZMARSZCZKOWY · NIEBIESKIE PUDEŁKO",
  "h1": "Prezent z Egiptu, który naprawdę się przyda.",
  "sub": "Niebieskie pudełko z Kleopatrą. Dla mamy, siostry, przyjaciółki albo dla Ciebie. W aptece w resorcie.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, niebieskie pudełko",
  "ih": "Co producent napisał na pudełku",
  "ip": "Pięć deklaracji. Nic ponad to.",
  "feats": [
   "Pomaga zmniejszać zmarszczki i opóźniać ich pojawianie się.",
   "Pomaga zmniejszać drobne linie i opóźniać ich pojawianie się.",
   "Pomaga zmniejszać cienie pod oczami i opóźniać ich pojawianie się.",
   "Pomaga zmniejszać przebarwienia i opóźniać ich pojawianie się.",
   "Pomaga ujędrniać skórę i wspiera jej elastyczność."
  ],
  "sizeL": "ROZMIAR",
  "sizeN": "Duży słoik. Można się podzielić albo podarować drugi.",
  "ingH": "Skład",
  "trustH": "Kupujesz bezpiecznie",
  "trust": [
   "Licencjonowana apteka w resorcie",
   "Oryginalny produkt",
   "Cena podana z góry",
   "Wymiana bez dyskusji",
   "Bez taksówki do Port Ghalib"
  ],
  "howH": "Jak to działa",
  "how": [
   "Wyślij zapytanie przez WhatsApp.",
   "Potwierdzamy dostępność.",
   "Odbierz w aptece w resorcie."
  ],
  "faqH": "Krótko o ważnym",
  "faq": [
   [
    "Czy jest oryginalny?",
    "Tak. Bierzesz pudełko do ręki, zanim zapłacisz."
   ],
   [
    "Drogo?",
    "Cena jest wyżej, za 250 g."
   ],
   [
    "Jak stosować?",
    "Zapytaj w aptece. Pokażemy Ci opakowanie."
   ],
   [
    "Jaki ma skład?",
    "Pełny skład jest na opakowaniu. Pokażemy Ci go w aptece."
   ],
   [
    "Niebieskie czy złote pudełko?",
    "Na obu pudełkach są te same deklaracje. Zapytaj w aptece, pokażemy Ci oba."
   ]
  ],
  "actH": "Jeden dla siebie, jeden w prezencie?",
  "l1": "1 sztuka",
  "l2": "2 sztuki",
  "btn": "Zarezerwuj na WhatsApp",
  "note": "Odbiór w aptece w resorcie. Najpierw potwierdzamy dostępność.",
  "wa": "Cześć Dr. Corner! Chcę zarezerwować R&B Cleopatra Marine Collagen (niebieskie pudełko, 250 g)."
 },
 "cs": {
  "kicker": "EGYPTSKÝ KRÉM PROTI VRÁSKÁM · MODRÁ KRABIČKA",
  "h1": "Půl dne v taxíku do Port Ghalib kvůli jednomu krému? Nemusíte.",
  "sub": "Modrá krabička s Kleopatrou, 250 g, čeká v lékárně přímo v resortu.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, modrá krabička",
  "ih": "Co výrobce napsal na krabičku",
  "ip": "Pět tvrzení. Nic navíc.",
  "feats": [
   "Pomáhá omezovat vrásky a zpomalovat jejich projev.",
   "Pomáhá omezovat jemné linky a zpomalovat jejich projev.",
   "Pomáhá omezovat tmavé kruhy pod očima a zpomalovat jejich projev.",
   "Pomáhá omezovat tmavé skvrny a zpomalovat jejich projev.",
   "Pomáhá zpevňovat pokožku a podporuje její pružnost."
  ],
  "sizeL": "VELIKOST",
  "sizeN": "Velký kelímek. Vystačí na dva.",
  "ingH": "Složení",
  "trustH": "Nakupujte v klidu",
  "trust": [
   "Licencovaná lékárna v resortu",
   "Originální výrobek",
   "Jasná cena předem",
   "Výměna bez řečí",
   "Bez taxi do Port Ghalib"
  ],
  "howH": "Jak to funguje",
  "how": [
   "Pošlete nám zprávu na WhatsApp.",
   "Potvrdíme dostupnost.",
   "Vyzvedněte v lékárně v resortu."
  ],
  "faqH": "Stručně",
  "faq": [
   [
    "Je originální?",
    "Ano. Krabičku držíte v ruce, než zaplatíte."
   ],
   [
    "Není to drahé?",
    "Cena je výše, za 250 g."
   ],
   [
    "Jak ho používat?",
    "Zeptejte se v lékárně. Ukážeme vám obal."
   ],
   [
    "Jaké má složení?",
    "Úplné složení je na obalu. Ukážeme vám ho v lékárně."
   ],
   [
    "Modrá nebo zlatá krabička?",
    "Na obou krabičkách jsou stejná tvrzení. Zeptejte se v lékárně, ukážeme vám obě."
   ]
  ],
  "actH": "Napište a my ho odložíme.",
  "l1": "1 kus",
  "l2": "2 kusy",
  "btn": "Rezervovat přes WhatsApp",
  "note": "Vyzvednutí v lékárně v resortu. Nejdřív potvrdíme dostupnost.",
  "wa": "Dobrý den, Dr. Corner! Chci si rezervovat R&B Cleopatra Marine Collagen (modrá krabička, 250 g)."
 },
 "it": {
  "kicker": "CREMA ANTIRUGHE EGIZIANA · SCATOLA BLU",
  "h1": "250 grammi. Cinque indicazioni. Una scatola blu come il mare.",
  "sub": "R&B Cleopatra Marine Collagen, in farmacia dentro il resort.",
  "alt": "R&B Cleopatra Marine Collagen 250 g, scatola blu",
  "ih": "Cosa dichiara il produttore",
  "ip": "Leggi la scatola: queste sono le indicazioni, non aggiungiamo altro.",
  "feats": [
   "Aiuta a ridurre le rughe e a ritardarne la comparsa.",
   "Aiuta a ridurre le linee sottili e a ritardarne la comparsa.",
   "Aiuta a ridurre le occhiaie e a ritardarne la comparsa.",
   "Aiuta a ridurre le macchie scure e a ritardarne la comparsa.",
   "Aiuta a rassodare la pelle e sostiene la sua elasticità."
  ],
  "sizeL": "FORMATO",
  "sizeN": "Un vasetto grande, per due.",
  "ingH": "Ingredienti",
  "trustH": "Acquisti con tranquillità",
  "trust": [
   "Farmacia autorizzata nel resort",
   "Prodotto originale",
   "Prezzo chiaro in anticipo",
   "Cambio senza discussioni",
   "Niente taxi per Port Ghalib"
  ],
  "howH": "Come funziona",
  "how": [
   "Scrivici su WhatsApp.",
   "Confermiamo la disponibilità.",
   "Ritira in farmacia dentro il resort."
  ],
  "faqH": "In breve",
  "faq": [
   [
    "È originale?",
    "Sì. Hai la scatola in mano prima di pagare."
   ],
   [
    "Costa troppo?",
    "Il prezzo è sopra, per 250 g."
   ],
   [
    "Come si usa?",
    "Chiedici in farmacia. Ti mostriamo la confezione."
   ],
   [
    "Quali ingredienti contiene?",
    "L'elenco completo è stampato sulla confezione. Te lo mostriamo in farmacia."
   ],
   [
    "Scatola blu o dorata?",
    "Le due scatole riportano le stesse indicazioni. Chiedici in farmacia, ti mostriamo entrambe."
   ]
  ],
  "actH": "Scrivici, ci pensiamo noi.",
  "l1": "1 vasetto",
  "l2": "2 vasetti",
  "btn": "Prenota su WhatsApp",
  "note": "Ritiro in farmacia dentro il resort. Prima confermiamo la disponibilità.",
  "wa": "Ciao Dr. Corner! Vorrei prenotare R&B Cleopatra Marine Collagen (scatola blu, 250 g)."
 }
}
};
