// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-11-30",
  dateLabel: "Montag, 30. November 2026",
  updatedLabel: "Recherchestand 30.11.2026",
  marketNote: "Diese Ausgabe entsteht am Montag, 30.11.2026, während die europäischen und amerikanischen Börsen bereits wieder geöffnet sind. DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite und Dow Jones zeigen daher Zwischenstände vom Montagvormittag bzw. kurz nach US-Handelsbeginn, nicht den Tagesschluss; bis zum Abend können sich die Werte noch deutlich ändern. Die Anleiherenditen (US-10-Jahre, Bundesanleihen) sowie Gold zeigen ebenfalls Zwischenstände vom Vormittag. Bei Brent-Öl weichen die für den heutigen Vormittag verfügbaren Quellen ungewöhnlich stark voneinander ab (zwischen rund 91,60 und 96,70 US-Dollar) – vermutlich wegen unterschiedlicher Erfassungszeitpunkte und Kontraktmonate; dies ist unten als unbestätigt gekennzeichnet. Bitcoin handelt durchgehend (24/7) und zeigt den Stand von Montagmittag.",

  top: [
    { text: "DAX und Euro Stoxx 50 legten am Montag weiter zu, auf rund 25.500 bzw. 6.116 Punkte; parallel meldete Destatis einen Rückgang der deutschen Inflationsrate für November auf 2,6 % (Oktober: 2,8 %).", ref: "s:1" },
    { text: "Russland griff in der Nacht zum 30.11. nach ukrainischen Angaben Energieanlagen in sechs Regionen an; Kreml-Sprecher Peskow wies Präsident Selenskyjs Vergleich von Trumps Putin-„Freund”-Aussage mit der historischen Hitler-Wahrnehmung zurück.", ref: "s:9" },
    { text: "Die Huthi-Rebellen meldeten weitere Angriffe auf saudische Ziele, Irans Marine einen dritten Tanker-Zwischenfall nahe der Straße von Hormus; die OPEC+-Staaten beließen die Förderquoten für Q1 2027 unverändert, vertagten die vollständigen Jahresquoten 2027 wegen eines Streits mit dem Irak aber auf Juni 2027.", ref: "s:10" },
    { text: "Im Rentenstreit forderte CDU-Fraktionschef Thorsten Frei Nachbesserungen am Entwurf von Arbeitsminister Schweitzer; für Montagabend war ein weiteres Koalitionsspitzengespräch im Kanzleramt angesetzt, die Kabinettsentscheidung bleibt für den 9.12. geplant.", ref: "s:7" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.499–25.502 Pkt.", change: "+0,23 bis +0,24 % ggü. Freitagsschluss (25.441,24 Pkt.)", dir: "up", asof: "Stand Mo 30.11.26, Mittag (12:10–12:15 Uhr MEZ)", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Nach dem Wochenplus von 2,6 % bis Freitag setzte der DAX seine Erholung am Montag fort." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Zum Wochenstart stützten eine fortgesetzte KI-Erholung sowie günstige Bewertungen nach dem November-Ausverkauf; parallel veröffentlichte Destatis die deutsche Novemberinflation von 2,6 % (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Inflation", text: "Mehr zur deutschen Inflationsrate für November in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "ad-hoc-news.de: DAX steigt auf 25.475 Punkte – KI-Hoffnung kehrt zurück", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-steigt-auf-25-475-punkte-ki-hoffnung-kehrt-zurueck/70569014" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.115,68 Pkt.", change: "+0,43 % ggü. Freitagsschluss (6.089,20 Pkt.)", dir: "up", asof: "Stand Mo 30.11.26, 15:41 Uhr MEZ", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Tagesspanne", text: "Der Index bewegte sich am Montag zwischen einem Tageshoch von 6.152,93 und einem Tagestief von 6.100,26 Punkten." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Gefragte Technologie-, Rohstoff- und Bankaktien sowie positive politische Impulse aus Spanien stützten den Index; Siemens Energy (+2,99 %) und Infineon (+2,86 %) gehörten zu den Tagesgewinnern."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 gewinnt mittags 0,46 Prozent auf 6.116,93 Punkte", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-gewinnt-mittags-0-46-prozent-auf-6-116-93-punkte/70569112" }
    },
    "sp500": {
      label: "S&P 500", value: "7.328–7.334 Pkt.", change: "+0,42 bis +0,51 % ggü. Freitagsschluss (7.297,49 Pkt.)", dir: "up", asof: "Stand Mo 30.11.26, kurz nach Handelsbeginn (Ortszeit)", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Woche voraus", text: "Für die Woche ab 30.11. stehen ISM-Indizes, der US-Arbeitsmarktbericht (4.12.) und Jensen Huangs Kongressanhörungen (1./3.12.) im Fokus." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Der Markt baut auf der besten Wochenperformance seit April 2025 auf; nachlassende KI-Sorgen stützten die Stimmung, auch wenn Nvidia vor der Kongressanhörung zurückhaltender blieb."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und den Kongressanhörungen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Yahoo Finance: Stock market today – Monday, November 30", url: "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-30-dow-sp-500-nasdaq-tech-crypto-141605527.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.263–24.371 Pkt.", change: "+0,55 bis +1,00 % ggü. Freitagsschluss (24.129,50 Pkt.)", dir: "up", asof: "Stand Mo 30.11.26, kurz nach Handelsbeginn", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Einzelwerte", text: "Anthropic (vorbörslich +4 %), Micron (+4 %) und AMD (+2 %) gehörten zu den Gewinnern, während Nvidia vor der Kongressanhörung schwächer blieb." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Belastend wirkte dagegen eine Ankündigung von Anthropic, eigene Software stärker einzusetzen, was auf SaaS-Werte wie Salesforce, ServiceNow und Adobe drückte."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Anthropic in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "invezz.com: Nasdaq futures jump 300 points – 5 things to know before Wall Street opens", url: "https://invezz.com/ie/news/2026/11/30/nasdaq-futures-jump-300-points-5-things-to-know-before-wall-street-opens/" }
    },
    "dow": {
      label: "Dow Jones", value: "50.887–51.013 Pkt.", change: "+0,22 bis +0,47 % ggü. Freitagsschluss (50.774,94 Pkt.)", dir: "up", asof: "Stand Mo 30.11.26, kurz nach Handelsbeginn", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Woche", text: "Der Dow baut auf dem größten Wochengewinn seit Oktober 2022 auf." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die breite Risikofreude vom Wochenschluss hält an, auch wenn der Dow wegen seiner geringeren Technologiegewichtung moderater zulegte als Nasdaq und S&P 500."
        ]
      },
      important: [
        { area: "Woche voraus", text: "Mehr zum Wirtschaftskalender der Woche in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "finanzen.at: Börse New York – Dow Jones liegt zum Start des Montagshandels im Plus", url: "https://www.finanzen.at/nachrichten/aktien/boerse-new-york-dow-jones-liegt-zum-start-des-montagshandels-im-plus-1036809013" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,089–1,092", change: "-0,2 bis -0,4 % ggü. Freitag (1,0926)", dir: "down", asof: "Stand Mo 30.11.26, Vormittag", story: 3, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben etwa 1,09 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Woche voraus", text: "Größere Zinssignale von Fed (9./10.12.) und EZB (17.12.) stehen erst in der übernächsten Woche an." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die am Markt nahezu vollständig eingepreiste Fed-Zinserhöhung im Dezember stützt den Dollar; der Euro gab deshalb nach, obwohl die deutsche Inflationsrate im November sank (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zum Fed-Zinsentscheid und der EZB-Nachfolge in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "finscans.com: EUR/USD Hovers Near Lows as Fed Hike Bets Bolster US Dollar", url: "https://finscans.com/news/2026/11/30/eurusd-hovers-near-10881-lows-as-fed-hike-bets-bolster-us" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 4,93–4,97 %", change: "kaum verändert ggü. Freitag (4,94 %)", dir: "flat", asof: "Stand Mo 30.11.26, Vormittag", story: 6, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 4,9 bis 5 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Woche voraus", text: "Der US-Arbeitsmarktbericht am Freitag, 4.12., gilt als nächster wichtiger Datenpunkt vor der Fed-Entscheidung." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Markt wartet auf die Datenwoche bis zum US-Arbeitsmarktbericht; steigende Ölpreise nähren laut Berichten zusätzliche Inflationssorgen."
        ]
      },
      important: [
        { area: "Woche voraus", text: "Mehr zum Wirtschaftskalender in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "tradingeconomics.com: 10-Year Treasury Yield Little Changed", url: "https://tradingeconomics.com/united-states/government-bond-yield/news/605548" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,28 %", change: "kaum verändert ggü. Freitag", dir: "flat", asof: "Stand Mo 30.11.26, 09:32 Uhr", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "Vor den Inflationsdaten", text: "Die Rendite bewegte sich vor der Veröffentlichung der deutschen Novemberinflation kaum." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Geldmarkt preist laut Berichten zwei EZB-Zinserhöhungen bis Juni 2027 ein; der Bund-Future notierte bei 122,87 Punkten (-0,02 %)."
        ]
      },
      important: [
        { area: "Inflation", text: "Mehr zur deutschen Novemberinflation in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "ARIVA.DE: Deutsche Anleihen starten kaum verändert", url: "https://www.ariva.de/news/deutsche-anleihen-starten-kaum-veraendert-12224300" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.655–3.674 $", change: "+0,3 bis +0,8 % ggü. Freitag", dir: "up", asof: "Stand Mo 30.11.26, Vormittag", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.655 bis 3.674 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Handelsvolumen", text: "Laut goldreporter.de lag das Future-Handelsvolumen rund 30 % niedriger als am Mittwoch, das Open Interest fiel um 3,2 % – die Rally fand bei dünnem Handel statt." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Als Treiber nennen Berichte vor allem eine technische Erholung durch die Auflösung von Short-Positionen an der COMEX."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Kurs in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "goldreporter.de: Goldpreis heute, 30. November 2026 – Erholung", url: "https://www.goldreporter.de/goldpreis-heute-30-november-2026-erholung/marktbericht-gold/263446/" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 91,60–96,70 $ (Angaben stark abweichend)", change: "uneinheitlich, Tendenz leicht höher ggü. Freitag (95,44 $)", dir: "up", asof: "Stand Mo 30.11.26, Vormittag (stark abweichende Zeitpunkte)", story: 10, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "Monat", text: "Öl steuert laut Berichten auf den ersten Monatsverlust seit Juni zu, trotz der Golf-Eskalation." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Sorgen um einen globalen Angebotsüberschuss stehen gegen Unsicherheit über die OPEC+-Förderstrategie; die Jahresquoten 2027 wurden auf Juni 2027 vertagt (mehr in Meldung 10)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "invezz.com: Oil price today – Brent rises as OPEC+ delays 2027 output decision", url: "https://invezz.com/news/2026/11/30/oil-price-today-brent-opec-delays-2027-output-decision/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 58.800–59.350 $", change: "ca. -3 % ggü. Freitag (61.500 $), kurze Spitze bei rund 60.500 $", dir: "down", asof: "Stand Mo 30.11.26, Mittag", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 58.800 und 59.350 US-Dollar. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Monat", text: "Bitcoin steuert laut Berichten auf den schlechtesten Monat seit Juni 2022 zu (rund -23 % im November) und die achte Verlustwoche in Folge." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der starke US-Dollar belastet Krypto; Spot-Bitcoin-ETFs verzeichneten am Freitag den achten Tag in Folge Mittelabflüsse (389 Mio. Dollar), der Fear-and-Greed-Index lag bei 9 von 100 Punkten."
        ]
      },
      important: [
        { area: "Risikoanlage", text: "Bitcoin wird von vielen Anlegern wie eine riskante Anlage behandelt.", ref: "e:bitcoin-what" }
      ],
      source: { title: "it-boltwise.de: Bitcoin-Kurs am 30. November 2026", url: "https://www.it-boltwise.de/bitcoin-kurs-am-30-november-2026-59-35218-us-dollar-im-blick.html" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 MONTAG-ERHOLUNG + DEUTSCHE INFLATION */
    {
      id: "markets-dax-eurostoxx-montag-erholung-inflation-11-30", cats: ["markets"], when: "Stand Mo 30.11.2026, Mittag/Nachmittag (MEZ)",
      headline: "DAX und Euro Stoxx 50 legen zum Wochenstart zu, deutsche Inflationsrate fällt auf 2,6 Prozent",
      sec30: "Der DAX stieg am Montagvormittag auf rund 25.499 bis 25.502 Punkte (+0,23 bis 0,24 % ggü. dem Freitagsschluss von 25.441,24 Punkten), der Euro Stoxx 50 bis 15:41 Uhr auf 6.115,68 Punkte (+0,43 %). Parallel veröffentlichte das Statistische Bundesamt die vorläufige deutsche Inflationsrate für November: Sie fiel von 2,8 % im Oktober auf 2,6 % im November – mehr dazu in Meldung 4.",
      blocks: [
        { h: "Wie entwickelten sich DAX und Euro Stoxx 50 am Montag?", items: [
          { tag: "fakt", text: "Der DAX stieg am Montag bis zum frühen Nachmittag auf rund 25.499 bis 25.502 Punkte (+0,23 bis 0,24 % ggü. Freitagsschluss 25.441,24 Punkte); zur Eröffnung hatte er bei 25.629 Punkten gelegen. Der Euro Stoxx 50 stieg bis 15:41 Uhr auf 6.115,68 Punkte (+0,43 %, Tageshoch 6.152,93, Tagestief 6.100,26) ggü. dem Freitagsschluss von 6.089,20 Punkten.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Welche Einzelwerte bewegten den Euro Stoxx 50?", items: [
          { tag: "fakt", text: "Nach Angaben von finanzen.at gehörten Siemens Energy (+2,99 %) und Infineon (+2,86 %) zu den Tagesgewinnern; als Treiber nennen Berichte gefragte Technologie-, Rohstoff- und Bankaktien sowie positive politische Impulse aus Spanien.",
            ask: [{ label: "Mehr zu den US-Indizes", ref: "s:2" }] }
        ]},
        { h: "Was veröffentlichte Destatis parallel?", items: [
          { tag: "fakt", text: "Das Statistische Bundesamt veröffentlichte um 14:00 Uhr die vorläufige deutsche Inflationsrate für November: 2,6 % ggü. Vorjahresmonat, nach 2,8 % im Oktober.",
            ask: [{ label: "Mehr zur deutschen Inflation", ref: "s:4" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass beide Indizes zum Wochenstart weiter zulegten, nachdem DAX und Euro Stoxx 50 bereits in der Vorwoche kräftig gestiegen waren, deutet laut Beobachtern auf eine fortgesetzte Erholung nach dem Kursrückgang im November hin. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, die deutsche Inflation in Meldung 4.",
      terms: ["rendite", "inflation"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "ARIVA.DE: Aktien Frankfurt Eröffnung – DAX erholt sich weiter", url: "https://www.ariva.de/news/aktien-frankfurt-eroeffnung-dax-erholt-sich-weiter-12224289" },
        { title: "ad-hoc-news.de: DAX steigt auf 25.475 Punkte – KI-Hoffnung kehrt zurück", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-steigt-auf-25-475-punkte-ki-hoffnung-kehrt-zurueck/70569014" },
        { title: "finanzen.at: Starker Wochentag in Europa – Euro Stoxx 50, Anleger greifen zu", url: "https://www.finanzen.at/nachrichten/aktien/starker-wochentag-in-europa-euro-stoxx-50-anleger-greifen-zu-1036808386" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 gewinnt mittags 0,46 Prozent auf 6.116,93 Punkte", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-gewinnt-mittags-0-46-prozent-auf-6-116-93-punkte/70569112" },
        { title: "Destatis: Pressemitteilung PD26_417_611", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES MONTAG, WOCHE VORAUS */
    {
      id: "markets-us-indizes-montag-woche-voraus-11-30", cats: ["markets"], when: "Stand Mo 30.11.2026, kurz nach US-Handelsbeginn · Woche voraus bis 4.12.2026",
      headline: "S&P 500, Nasdaq und Dow bauen zum Wochenstart auf starker Vorwoche auf, US-Arbeitsmarktbericht am Freitag im Fokus",
      sec30: "Der S&P 500 stieg zum Handelsstart auf rund 7.328 bis 7.334 Punkte (+0,42 bis 0,51 % ggü. Freitagsschluss 7.297,49), die Nasdaq Composite auf rund 24.263 bis 24.371 Punkte (+0,55 bis 1,00 %), der Dow Jones auf rund 50.887 bis 51.013 Punkte (+0,22 bis 0,47 %). In der Woche stehen ISM-Indizes (1./3.12.), der Chicago-PMI (heute) und der US-Arbeitsmarktbericht für November (Freitag, 4.12.) an.",
      blocks: [
        { h: "Wie starteten die US-Indizes in die neue Woche?", items: [
          { tag: "fakt", text: "Der S&P 500 eröffnete bei 7.328,27 Punkten (+0,42 %) und stieg im weiteren Vormittag auf 7.334,38 Punkte (+0,51 %). Die Nasdaq Composite eröffnete bei 24.263,16 Punkten (+0,55 %) und stieg später auf 24.370,87 (+1,00 %). Der Dow Jones eröffnete bei 51.012,51 Punkten (+0,47 %), lag später aber nur noch bei 50.886,80 (+0,22 %).",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Welche Einzelwerte bewegten die Nasdaq?", items: [
          { tag: "fakt", text: "Anthropic (vorbörslich +4 %), Micron (+4 %) und AMD (+2 %) gehörten laut Berichten zu den Gewinnern, während Nvidia vor der Kongressanhörung schwächer blieb. Belastend wirkte eine Ankündigung von Anthropic, eigene Software stärker einzusetzen, was auf SaaS-Werte wie Salesforce, ServiceNow und Adobe drückte.",
            ask: [{ label: "Mehr zu Nvidia und Anthropic", ref: "s:14" }] }
        ]},
        { h: "Was steht in der Woche bis 4.12. an?", items: [
          { tag: "fakt", text: "Dienstag, 1.12.: ISM-Einkaufsmanagerindex Industrie (Prognose 55,2 Punkte) und JOLTS-Stellenangebote. Mittwoch, 2.12.: ADP-Beschäftigungsbericht (Prognose +80.000). Donnerstag, 3.12.: ISM-Dienstleistungsindex. Freitag, 4.12.: US-Arbeitsmarktbericht November (Prognose rund 90.000 neue Stellen, Arbeitslosenquote 4,1 %). Heute, Montag, wurde um 15:45 Uhr zudem der Chicago-PMI erwartet (Prognose 54,2 Punkte).",
            ask: [{ label: "Mehr zum Wirtschaftskalender und den Zinsentscheiden", ref: "s:6" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die US-Indizes zum Wochenstart weiter zulegten, während Nvidia vor den Kongressanhörungen am 1. und 3.12. zurückhaltender blieb, zeigt laut Beobachtern, dass einzelne Risikofaktoren die breite Erholung bislang nicht bremsen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu Nvidia vor dem Kongress", ref: "s:14" }] }
        ]}
      ],
      reaction: "DAX und Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, der Wirtschaftskalender der Woche in Meldung 6.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "e:fed-hike"],
      sources: [
        { title: "Yahoo Finance: Stock market today – Monday, November 30", url: "https://finance.yahoo.com/markets/live/stock-market-today-monday-november-30-dow-sp-500-nasdaq-tech-crypto-141605527.html" },
        { title: "invezz.com: Nasdaq futures jump 300 points – 5 things to know before Wall Street opens", url: "https://invezz.com/ie/news/2026/11/30/nasdaq-futures-jump-300-points-5-things-to-know-before-wall-street-opens/" },
        { title: "finanzen.at: Börse New York – Dow Jones liegt zum Start des Montagshandels im Plus", url: "https://www.finanzen.at/nachrichten/aktien/boerse-new-york-dow-jones-liegt-zum-start-des-montagshandels-im-plus-1036809013" },
        { title: "premarketdaily.com: Nvidia CEO faces Congress as S&P 500 futures hold above 7,300", url: "https://premarketdaily.com/2026/11/30/nvidia-ceo-faces-congress-as-sp-500-futures-hold-above-7300/" },
        { title: "pepperstone.com: Wochenausblick KW 49", url: "https://pepperstone.com/de-de/analysen/wochenausblick-kw-49-letzte-quartalszahlen-und-nfp-am-freitag-20261130/" }
      ]
    },
    /* 3 MÄRKTE: BITCOIN/GOLD/EUR-USD/BRENT MONTAG */
    {
      id: "markets-bitcoin-gold-eurusd-brent-montag-11-30", cats: ["markets"], when: "Stand Mo 30.11.2026, Vormittag/Mittag",
      headline: "Bitcoin pendelt weiter unter 60.000 Dollar, Gold leicht fester, Euro gibt vor Fed-Zinswetten nach, Brent uneinheitlich",
      sec30: "Bitcoin kletterte am Montag kurz auf rund 60.500 Dollar, fiel dann auf rund 58.800 bis 59.350 Dollar zurück – nahe dem Wochenend-Niveau, aber weiterhin rund 3 % unter dem Freitagsstand von 61.500 Dollar. Gold stieg leicht auf rund 3.655 bis 3.674 Dollar je Feinunze. Der Euro gab auf rund 1,089 bis 1,092 Dollar nach. Bei Brent-Öl weichen die Quellen für den Vormittag ungewöhnlich stark voneinander ab (zwischen rund 91,60 und 96,70 Dollar).",
      blocks: [
        { h: "Wie entwickelte sich Bitcoin am Montag?", items: [
          { tag: "fakt", text: "Bitcoin kletterte am Montagmorgen kurz auf rund 60.500 Dollar, notierte gegen Mittag aber nur noch bei rund 58.800 bis 59.350 Dollar – je nach Quelle und Zeitpunkt. Krypto-ETFs hatten am Freitag den achten Tag in Folge Mittelabflüsse verzeichnet (389 Mio. Dollar); der Fear-and-Greed-Index für Krypto lag laut Berichten bei 9 von 100 Punkten („extreme Angst”).",
            ask: [{ label: "Warum schwankt Bitcoin so stark?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie entwickelten sich Gold und der Euro?", items: [
          { tag: "fakt", text: "Gold stieg am Montagmorgen um rund 0,3 bis 0,8 % auf je nach Quelle 3.655 bis 3.674 Dollar je Feinunze. Der Euro gab dagegen auf rund 1,089 bis 1,092 Dollar nach (Freitag: rund 1,0926 Dollar); als Grund nennen Berichte die am Markt gehandelte, nahezu vollständig eingepreiste Fed-Zinserhöhung im Dezember, die den Dollar stützt.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Wie entwickelte sich der Ölpreis?", items: [
          { tag: "unbestaetigt", text: "Zum Brent-Preis am Montagvormittag liegen ungewöhnlich stark abweichende Angaben vor: Quellen nennen Werte zwischen 91,60 und 96,70 Dollar je Barrel. Eine einheitliche Zahl lässt sich daraus nicht bestimmen; als Hintergrund für die Schwankungen nennen Berichte sowohl die verzögerte OPEC+-Entscheidung zu den Jahresquoten 2027 als auch gegenläufige Signale zum Nahost-Angebot.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Bitcoin nahe seinem Wochenend-Tief verharrt, während Gold weiter leicht zulegt, setzt laut Beobachtern den bereits am Wochenende beobachteten Trend fort, wonach Anleger zwischen risikoreicheren Kryptowerten und klassischen „sicheren Häfen” unterscheiden. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, die Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning"],
      sources: [
        { title: "it-boltwise.de: Bitcoin-Kurs am 30. November 2026", url: "https://www.it-boltwise.de/bitcoin-kurs-am-30-november-2026-59-35218-us-dollar-im-blick.html" },
        { title: "coindesk.com: Bitcoin set for November drop as stocks rebound, options traders turn to puts", url: "https://www.coindesk.com/markets/2026/11/30/bitcoin-set-for-november-drop-as-stocks-rebound-options-traders-turn-to-puts" },
        { title: "goldreporter.de: Goldpreis heute, 30. November 2026 – Erholung", url: "https://www.goldreporter.de/goldpreis-heute-30-november-2026-erholung/marktbericht-gold/263446/" },
        { title: "finscans.com: EUR/USD Hovers Near Lows as Fed Hike Bets Bolster US Dollar", url: "https://finscans.com/news/2026/11/30/eurusd-hovers-near-10881-lows-as-fed-hike-bets-bolster-us" },
        { title: "invezz.com: Oil price today – Brent rises as OPEC+ delays 2027 output decision", url: "https://invezz.com/news/2026/11/30/oil-price-today-brent-opec-delays-2027-output-decision/" }
      ]
    }
    ,
    /* 4 WIRTSCHAFT: DEUTSCHE INFLATION NOVEMBER 2,6 PROZENT */
    {
      id: "wirtschaft-deutsche-inflation-november-2026-11-30", cats: ["economy", "germany"], when: "Veröffentlichung Destatis Mo 30.11.2026, 14:00 Uhr",
      headline: "Deutsche Inflationsrate fällt im November auf 2,6 Prozent, Kernrate steigt leicht auf 2,2 Prozent",
      sec30: "Das Statistische Bundesamt (Destatis) meldete für November 2026 eine vorläufige Inflationsrate von 2,6 % ggü. Vorjahresmonat (Oktober: 2,8 %) und eine Monatsrate von -0,5 %. Der harmonisierte Verbraucherpreisindex (HVPI) lag bei 2,7 %. Die Kernrate ohne Nahrungsmittel und Energie stieg leicht von 2,1 auf 2,2 %. Energiepreise stiegen mit 9,6 % ggü. Vorjahr schwächer als in den Vormonaten (Oktober 12,7 %, September 15,1 %).",
      blocks: [
        { h: "Wie hoch ist die deutsche Inflation im November?", items: [
          { tag: "fakt", text: "Destatis meldete am 30.11. eine vorläufige Inflationsrate (Verbraucherpreisindex, VPI) von 2,6 % ggü. November 2025, nach 2,8 % im Oktober; ggü. Oktober sanken die Preise um 0,5 %. Der harmonisierte Verbraucherpreisindex (HVPI), der für EU-Vergleiche verwendet wird, lag bei 2,7 % (Monatsrate -0,6 %). Endgültige Zahlen werden am 10.12.2026 veröffentlicht.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Wie entwickelten sich Kernrate und Energiepreise?", items: [
          { tag: "fakt", text: "Die Kernrate (ohne Nahrungsmittel und Energie) stieg leicht von 2,1 auf 2,2 %. Energiepreise verteuerten sich mit 9,6 % ggü. Vorjahr erneut schwächer als in den Vormonaten (Oktober 12,7 %, September 15,1 %); Nahrungsmittelpreise stiegen um 0,8 %. Dienstleistungen verteuerten sich um 2,6 %, Waren um 2,7 %.",
            ask: [{ label: "Was ist Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Wie passt das zur Eurozone?", items: [
          { tag: "fakt", text: "Vor dem Eurozone-Flash-Verbraucherpreisindex am Dienstag, 1.12., veröffentlichten bereits Spanien (HVPI 4,1 %, von 4,9 % im Oktober) und Frankreich (HVPI 3,2 %, von 3,7 %) ihre November-Daten – beide unter den jeweiligen Erwartungen. Italiens nationaler Verbraucherpreisindex hielt dagegen unverändert bei 5,5 %.",
            ask: [{ label: "Mehr zur EZB-Nachfolge und dem Dezember-Zinsentscheid", ref: "s:5" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die deutsche Inflationsrate den zweiten Monat in Folge sinkt, während die Kernrate leicht steigt, liefert aus Sicht von Beobachtern ein uneinheitliches Bild für die Zinsdebatte – es spricht nicht eindeutig gegen die am Terminmarkt weiterhin mit hoher Wahrscheinlichkeit eingepreiste EZB-Zinserhöhung im Dezember.",
            ask: [{ label: "Mehr zur EZB-Zinsentscheidung", ref: "e:ecb-hike" }] }
        ]}
      ],
      reaction: "Mehr zur EZB-Nachfolge und dem Fed-Blackout in Meldung 5, zum Wirtschaftskalender der Woche in Meldung 6.",
      terms: ["inflation", "kerninflation", "erzeugerpreise"],
      followups: ["e:inflation-what", "e:inflation-expectations"],
      sources: [
        { title: "Destatis: Pressemitteilung PD26_417_611", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html" },
        { title: "Destatis: Press release PE26_417_611 (English)", url: "https://www.destatis.de/EN/Press/2026/11/PE26_417_611.html" },
        { title: "ARIVA.DE: ROUNDUP – Inflationsrate in Deutschland sinkt im November auf 2,6 Prozent", url: "https://www.ariva.de/news/roundup-inflationsrate-in-deutschland-sinkt-im-november-auf-12224769" },
        { title: "aktiencheck.de: Inflation Deutschland – Teuerung fällt im November auf 2,6 Prozent, Kernrate steigt", url: "https://aktiencheck.de/artikel/inflation-deutschland-teuerung-faellt-im-november-auf-26-prozent-kernrate-steigt" }
      ]
    },
    /* 5 WIRTSCHAFT: EZB-NACHFOLGE/FED-BLACKOUT/EUROZONE-LÄNDERDATEN */
    {
      id: "wirtschaft-ezb-nachfolge-fed-blackout-eurozone-daten-11-30", cats: ["economy"], when: "Stand Mo 30.11.2026 · formelle EZB-Ernennung beim EU-Gipfel am 17./18.12.2026 erwartet",
      headline: "Lagarde hält letzten Monetary Dialogue vor dem Europaparlament, formelle Ernennung von de Cos erst beim Dezember-Gipfel erwartet",
      sec30: "Christine Lagarde absolvierte am Montag ihren voraussichtlich letzten „Monetary Dialogue” vor dem Wirtschaftsausschuss des Europaparlaments. Die formelle Ernennung von Pablo Hernández de Cos als ihr Nachfolger soll laut Berichten erst beim regulären EU-Gipfel am 17./18.12.2026 erfolgen; sein Amtsantritt ist für den 7.2.2027 vorgesehen. Die Fed befindet sich weiterhin ohne erkennbare Verstöße in der Blackout-Periode vor der Zinsentscheidung am 9./10.12. Vor dem Eurozone-Flash-VPI am Dienstag meldeten Spanien und Frankreich schwächere Inflationswerte als erwartet.",
      blocks: [
        { h: "Wie weit ist die EZB-Nachfolge gediehen?", items: [
          { tag: "fakt", text: "Nach dem Vorschlag des Europäischen Rats vom 26.11. für Pablo Hernández de Cos als Nachfolger von Christine Lagarde stehen weiterhin eine Anhörung vor dem Europaparlament und die Konsultation des EZB-Rats aus. Mehrere Quellen nennen den nächsten regulären EU-Gipfel am 17./18.12.2026 als Termin für die formelle Ernennung; de Cos' Amtsantritt ist für den 7.2.2027 vorgesehen, wenn Lagardes Amtszeit turnusgemäß endet.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Was sagte Lagarde beim Europaparlament?", items: [
          { tag: "position", text: "Lagarde sagte dem Wirtschaftsausschuss (ECON) des Europaparlaments am 30.11. laut einem Bericht, ein „maßvoller Ansatz” bei geldpolitischen Entscheidungen bleibe weiterhin angemessen.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Wie verhält sich die Fed während der Blackout-Periode?", items: [
          { tag: "fakt", text: "Für den Zeitraum seit Beginn der Blackout-Periode am 28.11. wurden keine öffentlichen geldpolitischen Äußerungen von Fed-Mitgliedern gefunden; die Regel scheint eingehalten zu werden. Die Zinsentscheidung fällt am 9./10.12.",
            ask: [{ label: "Mehr zum Fed-Zinsentscheid", ref: "e:fed-hike" }] }
        ]},
        { h: "Was zeigen die Eurozone-Länderdaten vor dem Flash-VPI?", items: [
          { tag: "fakt", text: "Vor dem Eurozone-Flash-Verbraucherpreisindex am Dienstag, 1.12. (11:00 Uhr), meldeten Spanien (HVPI 4,1 %, zuvor 4,9 %) und Frankreich (HVPI 3,2 %, zuvor 3,7 %) schwächere Inflationswerte als von Ökonomen erwartet; Italiens nationaler Index hielt unverändert bei 5,5 %.",
            ask: [{ label: "Mehr zur deutschen Inflation", ref: "s:4" }] }
        ]}
      ],
      reaction: "Mehr zur deutschen Inflation in Meldung 4, zum Wirtschaftskalender der Woche in Meldung 6.",
      terms: ["leitzins", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:fed-hike"],
      sources: [
        { title: "Börsen-Zeitung: Weg frei für de Cos als EZB-Präsident", url: "https://www.boersen-zeitung.de/konjunktur-politik/weg-frei-fuer-de-cos-als-ezb-praesident" },
        { title: "marketscreener.com: EU-Spitzenvertreter wollen neuen EZB-Chef im Dezember ernennen, sagt Vertreter", url: "https://ch.marketscreener.com/boerse-nachrichten/eu-spitzenvertreter-wollen-neuen-ezb-chef-im-dezember-ernennen-sagt-vertreter-ce785fdfdc8ef420" },
        { title: "247wallst.com: The Fed enters its blackout period this weekend with a December rate hike 100% priced in", url: "https://247wallst.com/investing/2026/11/28/the-fed-enters-its-blackout-period-this-weekend-with-a-december-rate-hike-100-priced-in/" },
        { title: "financialmarkets.com: France and Spain undershot inflation forecasts by half a point, the ECB had asked", url: "https://www.financialmarkets.com/article/france-and-spain-undershot-inflation-forecasts-by-half-a-point-the-ecb-had-asked" },
        { title: "Investing.com: Italy's annual inflation holds at 5.5% in November", url: "https://www.investing.com/news/economic-indicators/italys-annual-inflation-holds-at-55-in-november-93CH-5055248" }
      ]
    },
    /* 6 WIRTSCHAFT: WOCHENAUSBLICK KW49 */
    {
      id: "wirtschaft-wochenausblick-kw49-fed-ezb-dezember-11-30", cats: ["economy", "markets"], when: "Woche vom 30.11. bis 4.12.2026",
      headline: "Woche steht im Zeichen von US-Arbeitsmarktbericht, ISM-Indizes und Jensen Huangs Kongressanhörungen",
      sec30: "In der Woche vom 30.11. bis 4.12.2026 stehen unter anderem der US-Einkaufsmanagerindex ISM Industrie (Di 1.12., Prognose 55,2 Punkte), der ADP-Beschäftigungsbericht (Mi 2.12.), der ISM-Dienstleistungsindex (Do 3.12.) und der US-Arbeitsmarktbericht für November (Fr 4.12., Prognose rund 90.000 neue Stellen, Arbeitslosenquote 4,1 %) an. Parallel sagt Nvidia-Chef Jensen Huang am 1. und 3.12. vor dem US-Kongress aus. Die Fed entscheidet am 9./10.12. über die Zinsen, die EZB am 17.12.",
      blocks: [
        { h: "Welche Konjunkturdaten stehen diese Woche an?", items: [
          { tag: "fakt", text: "Montag, 30.11.: deutsche Inflationsdaten (bereits veröffentlicht, mehr in Meldung 4) und US-Chicago-PMI (Prognose 54,2). Dienstag, 1.12.: Eurozone-Flash-VPI und US-ISM-Industrie (Prognose 55,2). Mittwoch, 2.12.: ADP-Beschäftigungsbericht (Prognose +80.000) und Eurozone-Arbeitslosenquote. Donnerstag, 3.12.: US-ISM-Dienstleistungsindex. Freitag, 4.12.: US-Arbeitsmarktbericht November (Prognose rund 90.000 neue Stellen, Arbeitslosenquote 4,1 %).",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Welche weiteren Termine prägen die Woche?", items: [
          { tag: "fakt", text: "Nvidia-Chef Jensen Huang sagt am 1.12. nicht-öffentlich vor drei Ausschüssen des Repräsentantenhauses und am 3.12. öffentlich vor dem Bankenausschuss des Senats aus. Marvell veröffentlicht am 1.12. nach Börsenschluss seine Quartalszahlen, die als nächster Katalysator für die Marvell-Lumentum-Fusion gelten.",
            ask: [{ label: "Mehr zu Nvidia und den Kongressanhörungen", ref: "s:14" }] },
          { tag: "fakt", text: "Mehr zu den laufenden M&A-Deals und dem Marvell-Lumentum-Spread in Meldung 12.", ask: [{ label: "Mehr zu den Deals", ref: "s:12" }] }
        ]},
        { h: "Was steht danach an?", items: [
          { tag: "fakt", text: "Die Fed entscheidet am 9./10.12. über die Zinsen (eine Erhöhung um 25 Basispunkte gilt als nahezu vollständig eingepreist), die EZB am 17.12. Beim EU-Gipfel am 17./18.12. soll zudem die formelle Ernennung von Pablo Hernández de Cos als EZB-Chef erfolgen.",
            ask: [{ label: "Mehr zur EZB-Nachfolge und dem Fed-Blackout", ref: "s:5" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Dichte an Terminen – von Konjunkturdaten über Kongressanhörungen bis zu Quartalszahlen – macht die Woche nach Einschätzung von Beobachtern zu einer der datenreichsten vor den Zinsentscheiden im Dezember." }
        ]}
      ],
      reaction: "Mehr zur deutschen Inflation in Meldung 4, zur EZB-Nachfolge in Meldung 5.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:fed-hike", "e:ecb-hike", "chain:rates-to-credit"],
      sources: [
        { title: "xtb.com: Wirtschaftskalender – was ist diese Woche zu erwarten (30.11.2026)", url: "https://xtb.com/de/Marktanalysen/Trading-News/wirtschaftskalender-was-ist-diese-woche-zu-erwarten-30-11-2026" },
        { title: "talkmarkets.com: Economic data forecast for the week of Nov 30, 2026", url: "https://talkmarkets.com/article/economic-data-forecast-for-the-week-of-nov-30-2026" },
        { title: "admiralmarkets.com: Fed rate decision December 2026 preview", url: "https://admiralmarkets.com/analytics/traders-blog/fed-rate-decision-december-2026-preview" },
        { title: "aktiencheck.de: Zinstermine bis Jahresende – Fed am 9., EZB am 17. Dezember", url: "https://aktiencheck.de/artikel/zinstermine-bis-jahresende-fed-am-9-ezb-am-17-dezember-bei-40-prozent-inflation" }
      ]
    }
    ,
    /* 7 DEUTSCHLAND: RENTENSTREIT/KOALITIONSGIPFEL MONTAGABEND */
    {
      id: "deutschland-rentenstreit-koalitionsgipfel-montag-11-30", cats: ["germany"], when: "Stand Mo 30.11.2026 · Koalitionsgespräch 30.11. abends · Kabinettsentscheidung weiterhin für 9.12.2026 erwartet",
      headline: "Union verlangt von Schweitzer Nachbesserungen am Rentenkonzept, Koalitionsspitzen beraten am Montagabend",
      sec30: "CDU-Fraktionschef Thorsten Frei sagte am Sonntag, am Rentenentwurf von Arbeitsminister Alexander Schweitzer (SPD) bestehe „ordentlicher Nachbesserungsbedarf”. CSU-Landesgruppenchef Alexander Hoffmann sprach von einem „unabgestimmten” Entwurf, der noch nicht „fertig” sei. SPD-Chef Lars Klingbeil verteidigte das Konzept weiterhin als „klugen Kompromiss”. Für Montagabend, 20 Uhr, war laut Berichten ein weiteres Spitzengespräch der Koalition im Bundeskanzleramt angesetzt; die Kabinettsentscheidung bleibt für den 9.12. geplant.",
      blocks: [
        { h: "Was kritisiert die Union am Entwurf und womit?", items: [
          { tag: "position", text: "CDU-Fraktionschef Thorsten Frei sagte laut ARD „Bericht aus Berlin” am 29.11., am Entwurf bestehe „ordentlicher Nachbesserungsbedarf”, er sei „nichts, was generationengerecht ist und die Finanzierung der Rentenreform sicherstellt”. Pascal Reddig (Junge Gruppe der Unionsfraktion) warf Schweitzer vor, mit einer „nur bruchstückhaften Umsetzung” gehe dies „voll zulasten der jungen Generation”. Johannes Winkel (Junge Union) forderte, die Kapitalrente müsse „verbindlich umgesetzt” werden und dürfe keine bloße Absichtserklärung bleiben.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Wie reagieren CSU-Spitze und SPD?", items: [
          { tag: "position", text: "CSU-Landesgruppenchef Alexander Hoffmann sagte, Schweitzer habe mit seinem „unabgestimmten” Entwurf „Bewegung” geschaffen, seine Arbeit sei aber „nicht fertig”; er müsse daraus „einen Gesetzentwurf der Bundesregierung” machen. SPD-Chef Lars Klingbeil sagte der Rheinischen Post, der Vorschlag sei „ein kluger Kompromiss”. Arbeitsminister Schweitzer verteidigte seinen Entwurf: Er nehme „ganz viele Punkte auch von CDU und CSU” auf; die Reform bedeute für Sozialdemokraten persönlich „etwas, was uns Sozialdemokratinnen schwerfällt”.",
            ask: [{ label: "Was ist eine Koalition?", ref: "t:koalition" }] }
        ]},
        { h: "Was steht heute Abend an?", items: [
          { tag: "fakt", text: "Für Montagabend, 20 Uhr, war laut Berichten ein weiteres Spitzengespräch der Koalition im Bundeskanzleramt angesetzt, u. a. mit Kanzleramtschefin Nina Warken (CDU), Arbeitsminister Schweitzer (SPD), Finanz-Staatssekretär Böhning (SPD) und Innenminister Dobrindt (CSU); ein Ergebnis lag bei Redaktionsschluss noch nicht vor. Die Kabinettsentscheidung zur Rente bleibt für den 9.12. geplant, eine vollständige Verabschiedung des Rentenpakets noch 2026 gilt laut Berichten inzwischen als ausgeschlossen." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "unbestaetigt", text: "Einzelne Berichte warnen vor einem möglichen Koalitionsbruch im Zusammenhang mit einem weiteren Koalitionsgipfel, der zeitlich mit der Ministerpräsidentenwahl in Sachsen-Anhalt im Dezember zusammenfallen soll – eine Einschätzung dieser Berichte, keine gesicherte Prognose.",
            ask: [{ label: "Mehr zum Bundeshaushalt 2027", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zum Bundeshaushalt 2027 und zur EEG-Einigung in Meldung 8.",
      terms: ["koalition"],
      followups: ["e:rente-basics", "e:coalition-majority"],
      sources: [
        { title: "Handelsblatt: Zukunft der Altersversorgung – Union verlangt von Schweitzer Korrekturen am Rentenkonzept", url: "https://www.handelsblatt.com/politik/deutschland/zukunft-der-altersversorgung-union-verlangt-von-schweitzer-korrekturen-am-rentenkonzept/100273545.html" },
        { title: "Tagesspiegel: Schwarz-roter Renten-Zoff – Vertreter von CSU und SPD fordern Einigung der Koalition", url: "https://www.tagesspiegel.de/politik/schwarz-roter-renten-zoff-vertreter-von-csu-und-spd-fordern-einigung-der-koalition-16339698.html" },
        { title: "Mittelstand-Nachrichten: CSU-Mitglied der Rentenkommission – Vorschläge nicht tragfähig", url: "https://www.mittelstand-nachrichten.de/aktuell/dts_politik/csu-mitglied-der-rentenkommission-vorschlaege-nicht-tragfaehig/" },
        { title: "Handelsblatt: Rentenreform – Warum diese Reform zur Existenzfrage für die Koalition wird", url: "https://www.handelsblatt.com/politik/deutschland/rentenreform-warum-diese-reform-zur-existenzfrage-fuer-die-koalition-wird/100272907.html" },
        { title: "cash-online.de: Rentenstreit – Warum Schweitzers Vorstoß die Koalition spaltet", url: "https://www.cash-online.de/a/rentenstreit-warum-schweitzers-vorstoss-die-koalition-spaltet-732032/" }
      ]
    },
    /* 8 DEUTSCHLAND: BUNDESHAUSHALT-REAKTIONEN/EEG-EINIGUNG */
    {
      id: "deutschland-bundeshaushalt-reaktionen-bundesrat-eeg-11-30", cats: ["germany"], when: "Nach Bundestagsbeschluss 27.11.2026 · Bundesrat-Reaktionen · EEG-Einigung Mo 30.11.2026",
      headline: "Bundesrat kritisiert Finanzierungsdetails des Haushalts 2027, Koalition einigt sich auf EEG-Novelle und Netzpaket",
      sec30: "Der Bundesrat kritisierte am Haushaltsbegleitgesetz 2027 die geplante Umleitung von ETS-Einnahmen aus dem Klima- und Transformationsfonds sowie die Kürzung des Bundeszuschusses zur Rentenversicherung; die Bundesregierung wies die Änderungsforderungen zurück, ein Vermittlungsausschuss wurde nicht angerufen. Oppositionspolitiker (Grüne, Linke, AfD) kritisierten den Haushalt in der Schlussdebatte scharf; der Industrieverband BDI sprach von „falschen Prioritäten”. Parallel einigten sich Union und SPD am Montag auf eine EEG-Novelle und ein Netzpaket.",
      blocks: [
        { h: "Was kritisiert der Bundesrat konkret?", items: [
          { tag: "fakt", text: "Der Bundesrat kritisierte die Umleitung von ETS-Einnahmen (2,7 Mrd. Euro 2027, über 13 Mrd. Euro bis 2030) aus dem Klima- und Transformationsfonds in den Bundeshaushalt sowie die Kürzung des zusätzlichen Bundeszuschusses zur gesetzlichen Rentenversicherung um 1 Mrd. Euro 2027; zudem forderte er, auf die Abschaffung des monatlichen 25-Euro-Sofortzuschlags beim Kinderzuschlag zu verzichten. Die Bundesregierung wies diese Änderungsforderungen zurück; ein Vermittlungsausschuss wurde nicht angerufen.",
            ask: [{ label: "Was ist eine Umlage?", ref: "t:umlage" }] }
        ]},
        { h: "Wie äußerte sich die Opposition im Bundestag?", items: [
          { tag: "position", text: "Grünen-Politikerin Britta Haßelmann bezeichnete den Haushalt 2027 als „unverantwortlich wie nie”; Grünen-Haushaltspolitiker Sebastian Schäfer sagte, Merz und Klingbeil bauten „ein Gebäude ohne Fundament”. Linken-Chefin Ines Schwerdtner kritisierte einen „Flickenteppich”-Haushalt, der „in keiner Zeile einen Funken Menschlichkeit” ausstrahle. AfD-Politiker Stefan Brandner bezeichnete den Entwurf als „mehr desselben Murkses”." }
        ]},
        { h: "Wie reagierten Wirtschaftsverbände?", items: [
          { tag: "position", text: "BDI-Hauptgeschäftsführerin Tanja Gönner sagte, der Bundeshaushalt 2027 setze „die falschen Prioritäten”; die Bundesregierung müsse „die Rekordausgaben konsequenter für Investitionen nutzen”. Sie ergänzte, solange hohe Standortkosten und bürokratische Hürden Unternehmen ausbremsten, bleibe die wirtschaftliche Wirkung begrenzt, und „gerade der Mittelstand profitiert zu wenig von der Haushaltspolitik”.",
            ask: [{ label: "Mehr zur Schuldenbremse", ref: "t:schuldenbremse" }] }
        ]},
        { h: "Was einigte sich die Koalition heute bei der Energiepolitik?", items: [
          { tag: "fakt", text: "Die stellvertretenden Fraktionsvorsitzenden Sepp Müller (CDU) und Armand Zorn (SPD) gaben am 30.11. eine Einigung auf eine EEG-Novelle und ein Netzpaket bekannt: Die feste Einspeisevergütung für neue Solaranlagen auf Einfamilienhäusern bis 20 Kilowatt bleibt für fünf weitere Jahre erhalten; neue Regeln sollen die Einspeisung von Wind- und Solarstrom in überlasteten Netzregionen begrenzen, dazu kommen Einigungen zu Netzausbau, Wärmeplanung und Energieeffizienz.",
            ask: [{ label: "Mehr zu den Gaspreisen und Speichern", ref: "s:15" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Koalition trotz der anhaltenden Kritik an Haushalt und Rentenentwurf zeitgleich eine Einigung bei der Energiepolitik vorlegte, zeigt laut Beobachtern, dass einzelne Streitpunkte die Zusammenarbeit in anderen Themenfeldern bislang nicht blockieren.",
            ask: [{ label: "Mehr zum Rentenstreit", ref: "s:7" }] }
        ]}
      ],
      reaction: "Mehr zum Rentenstreit in Meldung 7.",
      terms: ["schuldenbremse", "umlage"],
      followups: ["e:haushalt-basics", "e:debt-brake"],
      sources: [
        { title: "Deutscher Bundestag: hib-Kurzmeldungen", url: "https://www.bundestag.de/presse/hib/kurzmeldungen-1224770" },
        { title: "Bundesrat: BundesratKOMPAKT", url: "https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1068/02a.html" },
        { title: "BDI: Bundeshaushalt 2027 setzt die falschen Prioritäten", url: "https://bdi.eu/de/articles/presse/bundeshaushalt-2027-setzt-die-falschen-prioritaeten" },
        { title: "NZZ: Haushalt für 2027 beschlossen – mit 11 Stimmen weniger als die Regierungskoalition Abgeordnete hat", url: "https://www.nzz.ch/deutschland/politik/haushalt-fuer-2027-beschlossen-mit-11-stimmen-weniger-als-die-regierungskoalition-abgeordnete-hat-ld.10076280" },
        { title: "Handelsblatt: Energie – Koalition einigt sich bei Ökostrom und Netzpaket", url: "https://www.handelsblatt.com/politik/deutschland/energie-koalition-einigt-sich-bei-oekostrom-und-netzpaket/100273843.html" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE-ENERGIEANGRIFFE/HITLER-VERGLEICH-REAKTIONEN */
    {
      id: "international-ukraine-energieangriffe-hitler-vergleich-11-30", cats: ["world", "geo"], when: "Stand Mo 30.11.2026",
      headline: "Russland greift Energieanlagen in sechs ukrainischen Regionen an, Kreml weist Selenskyjs Hitler-Vergleich zurück",
      sec30: "Russland griff in der Nacht zum 30.11. nach ukrainischen Angaben Energieanlagen in sechs Regionen an (Dnipropetrovsk, Shytomyr, Kirovohrad, Mykolajiw, Riwne, Sumy); Stromausfälle wurden in neun Regionen gemeldet. Die Angriffe erfolgten kurz vor erwarteten Gesprächen von EU- und Nato-Vertretern in Kiew. Kreml-Sprecher Dmitri Peskow wies Präsident Selenskyjs Vergleich von Trumps Putin-„Freund”-Aussage mit der historischen Hitler-Wahrnehmung zurück und warf Selenskyj vor, seinen Gesprächspartner zu beleidigen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Russland griff in der Nacht zum 30.11. Energieanlagen in sechs ukrainischen Regionen an, darunter Hochspannungs-Umspannwerke; Stromausfälle wurden in neun Regionen gemeldet, Schäden insgesamt in zwölf Regionen. Der stellvertretende Energieminister Artem Nekrasow gab an, Russland habe allein in der vergangenen Woche den Energie- sowie Öl- und Gassektor 79-mal angegriffen." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Angriffe erfolgten laut Berichten kurz bevor EU- und Nato-Vertreter zu Gesprächen in Kiew erwartet wurden." },
          { tag: "position", text: "Ukrainische Offizielle bezeichnen die russische Taktik laut Berichten als „Weaponizing Winter”; die Ukraine reagiere mit eigenen Langstreckenangriffen auf Ziele in Westrussland." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine (stellvertretender Energieminister Nekrasow), erwartete EU- und Nato-Vertreter in Kiew sowie die USA." },
          { tag: "position", text: "Kreml-Sprecher Dmitri Peskow erklärte, Selenskyj „beleidige seinen Gesprächspartner” und zeige damit, dass der ukrainische Präsident „nicht gewillt sei, den Weg einer Friedensregelung zu beschreiten”." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Selenskyj hatte in einem am 27.11. ausgestrahlten BBC-Interview Putin einen „Aggressor und Mörder” genannt und Trumps Bezeichnung Putins als „Freund” sinngemäß mit der historischen Wahrnehmung Hitlers als „Freund” verglichen." },
          { tag: "position", text: "Trump erklärte gegenüber CNBC, er sei „sehr hart” gegenüber Russland gewesen, verwies auf verhängte Sanktionen und Zölle und sagte, er nenne Putin aus verhandlungstaktischen Gründen „Freund”, um eine Einigung zu erreichen." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Angriffe auf Energieinfrastruktur erhöhen nach ukrainischen Angaben den Bedarf an Importstrom und Reparaturen vor dem Winter; eine direkte Markt- oder Preisreaktion lässt sich aus den vorliegenden Quellen nicht belegen.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Korea Times/AP: Russian air attacks hit Ukrainian energy sites in 6 regions as winter looms", url: "https://www.koreatimes.co.kr/world/20261130/russian-air-attacks-hit-ukrainian-energy-sites-in-6-regions-as-winter-looms" },
        { title: "myMotherLode/AP: Russia hits Ukrainian energy sites in 6 regions before EU and Nato officials meet in Kyiv", url: "https://mymotherlode.com/news/world/11352025/russia-hits-ukrainian-energy-sites-in-6-regions-before-eu-and-nato-officials-meet-in-kyiv.html" },
        { title: "Newsweek: Zelensky rips Trump over Putin embrace, compares it to befriending Hitler", url: "https://www.newsweek.com/zelensky-rips-trump-over-putin-embrace-compares-it-to-befriending-hitler-12772292" },
        { title: "1News: Zelensky likens Trump calling Putin a friend to befriending Hitler", url: "https://www.1news.co.nz/2026/11/28/zelensky-likens-trump-calling-putin-a-friend-to-befriending-hitler/" },
        { title: "UNN: Trump on Putin – I could say that he is not a friend, but I have to make a deal", url: "https://unn.ua/en/news/trump-on-putin-i-could-say-that-he-is-not-a-friend-but-i-have-to-make-a-deal" }
      ]
    }
    ,
    /* 10 GEOPOLITIK: GOLF-ESKALATION/HORMUZ/OPEC+-ENTSCHEIDUNG */
    {
      id: "geopolitik-golf-eskalation-hormuz-opec-plus-11-30", cats: ["geo", "world"], when: "Houthi-Angriffe 29./30.11.2026 · OPEC+-Entscheidung 29.11., Jahresquoten vertagt auf Juni 2027",
      headline: "Huthi-Rebellen melden weitere Angriffe auf Saudi-Arabien, Iran meldet dritten Tanker-Zwischenfall, OPEC+ vertagt Jahresquoten 2027",
      sec30: "Die Huthi-Rebellen erklärten, am Wochenende fünf Operationen gegen saudische Ziele durchgeführt zu haben, darunter den Hafen von Jeddah und eine Gasanlage in Al-Ahsa; die Militärkoalition traf nach eigenen Angaben als Reaktion 19 Ziele im Jemen. Irans Marine meldete einen dritten von einer Mine getroffenen Tanker nahe der Straße von Hormus – unabhängig nicht bestätigt. Die OPEC+-Staaten beließen die Förderquoten für das erste Quartal 2027 laut mehreren übereinstimmenden Berichten unverändert, vertagten die vollständigen Jahresquoten 2027 aber wegen eines Streits mit dem Irak über die Förderkapazität auf das Ministertreffen am 6.6.2027.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Die Huthi-Rebellen erklärten, am Wochenende fünf Militäroperationen gegen Saudi-Arabien durchgeführt zu haben: Angriffe auf den Hafen von Jeddah, auf ein Nationalgarde-Bataillon in Riad, eine Gasanlage in Al-Ahsa und eine Radaranlage nahe Khamis Mushait. Die Koalition erklärte, als Reaktion 19 mit Huthi-Raketen- und Drohnenoperationen verbundene Ziele sowie fünf Ziele bei Ras Isa im Jemen getroffen zu haben." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Dass sowohl die kurzfristigen Förderquoten für Q1 2027 bestätigt als auch die vollständigen Jahresquoten 2027 vertagt wurden, zeigt laut Beobachtern anhaltenden internen Streit innerhalb der OPEC+ über die Kapazitätsbewertung einzelner Mitglieder – unabhängig von der geopolitischen Eskalation am Golf.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind die von Saudi-Arabien geführte Militärkoalition (Sprecher Turki al-Malki), die Huthi-Rebellen, Iran (Marine/IRGC) sowie das US-Zentralkommando, das nach eigenen Angaben ein unbemanntes iranisches Fahrzeug zerstörte, das Minen habe legen wollen. Irans Außenminister Abbas Araghchi erklärte laut Al Jazeera, ein „Zwei-Tage-Vorschlag” zur Wiedereröffnung der Straße von Hormus liege weiterhin auf dem Tisch, falls die USA die iranischen Forderungen erfüllten.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] },
          { tag: "unbestaetigt", text: "Irans Marine meldete einen dritten von einer Mine getroffenen Tanker nahe der Straße von Hormus – zusätzlich zu den beiden bereits am Vortag gemeldeten. Eine unabhängige Bestätigung durch UKMTO oder andere Stellen liegt nicht vor." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die 21 OPEC+-Mitglieder hatten sich am Sonntag, 29.11., getroffen, um über die Förderquoten für 2027 zu entscheiden; eine Kapazitätsprüfung durch die Beratungsfirma DeGolyer and MacNaughton ist laut Berichten noch nicht abgeschlossen, der Irak stellt die bisherige Kapazitätsbewertung infrage." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Der Brent-Preis bewegte sich am Montagvormittag je nach Quelle zwischen rund 91,60 und 96,70 Dollar je Barrel – eine ungewöhnlich große Spanne (mehr in Meldung 3). Öl steuert laut Berichten trotz der Eskalation am Golf auf den ersten Monatsverlust seit Juni zu, da sich die Nahost-Exporte laut mehreren Quellen auf rund 75 bis 85 % des Vorkriegsniveaus erholt haben.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis am Montag?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zu Bitcoin/Gold/EUR-USD/Brent in Meldung 3, zu den europäischen Gaspreisen in Meldung 15.",
      terms: ["brent", "opec-plus"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "e:opec-plus-why", "chain:oil-to-markets"],
      sources: [
        { title: "Bloomberg: OPEC+ to keep oil quotas flat in early 2027, delegates say", url: "https://www.bloomberg.com/news/articles/2026-11-29/opec-to-keep-output-quotas-flat-in-first-quarter-delegates-say" },
        { title: "tradersagency.com: OPEC+ defers 2027 oil quota decision to June after reports signaled unchanged targets", url: "https://tradersagency.com/blog/opec-defers-2027-oil-quota-decision-to-june-after-reports-signaled-unchanged-targets" },
        { title: "The National: Middle East latest – Houthis claim attacks on Saudi gas facilities and military sites", url: "https://www.thenationalnews.com/news/mena/2026/11/30/live-iran-war-saudi-riyadh-houthi-missile/" },
        { title: "CNBC: Third tanker hits naval mine in Strait of Hormuz, IRGC claims", url: "https://www.cnbc.com/2026/11/30/us-iran-war-trump-hormuz-tanker-mine-irgc.html" },
        { title: "Al Jazeera: Iran's 'two-day proposal' to open Strait of Hormuz on table, Araghchi says", url: "https://www.aljazeera.com/news/2026/11/30/irans-two-day-proposal-to-open-strait-of-hormuz-on-table-araghchi-says" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL/RENK/KNDS/SAFE/PISTORIUS */
    {
      id: "defence-rheinmetall-renk-knds-safe-pistorius-11-30", cats: ["defence"], when: "Kursbewegungen Mo 30.11.2026 · SAFE-Frist Runde 2 30.11.2026 · KNDS-Einigung weiterhin ohne finale Unterschrift",
      headline: "Rheinmetall und RENK schwanken am Montag deutlich, Deutschland verzichtet erneut auf SAFE-Antrag, KNDS-Einstieg weiter ohne Unterschrift",
      sec30: "Die Rheinmetall-Aktie schwankte am Montag zwischen 771,90 und 806,10 Euro, nachdem Mediobanca (1.650 auf 1.520 Euro) und JPMorgan (1.150 auf 930 Euro, „Neutral”) ihre Kursziele weiter senkten. Die RENK-Aktie bewegte sich zwischen 34,23 und 35,99 Euro; die UBS stockte ihre Beteiligung auf 5,2 % auf. Deutschland stellte laut Berichten erneut keinen Antrag für die zweite SAFE-Finanzierungsrunde (Frist heute, 21,3 Mrd. Euro) – wie schon bei der ersten Runde 2025. Der für 6,6 Mrd. Euro vereinbarte 50-Prozent-Einstieg des Bundes bei KNDS ist weiterhin nicht final unterzeichnet.",
      blocks: [
        { h: "Wie entwickelten sich Rheinmetall und RENK am Montag?", items: [
          { tag: "fakt", text: "Die Rheinmetall-Aktie startete bei 800,00 Euro, erreichte zeitweise ein Tageshoch von 806,10 Euro und fiel dann auf 771,90 Euro (-2,4 %); Mediobanca senkte ihr Kursziel von 1.650 auf 1.520 Euro (Outperform bestätigt), JPMorgan von 1.150 auf 930 Euro (Rating „Neutral”). Die RENK-Aktie bewegte sich zwischen 34,23 und 35,99 Euro; die UBS stockte ihre Beteiligung laut Berichten auf 5,2 % auf.",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie steht es um die zweite SAFE-Runde?", items: [
          { tag: "fakt", text: "Die EU-Kommission hatte die zweite SAFE-Runde über 21,3 Mrd. Euro am 29.10. mit Frist 30.11. eröffnet. Deutschland nimmt laut mehreren Quellen weiterhin nicht teil, da der Bund günstigere Finanzierungskonditionen über den eigenen Haushalt sieht; Tschechien (rund 50 Mrd. Kronen) und Irland zählen laut Berichten zu den Antragstellern. Eine offizielle Liste aller eingereichten Anträge nach Fristablauf lag bei Redaktionsschluss noch nicht vor." }
        ]},
        { h: "Wie steht es um den KNDS-Einstieg des Bundes?", items: [
          { tag: "unbestaetigt", text: "Die Grundsatzeinigung über einen 50-Prozent-Einstieg des Bundes bei KNDS für 6,6 Mrd. Euro wurde Anfang November gemeldet, mit Unterzeichnung für November und Vollzug für Dezember 2026. Eine offizielle Bestätigung durch das Bundeswirtschaftsministerium lag bis zum 30.11. nicht vor.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "fakt", text: "Verteidigungsminister Boris Pistorius konnte laut Berichten 2026 rund 14 Mrd. Euro (Vorjahr: 7,4 Mrd. Euro) des Verteidigungsbudgets nicht abrufen." },
          { tag: "einordnung", text: "Dass dieser Rückstand trotz steigender Budgets anhält, verdeutlicht laut Beobachtern eine Lücke zwischen Haushaltsplanung und tatsächlicher Beschaffungsfähigkeit – unabhängig von den heutigen Kursbewegungen bei Rheinmetall und RENK." }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation in Meldung 10, zu den M&A-Deals in Meldung 12.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "grosswald.org: SAFE – the €150 Billion EU Defence Loan, Country by Country", url: "https://www.grosswald.org/safe-defence-loans-tracker/" },
        { title: "table.media: Bund kauft 50 Prozent der Anteile an KNDS", url: "https://table.media/ceo/news/bund-kauft-50-prozent-der-anteile-an-knds" },
        { title: "finanzen.ch: Rheinmetall-Aktie Kursbewegung 30.11.2026", url: "https://www.finanzen.ch/nachrichten/aktien/rheinmetall-aktie-kursbewegung-30-11-2026-1035061928" },
        { title: "finanzen.net: Bewertungsabschlag – RENK-Aktie in Grün, Berenberg senkt Kursziel, bestätigt aber Buy-Rating", url: "https://www.finanzen.net/nachricht/aktien/bewertungsabschlag-renk-aktie-in-gruen-berenberg-senkt-kursziel-bestaetigt-aber-buy-rating-16087790" },
        { title: "t-online.de: Bundeswehr – Boris Pistorius kann 14 Milliarden Euro nicht ausgeben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101547024/bundeswehr-boris-pistorius-kann-14-milliarden-euro-nicht-ausgeben.html" }
      ]
    },
    /* 12 DEALS: CLARIANT/ASHLAND/ALTRIA/MARVELL-LUMENTUM/NEUE DEALS */
    {
      id: "deals-clariant-ashland-altria-imperial-marvell-lumentum-11-30", cats: ["deals"], when: "Clariant/Ashland-Vertrag bekanntgegeben 29./30.11.2026 · laufende Gespräche/Spreads bis 30.11.2026",
      headline: "Clariant unterzeichnet 4,7-Milliarden-Dollar-Übernahme von Ashland, Altria prüft weiterhin Imperial-Brands-Angebot, Marvell-Lumentum-Spread weitet sich aus",
      sec30: "Clariant und CD&R gaben einen definitiven Vertrag zur Übernahme von Ashland für 74 Dollar je Aktie (Unternehmenswert rund 4,7 Mrd. Dollar) bekannt; CD&R steigt zugleich mit bis zu 1,4 bis 1,5 Mrd. Franken bei Clariant ein, mitfinanziert durch den Verkauf des Clariant-Adsorbents-Geschäfts. Altria prüft weiterhin ein mögliches Bar-Angebot für Imperial Brands, laut Berichten gemeinsam mit Japan Tobacco; eine britische Frist läuft bis 24.12. Beim Marvell-Lumentum-Deal weitete sich der Kurs-Spread laut mehreren Quellen zuletzt auf rund 44 bis 48 % aus; Marvells Quartalszahlen am 1.12. gelten als nächster wichtiger Termin.",
      blocks: [
        { h: "Was wurde bei Clariant/Ashland vereinbart?", items: [
          { tag: "fakt", text: "Ashland wird von Clariant für 74 Dollar je Aktie in bar übernommen, Unternehmenswert rund 4,7 Mrd. Dollar (Prämie von rund 29 % auf den unbeeinflussten Kurs vom 8.6.2026). CD&R investiert bis zu 1,4 bis 1,5 Mrd. Schweizer Franken für eine 30-Prozent-Beteiligung an Clariant; zusätzlich verkauft Clariant sein Adsorbents-Geschäft an Minerals Technologies für 957 Mio. Dollar, der Rest wird über zugesagte Fremdfinanzierung von JPMorgan Chase, Morgan Stanley und UBS gedeckt. Die Clariant-Hauptversammlung zur CD&R-Investition ist für Januar 2027 geplant, der Gesamtabschluss für Ende 2027; der Clariant-Ankerinvestor SABIC hat dem Deal bereits zugestimmt.",
            ask: [{ label: "Was ist ein Unternehmenswert (Enterprise Value)?", ref: "t:enterprise-value" }] }
        ]},
        { h: "Wie steht es um Altria/Imperial Brands?", items: [
          { tag: "unbestaetigt", text: "Altria bestätigte am 27.11., ein mögliches reines Bar-Angebot für Imperial Brands gemeinsam mit einem „Dritten” zu prüfen – laut Bloomberg womöglich Japan Tobacco, mit einer möglichen Aufteilung in US- und internationales Geschäft. Eine offizielle Bestätigung liegt nicht vor; die britische Angebotsfrist läuft bis zum 24.12.2026, 17 Uhr Londoner Zeit.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }] }
        ]},
        { h: "Wie entwickelten sich CrowdStrike/Zscaler und Marvell/Lumentum?", items: [
          { tag: "fakt", text: "Die CrowdStrike-Aktie stieg am Montag um rund 6 % auf etwa 230 Dollar, nachdem die Cloud-Security-Jahreslaufrate (ARR) die Marke von 1 Mrd. Dollar überschritten hatte; der Spread zur Zscaler-Übernahme blieb mit rund 2,8 % eng." },
          { tag: "unbestaetigt", text: "Der Kurs-Spread beim Marvell-Lumentum-Deal weitete sich laut mehreren Quellen zuletzt auf rund 44 bis 48 % aus – deutlich mehr als die zuvor berichteten rund 16 %. Die Marvell-Aktie stieg am Montag um 3,9 % auf 146,88 Dollar; die Quartalszahlen am 1.12. gelten als nächster Katalysator, eine laufende chinesische Kartellprüfung bleibt laut Branchenbeobachtern das größte Abschlussrisiko. Bei einem Scheitern aus regulatorischen Gründen zahlt Marvell eine Break-up-Fee von 3,2 Mrd. Dollar an Lumentum.",
            ask: [{ label: "Mehr zum Merger-Arbitrage-Spread", ref: "e:deal-risks" }] }
        ]},
        { h: "Welche weiteren Deals wurden bekannt?", items: [
          { tag: "fakt", text: "Targa Resources übernimmt Kinetik Holdings in einem Cash-and-Stock-Deal im Gesamtwert von rund 13,3 Mrd. Dollar (inklusive 4,1 Mrd. Dollar Nettoverschuldung); Kinetik-Aktionäre erhalten 56,00 Dollar je Aktie." },
          { tag: "unbestaetigt", text: "Verizon führt laut Financial Times Gespräche über eine rund 6 Mrd. Dollar schwere Übernahme des Glasfaseranbieters Fidium – ohne verbindlichen Zeitplan und ohne offizielle Bestätigung." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der enge Spread bei CrowdStrike/Zscaler gegenüber dem deutlich weiteren bei Marvell/Lumentum zeigt laut Beobachtern eine sehr unterschiedliche Einschätzung der Abschlusswahrscheinlichkeit einzelner Deals am Markt. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu Private-Credit-Nachrichten in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:deal-risks", "e:ev-ebitda", "e:ma-steps"],
      deal: { value: "≈ 4,7 Mrd. $ (Clariant/Ashland, unterzeichnet) · ≈ 26 Mrd. £ (Altria/Imperial Brands, geprüft) · ≈ 13,3 Mrd. $ (Targa/Kinetik, unterzeichnet) · ≈ 6 Mrd. $ (Verizon/Fidium, Gespräche)", buyer: "Clariant (mit CD&R als Investor) · Altria (ggf. mit Japan Tobacco) · Targa Resources · Verizon", target: "Ashland · Imperial Brands · Kinetik Holdings · Fidium Fiber", sector: "Spezialchemie · Tabak · Erdgas-Infrastruktur · Telekommunikation/Glasfaser", type: "Übernahme (unterzeichnet) · Übernahme (geprüft) · Übernahme (unterzeichnet) · Übernahme (Gespräche, unbestätigt)" },
      sources: [
        { title: "CD&R: Clariant to become a global Consumer Solutions leader through the acquisition of Ashland", url: "https://www.cdr.com/news/clariant-to-become-a-global-consumer-solutions-leader-through-the-acquisition-of-ashland-and-the-divestment-of-adsorbents" },
        { title: "swissinfo.ch: Clariant's $4.7 Billion Ashland Deal Taps CD&R as Investor", url: "https://www.swissinfo.ch/eng/clariants-$4.7-billion-ashland-deal-taps-cd&r-as-investor/92459182" },
        { title: "Tobacco Reporter: Altria, Japan Tobacco Explore Potential Joint Acquisition of Imperial Brands", url: "https://tobaccoreporter.com/2026/11/30/altria-japan-tobacco-explore-potential-joint-acquisition-of-imperial-brands/" },
        { title: "wisevoter.com: Marvell Shares Rise 3.93% to $146.88", url: "https://wisevoter.com/world/us/2026/11/30/marvell-shares-rise-lumentum-acquisition" },
        { title: "BusinessWire: Targa Resources Corp. to Acquire Kinetik Holdings Inc.", url: "https://www.businesswire.com/news/home/20261130895671/en/Targa-Resources-Corp.-to-Acquire-Kinetik-Holdings-Inc.-in-an-Immediately-Accretive-Transaction" }
      ]
    }
    ,
    /* 13 PRIVATE CREDIT: FITCH-AUSFALLRATE/SOFR/BDC/CLO */
    {
      id: "private-credit-fitch-sofr-bdc-clo-11-30", cats: ["credit"], when: "Fitch-Daten Oktober 2026 · SOFR-Stand Fr 27.11.2026 · CLO-Markt Stand 30.11.2026",
      headline: "Fitch bestätigt leicht sinkende Private-Credit-Ausfallrate, Blue-Owl-BDC-Fusion bleibt gescheitert, CLO-Markt bleibt aktiv",
      sec30: "Fitch meldete für Oktober eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % bei Direct-Lending-Krediten (September: 6,3 %); rund 49 % der Ausfallereignisse waren laut Fitch Zinszahlungs-Deferrals oder Payment-in-Kind-Vereinbarungen statt klassischer Ausfälle. Der SOFR-Referenzzins lag zuletzt (Freitag, 27.11.) bei 3,98 %. Die im November angekündigte, dann zurückgezogene Fusion der beiden Blue-Owl-BDCs bleibt gescheitert; CVC Credit platzierte seinen vierten US-CLO des Jahres über 550 Mio. Dollar.",
      blocks: [
        { h: "Wie entwickelte sich die Ausfallrate bei Direct Lending?", items: [
          { tag: "fakt", text: "Fitch meldete für Direct-Lending-Kredite eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % im Oktober (September: 6,3 %); 90 „unique defaulters” mit 111 Ausfallereignissen (September: 91/111). Rund 49 % der Ausfallereignisse waren laut Fitch Zinszahlungs-Deferrals beziehungsweise Payment-in-Kind-Vereinbarungen statt klassischer Ausfälle.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Wie steht der SOFR-Referenzzins?", items: [
          { tag: "fakt", text: "Der SOFR lag zuletzt (Freitag, 27.11.) bei 3,98 %. Ein Wert für den 30.11. selbst lag bei Redaktionsschluss noch nicht vor, da die New York Fed den Tageswert üblicherweise erst am folgenden Geschäftstag veröffentlicht.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] }
        ]},
        { h: "Was ist aus der Blue-Owl-BDC-Fusion geworden?", items: [
          { tag: "unbestaetigt", text: "Blue Owl hatte am 5.11. eine Fusion seiner nicht gehandelten BDC (OBDC II) mit der börsennotierten BDC (OBDC) angekündigt, nach stark gestiegenen Rücknahmeanfragen bei OBDC II; die Fusion wurde am 19.11. zurückgezogen. OBDC II kündigte an, das Rücknahmeprogramm im ersten Quartal wieder aufzunehmen; gegen Blue Owl läuft laut Berichten eine Investorenklage wegen möglicherweise irreführender Aussagen zum Rücknahmedruck – das genaue Datum dieser Klage ließ sich nicht zweifelsfrei bestätigen." }
        ]},
        { h: "Wie entwickelte sich der CLO-Markt?", items: [
          { tag: "fakt", text: "CVC Credit platzierte am 30.11. seinen vierten US-CLO des Jahres über 550 Mio. Dollar; Fitch stufte nach einem Kriterien-Update 1.007 US-CLO-Tranchen und 313 europäische CLO-Tranchen hoch." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die leicht sinkende Ausfallrate bei gleichzeitig hohem Anteil von Deferrals und PIK-Lösungen deutet laut Beobachtern darauf hin, dass viele Kreditgeber Probleme eher strecken als Ausfälle offen auszuweisen – das passt zum Bild einer Branche, die laut Fitch nahe ihrem Rekordhoch bleibt.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den M&A-Deals in Meldung 12, zum Fed-Blackout in Meldung 5.",
      widget: "sofr",
      terms: ["sofr", "credit-spread", "default-rate", "bdc", "direct-lending"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:nonaccrual-default", "chain:rates-to-credit"],
      sources: [
        { title: "ABF Journal: Fitch – Private Credit Default Rate Eases to 6.2% in October", url: "https://www.abfjournal.com/fitch-private-credit-default-rate-eases-to-6-2-in-october/" },
        { title: "sofrrate.com: SOFR Rates November 2026", url: "https://www.sofrrate.com/sofr-rate/2026-11" },
        { title: "Bloomberg: BC Partners to Buy Investcorp BDC Amid Private Credit Shakeout", url: "https://www.bloomberg.com/news/articles/2026-11-11/bc-partners-to-buy-investcorp-bdc-amid-private-credit-shakeout" },
        { title: "Covenant Lite: Covenant Lite #45 – Blue Owl's Failed Merger and Cracks in Non-Traded BDCs", url: "https://covenantlite.substack.com/p/covenant-lite-45-blue-owls-failed" },
        { title: "Alternative Credit Investor: CVC prices fourth US CLO of 2026 at $550m", url: "https://alternativecreditinvestor.com/2026/11/30/cvc-prices-fourth-us-clo-of-2026-at-550m/" }
      ]
    },
    /* 14 TECHNOLOGIE: NVIDIA/HUANG-KONGRESS/ANTHROPIC */
    {
      id: "tech-nvidia-huang-kongress-anthropic-11-30", cats: ["tech"], when: "Kongressanhörungen 1./3.12.2026 · Kursstand Mo 30.11.2026",
      headline: "Nvidia weitet Exportkontrollen auf Südostasien aus, Jensen Huang bereitet sich auf Kongressanhörungen vor, Anthropic-Aktie legt weiter zu",
      sec30: "Nvidia stoppte laut Berichten Lieferungen von KI-Servern über Partner wie Dell und Supermicro nach Malaysia, Singapur, Thailand und Indonesien – Länder, die laut US-Behörden als Umgehungsrouten für chinesische Käufer galten. Die Nvidia-Aktie notierte am Montag bei rund 150 Dollar, kaum verändert. Vor den Kongressanhörungen am 1. und 3.12. zu angeblich geschmuggelten Blackwell-Chips in China äußerte sich Chinas Außenministerium weiterhin ablehnend zu früheren Spionage-Vorwürfen. Die Anthropic-Aktie stieg um weitere rund 8 % auf etwa 99 Dollar, nachdem das Unternehmen Sabotage-Vorwürfe gegen sein Modell Claude zurückgewiesen hatte.",
      blocks: [
        { h: "Was bedeutet die neue Nvidia-Exportbeschränkung?", items: [
          { tag: "fakt", text: "Nvidia lässt Serverhersteller wie Dell und Supermicro Lieferungen nach Malaysia, Singapur, Thailand und Indonesien stoppen; die neue US-Exportregel gilt seit dem 19.11., Cloud-Anbieter haben bis rund zum 17.2.2027 Zeit, eine Lizenz zu erhalten.",
            ask: [{ label: "Warum entwickeln KI-Firmen eigene Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Wie bereitet sich Jensen Huang auf die Kongressanhörungen vor?", items: [
          { tag: "fakt", text: "Huang muss am 1.12. vor drei nicht-öffentlichen Ausschüssen des Repräsentantenhauses und am 3.12. öffentlich vor dem Bankenausschuss des Senats aussagen; laut Berichten soll sich die Untersuchung auch auf Alice Huang konzentrieren. US-Geheimdienste gehen laut Berichten davon aus, dass China höchstwahrscheinlich Zugang zu Nvidias fortschrittlichsten KI-Chips erhalten hat." }
        ]},
        { h: "Wie reagierte Nvidias Aktie, und was sagt China?", items: [
          { tag: "fakt", text: "Die Nvidia-Aktie notierte am Montag kaum verändert bei rund 150 Dollar." },
          { tag: "position", text: "Chinas Außenministerium hatte frühere Spionage-Vorwürfe gegen Alice Huang als „unbegründete Spekulation” zurückgewiesen; eine explizit neue Stellungnahme zum Bloomberg-Bericht vom 27.11. wurde in der Recherche nicht gefunden." }
        ]},
        { h: "Wie entwickelte sich Anthropic?", items: [
          { tag: "fakt", text: "Die Anthropic-Aktie (Ticker ANT) stieg am Montag um rund 8 % auf etwa 99 Dollar." },
          { tag: "position", text: "Ein Anthropic-Sprecher erklärte am 28.11. ausdrücklich, Claude sei nicht trainiert worden, um Arbeit zu sabotieren; das Unternehmen räumte aber ein, die Antwortqualität bei bestimmten KI-Forschungsanfragen bewusst reduziert zu haben. Eine interne Untersuchung mit 295 Testsitzungen habe keine Belege für gezielte Sabotage gefunden.",
            ask: [{ label: "Mehr zu KI-Infrastruktur-Investitionen", ref: "e:ai-capex" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die verschärften Exportkontrollen und die anstehenden Kongressanhörungen bringen frische Unsicherheit für Nvidia, während Anthropic von den Sabotage-Dementis und Spekulationen über eine mögliche Nasdaq-100-Aufnahme im Dezember profitiert. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 1 und 2.",
      terms: ["ipo"],
      followups: ["e:ai-capex", "e:custom-chips", "e:circular-financing"],
      sources: [
        { title: "NVIDIA: Board Reinstates Jensen Huang as President, CEO and Board Director", url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/default.aspx" },
        { title: "the-decoder.com: Nvidia halts server shipments to Malaysia, Singapore, Thailand, and Indonesia after tighter US export controls", url: "https://the-decoder.com/nvidia-halts-server-shipments-to-malaysia-singapore-thailand-and-indonesia-after-tighter-us-export-controls/" },
        { title: "goldesel.de: Nvidia-Aktie – Huang muss sich in Washington zu China-Chipexporten erklären", url: "https://goldesel.de/aktien/news/nvidia-aktie-huang-muss-sich-in-washington-zu-china-chipexporten-erklaren" },
        { title: "TechCrunch: Anthropic denies that Claude is 'trained to sabotage work'", url: "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/" },
        { title: "247wallst.com: Anthropic climbs 4% as GF Securities sees run rate nearing $90 billion", url: "https://247wallst.com/investing/2026/11/30/anthropic-climbs-4-as-gf-securities-sees-run-rate-nearing-90-billion-sk-hynix-rallies-6-broadcom-gains-2/" }
      ]
    },
    /* 15 ENERGIE: GASPREISE/SPEICHER/STROMPREISE */
    {
      id: "energie-gaspreise-speicher-strompreise-11-30", cats: ["energy"], when: "TTF-Stand Mo 30.11.2026 Vormittag · Speicherstand bis 29.11.2026",
      headline: "TTF-Gaspreis erholt sich leicht, deutsche Speicher sinken weiter, Börsenstrompreis im November mehr als doppelt so hoch wie im Vorjahr",
      sec30: "Der TTF-Gaspreis stieg am Montagmorgen um rund 3,3 bis 3,5 % auf etwa 85,23 bis 85,70 Euro pro Megawattstunde, bleibt für den gesamten November aber auf ein Monatsminus von über 17 % zu. Die deutschen Gasspeicher fielen je nach Quelle auf rund 52,5 bis 53,0 % (Vorwoche: 54,9 %); der Speicher Rehden ist nur noch zu rund 21,6 bis 22,6 % gefüllt. Der RWE-Chef warnte vor den niedrigen Füllständen. Der Börsenstrompreis lag im November 2026 im Monatsdurchschnitt bei 237,20 Euro pro Megawattstunde – mehr als doppelt so hoch wie im November 2025.",
      blocks: [
        { h: "Wie entwickelte sich der TTF-Gaspreis?", items: [
          { tag: "fakt", text: "Der TTF-Frontmonatskontrakt stieg am Montagmorgen um rund 3,3 bis 3,5 % auf etwa 85,23 bis 85,70 Euro pro Megawattstunde. Trotz dieses Tagesanstiegs steuert TTF auf ein Monatsminus von über 17 % für November zu – der erste Rückgang nach vier Gewinnmonaten in Folge.",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] }
        ]},
        { h: "Wie stehen die deutschen Gasspeicher?", items: [
          { tag: "fakt", text: "Die Bundesnetzagentur nannte 54,5 % (134,7 TWh) für den 27.11., GIE AGSI+ zuletzt 53,0 % (Stand 29.11.); weitere Quellen nennen 52,99 bis 52,5 % für den 28./29.11. – gegenüber 67,4 % vor einem Jahr. Der Speicher Rehden ist nur noch zu rund 21,6 bis 22,6 % gefüllt, deutlich unter dem für den 1.11. gesetzten Ziel von 45 %.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Was warnte der RWE-Chef?", items: [
          { tag: "position", text: "Der RWE-Chef warnte, die verfügbaren Mengen dürften in einem normalen Winter reichen, ungewöhnliche Kälte oder Lieferunterbrechungen könnten die Lage aber verschärfen." }
        ]},
        { h: "Wie entwickelten sich die Strompreise?", items: [
          { tag: "fakt", text: "Der Börsenstrompreis lag im November 2026 im Monatsdurchschnitt bei 237,20 Euro pro Megawattstunde – mehr als doppelt so hoch wie im November 2025 (101,88 Euro/MWh); am 10.11. erreichte er im Stundenmittel ein Hoch von 351,48 Euro/MWh. Als Gründe nennen Berichte teure Gaskraftwerke als Preissetzer bei Wind- und Sonnenflaute, hohe Gaspreise durch den andauernden Iran-Krieg sowie CO2-Zertifikatskosten." }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Golf-Eskalation?", items: [
          { tag: "einordnung", text: "Die Kombination aus niedrigen Speicherständen und hohen Strompreisen verstärkt laut Beobachtern den Zusammenhang zwischen der Golf-Eskalation und den Energiekosten in Europa vor dem Winter.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: ["ttf", "lng", "brent"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "Investing.com: Europas Gaspreise erholen sich nach Kälte und Golfeskalation", url: "https://de.investing.com/news/commodities-news/europas-gaspreise-erholen-sich-nach-kalte-und-golfeskalation--steuern-aber-auf-deutliches-monatsminus-zu-3789739" },
        { title: "gasspeicherkarte.de: Gasspeicher Füllstand Deutschland", url: "https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland" },
        { title: "gasspeicherkarte.de: Gasspeicher Rehden – Füllstand und Kapazität", url: "https://gasspeicherkarte.de/speicher/rehden" },
        { title: "ms-aktuell.de: RWE-Chef warnt vor niedrigen Gasspeicherständen in Deutschland", url: "https://ms-aktuell.de/welt/gasspeicher-rwe-warnung-30-11-2026/" },
        { title: "kettner-edelmetalle.de: Strompreis-Schock an der Börse – Megawattstunde doppelt so teuer", url: "https://www.kettner-edelmetalle.de/news/strompreis-schock-an-der-borse-megawattstunde-doppelt-so-teuer-30-11-2026" }
      ]
    }
  ],
  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 legten am Montag weiter zu, auf rund 25.499 bis 25.502 bzw. 6.115 bis 6.117 Punkte." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Die US-Indizes bauen zum Wochenstart auf der starken Vorwoche auf; Anthropic, Micron und AMD gehörten zu den Gewinnern, Nvidia blieb vor der Kongressanhörung zurückhaltender." },
    "yield-meaning": { tag: "fakt", story: 6, text: "Die US-10-Jahres-Rendite bewegte sich am Montag kaum verändert um 4,93 bis 4,97 %, die Bund-Rendite um 3,28 %." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold stieg am Montagmorgen leicht auf rund 3.655 bis 3.674 Dollar je Feinunze." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin kletterte am Montag kurz auf rund 60.500 Dollar, fiel dann aber auf rund 58.800 bis 59.350 Dollar zurück – weiterhin unter dem Freitagsstand von 61.500 Dollar." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro gab am Montag auf rund 1,089 bis 1,092 Dollar nach, belastet von der am Markt eingepreisten Fed-Zinserhöhung im Dezember." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die deutsche Inflationsrate fiel im November auf 2,6 % (Oktober: 2,8 %); die Kernrate stieg leicht auf 2,2 %." },
    "central-banks-why": { tag: "position", story: 5, text: "Christine Lagarde sagte dem Europaparlament am 30.11., ein „maßvoller Ansatz” bei geldpolitischen Entscheidungen bleibe weiterhin angemessen." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Die formelle Ernennung von Pablo Hernández de Cos als EZB-Nachfolger wird laut Berichten erst beim EU-Gipfel am 17./18.12. erwartet, sein Amtsantritt für den 7.2.2027." },
    "fed-hike": { tag: "fakt", story: 6, text: "Die Fed entscheidet am 9./10.12. über die Zinsen; bis dahin gelten für Fed-Mitglieder keine öffentlichen Äußerungen zur Geldpolitik." },
    "debt-brake": { tag: "position", story: 8, text: "Der BDI kritisierte am Bundeshaushalt 2027 „falsche Prioritäten”; die Opposition im Bundestag äußerte sich in der Schlussdebatte ebenfalls kritisch." },
    "haushalt-basics": { tag: "fakt", story: 8, text: "Der Bundesrat kritisierte die Umleitung von ETS-Einnahmen und die Kürzung des Bundeszuschusses zur Rentenversicherung; die Bundesregierung wies die Änderungsforderungen zurück." },
    "rente-basics": { tag: "position", story: 7, text: "CDU-Fraktionschef Thorsten Frei sagte, am Rentenentwurf von Arbeitsminister Schweitzer bestehe „ordentlicher Nachbesserungsbedarf”; SPD-Chef Klingbeil verteidigt das Konzept weiterhin als „klugen Kompromiss”." },
    "coalition-majority": { tag: "unbestaetigt", story: 7, text: "Berichte warnen vor einem möglichen Koalitionsbruch im Zusammenhang mit einem weiteren Koalitionsgipfel um die Ministerpräsidentenwahl in Sachsen-Anhalt im Dezember – eine Einschätzung einzelner Berichte, keine gesicherte Prognose." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Die Huthi-Rebellen erklärten, am Wochenende fünf Operationen gegen saudische Ziele durchgeführt zu haben; die Militärkoalition traf als Reaktion 19 Ziele im Jemen." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Irans Marine meldete einen dritten von einer Mine getroffenen Tanker nahe der Straße von Hormus – unabhängig nicht bestätigt." },
    "opec-plus-why": { tag: "fakt", story: 10, text: "Die OPEC+-Staaten beließen die Förderquoten für das erste Quartal 2027 unverändert, vertagten die vollständigen Jahresquoten 2027 aber wegen eines Streits mit dem Irak auf Juni 2027." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Die Rheinmetall-Aktie schwankte am Montag zwischen 771,90 und 806,10 Euro; Mediobanca und JPMorgan senkten ihre Kursziele weiter." },
    "nato-target": { tag: "unbestaetigt", story: 11, text: "Deutschland stellte laut Berichten erneut keinen Antrag für die zweite SAFE-Runde; der KNDS-Einstieg des Bundes (6,6 Mrd. Euro) ist weiterhin nicht final unterzeichnet." },
    "ev-ebitda": { tag: "fakt", story: 12, text: "Clariant und CD&R unterzeichneten einen definitiven Vertrag zur Übernahme von Ashland für 74 Dollar je Aktie, Unternehmenswert rund 4,7 Mrd. Dollar." },
    "deal-risks": { tag: "unbestaetigt", story: 12, text: "Der Kurs-Spread beim Marvell-Lumentum-Deal weitete sich laut mehreren Quellen auf rund 44 bis 48 % aus – deutlich mehr als zuvor berichtet." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Fitch meldete für Oktober eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % bei Direct-Lending-Krediten, nach 6,3 % im September." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nvidia stoppte Lieferungen von KI-Servern nach Malaysia, Singapur, Thailand und Indonesien; Jensen Huang muss am 1. und 3.12. vor dem US-Kongress aussagen." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Gaspreis stieg am Montagmorgen auf rund 85,23 bis 85,70 Euro pro Megawattstunde, bleibt aber auf ein Monatsminus von über 17 % im November zu." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher fielen auf rund 52,5 bis 53,0 %; der Speicher Rehden ist nur noch zu rund 21,6 bis 22,6 % gefüllt." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Auf welchen Wert fiel die vorläufige deutsche Inflationsrate für November 2026 laut Destatis?",
      options: ["2,6 %", "2,8 %", "2,2 %", "3,3 %"],
      answer: 0,
      explain: "Destatis meldete am 30.11.2026 eine vorläufige Inflationsrate von 2,6 % ggü. Vorjahresmonat, nach 2,8 % im Oktober; die Kernrate stieg dagegen leicht auf 2,2 %."
    },
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Wie veränderte sich der DAX am Montagvormittag, 30.11.2026, gegenüber dem Freitagsschluss?",
      options: ["Er fiel um rund 2 %", "Er blieb exakt unverändert", "Er stieg um rund 0,23 bis 0,24 % auf rund 25.500 Punkte", "Er stieg um mehr als 5 %"],
      answer: 2,
      explain: "Der DAX stieg am Montag bis zum frühen Nachmittag auf rund 25.499 bis 25.502 Punkte – ein Plus von 0,23 bis 0,24 % gegenüber dem Freitagsschluss von 25.441,24 Punkten."
    },
    {
      topic: "Geopolitik", type: "Zusammenhang", story: 10,
      q: "Angenommen, der Streit zwischen OPEC+ und dem Irak über die Förderkapazität würde sich bis Juni 2027 nicht lösen lassen. Was wird laut der Logik des Treffens vom 29.11.2026 am ehesten wahrscheinlicher?",
      options: ["Eine automatische Auflösung der OPEC+", "Eine sofortige Verdopplung der Gesamtförderung", "Ein bindendes Gerichtsurteil der Vereinten Nationen", "Eine weitere Vertagung der vollständigen Jahresquoten 2027 über den Juni-Termin hinaus"],
      answer: 3,
      explain: "Die OPEC+-Staaten vertagten die vollständigen Jahresquoten 2027 bereits einmal auf das Ministertreffen am 6.6.2027, weil der Irak die Kapazitätsbewertung infrage stellt; bliebe der Streit ungelöst, läge laut dieser Logik eine erneute Vertagung näher als eine schnelle Einigung."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 7,
      q: "Was sagte CDU-Fraktionschef Thorsten Frei laut Berichten vom 29.11.2026 zum Rentenentwurf von Arbeitsminister Schweitzer?",
      options: ["Er lobte den Entwurf als vollständig ausgereift", "Er forderte die sofortige Rücknahme des Entwurfs", "Er sagte, es bestehe „ordentlicher Nachbesserungsbedarf”", "Er äußerte sich nicht zum Entwurf"],
      answer: 2,
      explain: "Thorsten Frei sagte laut Berichten vom 29.11.2026 (ARD „Bericht aus Berlin”), am Entwurf bestehe „ordentlicher Nachbesserungsbedarf”, er sei nicht generationengerecht und sichere die Finanzierung nicht."
    },
    {
      topic: "Technologie", type: "Zusammenhang", story: 14,
      q: "Angenommen, der US-Kongress würde bei den Anhörungen am 1. und 3.12.2026 neue, von Jensen Huang nicht entkräftete Belege zu Blackwell-Chip-Schmuggel vorlegen. Was würde das laut der Logik dieser Woche am ehesten für Nvidias bereits verschärfte Exportkontrollen bedeuten?",
      options: ["Eine Lockerung der Kontrollen für Südostasien", "Zusätzlichen Druck auf weitere Verschärfungen, da die Kontrollen laut Berichten bereits als Reaktion auf die Vorwürfe ausgeweitet wurden", "Keinen Zusammenhang, da Exportkontrollen laut den Quellen unabhängig von Kongressanhörungen beschlossen werden", "Eine automatische Aufhebung aller US-Sanktionen gegen China"],
      answer: 1,
      explain: "Nvidia hatte seine Exportkontrollen für Server-Lieferungen nach Malaysia, Singapur, Thailand und Indonesien bereits vor den Anhörungen ausgeweitet; neue, unwiderlegte Belege würden den politischen Druck für weitere Verschärfungen laut der Logik dieser Woche eher erhöhen als verringern."
    }
  ]
};
