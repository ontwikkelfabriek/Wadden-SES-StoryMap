// Round 27: the language switch (English, Nederlands, Deutsch, Dansk). Loads before config.js.
// ?lang=nl picks a language and remembers it (localStorage); English is the default (no guess from the browser).
// The story text comes from i18n/<lang>.js (WAD_T); the strings added in round 26 are here (WAD_UI26, WAD_SRC_T).
var WAD_LANGS = [['en', 'English'], ['nl', 'Nederlands'], ['de', 'Deutsch'], ['da', 'Dansk']];
var WAD_LANG = (function () {
    var m = /[?&]lang=(en|nl|de|da)\b/.exec(location.search), l = '';
    try { if (m) localStorage.setItem('wadLang', m[1]); l = m ? m[1] : (localStorage.getItem('wadLang') || ''); } catch (e) { l = m ? m[1] : ''; }
    return /^(nl|de|da)$/.test(l) ? l : 'en';
})();
var WAD_LOC = { en: 'en-GB', nl: 'nl-NL', de: 'de-DE', da: 'da-DK' }[WAD_LANG];
var WAD_T = null;
document.documentElement.lang = WAD_LANG;
if (WAD_LANG !== 'en') document.write('<script src="./v40/i18n/' + WAD_LANG + '.js"><\/script>');
var WAD_SRC_T = {
    nl: { height: 'Waddengebied op hoogte: projectdata', quality: 'GLOBIO (land), WISE / EEA (water), OSPAR (zee)', units: 'GISCO / Eurostat (LAU 2024, NUTS), CBS',
        sea: 'Marine Regions (12 en 24 zeemijl)', broad: 'GISCO / Eurostat (NUTS), Marine Regions', 'broad-nh': 'GISCO / Eurostat (NUTS)', 'default': 'GISCO / Eurostat (NUTS 3), Marine Regions',
        narrow: 'GISCO / Eurostat (LAU 2024, kusttypologie), Baptist et al. (2019)', flats: 'Baptist et al. (2019), Mendeley Data', people: 'Eurostat / GISCO bevolking, LAU 2024',
        harlingen: 'Luchtfoto: Beeldmateriaal Nederland / PDOK; gebouwen en veerroutes: OpenStreetMap', compare: 'De drie definities hierboven; de tabel als CSV aan het eind', explore: 'Plaatsen zoeken: Nominatim, OpenStreetMap' },
    de: { height: 'Wattenmeerregion nach Höhe: Projektdaten', quality: 'GLOBIO (Land), WISE / EUA (Wasser), OSPAR (Meer)', units: 'GISCO / Eurostat (LAU 2024, NUTS), CBS',
        sea: 'Marine Regions (12 und 24 Seemeilen)', broad: 'GISCO / Eurostat (NUTS), Marine Regions', 'broad-nh': 'GISCO / Eurostat (NUTS)', 'default': 'GISCO / Eurostat (NUTS 3), Marine Regions',
        narrow: 'GISCO / Eurostat (LAU 2024, Küstentypologie), Baptist et al. (2019)', flats: 'Baptist et al. (2019), Mendeley Data', people: 'Eurostat / GISCO Bevölkerung, LAU 2024',
        harlingen: 'Luftbild: Beeldmateriaal Nederland / PDOK; Gebäude und Fährrouten: OpenStreetMap', compare: 'Die drei Definitionen oben; die Tabelle als CSV am Ende', explore: 'Ortssuche: Nominatim, OpenStreetMap' },
    da: { height: 'Vadehavsregionen efter højde: projektdata', quality: 'GLOBIO (land), WISE / EEA (vand), OSPAR (hav)', units: 'GISCO / Eurostat (LAU 2024, NUTS), CBS',
        sea: 'Marine Regions (12 og 24 sømil)', broad: 'GISCO / Eurostat (NUTS), Marine Regions', 'broad-nh': 'GISCO / Eurostat (NUTS)', 'default': 'GISCO / Eurostat (NUTS 3), Marine Regions',
        narrow: 'GISCO / Eurostat (LAU 2024, kysttypologi), Baptist et al. (2019)', flats: 'Baptist et al. (2019), Mendeley Data', people: 'Eurostat / GISCO befolkning, LAU 2024',
        harlingen: 'Luftfoto: Beeldmateriaal Nederland / PDOK; bygninger og færgeruter: OpenStreetMap', compare: 'De tre definitioner ovenfor; tabellen som CSV til sidst', explore: 'Stedsøgning: Nominatim, OpenStreetMap' }
};
var WAD_UI26 = {
    nl: { 'Sources and data': 'Bronnen en data', 'All areas in a table': 'Alle gebieden in een tabel', 'All areas in a table \u203a': 'Alle gebieden in een tabel \u203a', 'Source': 'Bron',
        'Filter by name or country': 'Filter op naam of land', 'Filter the areas': 'Filter de gebieden', 'Name': 'Naam', 'Country': 'Land', 'Level': 'Niveau', 'Definition': 'Definitie',
        'People': 'Inwoners', 'Per km²': 'Per km²', 'Loading\u2026': 'Laden\u2026', 'Data': 'Data', 'Photos': "Foto's", 'Map': 'Kaart', 'Download the data': 'Download de data',
        'Further reading': 'Verder lezen', 'How to cite': 'Zo citeert u dit', 'Administrative units': 'Bestuurlijke eenheden', 'Population': 'Bevolking', 'Coastal municipalities': 'Kustgemeenten',
        'Maritime zones': 'Maritieme zones', 'Wadden Sea area': 'Gebied van de Waddenzee', 'Wadden Sea Region by height': 'Waddengebied op hoogte', 'Ecological quality': 'Ecologische kwaliteit',
        'Areas': 'Oppervlakten', 'Base map': 'Ondergrond', 'Aerial photo (Harlingen)': 'Luchtfoto (Harlingen)', 'Place search (Explore)': 'Plaatsen zoeken (Verkennen)', 'Story template': 'Sjabloon',
        'The three definitions (outlines)': 'De drie definities (omtrekken)', 'Their areas (units)': 'Hun gebieden (eenheden)', 'The comparison table': 'De vergelijkingstabel', 'Licence': 'Licentie',
        'Wadden Sea Quality Status Report': 'Quality Status Report Waddenzee', 'This story map': 'Deze verhaalkaart',
        'Project data of the Wadden Sea SES Portal (University of Groningen): land and sea between 10 m below and 5 m above sea level': 'Projectdata van het SES-portaal Waddenzee (Rijksuniversiteit Groningen): land en zee tussen 10 m onder en 5 m boven zeeniveau',
        'Boundaries © EuroGeographics (GISCO terms); the rest as its source above': 'Grenzen © EuroGeographics (voorwaarden van GISCO); de rest zoals de bron hierboven',
        ', accessed 7 Dec 2026': ', geraadpleegd 7 dec. 2026', ': territorial seas (12 nautical miles) and contiguous zones (24)': ': territoriale zee (12 zeemijl) en aansluitende zone (24)',
        'Measured in ETRS89 / UTM zone 32N': 'Gemeten in ETRS89 / UTM-zone 32N', '(Common Wadden Sea Secretariat)': '(Gemeenschappelijk Waddenzeesecretariaat)',
        'broad': 'breed', 'default': 'standaard', 'narrow': 'smal', 'narrow, with people': 'smal, met inwoners', ', data': ', data', 'Language': 'Taal' },
    de: { 'Sources and data': 'Quellen und Daten', 'All areas in a table': 'Alle Gebiete in einer Tabelle', 'All areas in a table \u203a': 'Alle Gebiete in einer Tabelle \u203a', 'Source': 'Quelle',
        'Filter by name or country': 'Nach Name oder Land filtern', 'Filter the areas': 'Gebiete filtern', 'Name': 'Name', 'Country': 'Land', 'Level': 'Ebene', 'Definition': 'Definition',
        'People': 'Einwohner', 'Per km²': 'Je km²', 'Loading\u2026': 'Wird geladen\u2026', 'Data': 'Daten', 'Photos': 'Fotos', 'Map': 'Karte', 'Download the data': 'Die Daten herunterladen',
        'Further reading': 'Weiterlesen', 'How to cite': 'Zitiervorschlag', 'Administrative units': 'Verwaltungseinheiten', 'Population': 'Bevölkerung', 'Coastal municipalities': 'Küstengemeinden',
        'Maritime zones': 'Meereszonen', 'Wadden Sea area': 'Fläche des Wattenmeers', 'Wadden Sea Region by height': 'Wattenmeerregion nach Höhe', 'Ecological quality': 'Ökologische Qualität',
        'Areas': 'Flächen', 'Base map': 'Grundkarte', 'Aerial photo (Harlingen)': 'Luftbild (Harlingen)', 'Place search (Explore)': 'Ortssuche (Erkunden)', 'Story template': 'Vorlage',
        'The three definitions (outlines)': 'Die drei Definitionen (Umrisse)', 'Their areas (units)': 'Ihre Gebiete (Einheiten)', 'The comparison table': 'Die Vergleichstabelle', 'Licence': 'Lizenz',
        'Wadden Sea Quality Status Report': 'Wattenmeer Quality Status Report', 'This story map': 'Diese Story-Map',
        'Project data of the Wadden Sea SES Portal (University of Groningen): land and sea between 10 m below and 5 m above sea level': 'Projektdaten des Wattenmeer-SES-Portals (Universität Groningen): Land und Meer zwischen 10 m unter und 5 m über dem Meeresspiegel',
        'Boundaries © EuroGeographics (GISCO terms); the rest as its source above': 'Grenzen © EuroGeographics (Bedingungen von GISCO); der Rest wie die jeweilige Quelle oben',
        ', accessed 7 Dec 2026': ', abgerufen am 7. Dez. 2026', ': territorial seas (12 nautical miles) and contiguous zones (24)': ': Küstenmeer (12 Seemeilen) und Anschlusszone (24)',
        'Measured in ETRS89 / UTM zone 32N': 'Gemessen in ETRS89 / UTM-Zone 32N', '(Common Wadden Sea Secretariat)': '(Gemeinsames Wattenmeersekretariat)',
        'broad': 'weit', 'default': 'Standard', 'narrow': 'eng', 'narrow, with people': 'eng, mit Einwohnern', 'Language': 'Sprache' },
    da: { 'Sources and data': 'Kilder og data', 'All areas in a table': 'Alle områder i en tabel', 'All areas in a table \u203a': 'Alle områder i en tabel \u203a', 'Source': 'Kilde',
        'Filter by name or country': 'Filtrér efter navn eller land', 'Filter the areas': 'Filtrér områderne', 'Name': 'Navn', 'Country': 'Land', 'Level': 'Niveau', 'Definition': 'Definition',
        'People': 'Indbyggere', 'Per km²': 'Pr. km²', 'Loading\u2026': 'Indlæser\u2026', 'Data': 'Data', 'Photos': 'Fotos', 'Map': 'Kort', 'Download the data': 'Hent data',
        'Further reading': 'Læs mere', 'How to cite': 'Sådan citerer du', 'Administrative units': 'Administrative enheder', 'Population': 'Befolkning', 'Coastal municipalities': 'Kystkommuner',
        'Maritime zones': 'Havzoner', 'Wadden Sea area': 'Vadehavets areal', 'Wadden Sea Region by height': 'Vadehavsregionen efter højde', 'Ecological quality': 'Økologisk kvalitet',
        'Areas': 'Arealer', 'Base map': 'Baggrundskort', 'Aerial photo (Harlingen)': 'Luftfoto (Harlingen)', 'Place search (Explore)': 'Stedsøgning (Udforsk)', 'Story template': 'Skabelon',
        'The three definitions (outlines)': 'De tre definitioner (omrids)', 'Their areas (units)': 'Deres områder (enheder)', 'The comparison table': 'Sammenligningstabellen', 'Licence': 'Licens',
        'Wadden Sea Quality Status Report': 'Vadehavets Quality Status Report', 'This story map': 'Denne kortfortælling',
        'Project data of the Wadden Sea SES Portal (University of Groningen): land and sea between 10 m below and 5 m above sea level': 'Projektdata fra Vadehavets SES-portal (Groningen Universitet): land og hav mellem 10 m under og 5 m over havniveau',
        'Boundaries © EuroGeographics (GISCO terms); the rest as its source above': 'Grænser © EuroGeographics (GISCO-vilkår); resten som kilden ovenfor',
        ', accessed 7 Dec 2026': ', hentet 7. dec. 2026', ': territorial seas (12 nautical miles) and contiguous zones (24)': ': søterritorium (12 sømil) og tilstødende zone (24)',
        'Measured in ETRS89 / UTM zone 32N': 'Målt i ETRS89 / UTM-zone 32N', '(Common Wadden Sea Secretariat)': '(Det Fælles Vadehavssekretariat)',
        'broad': 'bred', 'default': 'standard', 'narrow': 'smal', 'narrow, with people': 'smal, med indbyggere', 'Language': 'Sprog' }
};
var WAD_UIRE26 = {
    nl: [['^(\\d+) rows · tap a column to sort$', '$1 rijen · tik op een kolom om te sorteren']],
    de: [['^(\\d+) rows · tap a column to sort$', '$1 Zeilen · zum Sortieren auf eine Spalte tippen']],
    da: [['^(\\d+) rows · tap a column to sort$', '$1 rækker · tryk på en kolonne for at sortere']]
};
// The footer rows hold links, so they are translated as fragments of their HTML (English fragment, then nl, de, da).
var WAD_FOOT_T = [
    [') and <a', ') en <a', ') und <a', ') og <a'],
    ['>Statistics Netherlands (CBS)<', '>Centraal Bureau voor de Statistiek (CBS)<', '>Statistisches Amt der Niederlande (CBS)<', '>Hollands statistikkontor (CBS)<'],
    ['; © EuroGeographics for the administrative boundaries', '; © EuroGeographics voor de bestuurlijke grenzen', '; © EuroGeographics für die Verwaltungsgrenzen', '; © EuroGeographics for de administrative grænser'],
    ['After the <a', 'Naar de <a', 'Nach der <a', 'Efter <a'],
    ['>Eurostat coastal typology<', '>kusttypologie van Eurostat<', '>Küstentypologie von Eurostat<', '>Eurostats kysttypologi<'],
    [' (MSA, land); Water Framework Directive (', ' (MSA, land); Kaderrichtlijn Water (', ' (MSA, Land); Wasserrahmenrichtlinie (', ' (MSA, land); vandrammedirektivet ('],
    [', EEA; coastal and transitional water); ', ', EEA; kust- en overgangswateren); ', ', EUA; Küsten- und Übergangsgewässer); ', ', EEA; kyst- og overgangsvande); '],
    [' (sea)', ' (zee)', ' (Meer)', ' (hav)'],
    [', data <a', ', data <a', ', Daten <a', ', data <a'],
    ['© OpenStreetMap contributors', '© OpenStreetMap-bijdragers', '© OpenStreetMap-Mitwirkende', '© OpenStreetMap-bidragydere'],
    ['>MapLibre storytelling template<', '>MapLibre-sjabloon voor kaartverhalen<', '>MapLibre-Vorlage für Story-Maps<', '>MapLibre-skabelon til kortfortællinger<'],
    ['Story map, Wadden Sea SES Portal, University of Groningen. Draft, version ', 'Verhaalkaart, SES-portaal Waddenzee, Rijksuniversiteit Groningen. Concept, versie ', 'Story-Map, Wattenmeer-SES-Portal, Universität Groningen. Entwurf, Version ', 'Kortfortælling, Vadehavets SES-portal, Groningen Universitet. Udkast, version '],
    ['M.H. and Sijtsma', 'M.H. en Sijtsma', 'M.H. und Sijtsma', 'M.H. og Sijtsma'],
    [' (8 Dec 2026).', ' (8 dec. 2026).', ' (8. Dez. 2026).', ' (8. dec. 2026).']
];
WAD_UI26.nl['Data from'] = 'Data van'; WAD_UI26.de['Data from'] = 'Daten von'; WAD_UI26.da['Data from'] = 'Data fra';
WAD_UI26.nl['Use Ctrl + scroll to zoom the map'] = 'Gebruik Ctrl + scrollen om in te zoomen'; WAD_UI26.nl['Use ⌘ + scroll to zoom the map'] = 'Gebruik ⌘ + scrollen om in te zoomen'; WAD_UI26.nl['Use two fingers to move the map'] = 'Gebruik twee vingers om de kaart te verschuiven';
WAD_UI26.de['Use Ctrl + scroll to zoom the map'] = 'Strg + Scrollen zum Zoomen der Karte'; WAD_UI26.de['Use ⌘ + scroll to zoom the map'] = '⌘ + Scrollen zum Zoomen der Karte'; WAD_UI26.de['Use two fingers to move the map'] = 'Zwei Finger zum Verschieben der Karte verwenden';
WAD_UI26.da['Use Ctrl + scroll to zoom the map'] = 'Brug Ctrl + scroll for at zoome på kortet'; WAD_UI26.da['Use ⌘ + scroll to zoom the map'] = 'Brug ⌘ + scroll for at zoome på kortet'; WAD_UI26.da['Use two fingers to move the map'] = 'Brug to fingre til at flytte kortet';
// Round 28: the tiles in explore and the table's note.
Object.assign(WAD_UI26.nl, { 'Take the tour': 'Start de rondleiding', 'Along the coast in 10 stops': 'Langs de kust in 10 stops', 'Sort and filter every area': 'Sorteer en filter alle gebieden',
    'People: only for the municipalities of the narrow definition (Eurostat, LAU 2024).': 'Inwoners: alleen voor de gemeenten van de smalle definitie (Eurostat, LAU 2024).' });
Object.assign(WAD_UI26.de, { 'Take the tour': 'Die Tour starten', 'Along the coast in 10 stops': 'Entlang der Küste in 10 Stationen', 'Sort and filter every area': 'Alle Gebiete sortieren und filtern',
    'People: only for the municipalities of the narrow definition (Eurostat, LAU 2024).': 'Einwohner: nur für die Gemeinden der engen Definition (Eurostat, LAU 2024).' });
Object.assign(WAD_UI26.da, { 'Take the tour': 'Tag turen', 'Along the coast in 10 stops': 'Langs kysten i 10 stop', 'Sort and filter every area': 'Sortér og filtrér alle områder',
    'People: only for the municipalities of the narrow definition (Eurostat, LAU 2024).': 'Indbyggere: kun for kommunerne i den smalle definition (Eurostat, LAU 2024).' });
// Round 29: the chart's source line.
WAD_UI26.nl['Statistics Denmark'] = 'Danmarks Statistik'; WAD_UI26.de['Statistics Denmark'] = 'Danmarks Statistik'; WAD_UI26.da['Statistics Denmark'] = 'Danmarks Statistik';
