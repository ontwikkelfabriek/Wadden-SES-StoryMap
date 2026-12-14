// Danish (da) text for "Where does the Wadden Sea end?" (source: v24/config.js and v24/layers.js).
// Loads before config.js, so the dark-theme colour below reads WADDEN_THEME (set by dark.html) instead of WADDEN_DARK.
var WAD_T = {
    lang: 'da',
    head: {
        title: 'Hvor ender Vadehavet?',
        subtitle: 'Tre måder at trække grænsen for Vadehavet som socialøkologisk system',
        byline: 'Monzer H. Sarker og Frans J. Sijtsma\nFakultetet for Rumlige Videnskaber, Groningen Universitet, Nederlandene\nVadehavets SES-portal · november 2026 · Udkast'
    },
    ch: {
        why: { tag: '1 · Spørgsmålet', title: 'Et hav formet af mennesker',
            html: 'Vadehavet er mere end vadeflader og strandenge. Landbrug, fiskeri, havne, turisme og naturforvaltning på øerne og fastlandet er alle afhængige af det og forandrer det. Tilsammen udgør de et socialøkologisk system (SES): natur og mennesker, der former hinanden.<br><br>' +
                'For at studere systemet har vi brug for en linje på kortet. Naturen stopper ikke ved en kommunegrænse, men statistik om mennesker, job og arealanvendelse indsamles for administrative områder. SES-portalen bruger derfor tre afgrænsninger, fra bred til smal, hver bygget op af officielle administrative enheder.' },
        'part-landscape': { part: 'Del 1 af 3', title: 'Et landskab skabt af havet',
            lead: 'Vadeflader, strandenge og lave poldere: her har havet formet landet i tusinder af år.' },
        height: { tag: '2 · Referencen', title: 'Vadehavsregionen efter højde',
            html: 'Vores udgangspunkt er Vadehavsregionen afgrænset efter højde: alt land og hav langs kysten mellem 10 meter under og 5 meter over havniveau. Den dækker <b>36.753 km²</b> med vadefladerne, øerne, strandengene, de lavtliggende poldere ved kysten og det lave hav foran øerne.<br><br>' +
                'Det er Vadehavets <b>fysisk-geografiske kerne</b>: på land omfatter den de lavtliggende områder, hvor havet eller kysten engang lå, formet af havet gennem en lang historie. Linjen følger landskabet, ikke administrationen. Den er referencen, som de tre SES-afgrænsninger sammenlignes med.' },
        quality: { tag: '2 · Referencen', title: 'Regionens økologiske kvalitet',
            html: 'Inden for Vadehavsregionen har vi kortlagt den <b>økologiske kvalitet</b> for hver celle på 100 m, fra 0 (forringet) til 1 (intakt, som natur uden menneskeligt pres). Der findes ingen fælles kilde for land, vand og hav, så hvert domæne bruger sin egen:' +
                '<table><tr><th>Domæne</th><th>Kilde</th><th>Middel</th></tr>' +
                '<tr><td>Land</td><td>GLOBIO, gennemsnitlig artsforekomst (MSA)</td><td>0.27</td></tr>' +
                '<tr><td>Vand</td><td>Økologisk tilstand efter vandrammedirektivet</td><td>0.69</td></tr>' +
                '<tr><td>Hav</td><td>OSPAR-vurderinger</td><td>0.56</td></tr></table>' +
                'Kvaliteten er lav på landbrugsjorden på fastlandet og høj på øerne, strandengene og i selve Vadehavet. Kortet er en af de tre ingredienser i regionens Naturpoint.' },
        'part-lines': { part: 'Del 2 af 3', title: 'Linjer på land og til søs',
            lead: 'Diger, havne og kommunegrænser: de byggesten, mennesker bruger til at tegne Vadehavet på et kort.' },
        units: { tag: '3 · Byggesten', title: 'Administrative enheder på land',
            html: 'For at koble grænsen til statistik er landdelen bygget op af enhederne i det europæiske statistiske system (Eurostat). Hvert land bruger sine egne navne:' +
                '<table><tr><th>Niveau</th><th>Nederlandene</th><th>Tyskland</th><th>Danmark</th></tr>' +
                '<tr><td>LAU</td><td>Kommuner (Gemeenten)</td><td>Kommuner (Gemeinden)</td><td>Kommuner</td></tr>' +
                '<tr><td>NUTS 3</td><td>COROP-regioner</td><td>Kreise</td><td>Landsdele</td></tr>' +
                '<tr><td>NUTS 2</td><td>Provinser</td><td>Regierungsbezirke</td><td>Regioner</td></tr></table>' +
                'Kortet viser standardafgrænsningens større enheder (tykke linjer) og kommunerne inden for dem (tynde linjer). I alle tre afgrænsninger er Danmark repræsenteret af de samme fire kommuner: <a class="wad-act" data-fly="8.60,55.30,8.3" data-set="default" data-unit="Tønder|Esbjerg|Fanø|Varde">Tønder, Esbjerg, Fanø og Varde</a>.' },
        sea: { tag: '4 · Byggesten', title: 'Havzoner til søs',
            html: 'Til søs er der ingen kommuner, så afgrænsningerne bruger i stedet havzoner fra Marine Regions: søterritoriet ud til <b><a class="wad-act" data-flash="nm12-line" data-dim="nm24-line nm24-fill">12 sømil</a></b> (22 km) fra kysten og den tilstødende zone ud til <b><a class="wad-act" data-flash="nm24-line" data-dim="nm12-line nm12-fill">24 sømil</a></b> (44 km).<br><br>' +
                'Den smalle afgrænsning bruger en tredje, økologisk linje til søs: selve Vadehavet, som kommer senere i fortællingen.' },
        'part-people': { part: 'Del 3 af 3', title: 'Tre måder at trække linjen',
            lead: 'Fra den brede region til kystsamfundene: tre afgrænsninger af Vadehavet som socialøkologisk system.' },
        broad: { tag: 'Afgrænsning 1 af 3', title: 'Bred: klimaforandringernes skala',
            html: '<b>Land:</b> 4 nederlandske provinser (Groningen, Fryslân, Noord-Holland, Flevoland), 18 tyske Kreise og 4 danske kommuner. <b>Hav:</b> ud til 24 sømil.<br><br>' +
                'Den brede afgrænsning omfatter hele provinser og Kreise, herunder <a class="wad-act" data-fly="6.57,53.22,9.6">Groningen</a>, <a class="wad-act" data-fly="8.80,53.08,9.4">Bremen</a>, <a class="wad-act" data-fly="9.99,53.55,9.4">Hamburg</a> og, via provinsen Noord-Holland, <a class="wad-act" data-fly="4.90,52.37,9.6">Amsterdam</a>. Den er særlig relevant for beslutninger om havstigning og klimaforandringer og for at udforske deres virkninger og forvaltning, som rækker langt ind i landet. Tryk på en region for at zoome ind og se dens tal.' +
                '<div class="wad-stats"><div><b>65,304</b>km² i alt</div><div><b>29,010</b>km² land</div><div><b>36,294</b>km² hav</div></div>' },
        'broad-nh': { tag: 'Bred · Tæt på', title: 'Helt ned til Amsterdam',
            html: 'Fordi den brede afgrænsning tager hele provinser med, rækker den langt ud over kysten: Hele Noord-Holland og Flevoland er med, helt ned til Amsterdam.' },
        'default': { tag: 'Afgrænsning 2 af 3', title: 'Standard: den regionale skala',
            html: '<b>Land:</b> 6 nederlandske COROP-regioner (<a class="wad-act" data-fly="4.85,52.85,8.9">Kop van Noord-Holland</a>, Noord-Friesland, Zuidwest-Friesland, Oost-Groningen, Delfzijl en omgeving, Overig Groningen), de samme 18 tyske Kreise og 4 danske kommuner. <b>Hav:</b> ud til 12 sømil.<br><br>' +
                'COROP-regioner og Kreise ligger begge på niveauet NUTS 3, så den nederlandske og den tyske del er bygget op på samme statistiske niveau. Standardafgrænsningen er relevant for den regionale økonomi og den regionale forvaltning.' +
                '<div class="wad-stats"><div><b>47,667</b>km² i alt</div><div><b>24,875</b>km² land</div><div><b>22,792</b>km² hav</div></div>' },
        narrow: { tag: 'Afgrænsning 3 af 3', title: 'Smal: kystsamfundene',
            html: '<b>Land:</b> kun kystkommuner efter kysttypologien fra Eurostat: En kommune er en kystkommune, hvis den grænser op til kystlinjen eller har mindst halvdelen af sit areal inden for 10 km af den. Det giver 15 nederlandske, 310 tyske og 4 danske kommuner; tyske kommuner er meget mindre end nederlandske. <b>Hav:</b> <a class="wad-act" data-flash="baptist-line" data-dim="coast10-line">selve Vadehavet</a>, som kortlagt af Baptist et al. (2019).<br><br>' +
                'Den smalle afgrænsning omfatter de samfund, der er i direkte kontakt med Vadehavet: Den står for socialkulturel identitet og havets direkte indflydelse. Tryk på en kommune for at zoome ind og se dens tal.' +
                '<div class="wad-stats"><div><b>23,614</b>km² i alt</div><div><b>15,712</b>km² land</div><div><b>7,902</b>km² hav</div></div>' },
        flats: { tag: 'Smal · Til søs', title: 'Selve Vadehavet',
            html: 'Til søs tager den smalle afgrænsning hverken 12 eller 24 sømil, kun selve Vadehavet (<b>7.902 km²</b>): vadeflader, tidevandsrender og strandenge mellem øerne og fastlandet, her mellem Terschelling og Ameland.<br><br>' +
                'Ved lavvande falder det meste af vaderne tørt. Orme, skaldyr, fisk, fugle og sæler er alle afhængige af dem: De er hele systemets økologiske kerne.' },
        people: { tag: 'Smal · Mennesker', title: 'Hvor menneskene bor',
            html: 'Hver kommune rejser sig efter, hvor mange mennesker der bor pr. km². Tættest befolket er <a class="wad-act" data-fly="9.99,53.55,9.6" data-unit="Hamburg, Freie und Hansestadt">Hamburg</a> med 2.572, og byerne <a class="wad-act" data-fly="9.65,53.754,10.4" data-unit="Elmshorn, Stadt">Elmshorn</a> og <a class="wad-act" data-fly="9.80,53.66,10.4" data-unit="Pinneberg, Stadt">Pinneberg</a> ved Elben har over 2.000. De fleste kystkommuner er landlige; den mest øde er <a class="wad-act" data-fly="9.24,53.91,11" data-unit="Büttel">Büttel</a> ved Elben, 29 indbyggere, 3 pr. km². På <a class="wad-act" data-fly="6.89,53.64,11" data-unit="Nordseeinsel Memmert, gemfr. Gebiet">Memmert</a> og <a class="wad-act" data-fly="6.80,53.62,11" data-unit="Insel Lütje Hörn, gemfr. Gebiet">Lütje Hörn</a> bor der ingen.<br><br>' +
                'Blokkene stopper ved 500 pr. km², så kysten stadig kan ses ved siden af Hamburg, der alene rummer næsten halvdelen af menneskene.' +
                '<div class="wad-stats"><div><b>4.1</b>millioner mennesker</div><div><b>1.9</b>millioner i Hamburg</div><div><b>2.2</b>millioner i de andre 328</div></div>' },
        harlingen: { tag: 'Smal · Tæt på', title: 'Harlingen: inden for alle tre',
            html: 'En havneby ved Vadehavet med færgerne til <a class="wad-act" data-ferry="harlingen">Vlieland og Terschelling</a>. Som kystkommune hører den til den smalle afgrænsning og dermed også til standardafgrænsningen (Noord-Friesland) og den brede (Fryslân).<br><br>' +
                'Samfundene, der lever direkte med Vadehavet, er den kerne, som alle afgrænsninger deler.' },
        compare: { tag: '5 · Stablet', title: 'Fra bred til smal',
            html: 'På kortet ligger de tre oven på hinanden: bred nederst, standard ovenpå, smal øverst. Fra bred til smal skrumper SES fra 65.304 til 23.614 km². Den største forskel ligger til søs, fra 24 sømil til selve Vadehavet, og i det nederlandske bagland, fra provinser til kystkommuner.' +
                '<div class="wad-shrink"><div style="--c:#CC79A7;--w:100%"><span>Bred</span><i></i><em>65,304</em></div>' +
                '<div style="--c:' + ((typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark') ? '#56B4E9' : '#0072B2') + ';--w:73%"><span>Standard</span><i></i><em>47,667</em></div>' +
                '<div style="--c:#D55E00;--w:36.2%"><span>Smal</span><i></i><em>23,614</em></div></div>' +
                '<table><tr><th>Afgrænsning</th><th>Landenheder (NL / DE / DK)</th><th>Hav</th><th>km²</th></tr>' +
                '<tr><td style="color:#CC79A7"><b>Bred</b></td><td>Provinser / Kreise / kommuner</td><td>24 sm</td><td>65,304</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Standard</b></td><td>COROP-regioner / Kreise / kommuner</td><td>12 sm</td><td>47,667</td></tr>' +
                '<tr><td style="color:#D55E00"><b>Smal</b></td><td>Kystkommuner i alle tre lande</td><td>Vadehavet</td><td>23,614</td></tr></table>' +
                'Hvilken linje man bruger, afhænger af spørgsmålet: den brede til beslutninger om havstigning og klimaforandringer, standarden til den regionale økonomi og forvaltning, den smalle til socialkulturel identitet og havets direkte indflydelse.' },
        explore: { tag: '6 · Din tur', title: 'Udforsk selv kortet',
            html: 'Træk for at flytte kortet; hold Ctrl (⌘ på en Mac) nede, og scroll for at zoome. Klik på en blok for at se, hvor mange der bor der, eller på et andet sted for at se, hvilke afgrænsninger det ligger i. Med signaturforklaringen slår du lagene til og fra.<br><br>' +
                'På en telefon flytter du kortet med to fingre.' +
                '<div class="wad-find"><label class="wad-find-h" for="wad-find-q">Find din by</label><div class="wad-find-row">' +
                '<input id="wad-find-q" class="wad-find-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="fx Husum, Den Helder, Esbjerg">' +
                '<button type="button" class="wad-tour-go">Start turen ›</button></div><ul class="wad-find-list" role="listbox"></ul></div>' }
    },
    footerHead: 'Kilder og kreditering',
    footerGroups: function (PHOTOS, CC_BY_SA) {
        var T = { hero: 'Neuwerk i det tyske Vadehav (forside)', landscape: 'Strandeng ved Noarderleech, Fryslân (del 1)',
            lines: 'Dornumersiel, Østfrisland (del 2)', people: 'Noorderhaven i Harlingen (del 3)' };
        return [
            ['Data', [
                ['Administrative enheder', 'GISCO / Eurostat (LAU 2024, NUTS) og Statistics Netherlands (CBS); © EuroGeographics for de administrative grænser'],
                ['Befolkning', 'Eurostat/GISCO, LAU 2024, hentet 7. december 2026'],
                ['Kystkommuner', 'Efter <a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_coastal_areas" target="_blank">kysttypologien fra Eurostat</a>'],
                ['Havzoner', 'Marine Regions'],
                ['Vadehavsområdet', 'Baptist et al. (2019), Mendeley Data'],
                ['Vadehavsregionen efter højde', 'Projektdata'],
                ['Arealer', 'Målt i ETRS89 / UTM zone 32N']
            ]],
            ['Fotos', ['hero', 'landscape', 'lines', 'people'].map(function (k) {
                var p = PHOTOS[k];
                return ['<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file) + '" target="_blank">' + T[k] + '</a>',
                    p.author.replace('retouched by', 'retoucheret af') + ', <a href="' + CC_BY_SA[p.licence] + '" target="_blank">CC BY-SA ' + p.licence + '</a>, Wikimedia Commons'];
            })],
            ['Kort', [
                ['Baggrundskort', '© OpenStreetMap-bidragydere © CARTO'],
                ['Luftfoto (Harlingen)', '<a href="https://www.beeldmateriaal.nl/" target="_blank">Beeldmateriaal Nederland</a> via PDOK, CC BY 4.0'],
                ['Stedsøgning (Udforsk)', 'Nominatim, © OpenStreetMap-bidragydere'],
                ['Skabelon', '<a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre-skabelon til kortfortællinger</a> (opengeos, MIT)']
            ]]
        ];
    },
    terms: [
        ['\\bSES\\b(?!\\))', 'Socialøkologisk system: naturen og de mennesker, der bruger den, set som ét system, hvor hver del former den anden.'],
        ['\\bLAU\\b', 'Local Administrative Units: Eurostats navn for kommuner, de mindste områder i europæisk statistik.'],
        ['\\bNUTS 3\\b', 'Det laveste niveau af EU’s statistiske regioner (NUTS), fx de nederlandske COROP-regioner og de tyske Kreise.'],
        ['\\bNUTS 2\\b', 'Det mellemste niveau af EU’s statistiske regioner (NUTS), fx de nederlandske provinser.'],
        ['\\bCOROP\\b', 'Nederlandske statistiske regioner: grupper af kommuner omkring en central by, det nederlandske NUTS 3-niveau.'],
        ['\\bKreise\\b', 'Tyske kredse: landkredse (Landkreise) og byer, der udgør en kreds for sig selv. Det tyske NUTS 3-niveau.'],
        ['\\bLandsdele\\b', 'Danske statistiske regioner, det danske NUTS 3-niveau.'],
        ['\\bRegierungsbezirke\\b', 'Tyske regioner mellem en delstat og dens Kreise, det tyske NUTS 2-niveau; små delstater som Hamburg og Bremen tæller som en helhed.'],
        ['\\bRegioner\\b', 'Danmarks fem regioner, det danske NUTS 2-niveau.'],
        ['\\bsømil\\b', 'En sømil er 1.852 meter: 12 sømil er ca. 22 km, 24 sømil ca. 44 km.'],
        ['\\bsm\\b', 'Sømil; en sømil er 1.852 meter.'],
        ['\\bsøterritoriet\\b', 'Havet ud til 12 sømil fra kysten, hvor en stat har fuld suverænitet.'],
        ['\\btilstødende zone\\b', 'Bæltet fra 12 til 24 sømil, hvor en stat stadig kan håndhæve sine regler om told, skat, indvandring og sundhed.'],
        ['\\bEurostat\\b', 'Den Europæiske Unions statistikkontor.'],
        ['\\bGLOBIO\\b', 'En model, der anslår, hvor meget arealanvendelse, veje, kvælstof og klimaændringer mindsker biodiversiteten, udtrykt som MSA.'],
        ['\\bMSA\\b', 'Mean species abundance (gennemsnitlig artsforekomst): hvor meget der er tilbage af det oprindelige dyre- og planteliv sammenlignet med en uforstyrret tilstand, fra 0 til 1.'],
        ['\\bvandrammedirektivet\\b', 'EU’s vandrammedirektiv, der vurderer den økologiske tilstand i vandløb, søer og kystvande.'],
        ['\\bOSPAR\\b', 'Konventionen, der beskytter det nordøstlige Atlanterhav; dens vurderinger beskriver havets tilstand.'],
        ['\\bMarine Regions\\b', 'En onlinedatabase over havgrænser og marine stednavne, drevet af Flanders Marine Institute (VLIZ).'],
        ['\\bvadeflader(?:ne)?\\b', 'Mudder og sand, der falder tørt ved lavvande og oversvømmes ved højvande.'],
        ['\\bstrandenge(?:ne)?\\b', 'Græsklædt land langs kysten, som havet kun oversvømmer ved de højeste vandstande.'],
        ['\\bpoldere\\b', 'Lavt land vundet fra havet eller en sø, beskyttet af diger og holdt tørt ved pumpning.'],
        ['\\btidevandsrender\\b', 'Render gennem vadefladerne, der stadig fører vand ved lavvande.']
    ],
    tour: [
        ['Den Helder', [4.76, 52.955], 'Nordspidsen af Noord-Holland: hjemhavn for den nederlandske flåde og færgehavn til Texel.'],
        ['Harlingen', [5.415, 53.175], 'En havneby i Fryslân med færgerne til Vlieland og Terschelling.'],
        ['Lauwersoog', [6.21, 53.405], 'En fiskerihavn på dæmningen ved Lauwersmeer med færgen til Schiermonnikoog.'],
        ['Delfzijl', [6.93, 53.33], 'En havn ved Ems’ udmunding med Tyskland på den anden side af vandet.'],
        ['Norddeich', [7.16, 53.625], 'Havnen i Norden i Østfrisland med færgerne til Norderney og Juist.'],
        ['Wilhelmshaven', [8.12, 53.52], 'Ved Jadebusen med JadeWeserPort, Tysklands dybvandscontainerhavn.'],
        ['Cuxhaven', [8.70, 53.865], 'Ved Elbens munding, hvor skibene til og fra Hamburg passerer, og bådene til Neuwerk sejler fra.'],
        ['Büsum', [8.86, 54.13], 'En fiskeri- og feriehavn i Dithmarschen, kendt for sine rejekuttere.'],
        ['Sylt', [8.31, 54.905], 'Den største af de nordfrisiske øer; biler kommer over med toget ad Hindenburgdæmningen eller med færge fra Rømø.'],
        ['Esbjerg', [8.45, 55.47], 'Danmarks store Nordsøhavn og et centrum for havvind, med færgen til Fanø.']
    ],
    ui: {
        // page and header
        'Where does the Wadden Sea end? · Wadden Sea SES Portal': 'Hvor ender Vadehavet? · Vadehavets SES-portal',
        'Scroll to begin': 'Scroll for at begynde',   // CSS content in layers.js (#header::after)
        'Credits and sources': 'Kilder og kreditering',
        'Neuwerk in the German Wadden Sea. Photo: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons': 'Neuwerk i det tyske Vadehav. Foto: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons',
        'Salt marsh at Noarderleech, Fryslân. Photo: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons': 'Strandeng ved Noarderleech, Fryslân. Foto: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons',
        'Dornumersiel, East Frisia: dike, harbour and polders. Photo: El Grafo, retouched by Saibo, CC BY-SA 3.0, Wikimedia Commons': 'Dornumersiel, Østfrisland: dige, havn og poldere. Foto: El Grafo, retoucheret af Saibo, CC BY-SA 3.0, Wikimedia Commons',
        'The Noorderhaven in Harlingen. Photo: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons': 'Noorderhaven i Harlingen. Foto: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons',
        // legend
        'Legend': 'Signaturforklaring',
        '↑ Back to the story': '↑ Tilbage til fortællingen',
        'WSR by height (−10 m to +5 m)': 'Vadehavsregionen efter højde (−10 m til +5 m)',
        'WSR by height (outline)': 'Vadehavsregionen efter højde (omrids)',
        'Ecological quality: 0 (degraded) → 1 (intact)': 'Økologisk kvalitet: 0 (forringet) → 1 (intakt)',
        'Default units (NUTS 3 / LAU)': 'Standardenheder (NUTS 3 / LAU)',
        'Municipalities (LAU)': 'Kommuner (LAU)',
        '12 nautical miles': '12 sømil',
        '24 nautical miles': '24 sømil',
        'SES land units': 'SES-landenheder',
        'Sea: up to 24 NM': 'Hav: ud til 24 sm',
        'Sea: up to 12 NM': 'Hav: ud til 12 sm',
        'Sea: Wadden Sea (Baptist et al. 2019)': 'Hav: Vadehavet (Baptist et al. 2019)',
        '10 km from the coastline': '10 km fra kystlinjen',
        'Broad SES (dashed)': 'SES bred (stiplet)',
        'Default SES (solid)': 'SES standard (fuldt optrukket)',
        'Narrow SES (dotted)': 'SES smal (prikket)',
        'Broad SES, for comparison (faint)': 'SES bred, til sammenligning (svag)',
        'Default SES, for comparison (faint)': 'SES standard, til sammenligning (svag)',
        'Broad SES (bottom plate)': 'SES bred (nederste plade)',
        'Default SES (middle plate)': 'SES standard (midterste plade)',
        'Narrow SES (top plate)': 'SES smal (øverste plade)',
        'Aerial photo © Beeldmateriaal Nederland / PDOK': 'Luftfoto © Beeldmateriaal Nederland / PDOK',
        'Tidal flats, beaches and wetlands': 'Vadeflader, strande og vådområder',
        'Wadden Sea (Baptist et al. 2019)': 'Vadehavet (Baptist et al. 2019)',
        'People per km², 0 → ≥ 500 (height and colour)': 'Indbyggere pr. km², 0 → ≥ 500 (højde og farve)',
        'Buildings in 3D (OpenStreetMap heights)': 'Bygninger i 3D (højder fra OpenStreetMap)',
        'Column height: area (km²)': 'Søjlehøjde: areal (km²)',
        'Column height: area, square-root scale': 'Søjlehøjde: areal, kvadratrodsskala',
        // badges and plates
        'Broad · 65,304 km²': 'Bred · 65.304 km²',
        'Default · 47,667 km²': 'Standard · 47.667 km²',
        'Narrow · 23,614 km²': 'Smal · 23.614 km²',
        'All three': 'Alle tre',
        'Broad SES': 'SES bred',
        'Default SES': 'SES standard',
        'Narrow SES': 'SES smal',
        'The bottom plate': 'Den nederste plade',
        'The middle plate, 14 km up': 'Den midterste plade, 14 km oppe',
        'The top plate, 28 km up': 'Den øverste plade, 28 km oppe',
        // countries and units (cards, search results)
        'Netherlands': 'Nederlandene',
        'Germany': 'Tyskland',
        'Denmark': 'Danmark',
        'Municipality': 'Kommune',
        'Municipalities': 'Kommuner',
        'Kreis': 'Kreis',
        'Province': 'Provins',
        'Provinces': 'Provinser',
        'COROP region': 'COROP-region',
        'COROP regions': 'COROP-regioner',
        'Area': 'Område',
        'This area': 'Dette område',
        // cards
        'people per km²': 'indbyggere pr. km²',
        'km²': 'km²',
        'people': 'indbyggere',
        'per km²': 'pr. km²',
        'nobody lives here': 'her bor ingen',
        'This one': 'Denne',
        'Average': 'Gennemsnit',
        'Largest': 'Størst',
        'Previous along the coast': 'Forrige langs kysten',
        'Next along the coast': 'Næste langs kysten',
        'Close': 'Luk',
        'Back to the overview': 'Tilbage til oversigten',
        'km² in total': 'km² i alt',
        'km² land': 'km² land',
        'km² sea': 'km² hav',
        'Figures unavailable': 'Tallene er ikke tilgængelige',
        'This spot lies in': 'Dette sted ligger i',
        'Outside the definitions shown': 'Uden for de viste afgrænsninger',
        'km² together': 'km² tilsammen',
        'Broad': 'Bred',
        'Default': 'Standard',
        'Narrow': 'Smal',
        'inside': 'inden for',
        'outside': 'uden for',
        // navigation
        'Introduction': 'Indledning',
        'A sea shaped by people': 'Et hav formet af mennesker',
        'Landscape': 'Landskab',
        'The region by height': 'Regionen efter højde',
        'Lines': 'Linjer',
        'Units on land, zones at sea': 'Enheder på land, zoner til søs',
        'Three definitions': 'Tre afgrænsninger',
        'Broad, default and narrow': 'Bred, standard og smal',
        'Explore': 'Udforsk',
        'Your own map, every layer': 'Dit eget kort, alle lag',
        'Story navigation': 'Navigation i fortællingen',
        'Copy a link to this chapter': 'Kopiér et link til dette kapitel',
        'Share this chapter': 'Del dette kapitel',
        'Share': 'Del',
        'Link to this chapter copied': 'Link til dette kapitel er kopieret',
        // find and tour
        'Find your town': 'Find din by',
        'e.g. Husum, Den Helder, Esbjerg': 'fx Husum, Den Helder, Esbjerg',   // placeholder attribute
        'Take the tour ›': 'Start turen ›',
        'Searching…': 'Søger…',
        'Nothing found near the Wadden Sea': 'Intet fundet ved Vadehavet',
        'The place search is not available right now': 'Stedsøgningen er ikke tilgængelig lige nu',
        'Previous stop': 'Forrige stop',
        'Next stop': 'Næste stop',
        // map credits (attribution control and the credit line)
        '© OpenStreetMap contributors': '© OpenStreetMap-bidragydere',
        '© EuroGeographics for the administrative boundaries · Population: Eurostat/GISCO, LAU 2024': '© EuroGeographics for de administrative grænser · Befolkning: Eurostat/GISCO, LAU 2024'
    },
    uiRe: [
        ['^Part (\\d+) of (\\d+)$', 'Del $1 af $2'],
        ['^Tour · (\\d+) of (\\d+)$', 'Tur · $1 af $2'],
        ['^(\\d+) of (\\d+) along the coast$', '$1 af $2 langs kysten'],
        ['shared (\\d+)(?:st|nd|rd|th) densest of (\\d+)', 'delt nr. $1 af $2 efter befolkningstæthed'],
        ['(\\d+)(?:st|nd|rd|th) densest of (\\d+)', 'nr. $1 af $2 efter befolkningstæthed'],
        ['(\\d+)(?:st|nd|rd|th) largest of (\\d+)', 'nr. $1 af $2 efter areal'],
        ['nobody lives here', 'her bor ingen'],
        ['^People per km² · (\\d+) municipalities$', 'Indbyggere pr. km² · $1 kommuner'],
        ['^Area in km² · (\\d+) areas$', 'Areal i km² · $1 områder'],
        ['^Area in km² · (\\d+) municipalities$', 'Areal i km² · $1 kommuner'],
        [' \\(one of (\\d+) with this name\\)', ' (en af $1 med dette navn)'],
        ['^([\\d.,]+) per km²$', '$1 pr. km²'],
        ['^Search all places for “(.+)” ›$', 'Søg blandt alle steder efter “$1” ›'],
        ['^Municipalities(?= · )', 'Kommuner'],
        ['^Municipality(?= · )', 'Kommune'],
        ['^Provinces(?= · )', 'Provinser'],
        ['^Province(?= · )', 'Provins'],
        ['^COROP regions(?= · )', 'COROP-regioner'],
        ['^COROP region(?= · )', 'COROP-region'],
        ['^Area(?= · )', 'Område'],
        [' · Netherlands\\b', ' · Nederlandene'],
        [' · Germany\\b', ' · Tyskland'],
        [' · Denmark\\b', ' · Danmark']
    ]
};
