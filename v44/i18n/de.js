// German (de) text for "Where does the Wadden Sea end?" (source: v24/config.js and v24/layers.js).
// Loads before config.js, so the dark-theme colour below reads WADDEN_THEME (set by dark.html) instead of WADDEN_DARK.
var WAD_T = {
    lang: 'de',
    head: {
        title: 'Wo endet das Wattenmeer?',
        subtitle: 'Drei Wege, die Grenze des Wattenmeers als sozial-ökologisches System zu ziehen',
        byline: 'Monzer H. Sarker und Frans J. Sijtsma\nFakultät für Raumwissenschaften, Universität Groningen, Niederlande\nSES-Portal Wattenmeer · November 2026 · Entwurf'
    },
    ch: {
        why: { tag: '1 · Die Frage', title: 'Ein von Menschen geprägtes Meer',
            html: 'Das Wattenmeer ist mehr als Wattflächen und Salzwiesen. Landwirte, Fischer, Häfen, Tourismus und Naturschutz auf den Inseln und dem Festland hängen von ihm ab und verändern es. Zusammen bilden sie ein sozial-ökologisches System (SES): Natur und Menschen, die sich gegenseitig prägen.<br><br>' +
                'Um dieses System zu untersuchen, brauchen wir eine Linie auf der Karte. Die Natur endet nicht an einer Gemeindegrenze, doch Statistiken über Menschen, Arbeitsplätze und Landnutzung werden für Verwaltungsgebiete erhoben. Das SES-Portal nutzt daher drei Abgrenzungen, von weit bis eng, jede aus amtlichen Verwaltungseinheiten aufgebaut.' },
        'part-landscape': { part: 'Teil 1 von 3', title: 'Eine Landschaft, vom Meer gemacht',
            lead: 'Wattflächen, Salzwiesen und tief liegende Polder: Hier formt das Meer seit Jahrtausenden das Land.' },
        height: { tag: '2 · Die Referenz', title: 'Die Wattenmeerregion nach Höhe',
            html: 'Unser Ausgangspunkt ist die nach Höhe abgegrenzte Wattenmeerregion: alles Land und Meer entlang der Küste zwischen 10 Metern unter und 5 Metern über dem Meeresspiegel. Sie umfasst <b>36.753 km²</b>, mit den Wattflächen, den Inseln, den Salzwiesen, den tief liegenden Poldern an der Küste und dem flachen Meer vor den Inseln.<br><br>' +
                'Dies ist der <b>physisch-geografische Kern</b> des Wattenmeers: An Land umfasst er die tief liegenden Gebiete, wo früher das Meer oder die Küste lag, in einer langen Geschichte vom Meer geformt. Die Linie folgt der Landschaft, nicht der Verwaltung. Sie ist die Referenz, mit der die drei SES-Abgrenzungen verglichen werden.' },
        quality: { tag: '2 · Die Referenz', title: 'Ökologische Qualität der Region',
            html: 'Innerhalb der Wattenmeerregion haben wir die <b>ökologische Qualität</b> für jede 100-m-Zelle kartiert, von 0 (beeinträchtigt) bis 1 (intakt, wie Natur ohne menschlichen Druck). Es gibt keine gemeinsame Quelle für Land, Wasser und Meer, daher nutzt jeder Bereich seine eigene:' +
                '<table><tr><th>Bereich</th><th>Quelle</th><th>Mittel</th></tr>' +
                '<tr><td>Land</td><td>GLOBIO, mittlere Artenhäufigkeit (MSA)</td><td>0.27</td></tr>' +
                '<tr><td>Wasser</td><td>Ökologischer Zustand nach WRRL</td><td>0.69</td></tr>' +
                '<tr><td>Meer</td><td>OSPAR-Bewertungen</td><td>0.56</td></tr></table>' +
                'Die Qualität ist niedrig auf den Agrarflächen des Festlands und hoch auf den Inseln, den Salzwiesen und im Wattenmeer selbst. Diese Karte ist eine der drei Zutaten der Naturpunkte der Region.' },
        'part-lines': { part: 'Teil 2 von 3', title: 'Linien an Land und auf See',
            lead: 'Deiche, Häfen und Gemeindegrenzen: die Bausteine, mit denen Menschen das Wattenmeer auf die Karte zeichnen.' },
        units: { tag: '3 · Bausteine', title: 'Verwaltungseinheiten an Land',
            html: 'Um die Grenze mit Statistiken zu verknüpfen, wird der Landteil aus den Einheiten des Europäischen Statistischen Systems (Eurostat) gebildet. Jedes Land verwendet eigene Namen:' +
                '<table><tr><th>Ebene</th><th>Niederlande</th><th>Deutschland</th><th>Dänemark</th></tr>' +
                '<tr><td>LAU</td><td>Gemeinden (Gemeenten)</td><td>Gemeinden</td><td>Kommunen (Kommuner)</td></tr>' +
                '<tr><td>NUTS 3</td><td>COROP-Regionen</td><td>Kreise</td><td>Landsdele</td></tr>' +
                '<tr><td>NUTS 2</td><td>Provinzen</td><td>Regierungsbezirke</td><td>Regioner</td></tr></table>' +
                'Die Karte zeigt die größeren Einheiten der Standardabgrenzung (dicke Linien) und die Gemeinden darin (dünne Linien). In allen drei Abgrenzungen ist Dänemark durch dieselben vier Kommunen vertreten: <a class="wad-act" data-fly="8.60,55.30,8.3" data-set="default" data-unit="Tønder|Esbjerg|Fanø|Varde">Tønder, Esbjerg, Fanø und Varde</a>.' },
        sea: { tag: '4 · Bausteine', title: 'Meereszonen auf See',
            html: 'Auf See gibt es keine Gemeinden, daher nutzen die Abgrenzungen dort Meereszonen von Marine Regions: das Küstenmeer bis <b><a class="wad-act" data-flash="nm12-line" data-dim="nm24-line nm24-fill">12 Seemeilen</a></b> (22 km) vor der Küste und die Anschlusszone bis <b><a class="wad-act" data-flash="nm24-line" data-dim="nm12-line nm12-fill">24 Seemeilen</a></b> (44 km).<br><br>' +
                'Die enge Abgrenzung nutzt auf See eine dritte, ökologische Linie: das Wattenmeer selbst, das später in der Geschichte folgt.' },
        'part-people': { part: 'Teil 3 von 3', title: 'Drei Wege, die Linie zu ziehen',
            lead: 'Von der weiten Region bis zu den Küstengemeinden: drei Abgrenzungen des Wattenmeers als sozial-ökologisches System.' },
        broad: { tag: 'Abgrenzung 1 von 3', title: 'Weit: die Ebene des Klimawandels',
            html: '<b>Land:</b> 4 niederländische Provinzen (Groningen, Fryslân, Noord-Holland, Flevoland), 18 deutsche Kreise und 4 dänische Kommunen. <b>Meer:</b> bis 24 Seemeilen.<br><br>' +
                'Die weite Abgrenzung umfasst ganze Provinzen und Kreise, darunter <a class="wad-act" data-fly="6.57,53.22,9.6">Groningen</a>, <a class="wad-act" data-fly="8.80,53.08,9.4">Bremen</a>, <a class="wad-act" data-fly="9.99,53.55,9.4">Hamburg</a> und, über die Provinz Noord-Holland, <a class="wad-act" data-fly="4.90,52.37,9.6">Amsterdam</a>. Sie ist besonders relevant für Entscheidungen über Meeresspiegelanstieg und Klimawandel und für die Erkundung ihrer Folgen und ihrer Steuerung, die weit ins Binnenland reichen. Tippen Sie auf eine Region, um hineinzuzoomen und ihre Zahlen zu sehen.' +
                '<div class="wad-stats"><div><b>65,304</b>km² insgesamt</div><div><b>29,010</b>km² Land</div><div><b>36,294</b>km² Meer</div></div>' },
        'broad-nh': { tag: 'Weit · Nahaufnahme', title: 'Bis nach Amsterdam',
            html: 'Weil die weite Abgrenzung ganze Provinzen nimmt, reicht sie weit über die Küste hinaus: Ganz Noord-Holland und Flevoland gehören dazu, bis nach Amsterdam.' },
        'default': { tag: 'Abgrenzung 2 von 3', title: 'Standard: die regionale Ebene',
            html: '<b>Land:</b> 6 niederländische COROP-Regionen (<a class="wad-act" data-fly="4.85,52.85,8.9">Kop van Noord-Holland</a>, Noord-Friesland, Zuidwest-Friesland, Oost-Groningen, Delfzijl en omgeving, Overig Groningen), dieselben 18 deutschen Kreise und 4 dänischen Kommunen. <b>Meer:</b> bis 12 Seemeilen.<br><br>' +
                'COROP-Regionen und Kreise liegen beide auf der Ebene NUTS 3, sodass der niederländische und der deutsche Teil auf derselben statistischen Ebene aufgebaut sind. Die Standardabgrenzung ist relevant für die regionale Wirtschaft und die regionale Verwaltung.' +
                '<div class="wad-stats"><div><b>47,667</b>km² insgesamt</div><div><b>24,875</b>km² Land</div><div><b>22,792</b>km² Meer</div></div>' },
        narrow: { tag: 'Abgrenzung 3 von 3', title: 'Eng: die Küstengemeinden',
            html: '<b>Land:</b> nur Küstengemeinden nach der Küstentypologie von Eurostat: Eine Gemeinde gilt als Küstengemeinde, wenn sie an die Küstenlinie grenzt oder mindestens die Hälfte ihrer Fläche innerhalb von 10 km davon liegt. Das ergibt 15 niederländische, 310 deutsche und 4 dänische Gemeinden; deutsche Gemeinden sind viel kleiner als niederländische. <b>Meer:</b> <a class="wad-act" data-flash="baptist-line" data-dim="coast10-line">das Wattenmeer selbst</a>, wie von Baptist et al. (2019) kartiert.<br><br>' +
                'Die enge Abgrenzung umfasst die Gemeinschaften, die in direktem Kontakt mit dem Wattenmeer stehen: Sie steht für sozial-kulturelle Identität und den direkten Einfluss des Meeres. Tippen Sie auf eine Gemeinde, um hineinzuzoomen und ihre Zahlen zu sehen.' +
                '<div class="wad-stats"><div><b>23,614</b>km² insgesamt</div><div><b>15,712</b>km² Land</div><div><b>7,902</b>km² Meer</div></div>' },
        flats: { tag: 'Eng · Auf See', title: 'Das Wattenmeer selbst',
            html: 'Auf See nimmt die enge Abgrenzung weder 12 noch 24 Seemeilen, sondern nur das Wattenmeer selbst (<b>7.902 km²</b>): die Wattflächen, Priele und Salzwiesen zwischen den Inseln und dem Festland, hier zwischen Terschelling und Ameland.<br><br>' +
                'Bei Ebbe fällt der größte Teil des Watts trocken. Würmer, Muscheln, Fische, Vögel und Seehunde sind alle darauf angewiesen: Es ist der ökologische Kern des ganzen Systems.' },
        people: { tag: 'Eng · Menschen', title: 'Wo die Menschen leben',
            html: 'Jede Gemeinde ragt so hoch auf, wie viele Menschen dort pro km² leben. Am dichtesten besiedelt ist <a class="wad-act" data-fly="9.99,53.55,9.6" data-unit="Hamburg, Freie und Hansestadt">Hamburg</a> mit 2.572, und die Elbstädte <a class="wad-act" data-fly="9.65,53.754,10.4" data-unit="Elmshorn, Stadt">Elmshorn</a> und <a class="wad-act" data-fly="9.80,53.66,10.4" data-unit="Pinneberg, Stadt">Pinneberg</a> haben über 2.000. Die meisten Küstengemeinden sind ländlich; am leersten ist <a class="wad-act" data-fly="9.24,53.91,11" data-unit="Büttel">Büttel</a> an der Elbe, 29 Menschen, 3 pro km². Auf <a class="wad-act" data-fly="6.89,53.64,11" data-unit="Nordseeinsel Memmert, gemfr. Gebiet">Memmert</a> und <a class="wad-act" data-fly="6.80,53.62,11" data-unit="Insel Lütje Hörn, gemfr. Gebiet">Lütje Hörn</a> lebt niemand.<br><br>' +
                'Die Blöcke enden bei 500 pro km², damit die Küste neben Hamburg sichtbar bleibt, wo allein fast die Hälfte der Menschen lebt.' +
                '<div class="wad-stats"><div><b>4.1</b>Millionen Menschen</div><div><b>1.9</b>Millionen in Hamburg</div><div><b>2.2</b>Millionen in den übrigen 328</div></div>' },
        harlingen: { tag: 'Eng · Nahaufnahme', title: 'Harlingen: in allen dreien',
            html: 'Eine Hafenstadt am Wattenmeer, mit den Fähren nach <a class="wad-act" data-ferry="harlingen">Vlieland und Terschelling</a>. Als Küstengemeinde gehört sie zur engen Abgrenzung und damit auch zur Standardabgrenzung (Noord-Friesland) und zur weiten (Fryslân).<br><br>' +
                'Die Gemeinschaften, die direkt mit dem Wattenmeer leben, sind der Kern, den jede Abgrenzung teilt.' },
        compare: { tag: '5 · Gestapelt', title: 'Von weit bis eng',
            html: 'Auf der Karte liegen die drei übereinander: weit am Boden, Standard darüber, eng ganz oben. Von weit bis eng schrumpft das SES von 65.304 auf 23.614 km². Der größte Unterschied liegt auf See, von 24 Seemeilen bis zum Wattenmeer selbst, und im niederländischen Hinterland, von Provinzen bis zu Küstengemeinden.' +
                '<div class="wad-shrink"><div style="--c:#CC79A7;--w:100%"><span>Weit</span><i></i><em>65,304</em></div>' +
                '<div style="--c:' + ((typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark') ? '#56B4E9' : '#0072B2') + ';--w:73%"><span>Standard</span><i></i><em>47,667</em></div>' +
                '<div style="--c:#D55E00;--w:36.2%"><span>Eng</span><i></i><em>23,614</em></div></div>' +
                '<table><tr><th>Abgrenzung</th><th>Landeinheiten (NL / DE / DK)</th><th>Meer</th><th>km²</th></tr>' +
                '<tr><td style="color:#CC79A7"><b>Weit</b></td><td>Provinzen / Kreise / Kommunen</td><td>24 sm</td><td>65,304</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Standard</b></td><td>COROP-Regionen / Kreise / Kommunen</td><td>12 sm</td><td>47,667</td></tr>' +
                '<tr><td style="color:#D55E00"><b>Eng</b></td><td>Küstengemeinden in allen drei Ländern</td><td>Wattenmeer</td><td>23,614</td></tr></table>' +
                'Welche Linie man nimmt, hängt von der Frage ab: die weite für Entscheidungen über Meeresspiegelanstieg und Klimawandel, die Standardlinie für regionale Wirtschaft und Verwaltung, die enge für sozial-kulturelle Identität und den direkten Einfluss des Meeres.' },
        explore: { tag: '6 · Sie sind dran', title: 'Erkunden Sie die Karte selbst',
            html: 'Ziehen Sie, um die Karte zu verschieben; halten Sie Strg (⌘ auf dem Mac) gedrückt und scrollen Sie, um zu zoomen. Klicken Sie auf einen Block für die Menschen, die dort leben, oder auf eine andere Stelle, um zu sehen, in welchen Abgrenzungen sie liegt. Die Legende schaltet die Ebenen ein und aus.<br><br>' +
                'Auf dem Smartphone verschieben Sie die Karte mit zwei Fingern.' +
                '<div class="wad-find"><label class="wad-find-h" for="wad-find-q">Finden Sie Ihren Ort</label><div class="wad-find-row">' +
                '<input id="wad-find-q" class="wad-find-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="z. B. Husum, Den Helder, Esbjerg">' +
                '<button type="button" class="wad-tour-go">Tour starten ›</button></div><ul class="wad-find-list" role="listbox"></ul></div>' }
    },
    footerHead: 'Quellen und Nachweise',
    footerGroups: function (PHOTOS, CC_BY_SA) {
        var T = { hero: 'Neuwerk im deutschen Wattenmeer (Titelseite)', landscape: 'Salzwiese bei Noarderleech, Fryslân (Teil 1)',
            lines: 'Dornumersiel, Ostfriesland (Teil 2)', people: 'Der Noorderhaven in Harlingen (Teil 3)' };
        return [
            ['Daten', [
                ['Verwaltungseinheiten', 'GISCO / Eurostat (LAU 2024, NUTS) und Statistics Netherlands (CBS); © EuroGeographics für die Verwaltungsgrenzen'],
                ['Bevölkerung', 'Eurostat/GISCO, LAU 2024, abgerufen am 7. Dezember 2026'],
                ['Küstengemeinden', 'Nach der <a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_coastal_areas" target="_blank">Küstentypologie von Eurostat</a>'],
                ['Meereszonen', 'Marine Regions'],
                ['Wattenmeergebiet', 'Baptist et al. (2019), Mendeley Data'],
                ['Wattenmeerregion nach Höhe', 'Projektdaten'],
                ['Flächen', 'Gemessen in ETRS89 / UTM-Zone 32N']
            ]],
            ['Fotos', ['hero', 'landscape', 'lines', 'people'].map(function (k) {
                var p = PHOTOS[k];
                return ['<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file) + '" target="_blank">' + T[k] + '</a>',
                    p.author.replace('retouched by', 'retuschiert von') + ', <a href="' + CC_BY_SA[p.licence] + '" target="_blank">CC BY-SA ' + p.licence + '</a>, Wikimedia Commons'];
            })],
            ['Karte', [
                ['Grundkarte', '© OpenStreetMap-Mitwirkende © CARTO'],
                ['Luftbild (Harlingen)', '<a href="https://www.beeldmateriaal.nl/" target="_blank">Beeldmateriaal Nederland</a> via PDOK, CC BY 4.0'],
                ['Ortssuche (Erkunden)', 'Nominatim, © OpenStreetMap-Mitwirkende'],
                ['Story-Vorlage', '<a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre-Vorlage für Kartengeschichten</a> (opengeos, MIT)']
            ]]
        ];
    },
    terms: [
        ['\\bSES\\b(?!\\))', 'Sozial-ökologisches System: die Natur und die Menschen, die sie nutzen, als ein System betrachtet, in dem jedes das andere prägt.'],
        ['\\bLAU\\b', 'Local Administrative Units: der Eurostat-Name für Gemeinden, die kleinsten Gebiete der europäischen Statistik.'],
        ['\\bNUTS 3\\b', 'Die kleinste Ebene der statistischen Regionen der EU (NUTS), etwa die niederländischen COROP-Regionen und die deutschen Kreise.'],
        ['\\bNUTS 2\\b', 'Die mittlere Ebene der statistischen Regionen der EU (NUTS), etwa die niederländischen Provinzen.'],
        ['\\bCOROP\\b', 'Niederländische Statistikregionen: Gruppen von Gemeinden um eine zentrale Stadt, die niederländische Ebene NUTS 3.'],
        ['\\bKreise\\b', 'Landkreise und kreisfreie Städte, die deutsche Ebene NUTS 3.'],
        ['\\bLandsdele\\b', 'Dänische Statistikregionen, die dänische Ebene NUTS 3.'],
        ['\\bRegierungsbezirke\\b', 'Regionen zwischen einem Bundesland und seinen Kreisen, die deutsche Ebene NUTS 2; kleine Länder wie Hamburg und Bremen zählen als Ganzes.'],
        ['\\bRegioner\\b', 'Die fünf Regionen Dänemarks, die dänische Ebene NUTS 2.'],
        ['\\bSeemeilen\\b', 'Eine Seemeile sind 1.852 Meter: 12 Seemeilen sind etwa 22 km, 24 etwa 44 km.'],
        ['\\bsm\\b', 'Seemeilen; eine Seemeile sind 1.852 Meter.'],
        ['\\bKüstenmeer\\b', 'Das Meer bis 12 Seemeilen vor der Küste, in dem ein Staat volle Hoheitsgewalt hat.'],
        ['\\bAnschlusszone\\b', 'Der Streifen von 12 bis 24 Seemeilen, in dem ein Staat noch seine Zoll-, Steuer-, Einwanderungs- und Gesundheitsgesetze durchsetzen darf.'],
        ['\\bEurostat\\b', 'Das Statistikamt der Europäischen Union.'],
        ['\\bGLOBIO\\b', 'Ein Modell, das schätzt, wie stark Landnutzung, Straßen, Stickstoff und Klimawandel die Biodiversität verringern, ausgedrückt als MSA.'],
        ['\\bMSA\\b', 'Mean species abundance (mittlere Artenhäufigkeit): wie viel von der ursprünglichen Tier- und Pflanzenwelt im Vergleich zu einem ungestörten Zustand übrig ist, von 0 bis 1.'],
        ['\\bWRRL\\b', 'Die EU-Wasserrahmenrichtlinie, die den ökologischen Zustand von Flüssen, Seen und Küstengewässern bewertet.'],
        ['\\bOSPAR\\b', 'Das Übereinkommen zum Schutz des Nordostatlantiks; seine Bewertungen beschreiben den Zustand des Meeres.'],
        ['\\bMarine Regions\\b', 'Eine Online-Datenbank von Meeresgrenzen und maritimen Ortsnamen, betrieben vom Flanders Marine Institute (VLIZ).'],
        ['\\bWattflächen\\b', 'Schlick und Sand, die bei Ebbe trockenfallen und bei Flut überspült werden.'],
        ['\\bSalzwiesen\\b', 'Bewachsenes Land an der Küste, das das Meer nur bei den höchsten Fluten überspült.'],
        ['\\bPoldern?\\b', 'Niedriges Land, dem Meer oder einem See abgewonnen, durch Deiche geschützt und durch Pumpen trocken gehalten.'],
        ['\\bPriele\\b', 'Rinnen durch das Watt, die auch bei Ebbe Wasser führen.']
    ],
    tour: [
        ['Den Helder', [4.76, 52.955], 'Die Nordspitze von Noord-Holland: Heimathafen der niederländischen Marine und Fährhafen nach Texel.'],
        ['Harlingen', [5.415, 53.175], 'Eine Hafenstadt in Fryslân, mit den Fähren nach Vlieland und Terschelling.'],
        ['Lauwersoog', [6.21, 53.405], 'Ein Fischereihafen am Damm des Lauwersmeers, mit der Fähre nach Schiermonnikoog.'],
        ['Delfzijl', [6.93, 53.33], 'Ein Hafen an der Emsmündung, mit Deutschland am anderen Ufer.'],
        ['Norddeich', [7.16, 53.625], 'Der Hafen von Norden in Ostfriesland, mit den Fähren nach Norderney und Juist.'],
        ['Wilhelmshaven', [8.12, 53.52], 'Am Jadebusen, mit dem JadeWeserPort, Deutschlands Tiefwasser-Containerhafen.'],
        ['Cuxhaven', [8.70, 53.865], 'An der Elbmündung, wo die Schiffe von und nach Hamburg vorbeifahren und die Boote nach Neuwerk ablegen.'],
        ['Büsum', [8.86, 54.13], 'Ein Fischerei- und Ferienhafen in Dithmarschen, bekannt für seine Krabbenkutter.'],
        ['Sylt', [8.31, 54.905], 'Die größte der Nordfriesischen Inseln; Autos fahren mit dem Zug über den Hindenburgdamm oder mit der Fähre von Rømø.'],
        ['Esbjerg', [8.45, 55.47], 'Dänemarks großer Nordseehafen und ein Zentrum der Offshore-Windenergie, mit der Fähre nach Fanø.']
    ],
    ui: {
        // page and header
        'Where does the Wadden Sea end? · Wadden Sea SES Portal': 'Wo endet das Wattenmeer? · SES-Portal Wattenmeer',
        'Scroll to begin': 'Zum Starten scrollen',   // CSS content in layers.js (#header::after)
        'Credits and sources': 'Quellen und Nachweise',
        'Neuwerk in the German Wadden Sea. Photo: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons': 'Neuwerk im deutschen Wattenmeer. Foto: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons',
        'Salt marsh at Noarderleech, Fryslân. Photo: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons': 'Salzwiese bei Noarderleech, Fryslân. Foto: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons',
        'Dornumersiel, East Frisia: dike, harbour and polders. Photo: El Grafo, retouched by Saibo, CC BY-SA 3.0, Wikimedia Commons': 'Dornumersiel, Ostfriesland: Deich, Hafen und Polder. Foto: El Grafo, retuschiert von Saibo, CC BY-SA 3.0, Wikimedia Commons',
        'The Noorderhaven in Harlingen. Photo: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons': 'Der Noorderhaven in Harlingen. Foto: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons',
        // legend
        'Legend': 'Legende',
        '↑ Back to the story': '↑ Zurück zur Geschichte',
        'WSR by height (−10 m to +5 m)': 'Wattenmeerregion nach Höhe (−10 m bis +5 m)',
        'WSR by height (outline)': 'Wattenmeerregion nach Höhe (Umriss)',
        'Ecological quality: 0 (degraded) → 1 (intact)': 'Ökologische Qualität: 0 (beeinträchtigt) → 1 (intakt)',
        'Default units (NUTS 3 / LAU)': 'Standardeinheiten (NUTS 3 / LAU)',
        'Municipalities (LAU)': 'Gemeinden (LAU)',
        '12 nautical miles': '12 Seemeilen',
        '24 nautical miles': '24 Seemeilen',
        'SES land units': 'SES-Landeinheiten',
        'Sea: up to 24 NM': 'Meer: bis 24 sm',
        'Sea: up to 12 NM': 'Meer: bis 12 sm',
        'Sea: Wadden Sea (Baptist et al. 2019)': 'Meer: Wattenmeer (Baptist et al. 2019)',
        '10 km from the coastline': '10 km von der Küstenlinie',
        'Broad SES (dashed)': 'SES weit (gestrichelt)',
        'Default SES (solid)': 'SES Standard (durchgezogen)',
        'Narrow SES (dotted)': 'SES eng (gepunktet)',
        'Broad SES, for comparison (faint)': 'SES weit, zum Vergleich (blass)',
        'Default SES, for comparison (faint)': 'SES Standard, zum Vergleich (blass)',
        'Broad SES (bottom plate)': 'SES weit (untere Platte)',
        'Default SES (middle plate)': 'SES Standard (mittlere Platte)',
        'Narrow SES (top plate)': 'SES eng (obere Platte)',
        'Aerial photo © Beeldmateriaal Nederland / PDOK': 'Luftbild © Beeldmateriaal Nederland / PDOK',
        'Tidal flats, beaches and wetlands': 'Wattflächen, Strände und Feuchtgebiete',
        'Wadden Sea (Baptist et al. 2019)': 'Wattenmeer (Baptist et al. 2019)',
        'People per km², 0 → ≥ 500 (height and colour)': 'Menschen pro km², 0 → ≥ 500 (Höhe und Farbe)',
        'Buildings in 3D (OpenStreetMap heights)': 'Gebäude in 3D (Höhen aus OpenStreetMap)',
        'Column height: area (km²)': 'Säulenhöhe: Fläche (km²)',
        'Column height: area, square-root scale': 'Säulenhöhe: Fläche, Wurzelskala',
        // badges and plates
        'Broad · 65,304 km²': 'Weit · 65.304 km²',
        'Default · 47,667 km²': 'Standard · 47.667 km²',
        'Narrow · 23,614 km²': 'Eng · 23.614 km²',
        'All three': 'Alle drei',
        'Broad SES': 'SES weit',
        'Default SES': 'SES Standard',
        'Narrow SES': 'SES eng',
        'The bottom plate': 'Die untere Platte',
        'The middle plate, 14 km up': 'Die mittlere Platte, 14 km hoch',
        'The top plate, 28 km up': 'Die obere Platte, 28 km hoch',
        // countries and units (cards, search results)
        'Netherlands': 'Niederlande',
        'Germany': 'Deutschland',
        'Denmark': 'Dänemark',
        'Municipality': 'Gemeinde',
        'Municipalities': 'Gemeinden',
        'Kreis': 'Kreis',
        'Province': 'Provinz',
        'Provinces': 'Provinzen',
        'COROP region': 'COROP-Region',
        'COROP regions': 'COROP-Regionen',
        'Area': 'Gebiet',
        'This area': 'Dieses Gebiet',
        // cards
        'people per km²': 'Menschen pro km²',
        'km²': 'km²',
        'people': 'Menschen',
        'per km²': 'pro km²',
        'nobody lives here': 'hier lebt niemand',
        'This one': 'Dieses',
        'Average': 'Mittel',
        'Largest': 'Größtes',
        'Previous along the coast': 'Vorheriges entlang der Küste',
        'Next along the coast': 'Nächstes entlang der Küste',
        'Close': 'Schließen',
        'Back to the overview': 'Zurück zur Übersicht',
        'km² in total': 'km² insgesamt',
        'km² land': 'km² Land',
        'km² sea': 'km² Meer',
        'Figures unavailable': 'Keine Zahlen verfügbar',
        'This spot lies in': 'Dieser Ort liegt in',
        'Outside the definitions shown': 'Außerhalb der gezeigten Abgrenzungen',
        'km² together': 'km² zusammen',
        'Broad': 'Weit',
        'Default': 'Standard',
        'Narrow': 'Eng',
        'inside': 'innerhalb',
        'outside': 'außerhalb',
        // navigation
        'Introduction': 'Einleitung',
        'A sea shaped by people': 'Ein von Menschen geprägtes Meer',
        'Landscape': 'Landschaft',
        'The region by height': 'Die Region nach Höhe',
        'Lines': 'Linien',
        'Units on land, zones at sea': 'Einheiten an Land, Zonen auf See',
        'Three definitions': 'Drei Abgrenzungen',
        'Broad, default and narrow': 'Weit, Standard und eng',
        'Explore': 'Erkunden',
        'Your own map, every layer': 'Ihre eigene Karte, alle Ebenen',
        'Story navigation': 'Navigation durch die Geschichte',
        'Copy a link to this chapter': 'Link zu diesem Kapitel kopieren',
        'Share this chapter': 'Dieses Kapitel teilen',
        'Share': 'Teilen',
        'Link to this chapter copied': 'Link zu diesem Kapitel kopiert',
        // find and tour
        'Find your town': 'Finden Sie Ihren Ort',
        'e.g. Husum, Den Helder, Esbjerg': 'z. B. Husum, Den Helder, Esbjerg',   // placeholder attribute
        'Take the tour ›': 'Tour starten ›',
        'Searching…': 'Suche…',
        'Nothing found near the Wadden Sea': 'Nichts am Wattenmeer gefunden',
        'The place search is not available right now': 'Die Ortssuche ist gerade nicht verfügbar',
        'Previous stop': 'Vorheriger Halt',
        'Next stop': 'Nächster Halt',
        // map credits (attribution control and the credit line)
        '© OpenStreetMap contributors': '© OpenStreetMap-Mitwirkende',
        '© EuroGeographics for the administrative boundaries · Population: Eurostat/GISCO, LAU 2024': '© EuroGeographics für die Verwaltungsgrenzen · Bevölkerung: Eurostat/GISCO, LAU 2024'
    },
    uiRe: [
        ['^Part (\\d+) of (\\d+)$', 'Teil $1 von $2'],
        ['^Tour · (\\d+) of (\\d+)$', 'Tour · $1 von $2'],
        ['^(\\d+) of (\\d+) along the coast$', '$1 von $2 entlang der Küste'],
        ['shared (\\d+)(?:st|nd|rd|th) densest of (\\d+)', 'geteilter Platz $1 von $2 nach Dichte'],
        ['(\\d+)(?:st|nd|rd|th) densest of (\\d+)', 'Platz $1 von $2 nach Dichte'],
        ['(\\d+)(?:st|nd|rd|th) largest of (\\d+)', 'Platz $1 von $2 nach Fläche'],
        ['nobody lives here', 'hier lebt niemand'],
        ['^People per km² · (\\d+) municipalities$', 'Menschen pro km² · $1 Gemeinden'],
        ['^Area in km² · (\\d+) areas$', 'Fläche in km² · $1 Gebiete'],
        ['^Area in km² · (\\d+) municipalities$', 'Fläche in km² · $1 Gemeinden'],
        [' \\(one of (\\d+) with this name\\)', ' (eine von $1 mit diesem Namen)'],
        ['^([\\d.,]+) per km²$', '$1 pro km²'],
        ['^Search all places for “(.+)” ›$', 'Alle Orte nach „$1“ durchsuchen ›'],
        ['^Municipalities(?= · )', 'Gemeinden'],
        ['^Municipality(?= · )', 'Gemeinde'],
        ['^Provinces(?= · )', 'Provinzen'],
        ['^Province(?= · )', 'Provinz'],
        ['^COROP regions(?= · )', 'COROP-Regionen'],
        ['^COROP region(?= · )', 'COROP-Region'],
        ['^Area(?= · )', 'Gebiet'],
        [' · Netherlands\\b', ' · Niederlande'],
        [' · Germany\\b', ' · Deutschland'],
        [' · Denmark\\b', ' · Dänemark']
    ]
};
