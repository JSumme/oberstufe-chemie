/* =====================================================================
   GSIS Chemie-Abitur-Kompass – gemeinsame Daten und Funktionen
   Wird von index.html, kompetenzen.html und iqb-klausuren.html geladen.
   ===================================================================== */

// Tailwind-Konfiguration (Farben laut GSIS Brand Manual)
if (window.tailwind) {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    gsis: {
                        green: '#008444', /* Primärfarbe */
                        dark: '#153822',  /* Dunkelgrün */
                        gold: '#B9942E',  /* Gold/Ocker */
                        sage: '#84BBA3',  /* Salbeigrün */
                        ice: '#DFEBE6'    /* Hellmint */
                    }
                },
                fontFamily: {
                    sans: ['"Myriad Pro"', 'Corbel', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
                }
            }
        }
    };
}

// =====================================================================
// DATEN: 18 Unterthemen mit 91 Lernzielen (GSIS Schulcurriculum Sek. 2)
// =====================================================================
const curriculumTopics = [
    // 11.1 – Naturstoffe
    {
        id: 'proteine', semester: '11.1', category: 'Naturstoffe',
        title: 'Aminosäuren und Proteine',
        focus: 'Carboxyl-, Amino- und Peptidgruppe sowie inter- und intramolekulare Wechselwirkungen.',
        goals: [
            'Ich kann die Molekülstruktur von Aminosäuren (L- und D-Form) sowie Proteinen beschreiben und die charakteristischen funktionellen Gruppen kennzeichnen.',
            'Ich kann die Primär-, Sekundär-, Tertiär- und Quartärstruktur von Proteinen unter Berücksichtigung der auftretenden Bindungen und Wechselwirkungen erklären.',
            'Ich kann die Bildung von Dipeptiden und Polypeptiden aus Aminosäuren in Formelschreibweise darstellen und der Kondensationsreaktion zuordnen.',
            'Ich kann die biologische Funktion von Proteinen am Beispiel der Enzymwirkung im Stoffwechsel mithilfe des Schlüssel-Schloss-Prinzips erläutern.',
            'Ich kann auf Basis der Naturstoffklassen Regeln für eine gesunde, ausgewogene Ernährung (z. B. mithilfe der Ernährungspyramide) ableiten.',
            'Ich kann den experimentellen Nachweis von Proteinen mithilfe der Biuretreaktion durchführen und fachgerecht auswerten.'
        ]
    },
    {
        id: 'kohlenhydrate', semester: '11.1', category: 'Naturstoffe',
        title: 'Kohlenhydrate',
        focus: 'Hydroxy- und Carbonylgruppe, Ringbildung (Haworth), Di- und Polysaccharide sowie Nachweisreaktionen.',
        goals: [
            'Ich kann Kohlenhydrate systematisch den Mono-, Di- und Polysacchariden zuordnen (Glucose, Fructose, Maltose, Saccharose, Amylose, Amylopektin, Cellulose).',
            'Ich kann die Bildung der anomeren Ringformen (Haworth-Projektion) von alpha-D-Glucose und beta-D-Glucose aus der offenkettigen Fischer-Projektion mit Strukturformeln beschreiben.',
            'Ich kann die Verknüpfung von Monosacchariden zu Di- und Polysacchariden in der Haworth-Projektion darstellen und die Kondensationsreaktion erkennen.',
            'Ich kann die reduzierende Wirkung von Glucose, Maltose und Saccharose experimentell (Fehling- bzw. Benedict-Probe) untersuchen und auf Teilchenebene erklären.',
            'Ich kann den spezifischen enzymatischen Nachweis von Glucose mithilfe von Teststäbchen (GOD-Test) benennen und begründen.',
            'Ich kann den Stärkenachweis mit Iod-Kaliumiodid-Lösung experimentell durchführen und die Beobachtung deuten.',
            'Ich kann die ernährungsphysiologische Bedeutung verschiedener Kohlenhydrate für eine ausgewogene Ernährung begründet einordnen.'
        ]
    },
    {
        id: 'fette', semester: '11.1', category: 'Naturstoffe',
        title: 'Fette und Tenside',
        focus: 'Hydroxy-, Carboxy- und Estergruppe, gesättigte/ungesättigte Fettsäuren, Verseifung und Micellbildung.',
        goals: [
            'Ich kann Fette anhand ihrer Molekülstruktur den Estern zuordnen und den Aufbau aus Glycerin und Fettsäuren beschreiben.',
            'Ich kann die Bausteine der Fettmoleküle den Stoffgruppen Polyalkohol und Carbonsäure zuordnen sowie Mehrfachbindungen kennzeichnen.',
            'Ich kann am Beispiel gesättigter und ungesättigter Fettsäuren den Zusammenhang zwischen Molekülstruktur (cis-Doppelbindungen) und Schmelzbereich erklären.',
            'Ich kann ungesättigte Fettsäuren mithilfe der Bromwasserprobe experimentell nachweisen und die Entfärbung durch Addition deuten.',
            'Ich kann die biologische Funktion von Lipiden (Energiespeicher, Phospholipide in Biomembranen) erläutern.',
            'Ich kann die Bedeutung von Fetten im Rahmen einer gesunden und ausgewogenen Ernährung sachgerecht bewerten.',
            'Ich kann die basenkatalysierte Fettspaltung (Verseifung) mit Reaktionsgleichungen darstellen und ihre technische Bedeutung erläutern.',
            'Ich kann Säurerest-Ionen von Fettsäuren als Tensid-Anionen beschreiben und ihre Wirkung beim Waschvorgang sowie in Emulsionen erklären.',
            'Ich kann den amphiphilen Bau von Tensiden (hydrophiler Kopf, lipophiler Schwanz), die Herabsetzung der Oberflächenspannung und die Micellbildung erläutern.'
        ]
    },
    // 11.1 – Organik
    {
        id: 'reaktionsmechanismen', semester: '11.1', category: 'Organik',
        title: 'Organische Reaktionsmechanismen',
        focus: 'Radikalische Substitution (SR), elektrophile Addition (AE), Eliminierung und Struktur-Eigenschafts-Beziehungen.',
        goals: [
            'Ich kann den Zusammenhang zwischen Molekülstruktur, intermolekularen Wechselwirkungen und Stoffeigenschaften für Alkanale, Alkansäuren und Ester erklären.',
            'Ich kann aus experimentellen Beobachtungen bei der Reaktion flüssiger Alkane und Alkene mit Brom auf unterschiedliche Reaktionsverläufe schließen.',
            'Ich kann die organischen Reaktionstypen Substitution, Addition und Eliminierung kriteriengeleitet miteinander vergleichen.',
            'Ich kann die Reaktionsmechanismen der radikalischen Substitution (Alkane mit Brom) und der elektrophilen Addition (Alkene mit Brom) schrittweise beschreiben.',
            'Ich kann Reaktionsmechanismen mit Elektronenverschiebungspfeilen und Strukturformeln unter sicherer Verwendung der Fachsprache veranschaulichen.',
            'Ich kann modellhafte Darstellungen und Animationen nutzen, um Zwischenstufen (Radikale, Bromonium-Ion) präzise zu erläutern.'
        ]
    },
    {
        id: 'kunststoffe', semester: '11.1', category: 'Organik',
        title: 'Kunststoffe und Recycling',
        focus: 'Radikalische Polymerisation, Polykondensation, Werkstoffeigenschaften und Verwertungswege.',
        goals: [
            'Ich kann mechanistische Betrachtungen auf die Synthese von Makromolekülen am Beispiel der radikalischen Polymerisation übertragen.',
            'Ich kann die Herstellung und Verwendung von Kunststoffen am Beispiel der radikalischen Polymerisation und der Polykondensation (Polyester) erläutern.',
            'Ich kann die Eigenschaften von Monomeren und Polymeren am Beispiel von Ethen und Polyethylen auf Teilchenebene vergleichen.',
            'Ich kann Vor- und Nachteile von Kunststoffen diskutieren sowie Verwertungswege (werkstoffliches, rohstoffliches Recycling, energetische Verwertung) bewerten.',
            'Ich kann die gesellschaftliche und ökologische Bedeutung moderner Kunststoffe unter dem Leitbild der Nachhaltigkeit reflektiert beurteilen.'
        ]
    },
    // 11.2 – Gleichgewichtsreaktionen
    {
        id: 'reaktionsgeschwindigkeit', semester: '11.2', category: 'Gleichgewichtsreaktionen',
        title: 'Reaktionsgeschwindigkeit',
        focus: 'Experimentelle Bestimmung, Konzentrations-Zeit-Diagramme, Temperaturabhängigkeit und Stoßtheorie.',
        goals: [
            'Ich kann geeignete Experimente zur Bestimmung der Reaktionsgeschwindigkeit unter Berücksichtigung der Variablenkontrolle planen.',
            'Ich kann Experimente zur Messung von Reaktionsgeschwindigkeiten durchführen und Messdaten digital erfassen.',
            'Ich kann Konzentrations-Zeit- und Volumen-Zeit-Diagramme zur Ermittlung von Durchschnitts- und Momentangeschwindigkeiten auswerten.',
            'Ich kann Reaktionsgeschwindigkeiten aus vorliegenden Messdaten oder Tangentensteigungen in Diagrammen berechnen.',
            'Ich kann die Abhängigkeit der Reaktionsgeschwindigkeit von Temperatur, Konzentration und Zerteilungsgrad fachsprachlich erklären.',
            'Ich kann den Einfluss der Reaktionsbedingungen auf die Reaktionsgeschwindigkeit mithilfe der Stoßtheorie und Aktivierungsenergie auf Teilchenebene deuten.'
        ]
    },
    {
        id: 'katalyse', semester: '11.2', category: 'Gleichgewichtsreaktionen',
        title: 'Katalyse',
        focus: 'Wirkungsweise von Katalysatoren, Energiediagramme und nachhaltige technische Verfahren (SCR).',
        goals: [
            'Ich kann die Eigenschaften von Katalysatoren und ihre Wirkungsweise (Herabsetzung der Aktivierungsenergie über Zwischenstufen) untersuchen und beschreiben.',
            'Ich kann Energiediagramme einer katalysierten und einer unkatalysierten Reaktion vergleichen und die unveränderte Reaktionsenthalpie begründen.',
            'Ich kann technische Katalyseverfahren (z. B. SCR-Abgasreinigung oder Biokatalyse durch Enzyme) hinsichtlich ihrer Nachhaltigkeit bewerten.'
        ]
    },
    {
        id: 'chemisches-gleichgewicht', semester: '11.2', category: 'Gleichgewichtsreaktionen',
        title: 'Chemisches Gleichgewicht',
        focus: 'Umkehrbarkeit chemischer Reaktionen, dynamisches Gleichgewicht, Estergleichgewicht und Ammoniaksynthese.',
        goals: [
            'Ich kann die Umkehrbarkeit chemischer Reaktionen als grundlegende Voraussetzung für die Einstellung eines Gleichgewichts benennen.',
            'Ich kann am Beispiel des Estergleichgewichts den makroskopisch statischen Zustand vom dynamischen Gleichgewicht auf Teilchenebene (v_hin = v_rück) abgrenzen.',
            'Ich kann an den Beispielen Estergleichgewicht und Ammoniaksynthese die Bedingungen für die Einstellung eines dynamischen Gleichgewichts erklären.'
        ]
    },
    {
        id: 'mwg-le-chatelier', semester: '11.2', category: 'Gleichgewichtsreaktionen',
        title: 'Massenwirkungsgesetz und Prinzip von Le Chatelier',
        focus: 'Gleichgewichtskonstante Kc, Prinzip des kleinsten Zwanges und großtechnisches Haber-Bosch-Verfahren.',
        goals: [
            'Ich kann das Massenwirkungsgesetz (MWG) für homogene chemische Gleichgewichte korrekt aufstellen.',
            'Ich kann mithilfe des Massenwirkungsgesetzes Gleichgewichtskonstanten Kc oder Gleichgewichtskonzentrationen berechnen.',
            'Ich kann den Zahlenwert der Gleichgewichtskonstante Kc hinsichtlich der Gleichgewichtslage und der Produktausbeute beurteilen.',
            'Ich kann das Prinzip von Le Chatelier (Prinzip des kleinsten Zwanges) für Änderungen von Konzentration, Druck und Temperatur erläutern.',
            'Ich kann das Prinzip von Le Chatelier auf verschiedene Gleichgewichtsreaktionen anwenden und Konzentrations-Zeit-Verläufe vorhersagen.',
            'Ich kann die Wahl der Reaktionsbedingungen (Druck, Temperatur, Katalysator) beim Haber-Bosch-Verfahren unter ökonomischen und kinetischen Aspekten begründen.'
        ]
    },
    // 11.2 – Protonenübergänge
    {
        id: 'broensted', semester: '11.2', category: 'Protonenübergänge',
        title: 'Säure-Base-Konzept nach Brönsted',
        focus: 'Protonendonatoren und -akzeptoren, korrespondierende Säure-Base-Paare, Protolyse und Ampholyte.',
        goals: [
            'Ich kann Säuren als Protonendonatoren und Basen als Protonenakzeptoren nach Brönsted definieren sowie korrespondierende Säure-Base-Paare zuordnen.',
            'Ich kann Säure-Base-Reaktionen als Protolyse-Gleichgewichte durch Teilchengleichungen beschreiben.',
            'Ich kann Ampholyte definieren und ihre Reaktion sowohl als Brönsted-Säure als auch als Brönsted-Base am Beispiel von Wasser oder Hydrogencarbonat-Ionen erläutern.'
        ]
    },
    {
        id: 'ph-starke-saeuren', semester: '11.2', category: 'Protonenübergänge',
        title: 'pH-Wert starker Säuren und Basen',
        focus: 'Experimentelle pH-Wert-Bestimmung, pH-Skala und Berechnung bei vollständiger Protolyse.',
        goals: [
            'Ich kann pH-Wert-Messungen in Schülerexperimenten durchführen und wässrige Lösungen anhand der pH-Skala als sauer, neutral oder alkalisch einordnen.',
            'Ich kann den pH-Wert als negativen dekadischen Logarithmus der Oxonium-Ionen-Konzentration definieren und für starke Säuren und Basen berechnen.'
        ]
    },
    {
        id: 'saeure-base-konstanten', semester: '11.2', category: 'Protonenübergänge',
        title: 'Säure-Base-Konstanten und schwache Säuren',
        focus: 'Ks/Kb-Werte, pKs/pKb-Werte, Säurestärke und pH-Wert-Berechnung unvollständiger Protolysen.',
        goals: [
            'Ich kann Protolysen schwacher Säuren und Basen als chemische Gleichgewichte mit Reaktionsgleichungen formulieren.',
            'Ich kann aus der Protolysegleichung die Säure- bzw. Basenkonstante (Ks, Kb) sowie den pKs- und pKb-Wert ableiten.',
            'Ich kann pKs- und pKb-Werte hinsichtlich der Säure- und Basenstärke sowie des Zusammenhangs korrespondierender Paare (pKs + pKb = 14) interpretieren.',
            'Ich kann den pH-Wert einer schwachen einprotonigen Säure mithilfe des Massenwirkungsgesetzes berechnen.'
        ]
    },
    {
        id: 'titration', semester: '11.2', category: 'Protonenübergänge',
        title: 'Säure-Base-Titration',
        focus: 'Maßanalyse, Indikatorauswahl, Äquivalenzpunkt, Titrationskurven und Pufferwirkung.',
        goals: [
            'Ich kann eine Säure-Base-Titration (z. B. Salzsäure oder Essigsäure mit Natronlauge) experimentell durchführen und die Stoffmengenkonzentration der Probelösung berechnen.',
            'Ich kann die Funktionsweise eines Säure-Base-Indikators beschreiben und einen geeigneten Indikator für den jeweiligen Äquivalenzpunkt begründet auswählen.',
            'Ich kann den charakteristischen Verlauf von Titrationskurven starker und schwacher Säuren (inklusive Pufferbereich und Halbäquivalenzpunkt) erklären.'
        ]
    },
    // 12.1 – Elektronenübergänge
    {
        id: 'redox-grundlagen', semester: '12.1', category: 'Elektronenübergänge',
        title: 'Redoxreaktionen als Elektronenübergang',
        focus: 'Donator-Akzeptor-Prinzip, Oxidationszahlen, Teilgleichungen und Analogie zu Säure-Base-Reaktionen.',
        goals: [
            'Ich kann Redoxreaktionen in wässriger Lösung als Elektronenübergänge nach dem Donator-Akzeptor-Konzept erläutern.',
            'Ich kann Oxidationszahlen als Modell zur Beschreibung von Elektronenübergängen in anorganischen und organischen Verbindungen sicher bestimmen.',
            'Ich kann Oxidations- und Reduktionsteilgleichungen sowie Gesamtredoxgleichungen für korrespondierende Redoxpaare aufstellen.',
            'Ich kann am Beispiel der Reaktion von Permanganat-Ionen mit Eisen(II)-Ionen die vielfältigen Oxidationsstufen von Nebengruppenelementen erläutern.',
            'Ich kann die strukturelle Analogie zwischen Redoxreaktionen (Elektronenübergang) und Säure-Base-Reaktionen (Protonenübergang) an Beispielen erklären.'
        ]
    },
    {
        id: 'spannungsreihe', semester: '12.1', category: 'Elektronenübergänge',
        title: 'Elektrochemische Spannungsreihe',
        focus: 'Redoxreihe der Metalle, Reduktions- und Oxidationsvermögen sowie Vorhersage freiwilliger Redoxreaktionen.',
        goals: [
            'Ich kann die Redoxreihe der Metalle anhand von Fällungs- bzw. Verdrängungsexperimenten exemplarisch herleiten.',
            'Ich kann mithilfe der elektrochemischen Spannungsreihe die Richtung freiwillig ablaufender Redoxreaktionen vorhersagen und die Reaktionsgleichungen formulieren.'
        ]
    },
    {
        id: 'galvanische-zellen', semester: '12.1', category: 'Elektronenübergänge',
        title: 'Galvanische Zellen, Batterien und Brennstoffzellen',
        focus: 'Daniell-Element, Standardelektrodenpotenzial, Zellspannung, Akkumulatoren und Nachhaltigkeit.',
        goals: [
            'Ich kann den Aufbau einer galvanischen Zelle (Anode, Kathode, Diaphragma/Salzbrücke, Elektrolyt) beschreiben und die Funktion der Bauteile erklären.',
            'Ich kann die Anode als Ort der Oxidation (Minuspol) und die Kathode als Ort der Reduktion (Pluspol) eindeutig definieren.',
            'Ich kann das Daniell-Element im Modellversuch untersuchen und die ablaufenden Elektrodenprozesse auf Teilchenebene erklären.',
            'Ich kann die Entstehung eines elektrochemischen Potenzials an der Phasengrenze sowie die Standardbedingungen (Standard-Wasserstoff-Halbzelle) erläutern.',
            'Ich kann den Zusammenhang zwischen elektrochemischer Spannungsreihe, Standardelektrodenpotenzialen und der Triebkraft einer Redoxreaktion erklären.',
            'Ich kann Potenzialdifferenzen (Zellspannungen U0) unter Standardbedingungen aus tabellierten Standardpotenzialen berechnen.',
            'Ich kann Aufbau und Wirkungsweise einer herkömmlichen Primärzelle (z. B. Alkali-Mangan-Batterie) mit Reaktionsgleichungen erläutern.',
            'Ich kann Aufbau und Funktionsweise von Batterien und Wasserstoff-Brennstoffzellen kriteriengeleitet miteinander vergleichen.',
            'Ich kann die Lade- und Entladevorgänge wiederaufladbarer galvanischer Zellen am Beispiel des Bleiakkumulators darstellen.',
            'Ich kann mögliche Umweltbelastungen durch Rohstoffabbau und Entsorgung von Batterien und Akkumulatoren fachlich diskutieren.',
            'Ich kann aktuelle Entwicklungen bei elektrochemischen Energiespeichern (z. B. Lithium-Ionen-Systeme) unter dem Aspekt der Nachhaltigkeit bewerten.'
        ]
    },
    {
        id: 'elektrolyse', semester: '12.1', category: 'Elektronenübergänge',
        title: 'Elektrolyse und Faraday-Gesetze',
        focus: 'Erzwungene Redoxreaktionen, Zersetzungsspannung, Vergleich zur galvanischen Zelle und quantitative Berechnungen.',
        goals: [
            'Ich kann eine Elektrolyse als erzwungene Redoxreaktion unter Anwendung des Donator-Akzeptor-Konzeptes erläutern.',
            'Ich kann die Reaktionsgleichungen für die an Anode und Kathode ablaufenden Elektrodenreaktionen formulieren.',
            'Ich kann eine Elektrolyse im Schülerexperiment planen, sicherheitsgerecht durchführen und fachtypisch protokollieren.',
            'Ich kann die Elektrolysezelle und die galvanische Zelle hinsichtlich Energieumwandlung, Polung und Elektrodenprozessen vergleichen.',
            'Ich kann den quantitativen Zusammenhang zwischen abgeschiedener Stoffmenge und geflossener elektrischer Ladung beschreiben.',
            'Ich kann die Faraday-Gesetze zur Berechnung von Stoffmenge, Masse, Gasvolumen, Stromstärke oder Elektrolysedauer anwenden.'
        ]
    },
    {
        id: 'korrosion', semester: '12.1', category: 'Elektronenübergänge',
        title: 'Korrosion und Korrosionsschutz',
        focus: 'Säure- und Sauerstoffkorrosion, Lokalelemente, aktiver/passiver Korrosionsschutz und wirtschaftliche Relevanz.',
        goals: [
            'Ich kann die Korrosion unedler Metalle als unerwünschten elektrochemischen Prozess beschreiben.',
            'Ich kann die elektrochemischen Vorgänge bei der Säure- und Sauerstoffkorrosion sowie bei der Bildung von Lokalelementen mit Teilgleichungen erläutern.',
            'Ich kann Verfahren des aktiven und passiven Korrosionsschutzes (z. B. Opferanode, Verzinken, Überzüge) auf Teilchenebene erklären.',
            'Ich kann die wirtschaftliche und sicherheitstechnische Bedeutung des Korrosionsschutzes (z. B. bei Brücken und Wolkenkratzern in Hongkong) diskutieren.'
        ]
    }
];

