// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-19",
  dateLabel: "Samstag, 19. Dezember 2026",
  updatedLabel: "Recherchestand 19.12.2026",
  marketNote: "Diese Ausgabe entsteht am Samstag, 19.12.2026; die Börsen sind geschlossen und öffnen am Montag, 21.12.2026. Indexstände sind die Schlussstände vom Freitag, 18.12.2026 (DAX/Xetra laut finanzen.net, US-Indizes laut AP). Brent und die US-Rendite stammen laut AP vom Freitag. Gold ist eine Handelsende-Angabe aus Marktberichten, die sich je nach Quelle um einige Zehntel Prozent unterscheidet. Für den Euro Stoxx 50, EUR/USD und die Bundrendite liegen keine belastbaren Freitagswerte vor; die Bitcoin-Angaben sind uneinheitlich.",

  top: [
    { text: "Der DAX schloss am Freitag 1,15 % höher bei 25.464,88 Punkten; in den USA stieg der S&P 500 um 1,46 % auf 7.301,33 Punkte und verbuchte die beste Dreitagesserie seit April 2025.", ref: "s:1" },
    { text: "Die Bank of Japan erhöhte den Leitzins um 0,25 Punkte auf 1,5 %, den höchsten Stand seit 1995. In dieser Woche erhöhten auch Fed und EZB, die Bank of England beließ es bei 4,00 %.", ref: "s:4" },
    { text: "Laut Al Jazeera und Reuters wurden binnen 24 Stunden mindestens acht Öltanker angegriffen; Brent lag am Freitag bei 90,02 Dollar.", ref: "s:9" },
    { text: "Die Micron-Aktie fiel trotz Rekordumsatz um 6,2 %; Anthropic wird laut Nasdaq am Montag in den Nasdaq-100 aufgenommen.", ref: "s:14" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.464,88 Pkt.", change: "+289,37 Pkt. / +1,15 % ggü. Donnerstagsschluss (25.175,51 Pkt.)", dir: "up", asof: "Schlussstand Fr 18.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag, 17.12., hatte der DAX bei 25.175,51 Punkten geschlossen (+1,42 %)." },
        { label: "Woche", text: "Auf Wochensicht liegt der Index laut einem Bericht (finanzen.net) 0,6 % im Plus; er war am Mittwoch nahe seines November-Tiefs." },
        { label: "52-Wochen-Spanne", text: "Die Spanne der letzten 52 Wochen reicht laut finanzen.net von 21.863,81 bis 27.001,67 Punkten." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der große Verfallstag (Hexensabbat) verlief laut Marktberichten reibungslos; der Index legte zum Handelsende zu.",
          "Infineon gewann laut finanzen.net 4,25 % auf 50,00 Euro; MTU Aero Engines verlor 8,84 % auf 302,10 Euro.",
          "Eine einzelne Ursache für den Anstieg nennen die Quellen nicht."
        ]
      },
      important: [
        { area: "Märkte", text: "Den Frankfurter Handelstag fasst Meldung 1 zusammen.", ref: "s:1" },
        { area: "Wirtschaft", text: "Die Konsumstimmung steht in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "finanzen.net (dpa-AFX/Xetra): Anleger lassen DAX zum Ende des Freitagshandels steigen", url: "https://finanzen.net/nachricht/aktien/freundlicher-handel-in-frankfurt-anleger-lassen-dax-zum-ende-des-freitagshandels-steigen-16125435" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "Schlusswert nicht belegt", change: "Veränderung nicht belegt", dir: "flat", asof: "kein Schlusswert", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Europa", text: "AP schreibt am Freitag nur, die europäischen Indizes hätten zugelegt; Zahlen zum Euro Stoxx 50 nennt der Bericht nicht." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Weder Punktestand noch Veränderung des Euro Stoxx 50 waren in den Recherche-Ergebnissen für Freitag belegt.",
          "Der DAX schloss 1,15 % höher (Meldung 1)."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" }
    },
    "sp500": {
      label: "S&P 500", value: "7.301,33 Pkt.", change: "+104,73 Pkt. / +1,46 % ggü. Donnerstagsschluss (7.196,60 Pkt.)", dir: "up", asof: "Schlussstand Fr 18.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser für den US-Aktienmarkt. Die Veränderung zeigt, ob diese Firmen zusammen höher oder niedriger bewertet wurden als zuvor.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag hatte der Index bei 7.196,60 Punkten geschlossen (+3,2 %)." },
        { label: "Woche", text: "Auf Wochensicht stieg der S&P 500 laut The Company Chronicle um 3,33 %; AP spricht von der besten Dreitagesserie seit April 2025." },
        { label: "Rekord", text: "Laut AP liegt der Index noch 6,6 % unter seinem Rekordhoch; zu Wochenbeginn lag er fast 12 % darunter." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Laut Milton Berger Edge stiegen rund 405 der 500 Werte; der Chipindex SOX legte nur um 0,14 % zu (Einzelquelle).",
          "Micron fiel 6,2 %, Nvidia stieg 2,5 % (AP).",
          "Nike verlor 6,6 % nach schwächeren Zahlen; Kreuzfahrt- und Restaurantwerte (Carnival +6,5 %, Darden +6 %) gewannen."
        ]
      },
      important: [
        { area: "Märkte", text: "Den US-Handelstag fasst Meldung 2 zusammen.", ref: "s:2" },
        { area: "Technologie", text: "Micron und Nvidia stehen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "AP (La Nación): How major US stock indexes fared Friday, 12/18/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-12182026-nid18122026/" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.888,18 Pkt.", change: "+468,00 Pkt. / +1,92 % ggü. Donnerstagsschluss (24.420,18 Pkt.)", dir: "up", asof: "Schlussstand Fr 18.12.26", story: 2,
      means: "Der Nasdaq Composite enthält sehr viele an der US-Technologiebörse gehandelte Unternehmen, darunter viele Technologie- und KI-Firmen. Er schwankt oft stärker als der S&P 500.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag hatte der Index bei 24.420,18 Punkten geschlossen (+4,1 %)." },
        { label: "Woche", text: "Auf Wochensicht stieg der Nasdaq Composite laut Milton Berger Edge um 5,51 % (Einzelquelle)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia gewann 2,5 % nach +11,8 % am Vortag (AP).",
          "Micron fiel trotz Rekordumsatz um 6,2 % (Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Siehe Meldung 2.", ref: "s:2" }
      ],
      whyRef: "chain:nasdaq-why",
      source: { title: "AP (La Nación): How major US stock indexes fared Friday, 12/18/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-12182026-nid18122026/" }
    },
    "dow": {
      label: "Dow Jones", value: "49.574,63 Pkt.", change: "+600,84 Pkt. / +1,23 % ggü. Donnerstagsschluss (48.973,79 Pkt.)", dir: "up", asof: "Schlussstand Fr 18.12.26", story: 2,
      means: "Der Dow Jones umfasst 30 große US-Konzerne und ist nach Punkten gewichtet. Er ist einer der ältesten Börsenindizes der Welt.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag hatte der Dow bei 48.973,79 Punkten geschlossen (+2,21 %)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nike (im Dow enthalten) verlor laut AP 6,6 % nach schwächeren Gewinn- und Umsatzzahlen.",
          "Eine Aufschlüsselung der Dow-Bewegung liegt in den Quellen nicht vor."
        ]
      },
      important: [
        { area: "Märkte", text: "Siehe Meldung 2.", ref: "s:2" }
      ],
      source: { title: "AP (La Nación): How major US stock indexes fared Friday, 12/18/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-12182026-nid18122026/" }
    },
    "eurusd": {
      label: "EUR/USD", value: "kein belastbarer Wert", change: "Veränderung nicht belegt", dir: "flat", asof: "kein Freitagsschluss belegt", story: 3,
      means: "EUR/USD zeigt, wie viele US-Dollar ein Euro kostet. Ein steigender Wert bedeutet: Der Euro ist im Vergleich zum Dollar teurer geworden.",
      compare: [
        { label: "Vorausgabe", text: "Die Vorausgabe nannte für Freitagmorgen rund 1,07 Dollar (Quellen 1,07 bis 1,073)." },
        { label: "Abweichende Angabe", text: "Eine einzelne Quelle mit unklarem Datum nennt rund 1,17 Dollar; das widerspricht dem Wert der Vorausgabe." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Für Freitag, 18.12., lag in den Recherche-Ergebnissen kein verlässlicher Euro-Dollar-Kurs vor.",
          "Laut Yahoo Finance notierte der Dollarindex nahe seinem höchsten Stand seit Anfang 2025 (Einzelquelle)."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" },
        { area: "Wirtschaft", text: "Zentralbanken in Meldung 5.", ref: "s:5" }
      ],
      whyRef: "e:eurusd-meaning",
      source: { title: "Yahoo Finance: Stock market today, Friday December 18", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "4,98 %", change: "-0,01 Prozentpunkte ggü. 4,99 % am Donnerstag", dir: "flat", asof: "Schluss Fr 18.12.26", story: 3,
      means: "Die Rendite zehnjähriger US-Staatsanleihen zeigt, welchen jährlichen Zins Anleger für zehn Jahre Leihe an den US-Staat bekommen. Steigt sie, sinken die Kurse bereits ausgegebener Anleihen.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag lag die Rendite laut AP bei 4,99 %, am Mittwoch bei 4,90 %." },
        { label: "2-jährige Rendite", text: "Die zweijährige Rendite stieg laut The Company Chronicle auf 4,81 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Renditen folgten den steigenden Aktienkursen nicht nach unten (The Company Chronicle).",
          "Die Fed hatte am 9.12. den Leitzins erhöht und weitere Erhöhungen 2027 signalisiert (Meldung 5)."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Zur Fed siehe Meldung 5.", ref: "s:5" },
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "rund 3,14 % (Do)", change: "kein Freitagswert belegt", dir: "flat", asof: "Momentaufnahme Do 17.12.26", story: 3,
      means: "Die Bundrendite zeigt den jährlichen Zins zehnjähriger deutscher Staatsanleihen. Sie dient als Maßstab für Zinsen in Deutschland und im Euroraum.",
      compare: [
        { label: "Vorausgabe", text: "Die Vorausgabe nannte für Donnerstag/Freitag rund 3,14 %; eine Datenseite nannte 3,18 % (nicht bestätigt)." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Für Freitag, 18.12., lag kein belastbarer Schlusswert der Bundrendite vor.",
          "Europäische Renditen waren nach der EZB-Zinserhöhung am Donnerstag gestiegen (Berichte der Vorausgabe)."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung in Meldung 5.", ref: "s:5" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "newsminimalist: European bond yields rise as ECB hikes rates and UK gilt yields climb", url: "https://www.newsminimalist.com/articles/european-bond-yields-rise-as-ecb-hikes-rates-and-uk-gilt-yields-climb-fb8303cc" }
    },
    "gold": {
      label: "Gold", value: "rund 3.678 $ je Unze", change: "-1,5 % bis -1,7 % (Quellen uneinheitlich)", dir: "down", asof: "Fr 18.12.26 (Berichte vom Handelsende)", story: 3,
      means: "Gold ist ein klassischer Wertspeicher. Der Preis wird in Dollar je Feinunze angegeben (rund 31 Gramm).",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag lag Gold laut Vorausgabe bei rund 3.693 bis 3.714 Dollar." },
        { label: "14.12.", text: "Am 14.12. fiel Spot-Gold laut Nation Thailand um 1,8 % auf 3.663,18 Dollar." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Yahoo Finance nennt -1,52 % auf 3.677,90 Dollar, The Company Chronicle -1,7 %; die Werte stammen von verschiedenen Zeitpunkten.",
          "Eine Ursache nennen die Quellen für Freitag nicht."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:gold-why",
      source: { title: "Yahoo Finance: Stock market today, Friday December 18", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html" }
    },
    "brent": {
      label: "Brent", value: "90,02 $ je Barrel", change: "+0,4 % ggü. Donnerstag (89,66 $)", dir: "up", asof: "Fr 18.12.26 (AP)", story: 3,
      means: "Brent ist die wichtigste Rohölsorte für Europa. Der Preis in Dollar je Barrel (159 Liter) beeinflusst Benzin, Transport und Inflationserwartungen.",
      compare: [
        { label: "Donnerstag", text: "Am Donnerstag schloss Brent laut AP 4 % höher bei 89,66 Dollar." },
        { label: "Woche", text: "Brent legte laut Milton Berger Edge auf Wochensicht um mehr als 5 % zu (Einzelquelle)." },
        { label: "Abweichung", text: "Yahoo Finance nennt für „Crude“ 80,69 Dollar (-0,27 %); vermutlich ist das die US-Sorte WTI, die Quelle sagt es nicht." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "AP schreibt, Brent sei nach Anstiegen von über 3,5 % an den beiden Vortagen wenig verändert.",
          "Zu den Angriffen auf Tanker siehe Meldung 9."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Die Lage um Iran und Hormus steht in Meldung 9.", ref: "s:9" },
        { area: "Energie", text: "Zur Gasversorgung siehe Meldung 15.", ref: "s:15" }
      ],
      whyRef: "chain:oil-to-markets",
      source: { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "uneinheitlich: rund 44.000–46.000 $", change: "Veränderung nicht belegt", dir: "flat", asof: "Fr 18.12.26 (uneinheitliche Quellen)", story: 3,
      means: "Bitcoin ist die größte Kryptowährung. Der Kurs schwankt oft stark und rund um die Uhr, weil rund um die Uhr gehandelt wird.",
      compare: [
        { label: "Vorausgabe", text: "Die Vorausgabe nannte für Freitagmorgen rund 44.700 Dollar." },
        { label: "Fortune", text: "Fortune nennt für den Vortag rund 43.957 Dollar (+3,81 %), rund 29 % unter dem Stand vor einem Monat." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Yahoo Finance schreibt, Bitcoin sei unter 46.000 Dollar gefallen und liege zugleich rund 5 % höher auf Tagessicht; die Angaben passen nicht zusammen.",
          "Eine bestätigte Ursache für die Schwankungen liegt nicht vor."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:bitcoin-what",
      source: { title: "Fortune: Price of Bitcoin 17.12.2026", url: "https://fortune.com/article/price-of-bitcoin-12-17-2026/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX */
    {
      id: "markets-dax-fr-12-18", cats: ["markets"], when: "Schlussstand Fr 18.12.2026",
      headline: "DAX schließt am Freitag 1,15 Prozent höher bei 25.464,88 Punkten",
      sec30: "Der DAX schloss am Freitag, dem großen Verfallstag, laut finanzen.net bei 25.464,88 Punkten (+1,15 %). Auf Wochensicht ergibt sich laut einem Bericht ein Plus von 0,6 %. Infineon gewann 4,25 %, MTU Aero Engines verlor 8,84 %.",
      blocks: [
        { h: "Wie entwickelte sich der DAX?", items: [
          { tag: "fakt", text: "Der DAX ging bei 25.464,88 Punkten aus dem Handel, rund 289 Punkte über dem Donnerstagsschluss (25.175,51). Er hatte am Morgen laut onvista nahezu unverändert bei rund 25.186 Punkten begonnen.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }, { label: "Euro Stoxx 50", ref: "n:eurostoxx50" }] },
          { tag: "fakt", text: "Für die Woche nennt finanzen.net ein Plus von 0,6 %; der Index war am Mittwoch laut diesem Bericht nahe seines November-Tiefs.",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }] },
          { tag: "unbestaetigt", text: "Ein Schlusswert für den Euro Stoxx 50 lag bei der Recherche nicht vor. AP schreibt nur, die europäischen Indizes hätten zugelegt." }
        ]},
        { h: "Was war am Verfallstag?", items: [
          { tag: "fakt", text: "Am Freitag liefen Futures und Optionen auf Indizes sowie Optionen auf Einzelaktien aus („Hexensabbat“, laut onvista der letzte große Verfallstag des Jahres).",
            ask: [{ label: "Wozu ein Verfallstag?", ref: "e:verfallstag-why" }, { label: "Begriff Verfallstag", ref: "t:verfallstag" }] },
          { tag: "position", text: "Laut boersennews.de und finanzen.net profitierte der DAX vom reibungslosen Ablauf des Verfallstags. Eine alleinige Ursache nennen die Quellen nicht." }
        ]},
        { h: "Welche Werte bewegten sich besonders?", items: [
          { tag: "fakt", text: "Infineon stieg laut finanzen.net um 4,25 % auf 50,00 Euro und führte den Index an. MTU Aero Engines verlor 8,84 % auf 302,10 Euro. Zu Handelsbeginn zählte Zalando mit -1,7 % zu den schwächsten Werten (onvista)." }
        ]},
        { h: "Welche Daten kamen?", items: [
          { tag: "fakt", text: "Das GfK-Konsumklima sank laut onvista um 1,1 Punkte auf -31,2 Punkte.",
            ask: [{ label: "Konsumdaten", ref: "s:6" }] },
          { tag: "unbestaetigt", text: "Der Wert -31,2 stammt aus einer Quelle; die Zuordnung zum Prognosemonat (Januar) und eine zweite Bestätigung lagen nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der DAX liegt nach zwei Gewinntagen wieder deutlich über 25.000 Punkten, aber unter dem Rekordhoch von rund 27.000 Punkten (52-Wochen-Hoch laut finanzen.net: 27.001,67). Die Börsen sind bis Montag geschlossen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }] }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Rohstoffe und Renditen in Meldung 3.",
      terms: ["rendite", "leitzins", "verfallstag"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "finanzen.net (dpa-AFX/Xetra): Anleger lassen DAX zum Ende des Freitagshandels steigen", url: "https://finanzen.net/nachricht/aktien/freundlicher-handel-in-frankfurt-anleger-lassen-dax-zum-ende-des-freitagshandels-steigen-16125435" },
        { title: "onvista: Dax startet am Hexensabbat kaum verändert", url: "https://onvista.de/news/2026/12-18-dax-startet-am-hexensabbat-kaum-veraendert-0-20-26594283" },
        { title: "boersennews.de: DAX übersteht Hexensabbat unbeschadet", url: "https://boersennews.de/nachrichten/artikel/boersennews/dax-uebersteht-hexensabbat-unbeschadet-rheinmetall-kursschwaeche-mahnt-zur-vorsicht/5398291" },
        { title: "JKN: Dax schließt nach Schlussspurt über 25.400 Punkten", url: "https://news.jkn.co.kr/editions/german/post/1177274" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-wall-street-fr-12-18", cats: ["markets"], when: "Schlussstände Fr 18.12.2026",
      headline: "Wall Street: S&P 500 steigt um 1,46 Prozent auf 7.301,33 Punkte – dritter Gewinntag in Folge",
      sec30: "Die US-Indizes schlossen am Freitag laut AP höher: S&P 500 +1,5 % auf 7.301,33 Punkte, Dow Jones +1,2 % auf 49.574,63, Nasdaq Composite +1,9 % auf 24.888,18. Es war die beste Dreitagesserie des S&P 500 seit April 2025. Micron fiel um 6,2 %, Nvidia stieg um 2,5 %.",
      blocks: [
        { h: "Wie schlossen die US-Indizes?", items: [
          { tag: "fakt", text: "Laut AP: S&P 500 7.301,33 Punkte (+104,73; +1,5 %), Dow Jones 49.574,63 Punkte (+600,84; +1,2 %), Nasdaq Composite 24.888,18 Punkte (+468,00; +1,9 %). Der S&P 500 liegt noch 6,6 % unter seinem Rekordhoch; zu Wochenbeginn lag er fast 12 % darunter.",
            ask: [{ label: "S&P 500 erklärt", ref: "n:sp500" }, { label: "Nasdaq erklärt", ref: "n:nasdaq" }, { label: "Dow erklärt", ref: "n:dow" }] },
          { tag: "fakt", text: "Auf Wochensicht stieg der S&P 500 laut The Company Chronicle um 3,33 %. Die Märkte öffnen wieder am Montag, 21.12." }
        ]},
        { h: "Was nennen Berichte als Gründe und Einzelwerte?", items: [
          { tag: "fakt", text: "Micron fiel laut AP um 6,2 %, obwohl der Konzern bessere Zahlen und eine über den Erwartungen liegende Prognose vorlegte. Nvidia stieg um 2,5 %, nachdem die Aktie am Donnerstag 11,8 % gewonnen hatte.",
            ask: [{ label: "Micron und Nvidia", ref: "s:14" }, { label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }] },
          { tag: "fakt", text: "Nike verlor 6,6 % nach schwächeren Gewinn- und Umsatzzahlen; Carnival (+6,5 %), Norwegian Cruise Line (+7 %), Royal Caribbean (+5,9 %) und Darden (+6 %) legten zu." },
          { tag: "position", text: "Laut Milton Berger Edge stiegen rund 405 der 500 Werte im S&P 500 und der Volatilitätsindex VIX fiel auf 17,39; dies ist eine Einzelquelle." }
        ]},
        { h: "Wie war der Konjunkturhintergrund?", items: [
          { tag: "fakt", text: "Laut AP blieb die Verbraucherstimmung (Umfrage der University of Michigan) unter dem Niveau vor dem Iran-Krieg, verbesserte sich aber gegenüber dem Vormonat; die Inflationserwartungen für das kommende Jahr sanken.",
            ask: [{ label: "Inflationserwartungen", ref: "e:inflation-expectations" }, { label: "Konsumdaten", ref: "s:6" }] },
          { tag: "fakt", text: "Analysten erwarten laut AP (FactSet) für die S&P-500-Unternehmen im vierten Quartal 2026 ein Gewinnwachstum von über 25 %." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der S&P 500 lag zu Wochenbeginn fast 12 % unter seinem Rekord und hat einen großen Teil davon aufgeholt. Analysten sind laut Milton Berger Edge uneinig, ob die Erholung hält. Dies ist keine Anlageberatung.",
            ask: [{ label: "Nasdaq-Zusammenhang", ref: "chain:nasdaq-why" }] }
        ]}
      ],
      reaction: "DAX in Meldung 1, Rohstoffe und Renditen in Meldung 3, Technologie in Meldung 14.",
      terms: ["rendite", "leitzins", "hyperscaler"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" },
        { title: "AP (La Nación): How major US stock indexes fared Friday, 12/18/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-12182026-nid18122026/" },
        { title: "The Company Chronicle: Stocks close higher a third day – Nasdaq up 1.9 %, S&P 500 gains 3.3 % on the week", url: "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026" },
        { title: "Yahoo Finance: Stock market today, Friday December 18", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html" }
      ]
    },
    /* 3 MÄRKTE: ÖL, GOLD, RENDITEN */
    {
      id: "markets-brent-gold-renditen-fr-12-18", cats: ["markets"], when: "Fr 18.12.2026 (Handelsende, Momentaufnahmen)",
      headline: "Brent bei 90,02 Dollar, US-Rendite bei 4,98 Prozent – Gold gibt um rund 1,5 Prozent nach",
      sec30: "Brent notierte am Freitag laut AP 0,4 % höher bei 90,02 Dollar je Barrel. Die zehnjährige US-Rendite lag bei 4,98 % (Vortag 4,99 %), die zweijährige stieg auf 4,81 %. Gold verlor laut Berichten 1,5 bis 1,7 % auf rund 3.678 Dollar. Für Euro-Dollar, Bundrendite und Bitcoin lagen keine belastbaren Freitagswerte vor.",
      blocks: [
        { h: "Öl und Renditen", items: [
          { tag: "fakt", text: "Brent-Rohöl stieg laut AP um 0,4 % auf 90,02 Dollar, nach Anstiegen von über 3,5 % an jedem der beiden Vortage.",
            ask: [{ label: "Brent erklärt", ref: "n:brent" }, { label: "Öl und Märkte", ref: "chain:oil-to-markets" }] },
          { tag: "fakt", text: "Die Rendite zehnjähriger US-Staatsanleihen lag laut AP bei 4,98 % (Donnerstag 4,99 %). Laut The Company Chronicle stieg die zweijährige Rendite auf 4,81 %.",
            ask: [{ label: "Rendite erklärt", ref: "n:ust10" }, { label: "Was ist eine Rendite?", ref: "t:rendite" }] },
          { tag: "unbestaetigt", text: "Yahoo Finance nennt für „Crude“ 80,69 Dollar (-0,27 %). Das ist vermutlich WTI, die Quelle sagt es nicht; die Angabe ist nicht bestätigt, ebenso der Wochenzuwachs von über 5 % (nur Milton Berger Edge)." }
        ]},
        { h: "Gold und Dollar", items: [
          { tag: "fakt", text: "Gold gab laut Yahoo Finance um 1,52 % auf 3.677,90 Dollar nach, laut The Company Chronicle um 1,7 %. Die Zeitpunkte der Angaben unterscheiden sich.",
            ask: [{ label: "Gold erklärt", ref: "n:gold" }, { label: "Warum bewegt sich Gold?", ref: "e:gold-why" }] },
          { tag: "position", text: "Yahoo Finance schreibt, der Dollarindex liege nahe seinem höchsten Stand seit Anfang 2025. Einen Zusammenhang mit dem Goldpreis belegt die Quelle nicht." }
        ]},
        { h: "Euro, Bundrendite, Bitcoin", items: [
          { tag: "unbestaetigt", text: "Für den Euro-Dollar-Kurs lag kein verlässlicher Freitagswert vor: Die Vorausgabe nannte rund 1,07 Dollar, eine Einzelquelle mit unklarem Datum rund 1,17 Dollar.",
            ask: [{ label: "EUR/USD erklärt", ref: "n:eurusd" }] },
          { tag: "unbestaetigt", text: "Zur zehnjährigen Bundrendite fehlt ein Freitagswert; zuletzt belegt waren rund 3,14 % (Donnerstag).",
            ask: [{ label: "Bundrendite erklärt", ref: "n:bund10" }] },
          { tag: "unbestaetigt", text: "Bitcoin: Fortune nennt rund 43.957 Dollar für den Vortag, Yahoo Finance „unter 46.000 Dollar“. Die Angaben passen nicht sicher zusammen.",
            ask: [{ label: "Bitcoin erklärt", ref: "n:bitcoin" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Anleiherenditen sanken trotz der Aktienerholung nicht; laut AP hatte die Fed am 9.12. erhöht und weitere Schritte signalisiert. Ob Ölpreis und Renditen zusammenhängen, belegen die Quellen nicht. Dies ist keine Anlageberatung.",
            ask: [{ label: "Fed erklärt", ref: "e:fed-hike" }, { label: "Iran und Hormus", ref: "s:9" }] }
        ]}
      ],
      reaction: "Aktienmärkte in den Meldungen 1 und 2, Zentralbanken in Meldung 5.",
      terms: ["rendite", "leitzins"],
      followups: ["e:yield-meaning", "e:gold-why", "chain:oil-to-markets"],
      sources: [
        { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" },
        { title: "Yahoo Finance: Stock market today, Friday December 18", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html" },
        { title: "The Company Chronicle: Stocks close higher a third day", url: "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026" },
        { title: "Fortune: Price of Bitcoin 17.12.2026", url: "https://fortune.com/article/price-of-bitcoin-12-17-2026/" },
        { title: "Nation Thailand: Gold falls 1.8 % to US$3,663.18 on Dec 14 on strong dollar", url: "https://www.nationthailand.com/business/trading-investment/40074641" }
      ]
    },
    /* 4 WIRTSCHAFT: BANK OF JAPAN */
    {
      id: "economy-boj-12-18", cats: ["economy"], when: "Bank of Japan Fr 18.12.2026",
      headline: "Bank of Japan erhöht den Leitzins um 0,25 Punkte auf 1,5 Prozent – höchster Stand seit 1995",
      sec30: "Die Bank of Japan hob am Freitag den Leitzins um 0,25 Prozentpunkte auf 1,5 % an, den höchsten Stand seit 1995 und die dritte Erhöhung in diesem Jahr. Zwei Ratsmitglieder stimmten dagegen. Der Yen legte danach um bis zu 0,4 % auf 160,92 je Dollar zu.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Die Bank of Japan erhöhte den Leitzins um 0,25 Punkte auf 1,5 %. Es ist laut Taipei Times die dritte Erhöhung 2026 und der höchste Stand seit 1995. Der Beschluss war nicht einstimmig: Zwei Mitglieder stimmten dagegen.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }, { label: "Warum erhöhen Zentralbanken?", ref: "e:central-banks-why" }] },
          { tag: "fakt", text: "Die Entscheidung war erwartet: Eine Vorschau (Stablecoininsider, 14.12.) nannte alle 70 von Reuters befragten Ökonomen für eine Erhöhung auf 1,5 %." }
        ]},
        { h: "Was nennt die Bank als Begründung und Ausblick?", items: [
          { tag: "fakt", text: "Laut Taipei Times erklärte die Bank, die Finanzierungsbedingungen blieben nach der Erhöhung akkommodierend; die Leitlinie, bei passender Entwicklung weiter zu erhöhen, blieb unverändert. Die Kerninflation stieg im November den dritten Monat in Folge auf 2,6 %.",
            ask: [{ label: "Kerninflation", ref: "t:kerninflation" }, { label: "Inflation erklärt", ref: "e:inflation-what" }] },
          { tag: "position", text: "Laut Nikkei Asia nannte Gouverneur Ueda Lohnentwicklung und eine mögliche Senkung der Verbrauchsteuer als Faktoren für 2027; laut Taipei Times hält er einen Anstieg der Inflation über 3 % bis März für möglich. Wechselkursbewegungen seien laut Reuters-Bericht (SRN News) entscheidend dafür, wie schnell und wie weit die Bank 2027 strafft." }
        ]},
        { h: "Wie reagierten Märkte?", items: [
          { tag: "fakt", text: "Der Yen stieg nach der Entscheidung um bis zu 0,4 % auf 160,92 Yen je Dollar. Er hatte in den Wochen zuvor die Marke von 160 Yen überschritten; laut Taipei Times rechnen Händler mit einer möglichen Intervention. Der Nikkei 225 stieg laut AP um 1,2 %." },
          { tag: "position", text: "Laut Bloomberg-Bericht (Taipei Times) halten einige Notenbankvertreter einen Leitzins von 2 % für möglich; die meisten Beobachter erwarten die nächste Erhöhung im März." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "In den vergangenen zehn Tagen erhöhten Fed (9.12.), EZB (17.12.) und BoJ, die Bank of England pausierte. Höhere Zinsen verteuern Kredite und sollen die Inflation dämpfen, können aber Wachstum bremsen.",
            ask: [{ label: "Zentralbanken im Überblick", ref: "s:5" }, { label: "Zinsen und Aktien", ref: "e:rates-stocks" }] }
        ]}
      ],
      reaction: "Überblick über die Zentralbanken in Meldung 5, Märkte in Meldung 2.",
      terms: ["leitzins", "inflation", "kerninflation"],
      followups: ["e:central-banks-why", "e:inflation-what", "e:rates-stocks"],
      sources: [
        { title: "Taipei Times: Japan rate at 31-year high", url: "https://www.taipeitimes.com/News/biz/archives/2026/12/19/2003869713" },
        { title: "Nikkei Asia: BOJ raises rates to 1.5 %, most hikes in a single year since 1989", url: "https://asia.nikkei.com/economy/bank-of-japan/boj-raises-rates-to-1.5-most-hikes-in-a-single-year-since-1989" },
        { title: "SRN News: Bank of Japan raises rates to 31-year high, signals more hikes as yen risks mount", url: "https://srnnews.com/bank-of-japan-to-raise-rates-to-31-year-high-signal-more-hikes/" }
      ]
    },
    /* 5 WIRTSCHAFT: ZENTRALBANKEN DER WOCHE */
    {
      id: "economy-zentralbanken-woche-12-18", cats: ["economy"], when: "Fed Mi 9.12. · EZB und BoE Do 17.12. · BoJ Fr 18.12.2026",
      headline: "Zentralbanken der Woche: Fed, EZB und BoJ erhöhen, Bank of England bleibt bei 4,00 Prozent",
      sec30: "Innerhalb von zehn Tagen haben die Fed (9.12., Spanne 4,00–4,25 %), die EZB (17.12., Einlagensatz 2,75 %) und die Bank of Japan (18.12., 1,5 %) die Zinsen erhöht. Die Bank of England ließ den Satz bei 4,00 % (5 : 4 Stimmen). Fed-Präsident Williams sagte laut einem Bericht, die Zinsen müssten wahrscheinlich noch etwas steigen.",
      blocks: [
        { h: "Was haben die Zentralbanken beschlossen?", items: [
          { tag: "fakt", text: "EZB: Der Einlagensatz stieg von 2,50 % auf 2,75 % (gültig ab 23.12.); laut CNBC die dritte Erhöhung 2026. Die nächste Sitzung ist laut aktiencheck.de am 4.2.2027.",
            ask: [{ label: "EZB erklärt", ref: "e:ecb-hike" }, { label: "Was ist der Leitzins?", ref: "t:leitzins" }] },
          { tag: "fakt", text: "Bank of England: Bank Rate blieb bei 4,00 %; fünf Mitglieder stimmten für Halten, vier für eine Erhöhung. Märkte hatten laut Berichten eine Erhöhung erwartet. Die britische Inflation lag im November laut CNBC bei 3,6 %.",
            ask: [{ label: "Warum entscheiden Zentralbanken verschieden?", ref: "e:central-banks-why" }] },
          { tag: "fakt", text: "Fed: Sie erhöhte am 9.12. den Leitzins um 25 Basispunkte und signalisierte laut CNBC möglicherweise zwei weitere Erhöhungen 2027. Die Spanne nennt The Company Chronicle mit 4,00–4,25 %.",
            ask: [{ label: "Fed erklärt", ref: "e:fed-hike" }, { label: "Basispunkt", ref: "t:basispunkt" }] },
          { tag: "fakt", text: "Bank of Japan: Erhöhung auf 1,5 % am 18.12.",
            ask: [{ label: "Bank of Japan", ref: "s:4" }] }
        ]},
        { h: "Was sagen Beteiligte?", items: [
          { tag: "position", text: "EZB-Präsidentin Lagarde nannte laut Berichten die Wachstumsrisiken abwärts gerichtet; sie legte sich zu weiteren Schritten nicht fest. Die Stabsprojektion sieht laut CNBC eine Inflation von 3,1 % für 2027; das Ziel von 2 % soll erst 2029 erreicht werden.",
            ask: [{ label: "Ölpreis und Inflation", ref: "e:oil-inflation" }] },
          { tag: "position", text: "Laut Milton Berger Edge sagte New Yorks Fed-Präsident Williams, die Zinsen müssten wahrscheinlich noch etwas steigen; Märkte setzten demnach rund 85 % auf eine weitere Erhöhung im Januar." },
          { tag: "unbestaetigt", text: "Die Williams-Aussage und die 85 % stammen aus einer Einzelquelle; eine Fed-Mitteilung dazu lag nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die großen Zentralbanken straffen derzeit überwiegend; die knappe Abstimmung in London zeigt, dass die Einschätzungen auch innerhalb der Gremien auseinandergehen. AP nennt als Hintergrund hohe Energiepreise im Zusammenhang mit dem Iran-Krieg.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }] }
        ]}
      ],
      reaction: "BoJ in Meldung 4, Konsumdaten in Meldung 6.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:central-banks-why", "e:fed-hike", "e:ecb-hike"],
      sources: [
        { title: "CNBC: European Central Bank follows Fed with rate hike after surprise UK hold", url: "https://www.cnbc.com/2026/12/17/boe-ecb-fed-interest-rates.html" },
        { title: "U.S. News (AP): European Central Bank raises rates by a quarter point", url: "https://www.usnews.com/news/business/articles/2026-12-17/european-central-bank-raises-rates-by-a-quarter-point-to-contain-inflation-from-iran-war" },
        { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" },
        { title: "Milton Berger Edge: S&P 500 caps its best three days since April 2025", url: "https://miltonbergedge.com/daily/2026-12-18" }
      ]
    },
    /* 6 WIRTSCHAFT: KONSUMDATEN */
    {
      id: "economy-konsumdaten-12-18", cats: ["economy"], when: "Daten Do 17./Fr 18.12.2026",
      headline: "Konsumklima in Deutschland bei -31,2 Punkten – US-Verbraucherstimmung verbessert sich leicht",
      sec30: "Das GfK-Konsumklima sank laut onvista um 1,1 Punkte auf -31,2. In den USA verbesserte sich die Verbraucherstimmung (University of Michigan) laut AP gegenüber dem Vormonat, blieb aber unter dem Niveau vor dem Iran-Krieg; die Inflationserwartungen für das kommende Jahr sanken. Das ifo-Geschäftsklima lag am Donnerstag laut einer Quelle bei 90,7.",
      blocks: [
        { h: "Was zeigen die Daten?", items: [
          { tag: "fakt", text: "GfK-Konsumklima: Der Wert sank laut onvista um 1,1 Punkte auf -31,2 Punkte.",
            ask: [{ label: "DAX-Handelstag", ref: "s:1" }] },
          { tag: "fakt", text: "USA: Laut AP verbesserte sich die Verbraucherstimmung gegenüber dem Vormonat, blieb aber unter dem Vorkriegsniveau. Die Inflationserwartungen für das nächste Jahr sanken.",
            ask: [{ label: "Inflationserwartungen", ref: "e:inflation-expectations" }] },
          { tag: "fakt", text: "ifo-Geschäftsklima Dezember: 90,7 Punkte (November laut LBBW: 90,6), US-Erstanträge auf Arbeitslosenhilfe 181.000, US-Baubeginne -7,1 % (aktiencheck.de, Vorausgabe)." },
          { tag: "unbestaetigt", text: "Der ifo-Wert und der GfK-Wert stammen jeweils aus einer Quelle; offizielle Pressemitteilungen lagen nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Stimmung der Verbraucher in Deutschland bleibt niedrig, während sich die Lage der Unternehmen laut ifo kaum verändert. Die Daten ergeben ein gemischtes Bild; für die Zinspolitik sind sie nur ein Baustein.",
            ask: [{ label: "Zentralbanken", ref: "s:5" }, { label: "Inflation erklärt", ref: "e:inflation-what" }] }
        ]}
      ],
      reaction: "Zentralbanken in Meldung 5, Märkte in den Meldungen 1 und 2.",
      terms: ["inflation", "leitzins"],
      followups: ["e:inflation-what", "e:inflation-expectations", "e:central-banks-why"],
      sources: [
        { title: "onvista: Dax startet am Hexensabbat kaum verändert", url: "https://onvista.de/news/2026/12-18-dax-startet-am-hexensabbat-kaum-veraendert-0-20-26594283" },
        { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" },
        { title: "LBBW: ifo Geschäftsklima im November 2026", url: "https://www.lbbw.de/artikel/news-und-einschaetzungen/ifo-geschaeftsklima-im-november-2026_anscqxb582_d.html" },
        { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" }
      ]
    },
    /* 7 DEUTSCHLAND: MIETRECHT */
    {
      id: "germany-mietrecht-bundestag-12-17", cats: ["germany"], when: "Bundestag Do 17.12.2026 · Stand Sa 19.12.2026",
      headline: "Bundestag beschließt Änderungen im Wohn- und Geschäftsraummietrecht",
      sec30: "Der Bundestag hat am 17.12. den Regierungsentwurf zur Änderung des Mietrechts in der vom Rechtsausschuss geänderten Fassung beschlossen. CDU/CSU und SPD stimmten dafür, AfD und Grüne dagegen, die Linke enthielt sich. Geregelt werden unter anderem Indexmieten, der Möblierungszuschlag und die Schonfrist bei Zahlungsverzug. Ein Termin für die Befassung im Bundesrat war bei der Recherche nicht belegt.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Der Bundestag nahm den Gesetzentwurf zur Änderung des Rechts der Wohn- und Geschäftsraummiete (Drucksache 21/6807) in der vom Rechtsausschuss geänderten Fassung an. Dafür stimmten CDU/CSU und SPD, dagegen AfD und Grüne, die Linke enthielt sich.",
            ask: [{ label: "Wie funktioniert die Koalitionsmehrheit?", ref: "e:coalition-majority" }] },
          { tag: "fakt", text: "Abgelehnt wurden mit den Stimmen von Union, AfD und SPD Gesetzentwürfe und Anträge der Grünen sowie Anträge der Linken zum Mietrecht." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Indexmieten: In Gebieten mit abgesenkter Kappungsgrenze (angespannte Wohnlagen) wird ein jährlicher Anstieg über 3 % nur zur Hälfte auf die Miete angerechnet." },
          { tag: "fakt", text: "Möblierungszuschlag: Er soll sich am Zeitwert der Möbel orientieren; für voll möblierte Wohnungen kann eine Pauschale von 10 % der Nettokaltmiete angesetzt werden. Vermieter müssen den Zuschlag offenlegen, sonst verlieren sie für eine gewisse Zeit den Anspruch darauf." },
          { tag: "fakt", text: "Schonfrist: Mieter können eine ordentliche Kündigung wegen Zahlungsverzugs einmalig durch fristgerechte Nachzahlung abwenden. Vermieter mit höchstens drei Wohnungen sind ausgenommen, sofern die Wohnung nicht in einem Gebiet mit abgesenkter Kappungsgrenze liegt." },
          { tag: "fakt", text: "Vorübergehende Vermietung: Die Ausnahme vom Mieterschutz gilt grundsätzlich sechs Monate. Modernisierung: Die Wertgrenze für das vereinfachte Verfahren steigt von 10.000 auf 20.000 Euro." },
          { tag: "unbestaetigt", text: "Zur maximalen Verlängerung der vorübergehenden Vermietung nennen die Quellen unterschiedliche Werte (insgesamt 10 Monate laut Bundestag, 8 Monate laut Radio Osnabrück)." }
        ]},
        { h: "Warum wird das geändert?", items: [
          { tag: "position", text: "Laut Bericht will die Bundesregierung die Mietpreisbremse wirksamer machen, den Markt für langfristige Mietwohnungen erweitern und bezahlbares, sicheres Wohnen fördern. Die höhere Modernisierungsgrenze begründet sie mit stark gestiegenen Preisen." }
        ]},
        { h: "Wer unterstützt es und womit?", items: [
          { tag: "position", text: "Justizministerin Hubig (SPD) sprach laut Bundestag von „fairen Regeln für bezahlbare Mieten“; die SPD-Abgeordnete Eichwede nannte es die größte Mietrechtsreform seit Jahrzehnten. Der CDU/CSU-Abgeordnete Luczak sah ein „gutes Paket“ mit Schutz vor „schwarzen Schafen“ am Wohnungsmarkt." }
        ]},
        { h: "Wer kritisiert es und womit?", items: [
          { tag: "position", text: "Die AfD (Fetsch) kritisierte, die tieferen Ursachen der Wohnungsknappheit würden ausgeblendet und Vermieter zusätzlich belastet. Die Grünen (Steinmüller) warfen der Koalition vor, entscheidende Hebel nicht anzupacken; ihr Vorschlag war ein fünfjähriger Ausschluss von Eigenbedarfskündigungen nach gerügten überhöhten Mieten. Die Linke (Lay) hielt die Regeln für zu zaghaft, kritisierte Schlupflöcher bei der Mietpreisbremse und forderte einen bundesweiten Mietendeckel." },
          { tag: "position", text: "Der Bundesrat sah laut Bericht in seiner Stellungnahme Nachbesserungsbedarf, etwa beim Ausgleich zwischen Vermietern und Mietern; die Bundesregierung hielt weitere Regelungen nicht für nötig." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "fakt", text: "Der Bundesrat muss sich nach dem Bundestagsbeschluss noch mit dem Gesetz befassen (ms-aktuell). Stellungnahmen von Mieter- oder Vermieterverbänden lagen in den Quellen nicht vor." },
          { tag: "unbestaetigt", text: "Ein Bundesratsbeschluss oder ein Termin für die Befassung wurde in den heutigen Recherche-Ergebnissen nicht gefunden; auch die Verkündung ist offen." },
          { tag: "einordnung", text: "Die Änderungen betreffen vor allem angespannte Wohnlagen, in denen die Kappungsgrenze abgesenkt ist; für andere Gebiete gelten teilweise andere Regeln." }
        ]}
      ],
      reaction: "Weitere Bundestagsentscheidung in Meldung 8.",
      terms: ["koalition"],
      followups: ["e:coalition-majority"],
      sources: [
        { title: "Deutscher Bundestag: Bundestag stimmt für Änderungen im Mietrecht", url: "https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-mietrecht-1245302" },
        { title: "Radio Osnabrück: Bundestag stimmt für Änderungen im Mietrecht", url: "https://radioosnabrueck.de/bundestag-stimmt-fuer-aenderungen-im-mietrecht/" },
        { title: "ms-aktuell: Bundestag entscheidet heute über neue Regeln für Millionen Mieter", url: "https://ms-aktuell.de/welt/mieterschutz-bundestag-17-12-2026/" },
        { title: "netz-trends.de: Mietrechtsreform – Indexmiete über 3 % nur zur Hälfte", url: "https://www.netz-trends.de/mietrechtsreform-beschluss-indexmiete-dezember-2026/" }
      ]
    },
    /* 8 DEUTSCHLAND: TKG */
    {
      id: "germany-tkg-glasfaser-12-17", cats: ["germany"], when: "Bundestag Do 17.12.2026 · Stand Sa 19.12.2026",
      headline: "Bundestag beschließt Novelle des Telekommunikationsgesetzes für Glasfaser und Mobilfunk",
      sec30: "Der Bundestag hat am 17.12. die Novelle des Telekommunikationsgesetzes (TKG) in der Fassung des Digitalausschusses angenommen. Sie soll den Glasfaserausbau beschleunigen und den Mobilfunkempfang entlang der Bahnstrecken verbessern. CDU/CSU, SPD und AfD stimmten laut Bericht dafür, Grüne und Linke dagegen.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Der Bundestag nahm die TKG-Novelle in der Fassung des Digitalausschusses an. Dafür stimmten laut Bundestag-Angabe CDU/CSU, SPD und AfD; die Grünen und die Linke stimmten dagegen." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Gebäudeverkabelung: Unter bestimmten Voraussetzungen soll ein Recht auf Ausbau des gesamten Gebäudes gelten; vorgesehen sind einheitliche technische Mindeststandards." },
          { tag: "fakt", text: "Öffentliche Wege: In bestimmten Fällen soll neben der Zustimmung auch eine Anzeige genügen. Wechsel vom Kupfer- zum Glasfasernetz: Die Bundesnetzagentur soll einen Migrationsplan verlangen können." },
          { tag: "fakt", text: "Bahnstrecken: Eisenbahnen sollen Mobilfunkbetreibern auf Nachfrage die Mitnutzung geeigneter Infrastruktur verhandeln; kommt binnen vier Monaten keine Einigung zustande, kann die Bundesnetzagentur eine Mitnutzung anordnen (§ 106a TKG)." }
        ]},
        { h: "Warum wird das geändert?", items: [
          { tag: "position", text: "Die Koalition argumentierte im Digitalausschuss, die Änderungen schafften mehr Rechtssicherheit für den Ausbau." }
        ]},
        { h: "Wer unterstützt es und womit?", items: [
          { tag: "fakt", text: "Neben den Koalitionsfraktionen stimmte laut Bericht auch die AfD zu. Eine inhaltliche Begründung der AfD nennt die Quelle nicht." }
        ]},
        { h: "Wer kritisiert es und womit?", items: [
          { tag: "position", text: "Die Grünen bemängelten, dass ein konkreter Plan für den Wechsel vom Kupfer- zum Glasfasernetz fehle. Die Linke äußerte Bedenken beim Verbraucherschutz und befürchtet, dass Anschlusskosten an Mieter weitergegeben werden könnten." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "unbestaetigt", text: "Stellungnahmen von Branchenverbänden und genaue Zeitpläne für den Ausbau werden in der Quelle nicht genannt. Ob und wann der Bundesrat befasst wird, ist in den Quellen nicht belegt." }
        ]}
      ],
      reaction: "Weitere Bundestagsentscheidung in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:coalition-majority"],
      sources: [
        { title: "netz-trends.de: Glasfaserausbau – Bundestag beschließt neue Regeln", url: "https://www.netz-trends.de/glasfaserausbau-bundestagsbeschluss-dezember-2026/" },
        { title: "netz-trends.de: Glasfaserausbau – Bundestag stimmt am 17. Dezember ab", url: "https://www.netz-trends.de/glasfaserausbau-bundestag-abstimmung-dezember-2026/" },
        { title: "Deutscher Bundestag: Textarchiv", url: "https://www.bundestag.de/dokumente/textarchiv" }
      ]
    },
    /* 9 GEOPOLITIK: TANKERANGRIFFE */
    {
      id: "geo-iran-tanker-12-17", cats: ["geo", "world"], when: "Meldungen vom 17./18.12.2026",
      headline: "Iran greift laut Berichten mindestens acht Öltanker binnen 24 Stunden an – Brent bei rund 90 Dollar",
      sec30: "Laut Al Jazeera und Reuters wurden binnen 24 Stunden mindestens acht Öltanker angegriffen, so viele an einem Tag wie seit Kriegsbeginn nicht. Iran wird als Urheber genannt, hat sich laut Al Jazeera aber nicht geäußert. Die USA setzen ihre Blockade iranischer Häfen fort (nach Angaben von US-Beamten 163 umgeleitete Schiffe). Brent liegt bei rund 90 Dollar.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Al Jazeera dokumentierte neun Vorfälle; laut Reuters-Analyse transportierten sechs der acht Tanker Rohöl. Betroffen waren Orte vor Basra (Irak), Fujairah (VAE), Ras al-Khafji (Saudi-Arabien), die Straße von Hormus und der Golf von Aden. Der Tanker „Lilac“ sank laut Al Jazeera nach einem Angriff vor Dschibuti; 19 Menschen wurden gerettet, sieben gelten als vermisst.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }, { label: "Brent erklärt", ref: "n:brent" }] },
          { tag: "unbestaetigt", text: "Die irakische Armee sah bei den Drohnenangriffen vor Basra keinen Bezug zum Iran; im Golf von Aden nennt Reuters die Huthi als mögliche Täter, diese bekannten sich nicht. Wer für welchen Angriff verantwortlich ist, ist damit nicht gesichert." }
        ]},
        { h: "Warum wichtig?", items: [
          { tag: "position", text: "Reuters zufolge richten sich die Angriffe zunehmend gegen Schiffe, die Öl der Golfstaaten über die omanische Seite der Meerenge transportieren, als Reaktion auf die US-Blockade iranischer Ölexporte. Analysten sehen laut Yahoo News das Ziel, die Blockade politisch und wirtschaftlich teuer zu machen.",
            ask: [{ label: "Öl und Märkte", ref: "chain:oil-to-markets" }] },
          { tag: "fakt", text: "Brent schloss am Freitag laut AP bei 90,02 Dollar (+0,4 %) nach Anstiegen von über 3,5 % an den beiden Vortagen.",
            ask: [{ label: "Brent", ref: "n:brent" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "position", text: "Iran: Der Sekretär des Obersten Nationalen Sicherheitsrats, Mohsen Rezaei, erklärte laut Berichten, Operationen zum Durchbrechen der Blockade hätten begonnen; die Öffnung der Meerenge und neue Gespräche hingen von der US-Antwort auf sieben iranische Bedingungen ab. Die Revolutionsgarde behauptete, vier „nicht konforme“ Tanker seien auf Minen gelaufen." },
          { tag: "position", text: "USA: CENTCOM meldet laut US-Beamten 163 umgeleitete Schiffe; Präsident Trump nannte die Blockade laut Berichten die „effektivste der Geschichte“ und sagte, er suche kein Abkommen mehr." },
          { tag: "unbestaetigt", text: "Die Minen-Behauptungen und die Zahl der umgeleiteten Schiffe stammen jeweils von einer Konfliktpartei; eine unabhängige Bestätigung fand sich nicht. Die Vorausgabe nannte 170 umgeleitete Schiffe (CENTCOM, 11.12.)." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Laut Al Jazeera läuft der Krieg zwischen den USA/Israel und Iran seit fast einem Jahr; die Straße von Hormus gilt als eine der wichtigsten Öl-Transportrouten der Welt. Iran hatte am 11.12. angekündigt, Schiffe mit Ziel israelischer Häfen ab 1.1.2027 bis zu 24 Monate auszuschließen (Vorausgabe, Al Jazeera).",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "einordnung", text: "Höhere Ölpreise können Transport- und Energiekosten und damit die Inflation erhöhen; die EZB nannte den Energiepreisschock laut CNBC als hartnäckiger als gedacht. Laut einem Bericht erholten sich regionale Ölexporte auf rund 73 % des Vorkriegsniveaus (Einzelquelle).",
            ask: [{ label: "Ölpreis und Inflation", ref: "e:oil-inflation" }, { label: "Zentralbanken", ref: "s:5" }] }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Gas in Meldung 15.",
      terms: ["brent", "lng"],
      followups: ["e:hormuz", "e:why-oil-up-geo", "chain:oil-to-markets"],
      sources: [
        { title: "Al Jazeera: Iran attacks most tankers in single day since start of war", url: "https://aljazeera.com/news/2026/12/17/iran-attacks-most-tankers-in-single-day-since-start-of-war" },
        { title: "Yahoo News: Iran has vowed to break the US blockade", url: "https://www.yahoo.com/news/world/articles/iran-vowed-break-u-ss-133601577.html" },
        { title: "CBS News: Iran claims more tankers hitting sea mines in Strait of Hormuz", url: "https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/" },
        { title: "The Hill: Iran raises temperature in Strait of Hormuz", url: "https://thehill.com/policy/international/6249815-iran-threatens-break-hormuz-blockade-data-centers/" }
      ]
    },
    /* 10 INTERNATIONAL: UKRAINE */
    {
      id: "world-ukraine-gefangenenaustausch-12-16", cats: ["world", "geo"], when: "Berichte vom 12.–16.12.2026",
      headline: "Russland und Ukraine setzen größten Gefangenenaustausch des Krieges fort – Feuerpausen zu den Feiertagen genannt",
      sec30: "Russland und die Ukraine tauschten am 15.12. laut Selenskyj je 500 Kriegsgefangene aus, am 16.12. nach russischen Angaben je weitere 502. Insgesamt sind laut einem Bericht 3.404 Gefangene vorgesehen. Russland nennt drei befristete Feuerpausen zwischen 24.12. und 8.1.; eine unbefristete Waffenruhe ist nicht vereinbart.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Die erste Phase fand laut Euronews am 15.12. in Belarus statt (je 500). Laut ms-aktuell folgten am 16.12. nach russischen Angaben je 502 weitere Personen. Der Austausch gilt als bislang größter des Krieges; US-Vertreter sprachen laut ORF von einem „Durchbruch“.",
            ask: [{ label: "Lage im Nahen Osten", ref: "s:9" }] },
          { tag: "fakt", text: "Russland nennt laut ms-aktuell drei Feuerpausen: 24.–26.12., 31.12.–2.1.2027 und 6.–8.1.2027." }
        ]},
        { h: "Warum wichtig?", items: [
          { tag: "einordnung", text: "Gefangenenaustausche gelten als einer der wenigen Bereiche, in denen beide Seiten zusammenarbeiten; ob daraus Fortschritte bei Verhandlungen folgen, ist offen." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Russland, die Ukraine, Vermittler aus den USA sowie Belarus als Austauschort. Trump nannte laut Salzburg24 zunächst die Feiertage, Russland bestätigte die Daten, schrieb die Initiative aber Putin zu." },
          { tag: "unbestaetigt", text: "Die Angaben zum Zeitraum der ersten Feuerpause schwanken zwischen den Quellen. ORF berichtet, Russland habe während des Austauschs die Ukraine angegriffen, elf Menschen seien getötet worden; dies lag nicht in allen Quellen vor." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der Krieg dauert seit dem russischen Großangriff im Februar 2022 an (Salzburg24: „fünfjähriger Krieg“). Frühere Austausche waren kleiner, etwa 160 gegen 160 Soldaten im Juni 2026 (Euronews)." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Konkrete Auswirkungen des Austauschs oder der Feuerpausen auf Märkte oder Energiepreise nennen die Quellen nicht. Positionen zur Zukunft der besetzten Gebiete liegen laut ms-aktuell weit auseinander." }
        ]}
      ],
      reaction: "Weitere internationale Lage in Meldung 9.",
      terms: [],
      followups: ["e:hormuz"],
      sources: [
        { title: "Euronews: Ukraine und Russland – 500 Kriegsgefangene ausgetauscht", url: "https://de.euronews.com/2026/12/15/ukraine-russland-500-kriegsgefangene-austausch" },
        { title: "ms-aktuell: Russland und die Ukraine setzen bislang größten Gefangenenaustausch fort", url: "https://ms-aktuell.de/welt/gefangenenaustausch-ukraine-16-12-2026/" },
        { title: "ORF: US-Vertreter sehen Gefangenenaustausch als „Durchbruch“", url: "https://orf.at/stories/3451216/" },
        { title: "Salzburg24: Neuntägige Feuerpause und großer Gefangenenaustausch", url: "https://www.salzburg24.at/news/welt/hoffnung-ueber-die-weihnachts-feiertage-neuntaegige-feuerpause-und-grosser-gefangenenaustausch-in-der-ukraine-art-347632" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-haushaltsausschuss-12-16", cats: ["defence"], when: "Haushaltsausschuss Mi 16.12. · Rheinmetall-Meldung Do 17.12.2026",
      headline: "Haushaltsausschuss billigt 15 Rüstungsvorhaben von rund 20,7 Milliarden Euro",
      sec30: "Der Haushaltsausschuss des Bundestags billigte am 16.12. laut Verteidigungsministerium und Defence Network 15 Rüstungsvorhaben mit einem Volumen von rund 20,7 Mrd. Euro, darunter 75 Leopard 2A8. Zwei Vorlagen über rund 1,2 Mrd. Euro, unter anderem von Rheinmetall und Iveco, wurden laut einem Bericht gestoppt. Am 17.12. meldete Rheinmetall einen Abruf von Artilleriemunition aus einem Rahmenvertrag.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Der Haushaltsausschuss billigte 15 Beschaffungsvorhaben der Bundeswehr. Laut Defence Network beträgt das Volumen rund 20,7 Mrd. Euro, laut Stuttgarter Zeitung knapp 21 Mrd. Euro. Die Liste enthält 75 neue Leopard 2A8. Seit Jahresbeginn wurden laut Ministerium 93 Vorlagen mit rund 60,5 Mrd. Euro gebilligt.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }, { label: "Verteidigungsausgaben", ref: "e:defence-order" }] },
          { tag: "fakt", text: "Vorlagen über 25 Millionen Euro benötigen die Zustimmung des Haushaltsausschusses." }
        ]},
        { h: "Was ist über gestoppte Vorlagen bekannt?", items: [
          { tag: "unbestaetigt", text: "Laut einer Suchmeldung wurden zwei Vorlagen über rund 1,2 Mrd. Euro (Iveco, Rheinmetall) gestoppt. Gründe nennen die Quellen in den Ausschnitten nicht; eine Einzelheit zur Liste der 15 Vorhaben außer den Leopard-Panzern ist nicht belegt." }
        ]},
        { h: "Rheinmetall-Abruf", items: [
          { tag: "fakt", text: "Die Bundeswehr rief laut Rheinmetall Geschosse und Treibladungen für 155-mm-Artilleriemunition aus einer bestehenden Rahmenvereinbarung ab; die Vorausgabe nannte ein Volumen von über einer Milliarde Euro (Rahmenvertrag vom 20.6.2024, Lieferung bis Ende 2029).",
            ask: [{ label: "Rüstungsaufträge", ref: "e:defence-order" }, { label: "Rüstungsaktien", ref: "e:defence-stocks" }] },
          { tag: "fakt", text: "Laut einer Quelle lag die Rheinmetall-Aktie am 7.12. bei 778,10 Euro und seit Jahresbeginn rund 50 % im Minus; der Konzern hatte seine Umsatzprognose für 2026 laut dieser Quelle zweimal gesenkt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Ausschussentscheidungen sind Freigaben; Verträge, Lieferzeiten und Umsatz bei den Unternehmen folgen später. Zur Haltung von Parteien lagen heute keine Quellen vor.",
            ask: [{ label: "NATO-Ziel", ref: "e:nato-target" }] }
        ]}
      ],
      reaction: "Börse in Meldung 1, Haushaltsthemen im Bundestag in den Meldungen 7 und 8.",
      terms: ["schuldenbremse"],
      followups: ["e:defence-order", "e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "Defence Network: Jahresendspurt – Grünes Licht für 15 Rüstungsprojekte", url: "https://defence-network.com/q32w" },
        { title: "Stuttgarter Zeitung: Bundestagsausschuss bewilligt Rüstungsprojekte für mehr als 20 Milliarden Euro", url: "https://www.stuttgarter-zeitung.de/politik/bundesverteidigungsministerium-bundestagsausschuss-bewilligt-ruestungsprojekte-fuer-mehr-als-20-milliarden-euro-79866568.html" },
        { title: "BMVg: Haushaltsausschuss – Rüstungsvorhaben", url: "https://www.bmvg.de/de/aktuelles/haushaltsausschuss-ruestungsvorhaben-6119564" },
        { title: "Rheinmetall: Großauftrag – Abruf Artilleriemunition aus Rahmenvereinbarung (17.12.2026)", url: "https://www.rheinmetall.com/de/media/news-watch/news/2026/12/2026-12-17-grossauftrag-fuer-rheinmetall-abruf-artilleriemunition-aus-rahmenvereinbarung" }
      ]
    },
    /* 12 DEALS / PE: CAPITAL POWER */
    {
      id: "deals-capital-power-apollo-cpp-12-03", cats: ["deals", "pe"], when: "Ankündigung 3.12.2026 · Stand Sa 19.12.2026",
      headline: "Apollo und CPP Investments wollen Capital Power für 14 Milliarden kanadische Dollar von der Börse nehmen",
      sec30: "Apollo-Fonds und CPP Investments haben am 3.12. vereinbart, den kanadischen Stromerzeuger Capital Power für 85 kanadische Dollar je Aktie in bar zu übernehmen. Der Eigenkapitalwert beträgt rund 14 Mrd. C$, inklusive Schulden rund 21 Mrd. C$. Die Aktionäre sollen im Februar 2027 abstimmen, der Abschluss wird für die zweite Jahreshälfte 2027 erwartet.",
      blocks: [
        { h: "Was wurde vereinbart?", items: [
          { tag: "fakt", text: "Die Käufer zahlen 85 C$ je Aktie in bar, ein Aufschlag von 23 % auf den Schlusskurs vom 2.12. und 33 % auf den volumengewichteten Durchschnitt der letzten 30 Tage. Der Eigenkapitalwert beträgt rund 14 Mrd. C$, mit Schulden rund 21 Mrd. C$.",
            ask: [{ label: "Wie läuft ein Take-Private?", ref: "e:take-private-why" }, { label: "Was ist Take-Private?", ref: "t:take-private" }] },
          { tag: "fakt", text: "CPP Investments soll rund 5 Mrd. C$ für etwa 35 % investieren und die Führung gemeinsam mit Apollo teilen; OMERS und Temasek beteiligen sich direkt an der Seite von Apollo." }
        ]},
        { h: "Was ist über das Ziel bekannt?", items: [
          { tag: "fakt", text: "Capital Power bleibt mit Sitz in Edmonton eigenständig, die Führung soll bleiben; die Aktien werden nach dem Abschluss von der Börse in Toronto genommen." },
          { tag: "position", text: "Die Käufer setzen laut Berichten auf steigende Stromnachfrage durch Rechenzentren, Industrie und Elektrifizierung." }
        ]},
        { h: "Welche Bedingungen gibt es?", items: [
          { tag: "fakt", text: "Nötig sind mindestens 66⅔ % der abgegebenen Stimmen der Stammaktionäre auf einer Versammlung, die für Februar 2027 erwartet wird. Capital Power zahlt bei Annahme eines besseren Angebots 406 Mio. C$, die Käufer zahlen bei Scheitern aus bestimmten Gründen (zum Beispiel behördliche Ablehnung) 576 Mio. C$. Abschluss: zweites Halbjahr 2027.",
            ask: [{ label: "Welche Risiken bergen Übernahmen?", ref: "e:deal-risks" }, { label: "Was bedeutet Closing?", ref: "t:closing" }] }
        ]},
        { h: "Was ist nicht in den Quellen genannt?", items: [
          { tag: "unbestaetigt", text: "Nicht genannt sind die genaue Finanzierung der Übernahme (Eigenkapital-/Schuldenanteil), beratende Banken, die zuständigen Aufsichtsbehörden und die Bewertung als Vielfaches des EBITDA." },
          { tag: "unbestaetigt", text: "Ein Bericht nennt zusätzlich bis zu 2,25 Mrd. US-Dollar von Apollo-Fonds und 750 Mio. US-Dollar von Capital Power; andere Quellen erwähnen das nicht." }
        ]},
        { h: "Gibt es neue Entwicklungen?", items: [
          { tag: "unbestaetigt", text: "Seit der Ankündigung vom 3.12. fanden sich in den heutigen Recherche-Ergebnissen keine neuen Angaben; eine weitere neue Übernahme vom 17./18.12. wurde nicht gefunden." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Private-Equity- und Infrastrukturinvestoren kaufen zunehmend Stromerzeuger, weil sie von langfristigen Erträgen ausgehen; ob die Prognose zur Stromnachfrage zutrifft, ist offen.",
            ask: [{ label: "Was ist Private Equity?", ref: "t:private-equity" }] }
        ]}
      ],
      deal: { value: "rund 14 Mrd. C$ Eigenkapital (85 C$ je Aktie in bar), rund 21 Mrd. C$ inkl. Schulden", buyer: "Apollo-Fonds und CPP Investments (mit OMERS und Temasek)", target: "Capital Power (Edmonton, Kanada)", sector: "Stromerzeugung / Energie", type: "Take-Private (Übernahme und Börsenrückzug) durch Finanzinvestoren, rein bar" },
      reaction: "Kreditmarkt in Meldung 13.",
      terms: ["take-private", "closing", "private-equity"],
      followups: ["e:take-private-why", "e:deal-risks", "e:pe-money"],
      sources: [
        { title: "Power Technology: Apollo and CPP Investments to take Capital Power private", url: "https://www.power-technology.com/news/apollo-cpp-investments-capital-power/" },
        { title: "Benefits and Pensions Monitor: CPP Investments plugs $5 billion into Capital Power's takeover", url: "https://www.benefitsandpensionsmonitor.com/news/industry-news/cpp-investments-plugs-5-billion-into-capital-powers-14-billion-takeover/394530" },
        { title: "HedgeCo: Apollo Funds and CPP Investments Agree to Take Capital Power Private", url: "https://hedgeco.net/news/12/2026/apollo-funds-and-cpp-investments-agree-to-take-capital-power-private-in-c14-billion-all-cash-deal.html" }
      ]
    },
    /* 13 PRIVATE CREDIT */
    {
      id: "credit-privatkredite-liquiditaet-12-18", cats: ["credit"], when: "Berichte bis Ende November 2026 · keine neuen Meldungen vom 18.12.",
      headline: "Private Credit: Fonds testen laut Berichten ihre Liquiditätsgrenzen – Rücknahmewünsche und Ausfälle im Fokus",
      sec30: "Berichte der vergangenen Monate beschreiben Rücknahmewünsche bei Private-Credit-Fonds und börsennotierten BDCs sowie hohe Ausfallquoten. Morgan Stanley begrenzte laut einem Bericht die Rücknahmen bei einem Fonds, nachdem Anleger fast 11 % der Anteile zurückgeben wollten. Institutionelle Anleger sind laut Berichten kaum betroffen. Neue Meldungen vom 18.12. lagen nicht vor.",
      blocks: [
        { h: "Was berichten die Quellen?", items: [
          { tag: "fakt", text: "S&P Global veröffentlichte am 23.11. einen Beitrag zu Private-Credit-Fonds, die ihre Liquiditätsgrenzen testen, während Rücknahmen steigen. Der VanEck BDC Income ETF fiel laut diesem Bericht im ersten Quartal um mehr als 10 %.",
            ask: [{ label: "Was ist Private Credit?", ref: "e:private-credit-what" }, { label: "Rücknahmegrenzen", ref: "e:redemption-limits" }, { label: "BDC", ref: "t:bdc" }] },
          { tag: "fakt", text: "Laut einem Bericht begrenzte Morgan Stanley die Rücknahmen bei einem Private-Credit-Fonds, nachdem Anleger fast 11 % der Anteile zurückgeben wollten. Laut PitchBook lagen Rücknahmeanträge nach dem Höhepunkt im zweiten Quartal bei vielen Fonds weiter über 5 %.",
            ask: [{ label: "NAV", ref: "t:nav" }] },
          { tag: "unbestaetigt", text: "Das genaue Datum der Morgan-Stanley-Meldung und des Fitch-Berichts ließ sich nicht bestätigen; sie stammen laut Quellen aus dem Frühjahr/Sommer 2026." }
        ]},
        { h: "Wie steht es um Ausfälle?", items: [
          { tag: "fakt", text: "Fitch meldete laut Berichten Ausfälle von Private-Credit-Krediten auf Rekordniveau. PitchBook zählte 583 BDC-Beteiligungen mit Kreditdruck zum 30.6., 8 % mehr als im März und 25 % mehr als Ende 2025.",
            ask: [{ label: "Ausfälle und Nonaccrual", ref: "e:nonaccrual-default" }, { label: "Default Rate", ref: "t:default-rate" }] }
        ]},
        { h: "Wie beurteilen Beteiligte die Lage?", items: [
          { tag: "position", text: "Oaktree bezeichnete den Rückgang laut Bericht als „Korrektur“ statt als Krise (sinngemäß). Institutionelle Anleger sind laut einem Bericht von den BDC-Rücknahmen nicht direkt betroffen." },
          { tag: "position", text: "Ein Bericht beschreibt die Lage als „Risse“ im Markt (Apollo prüfe den Verkauf von Fondsanteilen für 3 Mrd. Dollar); das ist die Formulierung der Quelle, nicht unsere Einschätzung." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Private Credit sind Kredite von Fonds statt Banken. Höhere Zinsen belasten Schuldner und können Ausfälle erhöhen, während Anleger in Fonds mit begrenzter Liquidität nicht jederzeit aussteigen können.",
            ask: [{ label: "Zinsen und Kredit", ref: "chain:rates-to-credit" }, { label: "Zinsaufschläge", ref: "e:credit-spread-why" }] }
        ]}
      ],
      reaction: "Zinsen in Meldung 5, Take-Private in Meldung 12.",
      terms: ["direct-lending", "bdc", "default-rate"],
      followups: ["e:private-credit-what", "e:redemption-limits", "chain:rates-to-credit"],
      sources: [
        { title: "S&P Global: Private credit funds test liquidity limits as redemptions surge", url: "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/11/private-credit-funds-test-liquidity-limits-as-redemptions-surge-s-p-webinar-108416033" },
        { title: "Private Debt Investor: BDC redemptions exceed inflows; private credit defaults at record high", url: "https://www.privatedebtinvestor.com/loan-note-bdc-redemptions-exceed-inflows-private-credit-defaults-at-record-high/" },
        { title: "InvestmentNews: Cracks widen in private credit as Apollo weighs $3B fund sale", url: "https://www.investmentnews.com/alternatives/cracks-widen-in-private-credit-as-apollo-weighs-3b-fund-sale/266515" },
        { title: "PIMCO: What BDC redemptions and NAV pressures mean for investors", url: "https://www.pimco.com/gbl/en/insights/the-credit-market-lens-what-bdc-redemptions-and-nav-pressures-mean-for-investors" }
      ]
    },
    /* 14 TECHNOLOGIE */
    {
      id: "tech-micron-nvidia-anthropic-12-18", cats: ["tech"], when: "Micron-Aktie Fr 18.12.2026 · Nasdaq-100-Aufnahme Mo 21.12.2026",
      headline: "Micron-Aktie fällt trotz Rekordzahlen um 6,2 Prozent – Anthropic wird am Montag in den Nasdaq-100 aufgenommen",
      sec30: "Micron fiel am Freitag um 6,2 % auf 806,37 Dollar, obwohl der Konzern Rekordumsatz und eine Prognose von 68 Mrd. Dollar meldete; einige Analysten hatten mehr als 70 Mrd. erhofft. Nvidia stieg 2,5 %. Laut Nasdaq wird Anthropic am Montag, 21.12., in den Nasdaq-100 aufgenommen.",
      blocks: [
        { h: "Was meldete Micron?", items: [
          { tag: "fakt", text: "Micron legte für das erste Geschäftsquartal einen Rekordumsatz von 63,61 Mrd. Dollar vor (laut Yahoo Finance +360 % zum Vorjahr). Die Prognose für das nächste Quartal beträgt 68 Mrd. Dollar.",
            ask: [{ label: "KI-Investitionen", ref: "e:ai-capex" }, { label: "Zirkuläre Finanzierung", ref: "e:circular-financing" }] },
          { tag: "fakt", text: "Die Aktie fiel am Freitag um 6,2 % auf 806,37 Dollar. AP schreibt, der Kurs habe sich seit Jahresbeginn mehr als verdreifacht; der CEO berichtete von nachlassender Nachfrage nach NAND-Speicher." },
          { tag: "position", text: "Yahoo Finance nennt als Grund, die Prognose liege unter den Hoffnungen einiger Analysten (über 70 Mrd. Dollar). Weitere genannte Faktoren (Exportkontrollen, China, Regulierung) stammen aus einer Zusammenfassung, nicht aus einer Primärquelle." }
        ]},
        { h: "Nvidia", items: [
          { tag: "fakt", text: "Nvidia stieg am Freitag um 2,5 % nach +11,8 % am Donnerstag (AP). Yahoo Finance verweist auf Berichte über den Umgang des Verwaltungsrats mit der Rückkehr von Jensen Huang als CEO.",
            ask: [{ label: "Hyperscaler", ref: "t:hyperscaler" }] },
          { tag: "unbestaetigt", text: "Zu den Berichten über Huangs Rückkehr lagen in den Quellen keine Details vor." }
        ]},
        { h: "Anthropic und der Nasdaq-100", items: [
          { tag: "fakt", text: "Nasdaq teilte am 3.12. mit, dass Anthropic im Rahmen der jährlichen Überprüfung vor Handelsbeginn am Montag, 21.12.2026, in den Nasdaq-100 aufgenommen wird. Der Börsengang erfolgte am 18.11. zu 83 Dollar je Aktie und brachte laut Berichten rund 81,3 Mrd. Dollar.",
            ask: [{ label: "Was ist ein IPO?", ref: "t:ipo" }] },
          { tag: "unbestaetigt", text: "Die Schätzungen zu den Käufen von Indexfonds weichen ab: JPMorgan rechnete laut einem Bericht mit rund 12,7 Mrd. Dollar, ein anderer Bericht nennt 18,7 Mrd. Dollar." },
          { tag: "unbestaetigt", text: "Yahoo Finance nennt für Freitag einen Schlusskurs von 155,07 Dollar (+12,8 % laut Milton Berger Edge) und einen Börsenwert über 2 Bio. Dollar; andere Berichte nannten bis 3.12. einen Rekordschluss von 121,04 Dollar. Diese Freitagswerte sind Einzelangaben und nicht bestätigt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Gute Zahlen können einen Kurs fallen lassen, wenn Anleger noch mehr erwartet hatten. Die Bewegungen bei Chip- und KI-Werten wirken laut Berichten auf den gesamten Technologie-Index.",
            ask: [{ label: "Nasdaq-Zusammenhang", ref: "chain:nasdaq-why" }, { label: "Märkte", ref: "s:2" }] }
        ]}
      ],
      reaction: "Märkte in Meldung 2.",
      terms: ["hyperscaler", "ipo"],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "The Company Chronicle: Stocks close higher a third day", url: "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026" },
        { title: "Yahoo Finance: Stock market today, Friday December 18", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-18-dow-sp-500-nasdaq-micron-141321197.html" },
        { title: "AP (WHDH): US stocks rally to the finish of their best 3-day stretch since two Aprils ago", url: "https://whdh.com/news/us-stocks-rally-to-the-finish-of-their-best-3-day-stretch-since-two-aprils-ago/" },
        { title: "Business Today Malaysia: Anthropic to join Nasdaq-100 on Dec 21", url: "https://www.businesstoday.com.my/2026/12/04/anthropic-to-join-nasdaq-100-on-dec-21-after-volatile-ipo-debut/" },
        { title: "Bloomberg Government: Anthropic to join Nasdaq 100, paving way for passive fund buying", url: "https://news.bgov.com/artificial-intelligence/anthropic-to-join-nasdaq-100-at-annual-index-review" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energy-gas-speicher-12-15", cats: ["energy"], when: "TTF Mo 14.12.2026 · Speicher Stand 10.12.2026 · Brent Fr 18.12.2026",
      headline: "Gaspreis TTF unter 70 Euro je Megawattstunde – deutsche Gasspeicher zu 45,6 Prozent gefüllt",
      sec30: "Der europäische Gaspreis TTF fiel laut dpa-AFX (über cash-online) am 14.12. erstmals seit Ende September unter 70 Euro je Megawattstunde (Januar-Kontrakt: 69,83 Euro). Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, dem niedrigsten Dezemberwert seit 2011; die Versorgung gilt als gewährleistet. Neuere Daten lagen nicht vor.",
      blocks: [
        { h: "Was zeigen die Preise?", items: [
          { tag: "fakt", text: "Der Januar-Kontrakt am TTF schloss am 14.12. bei 69,83 Euro je Megawattstunde, 6,5 % unter dem Freitag. Ende Oktober hatte der Preis über 100 Euro gelegen; er ist laut Bericht noch rund 2,6-mal so hoch wie im Dezember 2025 (26,60 Euro). Ein Artikel vom 15.12. beschreibt eine Stabilisierung nach dem deutlichen Rückgang.",
            ask: [{ label: "Was ist der TTF?", ref: "e:gas-ttf" }, { label: "TTF erklärt", ref: "t:ttf" }] },
          { tag: "fakt", text: "Als Gründe nennt der Bericht Rekord-LNG-Exporte der USA (12,06 Mio. Tonnen im November, davon rund 77 % nach Europa), schwächere Nachfrage in Asien und mildere Witterung. Händler beschrieben die Marktbalance als fragil.",
            ask: [{ label: "Was ist LNG?", ref: "t:lng" }] }
        ]},
        { h: "Wie voll sind die Speicher?", items: [
          { tag: "fakt", text: "Deutschland: 45,6 % (112,7 TWh) am 10.12. laut Bundesnetzagentur, der niedrigste Stand für diese Jahreszeit seit Beginn der Aufzeichnung 2011. EU: rund 59 % am 9.12., ein Jahr zuvor über 70 %.",
            ask: [{ label: "Energie in Deutschland", ref: "e:energy-germany" }] },
          { tag: "fakt", text: "Die Bundesnetzagentur stuft die Versorgungssicherheit trotz des niedrigen Werts als gewährleistet ein." },
          { tag: "unbestaetigt", text: "Zum Speicherstand nennen Quellen unterschiedliche Werte und Stichtage (zum Beispiel 51,4 % am 2.12.); sie unterscheiden sich im Datum." }
        ]},
        { h: "Was sagen Fachleute?", items: [
          { tag: "position", text: "Die DIW-Analysten Franziska Holz und Claudia Kemfert schreiben laut Bericht: „Pauschal möglichst volle Speicher sind kein Selbstzweck.“ Jochen Linßen (Forschungszentrum Jülich) sagt, die Resilienz gegenüber signifikanten Störungen müsse als eingeschränkt angesehen werden (sinngemäß)." }
        ]},
        { h: "Gibt es neuere Daten?", items: [
          { tag: "unbestaetigt", text: "Für den 18.12. lagen in den Recherche-Ergebnissen weder ein TTF-Schlusskurs noch ein neuer Speicherstand vor. Brent notierte am Freitag laut AP bei 90,02 Dollar (Meldung 3).",
            ask: [{ label: "Brent", ref: "n:brent" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Preis und Füllstand laufen nicht immer gleich: Der Preis fiel trotz niedriger Speicher. Wie schnell sich die Speicher bis Frühjahr leeren, hängt unter anderem von Witterung und LNG-Lieferungen ab; die Lage um Hormus (Meldung 9) wirkt auf Öl- und Gasmärkte.",
            ask: [{ label: "Öl und Märkte", ref: "chain:oil-to-markets" }, { label: "Hormus", ref: "s:9" }] }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Hormus in Meldung 9.",
      terms: ["ttf", "lng"],
      followups: ["e:gas-ttf", "e:energy-germany", "e:hormuz"],
      sources: [
        { title: "cash-online (dpa-AFX): Erdgaspreis unter 70 Euro, Speicherstände so niedrig wie nie im Dezember", url: "https://www.cash-online.de/a/erdgaspreis-unter-70-euro-speicherstaende-so-niedrig-wie-nie-im-dezember-733487/" },
        { title: "ms-aktuell: Europas Gaspreis stabilisiert sich nach deutlichem Rückgang", url: "https://ms-aktuell.de/welt/gaspreis-ttf-15-12-2026/" },
        { title: "cash-online: Warum der Gaspreis sinkt, während die Speicher leerer sind als im Vorjahr", url: "https://www.cash-online.de/a/warum-der-gaspreis-sinkt-waehrend-die-speicher-leerer-sind-als-im-vorjahr-731943/" }
      ]
    }
  ],

  /* ─────────────── AKTUELLER ZUSAMMENHANG ─────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "Der DAX stieg am Freitag um 1,15 % auf 25.464,88 Punkte; in den USA legten S&P 500 um 1,46 %, Nasdaq um 1,92 % und Dow um 1,23 % zu." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Micron fiel trotz Rekordzahlen um 6,2 %, weil die Prognose laut Yahoo Finance unter den Hoffnungen einiger Analysten lag; der Gesamtmarkt stieg zugleich." },
    "rates-stocks": { tag: "fakt", story: 3, text: "Die US-Rendite lag am Freitag bei 4,98 %, die zweijährige bei 4,81 %; die Aktienkurse stiegen trotzdem (The Company Chronicle)." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die zehnjährige US-Rendite schloss am Freitag bei 4,98 % (Donnerstag: 4,99 %); für die Bundrendite lag kein Freitagswert vor." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold verlor am Freitag laut Berichten 1,5 bis 1,7 % auf rund 3.678 Dollar; eine bestätigte Ursache nennen die Quellen nicht." },
    "eurusd-meaning": { tag: "unbestaetigt", story: 3, text: "Für Freitag lag kein verlässlicher Euro-Dollar-Kurs vor; die Vorausgabe nannte rund 1,07 Dollar." },
    "bitcoin-what": { tag: "unbestaetigt", story: 3, text: "Die Bitcoin-Angaben für Freitag reichen in den Quellen von unter 46.000 bis rund 44.000 Dollar und sind nicht eindeutig." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die japanische Kerninflation stieg im November den dritten Monat in Folge auf 2,6 %; die EZB-Projektion sieht für den Euroraum 3,1 % Inflation für 2027." },
    "inflation-expectations": { tag: "fakt", story: 6, text: "In der Michigan-Umfrage sanken laut AP die Inflationserwartungen der US-Verbraucher für das kommende Jahr." },
    "central-banks-why": { tag: "fakt", story: 5, text: "Fed, EZB und BoJ erhöhten die Zinsen, die Bank of England ließ den Satz bei 4,00 % (5 : 4 Stimmen)." },
    "fed-hike": { tag: "fakt", story: 5, text: "Die Fed hob am 9.12. den Leitzins um 25 Basispunkte an und signalisierte laut CNBC möglicherweise zwei weitere Erhöhungen 2027." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Die EZB erhob den Einlagensatz von 2,50 % auf 2,75 % (gültig ab 23.12.); die nächste Sitzung ist am 4.2.2027." },
    "oil-inflation": { tag: "position", story: 9, text: "Laut CNBC nennt die EZB den seit März wirkenden Energiepreisschock als hartnäckiger als gedacht; Brent lag am Freitag bei 90,02 Dollar." },
    "hormuz": { tag: "fakt", story: 9, text: "Laut Al Jazeera wurden binnen 24 Stunden mindestens acht Öltanker angegriffen; die USA melden laut US-Beamten 163 umgeleitete Schiffe." },
    "why-oil-up-geo": { tag: "einordnung", story: 9, text: "Brent stieg am Donnerstag um 4 % und am Freitag um 0,4 % auf 90,02 Dollar; AP nennt keine Ursache, ein Zusammenhang mit den Tankerangriffen ist in den Quellen nicht belegt." },
    "coalition-majority": { tag: "fakt", story: 7, text: "Das Mietrecht wurde am 17.12. mit den Stimmen von CDU/CSU und SPD beschlossen; AfD und Grüne stimmten dagegen, die Linke enthielt sich." },
    "defence-order": { tag: "fakt", story: 11, text: "Der Haushaltsausschuss billigte am 16.12. 15 Rüstungsvorhaben mit rund 20,7 Mrd. Euro; Rheinmetall meldete am 17.12. einen Abruf von Artilleriemunition." },
    "take-private-why": { tag: "fakt", story: 12, text: "Apollo und CPP Investments wollen Capital Power für 85 C$ je Aktie in bar übernehmen und von der Börse nehmen; Abstimmung im Februar 2027." },
    "deal-risks": { tag: "fakt", story: 12, text: "Der Capital-Power-Deal braucht 66⅔ % der abgegebenen Aktionärsstimmen; bei behördlicher Ablehnung zahlen die Käufer 576 Mio. C$." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Berichte beschreiben steigende Rücknahmewünsche bei Private-Credit-Fonds; Morgan Stanley begrenzte bei einem Fonds die Rücknahmen (Anfragen von fast 11 %)." },
    "redemption-limits": { tag: "fakt", story: 13, text: "Laut Bericht begrenzte Morgan Stanley die Rücknahmen bei einem Private-Credit-Fonds nach Anträgen von fast 11 % der Anteile." },
    "nonaccrual-default": { tag: "fakt", story: 13, text: "Fitch meldete laut Berichten Rekordausfälle bei Private Credit; PitchBook zählte 583 BDC-Beteiligungen unter Kreditdruck (Stand 30.6.)." },
    "ai-capex": { tag: "fakt", story: 14, text: "Micron meldete 63,61 Mrd. Dollar Quartalsumsatz und peilt 68 Mrd. an; die Aktie fiel am Freitag um 6,2 %." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Januar-Kontrakt schloss am 14.12. bei 69,83 Euro je Megawattstunde; für den 18.12. liegt kein Wert vor." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, der niedrigste Dezemberwert seit 2011; die Versorgung gilt als gewährleistet." },
    "verfallstag-why": { tag: "fakt", story: 1, text: "Der große Verfallstag am 18.12. verlief laut Marktberichten reibungslos; der DAX schloss 1,15 % höher." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Bei welchem Stand schloss der DAX am Freitag, 18.12.2026?",
      options: ["25.175,51 Punkte", "25.464,88 Punkte", "24.823,37 Punkte", "27.001,67 Punkte"],
      answer: 1,
      explain: "Der DAX schloss 1,15 % höher bei 25.464,88 Punkten; 25.175,51 war der Donnerstagsschluss, 27.001,67 das 52-Wochen-Hoch."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Auf welchen Stand erhöhte die Bank of Japan ihren Leitzins am 18.12.2026?",
      options: ["1,25 %", "2,0 %", "0,75 %", "1,5 %"],
      answer: 3,
      explain: "Die BoJ erhöhte um 0,25 Punkte auf 1,5 %, den höchsten Stand seit 1995; zwei Ratsmitglieder stimmten dagegen."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 14,
      q: "Angenommen, ein Unternehmen meldet Rekordumsatz, aber die Prognose liegt unter den Hoffnungen vieler Analysten. Was wird unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Der Aktienkurs fällt trotz guter Zahlen", "Der Leitzins sinkt sofort", "Der Kurs steigt zwingend", "Die Anleiherendite fällt zwingend"],
      answer: 0,
      explain: "Kurse hängen von Erwartungen ab: Micron fiel um 6,2 %, obwohl der Konzern Rekordzahlen meldete und die Prognose nur einige Hoffnungen verfehlte."
    },
    {
      topic: "Geopolitik", type: "Fakt", story: 9,
      q: "Wie viele Öltanker wurden laut Al Jazeera und Reuters binnen 24 Stunden mindestens angegriffen?",
      options: ["Zwei", "Fünf", "Acht", "Zwölf"],
      answer: 2,
      explain: "Mindestens acht Öltanker in 24 Stunden – so viele an einem Tag wie seit Beginn des Krieges nicht; wer jeweils verantwortlich ist, ist nicht in allen Fällen gesichert."
    },
    {
      topic: "Defence", type: "Fakt", story: 11,
      q: "Wie viele Rüstungsvorhaben billigte der Haushaltsausschuss am 16.12.2026?",
      options: ["93", "75", "15", "2"],
      answer: 2,
      explain: "Der Ausschuss billigte 15 Vorhaben (rund 20,7 Mrd. Euro); 93 ist die Zahl seit Jahresbeginn, 75 die Zahl der Leopard 2A8."
    }
  ]
};
