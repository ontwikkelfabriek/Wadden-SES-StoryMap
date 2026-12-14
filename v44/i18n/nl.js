// Dutch (nl) text for "Where does the Wadden Sea end?" (source: v24/config.js and v24/layers.js).
// Loads before config.js, so the dark-theme colour below reads WADDEN_THEME (set by dark.html) instead of WADDEN_DARK.
var WAD_T = {
    lang: 'nl',
    head: {
        title: 'Waar houdt de Waddenzee op?',
        subtitle: 'Drie manieren om de grens van de Waddenzee als sociaal-ecologisch systeem te trekken',
        byline: 'Monzer H. Sarker en Frans J. Sijtsma\nFaculteit Ruimtelijke Wetenschappen, Rijksuniversiteit Groningen, Nederland\nSES-portaal Waddenzee · november 2026 · Concept'
    },
    ch: {
        why: { tag: '1 · De vraag', title: 'Een zee gevormd door mensen',
            html: 'De Waddenzee is meer dan wadplaten en kwelders. Boeren, vissers, havens, toerisme en natuurbeheer op de eilanden en het vasteland zijn er allemaal van afhankelijk en veranderen haar. Samen vormen ze een sociaal-ecologisch systeem (SES): natuur en mensen die elkaar vormen.<br><br>' +
                'Om dat systeem te bestuderen, hebben we een lijn op de kaart nodig. De natuur stopt niet bij een gemeentegrens, maar statistiek over mensen, banen en landgebruik wordt verzameld per bestuurlijk gebied. Het SES-portaal gebruikt daarom drie definities, van breed tot smal, elk opgebouwd uit officiële bestuurlijke eenheden.' },
        'part-landscape': { part: 'Deel 1 van 3', title: 'Een landschap gemaakt door de zee',
            lead: 'Wadplaten, kwelders en lage polders: hier vormt de zee al duizenden jaren het land.' },
        height: { tag: '2 · De referentie', title: 'De Waddenregio naar hoogte',
            html: 'Ons uitgangspunt is de Waddenregio, begrensd naar hoogte: al het land en de zee langs de kust tussen 10 meter onder en 5 meter boven zeeniveau. Die beslaat <b>36.753 km²</b>, met de wadplaten, de eilanden, de kwelders, de lage polders langs de kust en de ondiepe zee voor de eilanden.<br><br>' +
                'Dit is de <b>fysisch-geografische kern</b> van de Waddenzee: op het land omvat ze de laaggelegen gebieden waar vroeger de zee of de kust lag, in een lange geschiedenis door de zee gevormd. De lijn volgt het landschap, niet het bestuur. Het is de referentie waarmee we de drie SES-definities vergelijken.' },
        quality: { tag: '2 · De referentie', title: 'Ecologische kwaliteit van de regio',
            html: 'Binnen de Waddenregio brachten we de <b>ecologische kwaliteit</b> in kaart voor elke cel van 100 m, van 0 (aangetast) tot 1 (intact, als natuur zonder menselijke druk). Er is geen gezamenlijke bron voor land, water en zee, dus elk domein heeft zijn eigen bron:' +
                '<table><tr><th>Domein</th><th>Bron</th><th>Gemiddeld</th></tr>' +
                '<tr><td>Land</td><td>GLOBIO, gemiddelde soortenabundantie (MSA)</td><td>0.27</td></tr>' +
                '<tr><td>Water</td><td>Ecologische toestand volgens de KRW</td><td>0.69</td></tr>' +
                '<tr><td>Zee</td><td>OSPAR-beoordelingen</td><td>0.56</td></tr></table>' +
                'De kwaliteit is laag op de landbouwgrond van het vasteland en hoog op de eilanden, de kwelders en in de Waddenzee zelf. Deze kaart is een van de drie ingrediënten van de Natuurpunten van de regio.' },
        'part-lines': { part: 'Deel 2 van 3', title: 'Lijnen op land en op zee',
            lead: 'Dijken, havens en gemeentegrenzen: de bouwstenen waarmee mensen de Waddenzee op de kaart zetten.' },
        units: { tag: '3 · Bouwstenen', title: 'Bestuurlijke eenheden op land',
            html: 'Om de grens aan statistiek te koppelen, is het landdeel opgebouwd uit de eenheden van het Europese statistische systeem (Eurostat). Elk land gebruikt eigen namen:' +
                '<table><tr><th>Niveau</th><th>Nederland</th><th>Duitsland</th><th>Denemarken</th></tr>' +
                '<tr><td>LAU</td><td>Gemeenten</td><td>Gemeenten (Gemeinden)</td><td>Gemeenten (Kommuner)</td></tr>' +
                '<tr><td>NUTS 3</td><td>COROP-regio’s</td><td>Kreise</td><td>Landsdele</td></tr>' +
                '<tr><td>NUTS 2</td><td>Provincies</td><td>Regierungsbezirke</td><td>Regioner</td></tr></table>' +
                'De kaart toont de grotere eenheden van de standaarddefinitie (dikke lijnen) en de gemeenten daarbinnen (dunne lijnen). In alle drie de definities wordt Denemarken vertegenwoordigd door dezelfde vier gemeenten: <a class="wad-act" data-fly="8.60,55.30,8.3" data-set="default" data-unit="Tønder|Esbjerg|Fanø|Varde">Tønder, Esbjerg, Fanø en Varde</a>.' },
        sea: { tag: '4 · Bouwstenen', title: 'Maritieme zones op zee',
            html: 'Op zee zijn er geen gemeenten, dus gebruiken de definities daar maritieme zones van Marine Regions: de territoriale zee tot <b><a class="wad-act" data-flash="nm12-line" data-dim="nm24-line nm24-fill">12 zeemijl</a></b> (22 km) uit de kust, en de aansluitende zone tot <b><a class="wad-act" data-flash="nm24-line" data-dim="nm12-line nm12-fill">24 zeemijl</a></b> (44 km).<br><br>' +
                'De smalle definitie gebruikt op zee een derde, ecologische lijn: de Waddenzee zelf, die later in het verhaal aan bod komt.' },
        'part-people': { part: 'Deel 3 van 3', title: 'Drie manieren om de lijn te trekken',
            lead: 'Van de wijde regio tot de kustgemeenschappen: drie definities van de Waddenzee als sociaal-ecologisch systeem.' },
        broad: { tag: 'Definitie 1 van 3', title: 'Breed: de schaal van klimaatverandering',
            html: '<b>Land:</b> 4 Nederlandse provincies (Groningen, Fryslân, Noord-Holland, Flevoland), 18 Duitse Kreise en 4 Deense gemeenten. <b>Zee:</b> tot 24 zeemijl.<br><br>' +
                'De brede definitie omvat hele provincies en Kreise, met <a class="wad-act" data-fly="6.57,53.22,9.6">Groningen</a>, <a class="wad-act" data-fly="8.80,53.08,9.4">Bremen</a>, <a class="wad-act" data-fly="9.99,53.55,9.4">Hamburg</a> en, via de provincie Noord-Holland, <a class="wad-act" data-fly="4.90,52.37,9.6">Amsterdam</a>. Ze is vooral relevant voor besluitvorming over zeespiegelstijging en klimaatverandering, en voor het verkennen van hun gevolgen en bestuur, die tot ver landinwaarts reiken. Tik op een regio om in te zoomen en de cijfers te zien.' +
                '<div class="wad-stats"><div><b>65,304</b>km² totaal</div><div><b>29,010</b>km² land</div><div><b>36,294</b>km² zee</div></div>' },
        'broad-nh': { tag: 'Breed · Dichtbij', title: 'Tot aan Amsterdam',
            html: 'Omdat de brede definitie hele provincies neemt, reikt ze ver voorbij de kust: heel Noord-Holland en Flevoland vallen erbinnen, tot aan Amsterdam.' },
        'default': { tag: 'Definitie 2 van 3', title: 'Standaard: de regionale schaal',
            html: '<b>Land:</b> 6 Nederlandse COROP-regio’s (<a class="wad-act" data-fly="4.85,52.85,8.9">Kop van Noord-Holland</a>, Noord-Friesland, Zuidwest-Friesland, Oost-Groningen, Delfzijl en omgeving, Overig Groningen), dezelfde 18 Duitse Kreise en 4 Deense gemeenten. <b>Zee:</b> tot 12 zeemijl.<br><br>' +
                'COROP-regio’s en Kreise zijn allebei NUTS 3-regio’s, dus het Nederlandse en het Duitse deel zijn op hetzelfde statistische niveau opgebouwd. De standaarddefinitie is relevant voor de regionale economie en het regionale bestuur.' +
                '<div class="wad-stats"><div><b>47,667</b>km² totaal</div><div><b>24,875</b>km² land</div><div><b>22,792</b>km² zee</div></div>' },
        narrow: { tag: 'Definitie 3 van 3', title: 'Smal: de kustgemeenschappen',
            html: '<b>Land:</b> alleen kustgemeenten, volgens de kusttypologie van Eurostat: een gemeente is een kustgemeente als ze aan de kustlijn grenst of minstens de helft van haar oppervlakte binnen 10 km ervan heeft. Dat geeft 15 Nederlandse, 310 Duitse en 4 Deense gemeenten; Duitse gemeenten zijn veel kleiner dan Nederlandse. <b>Zee:</b> <a class="wad-act" data-flash="baptist-line" data-dim="coast10-line">de Waddenzee zelf</a>, zoals in kaart gebracht door Baptist et al. (2019).<br><br>' +
                'De smalle definitie omvat de gemeenschappen die direct in contact staan met de Waddenzee: ze staat voor sociaal-culturele identiteit en de directe invloed van de zee. Tik op een gemeente om in te zoomen en de cijfers te zien.' +
                '<div class="wad-stats"><div><b>23,614</b>km² totaal</div><div><b>15,712</b>km² land</div><div><b>7,902</b>km² zee</div></div>' },
        flats: { tag: 'Smal · Op zee', title: 'De Waddenzee zelf',
            html: 'Op zee neemt de smalle definitie geen 12 of 24 zeemijl, alleen de Waddenzee zelf (<b>7.902 km²</b>): de wadplaten, geulen en kwelders tussen de eilanden en het vasteland, hier tussen Terschelling en Ameland.<br><br>' +
                'Bij eb valt het grootste deel van de platen droog. Wormen, schelpdieren, vissen, vogels en zeehonden zijn er allemaal van afhankelijk: ze vormen de ecologische kern van het hele systeem.' },
        people: { tag: 'Smal · Mensen', title: 'Waar de mensen wonen',
            html: 'Elke gemeente rijst op naar het aantal inwoners per km². De dichtstbevolkte is <a class="wad-act" data-fly="9.99,53.55,9.6" data-unit="Hamburg, Freie und Hansestadt">Hamburg</a>, met 2.572, en de Elbesteden <a class="wad-act" data-fly="9.65,53.754,10.4" data-unit="Elmshorn, Stadt">Elmshorn</a> en <a class="wad-act" data-fly="9.80,53.66,10.4" data-unit="Pinneberg, Stadt">Pinneberg</a> hebben er meer dan 2.000. De meeste kustgemeenten zijn landelijk; de leegste is <a class="wad-act" data-fly="9.24,53.91,11" data-unit="Büttel">Büttel</a> aan de Elbe, 29 inwoners, 3 per km². Op <a class="wad-act" data-fly="6.89,53.64,11" data-unit="Nordseeinsel Memmert, gemfr. Gebiet">Memmert</a> en <a class="wad-act" data-fly="6.80,53.62,11" data-unit="Insel Lütje Hörn, gemfr. Gebiet">Lütje Hörn</a> woont niemand.<br><br>' +
                'De blokken stoppen bij 500 per km², zodat de kust zichtbaar blijft naast Hamburg, dat alleen al bijna de helft van de mensen telt.' +
                '<div class="wad-stats"><div><b>4.1</b>miljoen mensen</div><div><b>1.9</b>miljoen in Hamburg</div><div><b>2.2</b>miljoen in de andere 328</div></div>' },
        harlingen: { tag: 'Smal · Dichtbij', title: 'Harlingen: binnen alle drie',
            html: 'Een havenstad aan de Waddenzee, met de veerboten naar <a class="wad-act" data-ferry="harlingen">Vlieland en Terschelling</a>. Als kustgemeente hoort Harlingen bij de smalle definitie, en dus ook bij de standaarddefinitie (Noord-Friesland) en de brede (Fryslân).<br><br>' +
                'De gemeenschappen die direct met de Waddenzee leven, zijn de kern die elke definitie deelt.' },
        compare: { tag: '5 · Gestapeld', title: 'Van breed naar smal',
            html: 'Op de kaart liggen de drie op elkaar: breed op de grond, standaard daarboven, smal bovenop. Van breed naar smal krimpt het SES van 65.304 naar 23.614 km². Het grootste verschil zit op zee, van 24 zeemijl naar de Waddenzee zelf, en in het Nederlandse achterland, van provincies naar kustgemeenten.' +
                '<div class="wad-shrink"><div style="--c:#CC79A7;--w:100%"><span>Breed</span><i></i><em>65,304</em></div>' +
                '<div style="--c:' + ((typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark') ? '#56B4E9' : '#0072B2') + ';--w:73%"><span>Standaard</span><i></i><em>47,667</em></div>' +
                '<div style="--c:#D55E00;--w:36.2%"><span>Smal</span><i></i><em>23,614</em></div></div>' +
                '<table><tr><th>Definitie</th><th>Landeenheden (NL / DE / DK)</th><th>Zee</th><th>km²</th></tr>' +
                '<tr><td style="color:#CC79A7"><b>Breed</b></td><td>Provincies / Kreise / gemeenten</td><td>24 NM</td><td>65,304</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Standaard</b></td><td>COROP-regio’s / Kreise / gemeenten</td><td>12 NM</td><td>47,667</td></tr>' +
                '<tr><td style="color:#D55E00"><b>Smal</b></td><td>Kustgemeenten in alle drie</td><td>Waddenzee</td><td>23,614</td></tr></table>' +
                'Welke lijn je gebruikt, hangt af van de vraag: de brede voor besluitvorming over zeespiegelstijging en klimaatverandering, de standaard voor de regionale economie en het regionale bestuur, de smalle voor sociaal-culturele identiteit en de directe invloed van de zee.' },
        explore: { tag: '6 · Jouw beurt', title: 'Verken de kaart zelf',
            html: 'Sleep om de kaart te verschuiven; houd Ctrl (⌘ op een Mac) ingedrukt en scroll om te zoomen. Klik op een blok voor de mensen die er wonen, of op een andere plek om te zien in welke definities die ligt. Met de legenda zet je de lagen aan en uit.<br><br>' +
                'Op een telefoon verschuif je de kaart met twee vingers.' +
                '<div class="wad-find"><label class="wad-find-h" for="wad-find-q">Zoek je woonplaats</label><div class="wad-find-row">' +
                '<input id="wad-find-q" class="wad-find-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="bijv. Husum, Den Helder, Esbjerg">' +
                '<button type="button" class="wad-tour-go">Start de rondleiding ›</button></div><ul class="wad-find-list" role="listbox"></ul></div>' }
    },
    footerHead: 'Bronnen en verantwoording',
    footerGroups: function (PHOTOS, CC_BY_SA) {
        var T = { hero: 'Neuwerk in de Duitse Waddenzee (titelpagina)', landscape: 'Kwelder bij Noarderleech, Fryslân (deel 1)',
            lines: 'Dornumersiel, Oost-Friesland (deel 2)', people: 'De Noorderhaven in Harlingen (deel 3)' };
        return [
            ['Data', [
                ['Bestuurlijke eenheden', 'GISCO / Eurostat (LAU 2024, NUTS) en het Centraal Bureau voor de Statistiek (CBS); © EuroGeographics voor de bestuurlijke grenzen'],
                ['Bevolking', 'Eurostat/GISCO, LAU 2024, geraadpleegd op 7 december 2026'],
                ['Kustgemeenten', 'Naar de <a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_coastal_areas" target="_blank">kusttypologie van Eurostat</a>'],
                ['Maritieme zones', 'Marine Regions'],
                ['Waddenzeegebied', 'Baptist et al. (2019), Mendeley Data'],
                ['Waddenregio naar hoogte', 'Projectdata'],
                ['Oppervlakten', 'Gemeten in ETRS89 / UTM zone 32N']
            ]],
            ['Foto’s', ['hero', 'landscape', 'lines', 'people'].map(function (k) {
                var p = PHOTOS[k];
                return ['<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file) + '" target="_blank">' + T[k] + '</a>',
                    p.author.replace('retouched by', 'bewerkt door') + ', <a href="' + CC_BY_SA[p.licence] + '" target="_blank">CC BY-SA ' + p.licence + '</a>, Wikimedia Commons'];
            })],
            ['Kaart', [
                ['Basiskaart', '© OpenStreetMap-bijdragers © CARTO'],
                ['Luchtfoto (Harlingen)', '<a href="https://www.beeldmateriaal.nl/" target="_blank">Beeldmateriaal Nederland</a> via PDOK, CC BY 4.0'],
                ['Plaatsen zoeken (Verkennen)', 'Nominatim, © OpenStreetMap-bijdragers'],
                ['Verhaalsjabloon', '<a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre-sjabloon voor kaartverhalen</a> (opengeos, MIT)']
            ]]
        ];
    },
    terms: [
        ['\\bSES\\b(?!\\))', 'Sociaal-ecologisch systeem: de natuur en de mensen die haar gebruiken, gezien als één systeem waarin elk het andere vormt.'],
        ['\\bLAU\\b', 'Local Administrative Units: de Eurostat-naam voor gemeenten, de kleinste gebieden in de Europese statistiek.'],
        ['\\bNUTS 3\\b', 'Het kleinste niveau van de statistische regio’s van de EU (NUTS), zoals de Nederlandse COROP-regio’s en de Duitse Kreise.'],
        ['\\bNUTS 2\\b', 'Het middelste niveau van de statistische regio’s van de EU (NUTS), zoals de Nederlandse provincies.'],
        ['\\bCOROP\\b', 'Nederlandse statistische regio’s: groepen gemeenten rond een centrale stad, het Nederlandse NUTS 3-niveau.'],
        ['\\bKreise\\b', 'Duitse districten: landelijke districten (Landkreise) en steden die zelf een district vormen. Het Duitse NUTS 3-niveau.'],
        ['\\bLandsdele\\b', 'Deense statistische regio’s, het Deense NUTS 3-niveau.'],
        ['\\bRegierungsbezirke\\b', 'Duitse regio’s tussen een deelstaat en zijn Kreise, het Duitse NUTS 2-niveau; kleine deelstaten zoals Hamburg en Bremen tellen als geheel.'],
        ['\\bRegioner\\b', 'De vijf regio’s van Denemarken, het Deense NUTS 2-niveau.'],
        ['\\bzeemijl\\b', 'Een zeemijl is 1.852 meter: 12 zeemijl is ongeveer 22 km, 24 zeemijl ongeveer 44 km.'],
        ['\\bNM\\b', 'Zeemijl; één zeemijl is 1.852 meter.'],
        ['\\bterritoriale zee\\b', 'De zee tot 12 zeemijl uit de kust, waar een land volledige soevereiniteit heeft.'],
        ['\\baansluitende zone\\b', 'De strook van 12 tot 24 zeemijl, waar een land nog zijn wetten voor douane, belasting, immigratie en gezondheid mag handhaven.'],
        ['\\bEurostat\\b', 'Het statistiekbureau van de Europese Unie.'],
        ['\\bGLOBIO\\b', 'Een model dat schat hoeveel landgebruik, wegen, stikstof en klimaatverandering de biodiversiteit verminderen, uitgedrukt als MSA.'],
        ['\\bMSA\\b', 'Mean species abundance (gemiddelde soortenabundantie): hoeveel er over is van de oorspronkelijke soorten, vergeleken met een ongestoorde toestand, van 0 tot 1.'],
        ['\\bKRW\\b', 'De Europese Kaderrichtlijn Water, die de ecologische toestand van rivieren, meren en kustwateren beoordeelt.'],
        ['\\bOSPAR\\b', 'Het verdrag dat de noordoostelijke Atlantische Oceaan beschermt; de beoordelingen ervan geven de toestand van de zee weer.'],
        ['\\bMarine Regions\\b', 'Een online database van zeegrenzen en mariene plaatsnamen, beheerd door het Vlaams Instituut voor de Zee.'],
        ['\\bwadplaten\\b', 'Slik en zand die bij eb droogvallen en bij vloed onderlopen.'],
        ['\\bkwelders\\b', 'Begroeid land langs de kust dat de zee alleen bij de hoogste vloeden overstroomt.'],
        ['\\bpolders\\b', 'Laag land dat op de zee of een meer is gewonnen, beschermd door dijken en drooggehouden door bemaling.'],
        ['\\bgeulen\\b', 'Stroomgeulen door de wadplaten die bij eb water houden.']
    ],
    tour: [
        ['Den Helder', [4.76, 52.955], 'De noordpunt van Noord-Holland: thuishaven van de Koninklijke Marine, en de veerboot naar Texel.'],
        ['Harlingen', [5.415, 53.175], 'Een havenstad in Fryslân, met de veerboten naar Vlieland en Terschelling.'],
        ['Lauwersoog', [6.21, 53.405], 'Een vissershaven op de dam van het Lauwersmeer, met de veerboot naar Schiermonnikoog.'],
        ['Delfzijl', [6.93, 53.33], 'Een haven aan het Eems-estuarium, met Duitsland aan de overkant.'],
        ['Norddeich', [7.16, 53.625], 'De haven van Norden in Oost-Friesland, met de veerboten naar Norderney en Juist.'],
        ['Wilhelmshaven', [8.12, 53.52], 'Aan de Jadeboezem, met de JadeWeserPort, de diepzee-containerhaven van Duitsland.'],
        ['Cuxhaven', [8.70, 53.865], 'Aan de monding van de Elbe, waar de schepen van en naar Hamburg langskomen en de boten naar Neuwerk vertrekken.'],
        ['Büsum', [8.86, 54.13], 'Een vissers- en vakantiehaven in Dithmarschen, bekend om zijn garnalenkotters.'],
        ['Sylt', [8.31, 54.905], 'Het grootste van de Noord-Friese Eilanden; auto’s gaan met de trein over de Hindenburgdamm of met de veerboot vanaf Rømø.'],
        ['Esbjerg', [8.45, 55.47], 'De grote Noordzeehaven van Denemarken en een centrum van windenergie op zee, met de veerboot naar Fanø.']
    ],
    ui: {
        // page and header
        'Where does the Wadden Sea end? · Wadden Sea SES Portal': 'Waar houdt de Waddenzee op? · SES-portaal Waddenzee',
        'Scroll to begin': 'Scroll om te beginnen',   // CSS content in layers.js (#header::after)
        'Credits and sources': 'Bronnen en verantwoording',
        'Neuwerk in the German Wadden Sea. Photo: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons': 'Neuwerk in de Duitse Waddenzee. Foto: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons',
        'Salt marsh at Noarderleech, Fryslân. Photo: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons': 'Kwelder bij Noarderleech, Fryslân. Foto: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons',
        'Dornumersiel, East Frisia: dike, harbour and polders. Photo: El Grafo, retouched by Saibo, CC BY-SA 3.0, Wikimedia Commons': 'Dornumersiel, Oost-Friesland: dijk, haven en polders. Foto: El Grafo, bewerkt door Saibo, CC BY-SA 3.0, Wikimedia Commons',
        'The Noorderhaven in Harlingen. Photo: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons': 'De Noorderhaven in Harlingen. Foto: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons',
        // legend
        'Legend': 'Legenda',
        '↑ Back to the story': '↑ Terug naar het verhaal',
        'WSR by height (−10 m to +5 m)': 'Waddenregio naar hoogte (−10 m tot +5 m)',
        'WSR by height (outline)': 'Waddenregio naar hoogte (omtrek)',
        'Ecological quality: 0 (degraded) → 1 (intact)': 'Ecologische kwaliteit: 0 (aangetast) → 1 (intact)',
        'Default units (NUTS 3 / LAU)': 'Standaardeenheden (NUTS 3 / LAU)',
        'Municipalities (LAU)': 'Gemeenten (LAU)',
        '12 nautical miles': '12 zeemijl',
        '24 nautical miles': '24 zeemijl',
        'SES land units': 'SES-landeenheden',
        'Sea: up to 24 NM': 'Zee: tot 24 NM',
        'Sea: up to 12 NM': 'Zee: tot 12 NM',
        'Sea: Wadden Sea (Baptist et al. 2019)': 'Zee: Waddenzee (Baptist et al. 2019)',
        '10 km from the coastline': '10 km van de kustlijn',
        'Broad SES (dashed)': 'SES breed (gestreept)',
        'Default SES (solid)': 'SES standaard (doorgetrokken)',
        'Narrow SES (dotted)': 'SES smal (gestippeld)',
        'Broad SES, for comparison (faint)': 'SES breed, ter vergelijking (vaag)',
        'Default SES, for comparison (faint)': 'SES standaard, ter vergelijking (vaag)',
        'Broad SES (bottom plate)': 'SES breed (onderste plaat)',
        'Default SES (middle plate)': 'SES standaard (middelste plaat)',
        'Narrow SES (top plate)': 'SES smal (bovenste plaat)',
        'Aerial photo © Beeldmateriaal Nederland / PDOK': 'Luchtfoto © Beeldmateriaal Nederland / PDOK',
        'Tidal flats, beaches and wetlands': 'Wadplaten, stranden en natte gebieden',
        'Wadden Sea (Baptist et al. 2019)': 'Waddenzee (Baptist et al. 2019)',
        'People per km², 0 → ≥ 500 (height and colour)': 'Inwoners per km², 0 → ≥ 500 (hoogte en kleur)',
        'Buildings in 3D (OpenStreetMap heights)': 'Gebouwen in 3D (hoogtes uit OpenStreetMap)',
        'Column height: area (km²)': 'Kolomhoogte: oppervlakte (km²)',
        'Column height: area, square-root scale': 'Kolomhoogte: oppervlakte, wortelschaal',
        // badges and plates
        'Broad · 65,304 km²': 'Breed · 65.304 km²',
        'Default · 47,667 km²': 'Standaard · 47.667 km²',
        'Narrow · 23,614 km²': 'Smal · 23.614 km²',
        'All three': 'Alle drie',
        'Broad SES': 'SES breed',
        'Default SES': 'SES standaard',
        'Narrow SES': 'SES smal',
        'The bottom plate': 'De onderste plaat',
        'The middle plate, 14 km up': 'De middelste plaat, 14 km hoog',
        'The top plate, 28 km up': 'De bovenste plaat, 28 km hoog',
        // countries and units (cards, search results)
        'Netherlands': 'Nederland',
        'Germany': 'Duitsland',
        'Denmark': 'Denemarken',
        'Municipality': 'Gemeente',
        'Municipalities': 'Gemeenten',
        'Kreis': 'Kreis',
        'Province': 'Provincie',
        'Provinces': 'Provincies',
        'COROP region': 'COROP-regio',
        'COROP regions': 'COROP-regio’s',
        'Area': 'Gebied',
        'This area': 'Dit gebied',
        // cards
        'people per km²': 'inwoners per km²',
        'km²': 'km²',
        'people': 'inwoners',
        'per km²': 'per km²',
        'nobody lives here': 'hier woont niemand',
        'This one': 'Deze',
        'Average': 'Gemiddeld',
        'Largest': 'Grootste',
        'Previous along the coast': 'Vorige langs de kust',
        'Next along the coast': 'Volgende langs de kust',
        'Close': 'Sluiten',
        'Back to the overview': 'Terug naar het overzicht',
        'km² in total': 'km² totaal',
        'km² land': 'km² land',
        'km² sea': 'km² zee',
        'Figures unavailable': 'Geen cijfers beschikbaar',
        'This spot lies in': 'Deze plek ligt in',
        'Outside the definitions shown': 'Buiten de getoonde definities',
        'km² together': 'km² samen',
        'Broad': 'Breed',
        'Default': 'Standaard',
        'Narrow': 'Smal',
        'inside': 'binnen',
        'outside': 'buiten',
        // navigation
        'Introduction': 'Inleiding',
        'A sea shaped by people': 'Een zee gevormd door mensen',
        'Landscape': 'Landschap',
        'The region by height': 'De regio op hoogte',
        'Lines': 'Lijnen',
        'Units on land, zones at sea': 'Eenheden op land, zones op zee',
        'Three definitions': 'Drie definities',
        'Broad, default and narrow': 'Breed, standaard en smal',
        'Explore': 'Verkennen',
        'Your own map, every layer': 'Je eigen kaart, alle lagen',
        'Story navigation': 'Verhaalnavigatie',
        'Copy a link to this chapter': 'Kopieer een link naar dit hoofdstuk',
        'Share this chapter': 'Deel dit hoofdstuk',
        'Share': 'Delen',
        'Link to this chapter copied': 'Link naar dit hoofdstuk gekopieerd',
        // find and tour
        'Find your town': 'Zoek je woonplaats',
        'e.g. Husum, Den Helder, Esbjerg': 'bijv. Husum, Den Helder, Esbjerg',   // placeholder attribute
        'Take the tour ›': 'Start de rondleiding ›',
        'Searching…': 'Zoeken…',
        'Nothing found near the Wadden Sea': 'Niets gevonden bij de Waddenzee',
        'The place search is not available right now': 'Plaatsen zoeken is nu niet beschikbaar',
        'Previous stop': 'Vorige stop',
        'Next stop': 'Volgende stop',
        // map credits (attribution control and the credit line)
        '© OpenStreetMap contributors': '© OpenStreetMap-bijdragers',
        '© EuroGeographics for the administrative boundaries · Population: Eurostat/GISCO, LAU 2024': '© EuroGeographics voor de bestuurlijke grenzen · Bevolking: Eurostat/GISCO, LAU 2024'
    },
    uiRe: [
        ['^Part (\\d+) of (\\d+)$', 'Deel $1 van $2'],
        ['^Tour · (\\d+) of (\\d+)$', 'Rondleiding · $1 van $2'],
        ['^(\\d+) of (\\d+) along the coast$', '$1 van $2 langs de kust'],
        ['shared (\\d+)(?:st|nd|rd|th) densest of (\\d+)', 'gedeeld $1e dichtstbevolkte van $2'],
        ['(\\d+)(?:st|nd|rd|th) densest of (\\d+)', '$1e dichtstbevolkte van $2'],
        ['(\\d+)(?:st|nd|rd|th) largest of (\\d+)', '$1e grootste van $2'],
        ['nobody lives here', 'hier woont niemand'],
        ['^People per km² · (\\d+) municipalities$', 'Inwoners per km² · $1 gemeenten'],
        ['^Area in km² · (\\d+) areas$', 'Oppervlakte in km² · $1 gebieden'],
        ['^Area in km² · (\\d+) municipalities$', 'Oppervlakte in km² · $1 gemeenten'],
        [' \\(one of (\\d+) with this name\\)', ' (een van $1 met deze naam)'],
        ['^([\\d.,]+) per km²$', '$1 per km²'],
        ['^Search all places for “(.+)” ›$', 'Alle plaatsen doorzoeken op “$1” ›'],
        ['^Municipalities(?= · )', 'Gemeenten'],
        ['^Municipality(?= · )', 'Gemeente'],
        ['^Provinces(?= · )', 'Provincies'],
        ['^Province(?= · )', 'Provincie'],
        ['^COROP regions(?= · )', 'COROP-regio’s'],
        ['^COROP region(?= · )', 'COROP-regio'],
        ['^Area(?= · )', 'Gebied'],
        [' · Netherlands\\b', ' · Nederland'],
        [' · Germany\\b', ' · Duitsland'],
        [' · Denmark\\b', ' · Denemarken']
    ]
};