// =====================================================================
// DATEN: IQB-Übungsklausuren mit Zuordnung zu den Unterthemen
// url:         PDF im IQB-Aufgabenpool (Aufgabe, Material und Erwartungshorizont)
// notExpected: Was NICHT von den Schülerinnen und Schülern erwartet wird
//              (leer = Aufgabe deckt sich vollständig mit dem Lernzielkatalog)
// badge:       optionaler Warnhinweis, z. B. zum Anforderungsniveau
// =====================================================================
const IQB_PDF = 'https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_CHEMIE/';
const IQB_BEISPIEL = 'https://www.iqb.hu-berlin.de/media/exercise_files/Beispielaufgaben_-_Chemie/';

const examHints = [
    // ---------- Naturstoffe ----------
    {
        id: 'iqb-antikoerper',
        title: 'Antikörpertherapie',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNNFmg1_Aufgabe.pdf',
        relatedTopicIds: ['proteine'],
        focus: 'Vier Strukturebenen von Proteinen an einem Modell analysieren, Dipeptidbildung als Kondensation formulieren, Wechselwirkungen zwischen Aminosäureresten beschreiben.',
        hint: 'Teilaufgabe 2 entspricht genau eurem Lernziel zur Peptidbindung. In Teilaufgabe 4 geht es um Denaturierung: Überlegt, welche Wechselwirkungen durch Temperatur bzw. pH-Wert gestört werden.',
        notExpected: [
            'Biologisches Fachwissen zu Immunsystem und Antikörpern – alles Nötige steht im Material.'
        ]
    },
    {
        id: 'iqb-suesser-genuss',
        title: 'Süßer Genuss ohne Reue?',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNNFmg2_Aufgabe.pdf',
        relatedTopicIds: ['kohlenhydrate', 'reaktionsgeschwindigkeit'],
        focus: 'Glycosidische Bindungen, Hydrolyse von Saccharose mit Strukturformeln, Nachweis reduzierender Zucker (Benedict-Probe) und mittlere Reaktionsgeschwindigkeit aus einem Diagramm.',
        hint: 'Teilaufgabe 2: Saccharose wirkt nicht reduzierend – erst nach der Hydrolyse fällt die Benedict- bzw. Fehling-Probe positiv aus. Teilaufgabe 3: Die mittlere Geschwindigkeit ist die Steigung der Sekante über die ersten 30 Minuten.',
        notExpected: [
            'Der Aufbau des Kupfer-Komplexes im Benedict-Reagenz (Komplexchemie).',
            'Medizinisches Wissen zu Diabetes – die Bewertung in Teilaufgabe 4 stützt sich nur auf das Material.'
        ]
    },
    {
        id: 'iqb-parfueme',
        title: 'Die Chemie der Parfüme',
        source: 'IQB 2025',
        url: IQB_PDF + '2025GNOKmg2_Aufgabe.pdf',
        relatedTopicIds: ['reaktionsmechanismen', 'fette', 'kohlenhydrate'],
        focus: 'Sehr gut machbare Aufgabe zu Estersynthese, Löslichkeit, Wasserstoffbrücken, Nachweisreaktionen (Bromwasser, Fehling-Probe) und Nachhaltigkeitsbewertungen.',
        hint: 'Die Verknüpfung zwischen Molekülbau und Flüchtigkeit (Verdunstung) muss sauber über die zwischenmolekularen Wechselwirkungen begründet werden.',
        notExpected: []
    },
    // ---------- Organik ----------
    {
        id: 'iqb-halogenierte-kw',
        title: 'Halogenierte Kohlenwasserstoffe – nicht nur in Kühlschränken!',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNOKmg4_Aufgabe.pdf',
        relatedTopicIds: ['reaktionsmechanismen'],
        focus: 'Radikalische Substitution am Beispiel Brommethan: Mechanismus mit Strukturformeln, Benennung der Einzelschritte, Siedetemperaturen über zwischenmolekulare Wechselwirkungen.',
        hint: 'Teilaufgabe 3 läuft genau wie Alkan + Brom aus dem Unterricht: Startreaktion, Kettenfortpflanzung, Kettenabbruch. Das Nebenprodukt Ethan entsteht in einem Abbruchschritt.',
        notExpected: []
    },
    {
        id: 'iqb-gelee-royale',
        title: 'Gelée royale – Nur Futter für die Bienenköniginnen?',
        source: 'IQB 2025',
        url: IQB_PDF + '2025GNOKmg6_Aufgabe.pdf',
        relatedTopicIds: ['reaktionsmechanismen', 'fette', 'redox-grundlagen'],
        focus: 'Funktionelle Gruppen und Wasserlöslichkeit, Bromwasserprobe, elektrophile Addition als Mechanismus, Redoxreaktionen mit Oxidationszahlen.',
        hint: 'Die Entfärbung von Bromwasser zeigt eine C=C-Doppelbindung an. Der Mechanismus in Teilaufgabe 3 ist die elektrophile Addition über das Bromonium-Ion – wie bei Alken + Brom im Unterricht.',
        notExpected: [
            'Wissen über Bienen oder Ernährungsphysiologie – die Diskussion in Teilaufgabe 4 stützt sich nur auf die Materialien.'
        ]
    },
    {
        id: 'iqb-gummistiefel',
        title: 'Gummistiefel – heute wieder modern',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNOKmg1_Aufgabe.pdf',
        relatedTopicIds: ['reaktionsmechanismen', 'kunststoffe'],
        focus: 'Elektrophile Addition von Chlorwasserstoff an Ethin, Kunststoffklassen, Vernetzung (Vulkanisation) und Weichmacher auf Teilchenebene.',
        hint: 'Teilaufgabe 1 überträgt die elektrophile Addition auf eine Dreifachbindung und HCl statt Brom – das Prinzip (elektrophiler Angriff, Zwischenstufe, nucleophiler Angriff) bleibt gleich.',
        notExpected: [
            'Die Einteilung in Thermoplaste, Duroplaste und Elastomere steht nicht in eurem Lernzielkatalog – kurz nachschlagen bzw. im Erwartungshorizont ansehen.',
            'Der aromatische Ring im Weichmacher-Molekül (DOTP) spielt für die Lösung keine Rolle.'
        ]
    },
    {
        id: 'iqb-fischernetze',
        title: 'Fischernetze',
        source: 'IQB 2025',
        url: IQB_PDF + '2025ENOKmg5_Aufgabe.pdf',
        relatedTopicIds: ['kunststoffe', 'reaktionsmechanismen', 'proteine'],
        focus: 'Sehr gute Übung für funktionelle Gruppen, Polykondensation (Polyamide/Polyester), Struktur-Eigenschafts-Beziehungen (Wasserstoffbrücken, Wasserlöslichkeit) und ökologische Bewertungen.',
        hint: 'Der Mechanismus in Teilaufgabe 1 lässt sich direkt aus der vorgegebenen Abbildung 2 ablesen.',
        notExpected: [
            'Die nucleophile Substitution als auswendig gelernter Mechanismus – sie wird aus Abbildung 2 abgeleitet.',
            'Die Kunststoffklassen Thermoplaste, Duroplaste und Elastomere (Teilaufgabe 3) – kurz nachschlagen.'
        ]
    },
    {
        id: 'iqb-zahnbuersten',
        title: 'Biologisch abbaubare Zahnbürsten?',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNOKmg3_Aufgabe.pdf',
        relatedTopicIds: ['kunststoffe', 'reaktionsmechanismen'],
        focus: 'Gut geeignet zum Üben von Polykondensation, Struktur-Eigenschafts-Beziehungen bei Polyamiden und der Auswertung von Diagrammen.',
        hint: 'Wie bei „Fischernetze“ wird in Teilaufgabe 1 die Einteilung der Kunststoffklassen abgefragt.',
        notExpected: [
            'Die Kunststoffklassen Thermoplaste, Duroplaste und Elastomere – kurz nachschlagen.',
            'Die molare Masse von Polymeren (Teilaufgabe 3) genauer als „Maß für die Kettenlänge der Moleküle“.'
        ]
    },
    // ---------- Gleichgewichtsreaktionen ----------
    {
        id: 'iqb-doebereiner',
        title: 'Das Döbereiner-Feuerzeug – eines der ersten modernen Feuerzeuge',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNEKGmg22025_Aufgabe.pdf',
        relatedTopicIds: ['katalyse', 'reaktionsgeschwindigkeit'],
        focus: 'Wirkung des Platin-Katalysators auf Teilchenebene, Energiediagramm mit Aktivierungsenergie und Einfluss der Säurekonzentration auf die Reaktionsgeschwindigkeit.',
        hint: 'Teilaufgabe 3: Der Platinschwamm setzt die Aktivierungsenergie herab, deshalb zündet das Gemisch ohne Funken. Teilaufgabe 4: Höhere Konzentration bedeutet mehr wirksame Zusammenstöße (Stoßtheorie).',
        notExpected: [
            'Die Berechnung der Reaktionsenthalpie aus Standardbildungsenthalpien (Satz von Hess) in Teilaufgabe 1 – diesen Teil im Erwartungshorizont nachvollziehen. Das Energiediagramm mit Aktivierungsenergie wird dagegen erwartet.',
            'Das molare Volumen idealer Gase (Teilaufgabe 2) – der Wert steht in der Formelsammlung.'
        ]
    },
    {
        id: 'iqb-ethansaeureethylester',
        title: 'Ethansäureethylester (Ethylethanoat)',
        source: 'IQB 2026',
        url: IQB_PDF + '2026ENEKGmg3_Aufgabe.pdf',
        relatedTopicIds: ['chemisches-gleichgewicht', 'mwg-le-chatelier', 'reaktionsgeschwindigkeit', 'fette'],
        focus: 'Perfekte Trainingsaufgabe für das chemische Gleichgewicht, Berechnungen mit dem Massenwirkungsgesetz (Kc), das Prinzip von Le Chatelier, Siedetemperaturen und Reaktionsgeschwindigkeiten.',
        hint: 'In Teilaufgabe 6 nutzt ihr einfach die Werte aus Tabelle 2: Je größer der Zahlenwert eines Ions, desto besser leitet es den Strom (sinkt die Konzentration gut leitender OH⁻-Ionen, sinkt die Gesamtleitfähigkeit).',
        notExpected: [
            'Die Ionenäquivalentleitfähigkeit als eigenes Konzept – es genügt, die Tabellenwerte zu vergleichen.'
        ]
    },
    // ---------- Protonenübergänge ----------
    {
        id: 'iqb-benzoesaeure',
        title: 'Mit Benzoesäure konservierte Nordseekrabben',
        source: 'IQB 2025',
        url: IQB_PDF + '2025GNSBmg1_Aufgabe.pdf',
        relatedTopicIds: ['broensted', 'saeure-base-konstanten', 'titration'],
        focus: 'Brönsted-Konzept, Vergleich von Säurestärken über pKs-Werte, Säure-Base-Titration mit Indikator und Gehaltsberechnung sowie Esterhydrolyse.',
        hint: 'Teilaufgabe 1: Je kleiner der pKs-Wert, desto stärker die Säure – damit lässt sich die Herstellung im Labor begründen. Teilaufgabe 3: Die Hydrolyse ist die Umkehrung der Estersynthese.',
        notExpected: [
            'Wissen über den Benzolring (Aromaten) – betrachtet nur die Carboxy-, Hydroxy- und Estergruppe.'
        ]
    },
    {
        id: 'iqb-e338',
        title: 'E 338 – ein vielfach verwendeter Lebensmittelzusatzstoff',
        source: 'IQB 2025',
        url: IQB_PDF + '2025GNSBmg3_Aufgabe.pdf',
        relatedTopicIds: ['broensted', 'titration', 'redox-grundlagen'],
        focus: 'Protolysestufen der Phosphorsäure, Ampholyte, Titration von Cola mit Gehaltsberechnung und eine Redoxreaktion über Oxidationszahlen.',
        hint: 'Teilaufgabe 2: Das Dihydrogenphosphat-Ion kann ein Proton abgeben und aufnehmen – es ist ein Ampholyt. Teilaufgabe 3: Überlegt, welches gelöste Gas in Cola die Titration verfälschen würde.',
        notExpected: [
            'Vorwissen zur Phosphorchemie – alle Stoffe und Reaktionen stehen im Material.'
        ]
    },
    {
        id: 'iqb-methansaeure-entkalker',
        title: 'Methansäure in Entkalkungsmitteln mit Farbindikator',
        source: 'IQB 2026',
        url: IQB_PDF + '2026ENSBmg1_Aufgabe.pdf',
        relatedTopicIds: ['saeure-base-konstanten', 'ph-starke-saeuren', 'titration'],
        focus: 'Zuordnung von Säuren und Basen über Indikatorfarbe, Titrationskurven starker und schwacher Säuren, pH-Berechnung einer schwachen Säure und Stoffmengenberechnungen.',
        hint: 'Teilaufgabe 3: Am Halbäquivalenzpunkt gilt pH = pKs – daran unterscheidet ihr die Kurven von Methansäure und Propansäure. Teilaufgabe 5: Kalk ist Calciumcarbonat.',
        notExpected: [
            'Die Henderson-Hasselbalch-Gleichung.',
            'Das Löslichkeitsprodukt – Calciumcarbonat wird nur als „schwerlöslich“ beschrieben.',
            'Farbstoffchemie oder Lichtabsorption – Methylorange ist hier nur ein Säure-Base-Indikator.'
        ]
    },
    {
        id: 'iqb-milchsaeure-puffer',
        title: 'Milchsäure-Lactat-Puffer in harnstoffhaltigen Cremes',
        source: 'IQB 2025',
        url: IQB_PDF + '2025ENSBmg2_Aufgabe.pdf',
        relatedTopicIds: ['broensted', 'saeure-base-konstanten', 'titration', 'katalyse'],
        focus: 'Säurekonstante und Gleichgewichtslage, Titration mit Konzentrationsberechnung, Aufbau und Wirkung eines Säure-Base-Puffers sowie ein katalysierter Zerfall.',
        hint: 'Teilaufgabe 4: Erklärt die Pufferwirkung über die beiden Teilchenarten – zugesetzte Oxonium-Ionen reagieren mit Lactat-Ionen, zugesetzte Hydroxid-Ionen mit Milchsäure-Molekülen.',
        notExpected: [
            'Eine Pufferberechnung mit der Henderson-Hasselbalch-Gleichung – die qualitative Erklärung mit dem pKs-Wert reicht.'
        ]
    },
    {
        id: 'iqb-versauerung-meere',
        title: 'Kohlenstoffdioxid und die „Versauerung“ der Meere',
        source: 'IQB 2025',
        url: IQB_PDF + '2025GNSBmg5_Aufgabe.pdf',
        relatedTopicIds: ['broensted', 'ph-starke-saeuren', 'mwg-le-chatelier', 'titration'],
        focus: 'Protolyse der Kohlensäure, pH-Wert und Oxonium-Ionen-Konzentration, Prinzip von Le Chatelier am Carbonat-Gleichgewicht und eine Titration.',
        hint: 'Teilaufgabe 3: Rechnet für beide pH-Werte die Oxonium-Ionen-Konzentration aus (c = 10^−pH) und vergleicht das Verhältnis – so prüft ihr die Aussage „150 Prozent saurer“.',
        notExpected: [
            'Rechnungen zum Puffersystem des Meerwassers – es wird nur qualitativ angesprochen.',
            'Das Löslichkeitsprodukt – die Löslichkeit von CO₂ wird nur aus dem Diagramm abgelesen.'
        ]
    },
    // ---------- Elektronenübergänge ----------
    {
        id: 'iqb-papier-batterien',
        title: 'Papier-Batterien – ein nachhaltiger Ansatz?',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNREmg3_Aufgabe.pdf',
        relatedTopicIds: ['galvanische-zellen', 'spannungsreihe', 'redox-grundlagen'],
        focus: 'Teilreaktionen an den Polen, Donator-Akzeptor-Prinzip, Berechnung der Zellspannung, Skizze einer galvanischen Zelle und Bewertung nach den Prinzipien grüner Chemie.',
        hint: 'Teilaufgabe 2: Zellspannung = Potenzial der Kathode minus Potenzial der Anode. Teilaufgabe 4: Vergleicht Elektroden, Elektrolyt und Trennung der Halbzellen.',
        notExpected: [
            'Das Löslichkeitsprodukt – das schwerlösliche Zinkhydroxid wird nur qualitativ erwähnt.',
            'Vorwissen zur „grünen Chemie“ – die Prinzipien stehen im Material.'
        ]
    },
    {
        id: 'iqb-gruener-wasserstoff',
        title: '„Grüner Wasserstoff“ als Energieträger',
        source: 'IQB 2026',
        url: IQB_PDF + '2026ENREmg3_Aufgabe.pdf',
        relatedTopicIds: ['elektrolyse', 'redox-grundlagen', 'galvanische-zellen'],
        focus: 'Ideal zum Üben von Elektrolyse-Grundlagen, Elektrodenreaktionen, Zellspannungen und dem Donator-Akzeptor-Prinzip.',
        hint: 'In Teilaufgabe 3 stehen die Überspannungen in Material 3 und werden einfach auf die Standardpotenziale addiert.',
        notExpected: [
            'Die Überspannung als eigenes Konzept – nur die Werte aus Material 3 addieren.',
            'Eine ausführliche Begründung in Teilaufgabe 4 – es reicht, bekannte Einflussfaktoren wie Konzentration und Elektrodenmaterial zu nennen.'
        ]
    },
    {
        id: 'iqb-versilbern',
        title: 'Versilbern von Gegenständen',
        source: 'IQB 2026',
        url: IQB_PDF + '2026GNREmg52025_Aufgabe.pdf',
        relatedTopicIds: ['elektrolyse', 'spannungsreihe', 'redox-grundlagen', 'korrosion'],
        focus: 'Aufbau einer Elektrolysezelle und Elektrodenvorgänge, Versilbern ohne Stromquelle anhand der Spannungsreihe und das Anlaufen von Silber als Redoxreaktion.',
        hint: 'Teilaufgabe 2: Kupfer ist unedler als Silber – Silber-Ionen werden deshalb freiwillig reduziert, wie bei euren Verdrängungsexperimenten.',
        notExpected: [
            'Das Löslichkeitsprodukt – Silbersulfid wird nur als schwerlöslich erwähnt.'
        ]
    },
    {
        id: 'iqb-reinstsilber',
        title: 'Elektrolytische Herstellung von Reinstsilber',
        source: 'IQB 2026',
        url: IQB_PDF + '2026ENREmg22025_Aufgabe.pdf',
        relatedTopicIds: ['elektrolyse', 'spannungsreihe', 'mwg-le-chatelier'],
        focus: 'Trainiert intensiv Elektrolyse-Vorgänge, die elektrochemische Spannungsreihe, das Prinzip von Le Chatelier und Berechnungen mit dem Faraday-Gesetz.',
        hint: 'In Teilaufgabe 3 wird die Nernst-Gleichung genannt. Schaut sie euch in der Formelsammlung an: Es geht nur um die Aussage „Sinkt die Ionenkonzentration, sinkt auch das Elektrodenpotenzial“.',
        notExpected: [
            'Rechnungen mit der Nernst-Gleichung – nur die qualitative Aussage wird gebraucht.'
        ]
    },
    {
        id: 'iqb-zink-luft',
        title: 'Zink-Luft-Zellen – ein Oldtimer neu aufpoliert',
        source: 'IQB 2026',
        url: IQB_PDF + '2026ENREmg2_Aufgabe.pdf',
        badge: 'Erhöhtes Anforderungsniveau – anspruchsvoll, eher zum Schluss bearbeiten',
        relatedTopicIds: ['galvanische-zellen', 'elektrolyse', 'redox-grundlagen', 'broensted'],
        focus: 'Reaktionstypen bei der Zinkgewinnung, Anode und Kathode beim Entladen, Faraday-Rechnung zur Kapazität in mAh und Vergleich mit Lithium-Ionen-Akkus.',
        hint: 'Teilaufgabe 3: Die Ladung ist Stromstärke mal Zeit – die Kapazität in mAh ist genau diese Ladung in anderer Einheit. Rechnet über die Faraday-Gesetze auf die Zinkmasse um.',
        notExpected: [
            'Komplexchemie – das Zinkat-Ion [Zn(OH)₄]²⁻ kommt im Material vor, muss aber nicht erklärt werden.',
            'Vorwissen zur Dendritenbildung – die Begründung in Teilaufgabe 4 stützt sich auf Material 4.'
        ]
    },
    {
        id: 'iqb-zink-eisen',
        title: 'Zink und Eisen – zusammen stark gegen Rost',
        source: 'IQB 2025 · mit Experiment',
        url: IQB_PDF + '2025ENREfp2_Aufgabe.pdf',
        relatedTopicIds: ['korrosion', 'spannungsreihe', 'elektrolyse'],
        focus: 'Rosten auf Teilchenebene, Korrosionsschutz durch Verzinken mithilfe von Standardpotenzialen, Zinkgewinnung und Recycling sowie eine technische Elektrolyse.',
        hint: 'Teilaufgabe 2: Zink ist unedler als Eisen und wird bevorzugt oxidiert – es schützt das Eisen auch an beschädigten Stellen (Opferanode). Teilaufgabe 4 ist ein Experiment: Arbeitet zu Hause mit den Ersatzbeobachtungen aus dem PDF.',
        notExpected: [
            'Die Durchführung des Experiments (Teilaufgabe 4) – nutzt die Ersatzbeobachtungen.',
            'Vorwissen zur Metallurgie – das Fließdiagramm zur Zinkgewinnung entsteht aus dem Material.'
        ]
    },
    {
        id: 'iqb-offshore-windparks',
        title: 'Offshore-Windparks',
        source: 'IQB-Beispielaufgabe',
        url: IQB_BEISPIEL + 'OffshoreWindparksGN_Aufgabe.pdf',
        relatedTopicIds: ['korrosion', 'spannungsreihe', 'redox-grundlagen'],
        focus: 'Sauerstoffkorrosion mit Teilgleichungen, Kontaktkorrosion zwischen Metallen, Opferanoden aus Zink und Bewertung eines Korrosionsschutzverfahrens.',
        hint: 'Teilaufgabe 3: Die Zinkblöcke sind Opferanoden – zeichnet in eure Skizze den Elektronenfluss vom Zink zum Eisen ein. Teilaufgabe 2: Berühren sich zwei Metalle, korrodiert das unedlere (Lokalelement).',
        notExpected: [
            'Physikalische Theorie zur Benetzbarkeit von Oberflächen – in Teilaufgabe 4 reichen zwischenmolekulare Wechselwirkungen.'
        ]
    },
    {
        id: 'gsis-korrosion-naegel',
        title: 'Korrosion – Eisennägel im Indikator-Gel',
        source: 'GSIS Klasse 12 · Zusatzmaterial',
        url: null, // Arbeitsblatt aus dem Unterricht, kein Online-Link
        relatedTopicIds: ['korrosion'],
        focus: 'Dieses Arbeitsblatt passt zu 100 % zu eurem Lernzielkatalog (Lokalelemente, Teilgleichungen der Sauerstoffkorrosion, aktiver/passiver Korrosionsschutz durch Zink und Kupfer).',
        hint: 'Bearbeitet dieses Arbeitsblatt zuerst – danach sind die IQB-Aufgaben „Offshore-Windparks“ und „Zink und Eisen“ die passende Abiturübung zur Korrosion.',
        notExpected: []
    }
];

const categoryOrder = ['Naturstoffe', 'Organik', 'Gleichgewichtsreaktionen', 'Protonenübergänge', 'Elektronenübergänge'];
const semesters = [
    { id: '11.1', name: 'Naturstoffe & Organik' },
    { id: '11.2', name: 'Gleichgewicht & Säure-Base' },
    { id: '12.1', name: 'Elektrochemie & Redox' }
];

const PAGES = {
    tracker: 'index.html',
    kompetenzen: 'kompetenzen.html',
    klausuren: 'iqb-klausuren.html'
};

// =====================================================================
// HILFSFUNKTIONEN
// =====================================================================
const $ = id => document.getElementById(id);
const NUM_WORDS = ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];

// Brand Manual: Zahlen 0 bis 9 ausschreiben. standalone=true liefert „eins“ (z. B. „eins von sechs“).
function num(n, standalone = false) {
    if (n === 1 && standalone) return 'eins';
    return n >= 0 && n <= 9 ? NUM_WORDS[n] : String(n);
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, one, many) => (n === 1 ? one : many);
const goalsNom = n => plural(n, 'Lernziel', 'Lernziele');
const goalsDat = n => plural(n, 'Lernziel', 'Lernzielen');
const subtopics = n => plural(n, 'Unterthema', 'Unterthemen');
const subtopicsLabel = n => `${cap(num(n))} ${subtopics(n)}`; // z. B. „Vier Unterthemen“
const reachedText = s => `${cap(num(s.done, true))} von ${num(s.total)} ${goalsDat(s.total)} erreicht`;

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function bar(percent, { track = 'bg-gsis-ice', fill = 'bg-gsis-green', height = 'h-1.5' } = {}) {
    return `<div class="w-full ${height} ${track} rounded-full overflow-hidden"><div class="h-full ${fill} rounded-full transition-all duration-300" style="width:${percent}%"></div></div>`;
}

const getTopic = id => curriculumTopics.find(t => t.id === id) || null;
const topicsIn = category => (category === 'all' ? curriculumTopics : curriculumTopics.filter(t => t.category === category));
const examsForTopic = topicId => examHints.filter(e => e.relatedTopicIds.includes(topicId));
const examTopics = exam => exam.relatedTopicIds.map(getTopic).filter(Boolean);
const topicUrl = topicId => `${PAGES.kompetenzen}?thema=${encodeURIComponent(topicId)}`;
const categoryUrl = category => `${PAGES.kompetenzen}?bereich=${encodeURIComponent(category)}`;
const examUrl = examId => `${PAGES.klausuren}#${examId}`;

// =====================================================================
// FORTSCHRITT (localStorage, auf allen Seiten gleich)
// =====================================================================
const STORAGE_KEY = 'gsis_chemie_all_goals_v1'; // unverändert, damit gespeicherter Fortschritt erhalten bleibt
let progress = {};

function loadProgress() {
    try { progress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { progress = {}; }
}
function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch (e) { /* z. B. privater Browsermodus */ }
}
const goalKey = (topicId, idx) => `${topicId}_${idx}`;
const isDone = (topicId, idx) => Boolean(progress[goalKey(topicId, idx)]);

function stats(topics) {
    let done = 0, total = 0;
    topics.forEach(t => t.goals.forEach((_, idx) => { total++; if (isDone(t.id, idx)) done++; }));
    return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}
const isComplete = s => s.done === s.total;
const TOTAL_GOALS = stats(curriculumTopics).total;

// Fortschritt neu einlesen, wenn er in einem anderen Tab geändert wurde
// oder die Seite per Zurück-Taste aus dem Browser-Cache kommt
function refreshFromStorage() {
    if (typeof renderPage !== 'function') return;
    loadProgress();
    renderPage();
}
window.addEventListener('storage', event => { if (event.key === STORAGE_KEY) refreshFromStorage(); });
window.addEventListener('pageshow', event => { if (event.persisted) refreshFromStorage(); });

// =====================================================================
// GEMEINSAMER SEITENKOPF MIT NAVIGATION
// =====================================================================
function renderSiteHeader(active, title, eyebrow = 'Chemie Sekundarstufe 2 - Abiturvorbereitung') {
    const links = [
        ['tracker', 'Tracker'],
        ['kompetenzen', 'Kompetenzen'],
        ['klausuren', 'IQB-Klausuren']
    ];
    $('site-header').innerHTML = `
        <section class="relative overflow-hidden bg-gsis-dark text-white">
            <svg class="absolute right-0 top-0 h-full w-1/2 opacity-15 pointer-events-none hidden md:block" viewBox="0 0 400 500" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <g stroke="#84BBA3" stroke-width="10">
                    <rect x="80" y="-40" width="500" height="580" rx="140" />
                    <rect x="115" y="-5" width="500" height="510" rx="115" />
                    <rect x="150" y="30" width="500" height="440" rx="90" />
                    <rect x="185" y="65" width="500" height="370" rx="65" />
                    <rect x="220" y="100" width="500" height="300" rx="40" />
                </g>
            </svg>
            <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-9">
                <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-gsis-sage/40 text-gsis-ice text-xs font-semibold tracking-wide mb-3">
                    <span class="w-2 h-2 rounded-full bg-gsis-gold"></span>
                    <span>${eyebrow}</span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight max-w-3xl">${title}</h1>
                <nav class="no-print mt-5 flex flex-wrap gap-2 text-xs sm:text-sm font-bold" aria-label="Seiten des Abitur-Kompass">
                    ${links.map(([key, label]) => key === active
                        ? `<a href="${PAGES[key]}" aria-current="page" class="px-3.5 py-2 rounded-xl bg-white text-gsis-dark">${label}</a>`
                        : `<a href="${PAGES[key]}" class="px-3.5 py-2 rounded-xl bg-white/10 border border-gsis-sage/50 text-white hover:bg-white/20 transition-colors">${label}</a>`
                    ).join('')}
                </nav>
            </div>
        </section>`;
}
