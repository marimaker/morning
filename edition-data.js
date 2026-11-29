// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-11-29",
  dateLabel: "Sonntag, 29. November 2026",
  updatedLabel: "Recherchestand 29.11.2026",
  marketNote: "Diese Ausgabe entsteht am Sonntag, 29.11.2026. Da die Börsen am Wochenende geschlossen sind, zeigen DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite, Dow Jones sowie die Renditen von US-Staatsanleihen und Bundesanleihen unverändert den Schlussstand vom Freitag, 27.11.2026. Brent-Öl zeigt ebenfalls den Freitags-Settlement-Stand; da an den Terminmärkten am Wochenende nicht gehandelt wird, sind im Web kursierende Wochenend-Zwischenstände mit Vorsicht zu lesen und unten als unbestätigt gekennzeichnet. Gold wird mit dem aktuellsten verfügbaren Spotpreis vom Sonntagmorgen gezeigt. Bitcoin handelt durchgehend (24/7) und ist seit Freitag deutlich gefallen; die Zahl zeigt den Stand von Sonntagvormittag, 29.11.2026.",

  top: [
    { text: "Bitcoin fiel übers Wochenende deutlich auf rund 58.700 bis 59.500 Dollar, nachdem die Kryptowährung am Freitag noch bei rund 61.500 Dollar gehandelt hatte; Berichte sprechen von einem November-Monatsverlust von rund 23 bis 27 % und Rekord-Abflüssen aus Krypto-ETFs von 5,78 Mrd. Dollar. Der Goldpreis stieg dagegen zum Wochenende weiter auf rund 3.645 bis 3.667 Dollar je Feinunze.", ref: "s:3" },
    { text: "Am Persischen Golf eskalierte die Lage über das Wochenende weiter: Saudi-Arabien fing nach eigenen Angaben binnen zwölf Stunden fünf ballistische Huthi-Raketen ab, ein Marschflugkörper wurde über Riad abgefangen – der zweite Angriff auf die saudische Hauptstadtregion binnen vier Tagen. Irans Marine meldete am 29.11. zwei weitere von Minen getroffene Tanker nahe der Straße von Hormus. Parallel verständigten sich die OPEC+-Staaten bei ihrem Treffen am Sonntag nach Angaben von Insidern grundsätzlich darauf, die Förderquoten für das erste Quartal 2027 unverändert zu lassen.", ref: "s:10" },
    { text: "Die US-Notenbank Fed ist seit Freitag, 28.11., in der turnusmäßigen „Blackout”-Periode vor der Zinsentscheidung am 9./10.12. – bis dahin gibt es keine weiteren öffentlichen Stellungnahmen von Fed-Mitgliedern mehr. Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal wurde deutlich nach oben korrigiert, von 3,4 auf 4,3 % (annualisiert) – das schnellste Wachstum seit drei Jahren; zugleich fielen die wöchentlichen Erstanträge auf Arbeitslosenhilfe auf einen Jahrestiefstand von 189.000.", ref: "s:4" },
    { text: "Im Streit um die Rentenreform verteidigte SPD-Chef und Bundesfinanzminister Lars Klingbeil am Sonntag den Entwurf von Arbeitsminister Alexander Schweitzer gegen Kritik aus der Union; CSU-Politiker sprachen von einer „Kehrtwende” der SPD. Neue Umfragen vom Wochenende zeigen weiterhin deutliche Differenzen zwischen den Instituten: Laut INSA liegt die AfD bei 28 % und die Union bei 20 %, laut Allensbach dagegen die Union bei 22 % und die AfD bei 26 %.", ref: "s:8" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.441,24 Pkt.", change: "unverändert seit Handelsschluss Freitag; +2,6 % Wochenplus bis 27.11.", dir: "flat", asof: "Schluss Fr 27.11.26 (Börsen am Wochenende geschlossen)", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der DAX hält seit Freitagabend unverändert bei 25.441,24 Punkten; neue Handelsdaten gibt es erst wieder am Montag." }
      ],
      moved: {
        intro: "Als Hintergrund für den Wochengewinn nennen Berichte weiterhin:",
        items: [
          "Die Rheinmetall-Rally nach dessen Capital Markets Day (mehr in Meldung 11) und die Erholung von Technologie- und KI-Werten nach der Wiedereinsetzung von Nvidia-Chef Jensen Huang (mehr in Meldung 14) trugen die Erholung der Vorwoche."
        ]
      },
      important: [
        { area: "Woche voraus", text: "Deutsche Inflationsdaten für November (Mo 30.11.) und der EZB-Zinsentscheid (17.12.) könnten die Richtung für die neue Woche vorgeben.", ref: "s:5" }
      ],
      source: { title: "aktiencheck.de: DAX Wochenbilanz – 25.441 Punkte, Plus 2,6 Prozent, Rente, Zölle, EU-Gipfel und Fed", url: "https://aktiencheck.de/artikel/dax-wochenbilanz-25441-punkte-plus-26-prozent-rente-zoelle-eu-gipfel-und-fed" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.089,20 Pkt.", change: "unverändert seit Handelsschluss Freitag; +2,5 % Wochenplus bis 27.11.", dir: "flat", asof: "Schluss Fr 27.11.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der Wochengewinn von 2,5 % bleibt bis zur neuen Handelswoche der aktuelle Stand." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund weiterhin:",
        items: [
          "Positive Vorgaben aus Asien und den USA hatten vor allem Rohstoff-, Banken- und Technologiewerte gestützt."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur EZB-Nachfolge und zum Dezember-Zinsentscheid in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach Asien-Impulsen 1,24 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-asien-impulsen-1-24-prozent-hoeher/70562911" }
    },
    "sp500": {
      label: "S&P 500", value: "7.297,49 Pkt.", change: "unverändert seit Handelsschluss Freitag; +5,6 % Wochenplus – beste Woche seit April 2025", dir: "flat", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Woche voraus", text: "Für die Woche ab 30.11. stehen ISM-Indizes, der US-Arbeitsmarktbericht (4.12.) und der Start der Fed-Blackout-Periode im Fokus." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte weiterhin:",
        items: [
          "Die Wiedereinsetzung von Nvidia-Chef Jensen Huang am 23.11. hatte eine breite Rally bei KI- und Chipwerten ausgelöst (mehr in Meldung 14); neue Berichte über mutmaßlich geschmuggelte Nvidia-Chips in China könnten diese Woche neue Unsicherheit bringen."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Die US-Wachstumsrevision und der Fed-Blackout-Start in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.129,50 Pkt.", change: "unverändert seit Handelsschluss Freitag; +6,7 % Wochenplus", dir: "flat", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Woche", text: "Mit +6,7 % verzeichnete die Nasdaq vergangene Woche die stärkste Erholungswoche nach dem Einbruch der Vorwoche." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund weiterhin:",
        items: [
          "KI- und Chipwerte hatten die Rally angeführt, nachdem Jensen Huang am 23.11. wieder als Nvidia-CEO eingesetzt worden war (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu neuen Nvidia-Vorwürfen und Kongressanhörungen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Kitco: Nasdaq futures surge as investors pile back into battered AI stocks", url: "https://www.kitco.com/news/off-the-wire/2026-11-27/nasdaq-futures-surge-investors-pile-back-battered-ai-stocks" }
    },
    "dow": {
      label: "Dow Jones", value: "50.774,94 Pkt.", change: "unverändert seit Handelsschluss Freitag; +5,5 % Wochenplus – größter Wochengewinn seit Oktober 2022", dir: "flat", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Woche", text: "Auch der Dow erholte sich vergangene Woche deutlich, blieb aber unter dem Niveau von vor zwei Wochen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund weiterhin:",
        items: [
          "Die breite Risikofreude nach der Nvidia-Personalie hatte auch nicht-technologienahe Werte erfasst."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,093–1,0935", change: "weitgehend seitwärts ggü. Freitag (1,0926)", dir: "flat", asof: "Stand So 29.11.26", story: 3, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben etwa 1,09 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Wochenende", text: "Der Kurs bewegte sich übers Wochenende kaum, anders als Bitcoin und Brent, die deutlicher ausschlugen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Größere Zinssignale von Fed und EZB stehen erst im Dezember an (mehr in Meldung 4 und 5); über das Wochenende gab es keine neuen Impulse für das Währungspaar."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zum Fed-Blackout in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Investing.com: EUR/USD Historical Data", url: "https://www.investing.com/currencies/eur-usd-historical-data" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 4,94 %", change: "unverändert seit Handelsschluss Freitag", dir: "flat", asof: "Schluss Fr 27.11.26", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 4,94 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Woche", text: "Die Rendite war von 4,85 % (25.11.) auf 4,94 % (27.11.) gestiegen, deutlich unter dem Monatshoch von 5,15 % (13.11.)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Am Terminmarkt gilt eine Fed-Zinserhöhung im Dezember inzwischen fast vollständig als eingepreist; die Fed befindet sich zudem seit Freitag in der Blackout-Periode vor der Entscheidung (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zum Fed-Blackout und zur US-Wachstumsrevision in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Trading Economics: United States Government Bond Yield", url: "https://tradingeconomics.com/united-states/government-bond-yield" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,26–3,28 %", change: "unverändert seit Handelsschluss Freitag", dir: "flat", asof: "Schluss Fr 27.11.26", story: 5, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "Woche", text: "Die Rendite war zuletzt leicht gefallen, trotz einer am Terminmarkt weiterhin mit hoher Wahrscheinlichkeit eingepreisten EZB-Zinserhöhung im Dezember." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die EU-Staats- und Regierungschefs schlugen am 26.11. Pablo Hernández de Cos als Lagarde-Nachfolger vor; die formelle Ernennung steht noch aus (mehr in Meldung 5)."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur EZB-Nachfolge in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "aktiencheck.de: Bundesanleihen – Zehnjährige bei 3,28 Prozent, 106 Milliarden Euro Emissionen", url: "https://aktiencheck.de/artikel/bundesanleihen-zehnjaehrige-bei-328-prozent-106-milliarden-euro-emissionen-gegen" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.645–3.667 $", change: "weiter steigend ggü. Freitag (≈ 3.654 $); Angaben zwischen Quellen leicht abweichend", dir: "up", asof: "Stand So 29.11.26, früher Morgen (US-Zeit)", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.645 bis 3.667 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Wochenende", text: "Während Bitcoin übers Wochenende deutlich fiel, legte Gold weiter zu – ein Auseinanderlaufen der beiden Anlagen, die in der Vorwoche noch gemeinsam gestiegen waren." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Gold setzte seine Erholung fort; zwei Quellen nennen für Sonntagmorgen leicht unterschiedliche Preise (3.667,48 $ bzw. 3.644,79 $), beide über dem Freitagsstand."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Einbruch übers Wochenende in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "JM Bullion: Live Gold Spot Price", url: "https://www.jmbullion.com/charts/" }
    },
    "brent": {
      label: "Brent Oil", value: "95,44 $ (Settlement Fr 27.11.)", change: "-1,2 % am Freitag, aber +rund 3,0 % Wochenplus – erster Wochengewinn im November; Wochenend-Zwischenstände zwischen 90 und 93 $ kursieren, sind aber nicht belastbar", dir: "up", asof: "Settlement Fr 27.11.26 (Future-Markt am Wochenende geschlossen)", story: 10, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "WTI", text: "WTI notierte am Freitag bei 83,08 Dollar je Barrel (-0,7 %)." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Erneute Huthi-Angriffe auf Riad und saudische Ziele sowie gemeldete Minentreffer nahe der Straße von Hormus hielten die Risikoprämie hoch; die OPEC+-Staaten verständigten sich am Sonntag nach Insiderangaben grundsätzlich darauf, die Förderquoten für das erste Quartal 2027 unverändert zu lassen (mehr in Meldung 10)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.", ref: "s:10" },
        { area: "Energie", text: "Mehr zu europäischen Gasspeichern in Meldung 15.", ref: "s:15" }
      ],
      source: { title: "EnergyNow: Oil prices fall Friday as markets await OPEC decision, Brent posts first weekly gain in November", url: "https://energynow.com/2026/11/oil-prices-fall-friday-as-markets-await-opec-decision-brent-posts-first-weekly-gain-in-november-wti-extends-losing-streak/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 58.700–59.500 $", change: "-3 bis -4 % ggü. Freitag (≈ 61.500 $); November-Monatsverlust laut Berichten rund 23 bis 27 %", dir: "down", asof: "Stand So 29.11.26, Vormittag", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 58.700 und 59.500 US-Dollar. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Woche", text: "Nach einer kurzen Erholungswoche (+4,5 % bis Freitag) fiel Bitcoin übers Wochenende wieder deutlich zurück." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Krypto-ETFs verzeichneten im November Rekord-Abflüsse von 5,78 Mrd. Dollar; mehrere Quellen nennen zudem Liquidationen von Long-Positionen in dreistelliger Millionenhöhe binnen 24 Stunden."
        ]
      },
      important: [
        { area: "Risikoanlage", text: "Bitcoin wird von vielen Anlegern wie eine riskante Anlage behandelt.", ref: "e:bitcoin-what" }
      ],
      source: { title: "The Company Chronicle: Crypto prices today, November 29, 2026", url: "https://thecompanychronicle.com/story/crypto-prices-today-november-29-2026" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 UNVERÄNDERT ÜBERS WOCHENENDE */
    {
      id: "markets-dax-eurostoxx-wochenende-unveraendert-11-29", cats: ["markets"], when: "Stand So 29.11.2026 (Schlussstand Fr 27.11.2026)",
      headline: "DAX und Euro Stoxx 50 halten das Freitagsniveau, Woche startet mit Inflationsdaten und Blick auf Fed und EZB",
      sec30: "Da die Börsen am Wochenende geschlossen sind, bleibt der DAX bei seinem Freitagsschluss von 25.441,24 Punkten (+2,6 % Wochenplus bis 27.11.), der Euro Stoxx 50 bei 6.089,20 Punkten (+2,5 % Wochenplus). Für die kommende Woche richten sich die Blicke auf neue Inflationsdaten aus Deutschland (Mo 30.11.) und der Eurozone (Di 1.12.) sowie auf die Fed-Blackout-Periode vor der Dezember-Zinsentscheidung.",
      blocks: [
        { h: "Wie ist der Stand von DAX und Euro Stoxx 50 zum Wochenende?", items: [
          { tag: "fakt", text: "Der DAX hält unverändert bei 25.441,24 Punkten (+2,6 % Wochenplus bis 27.11.), der Euro Stoxx 50 bei 6.089,20 Punkten (+2,5 % Wochenplus). Neue Handelsdaten gibt es erst wieder am Montag.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Was steht in der kommenden Woche an?", items: [
          { tag: "fakt", text: "Die vorläufigen deutschen Verbraucherpreise für November werden am Montag, 30.11., um 14:00 Uhr von Destatis veröffentlicht, der Eurozone-Flash-Verbraucherpreisindex folgt am Dienstag, 1.12., um 11:00 Uhr. Beide Zahlen lagen zum Redaktionsschluss dieser Ausgabe noch nicht vor.",
            ask: [{ label: "Mehr zur EZB-Nachfolge und dem Dezember-Zinsentscheid", ref: "s:5" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Indizes übers Wochenende unverändert bleiben, während Bitcoin und Brent-Öl deutlicher schwankten (mehr in Meldung 3 und 10), zeigt laut Beobachtern, dass klassische Aktienindizes am Wochenende naturgemäß „stillstehen”, während rund um die Uhr gehandelte oder politisch getriebene Preise weiterlaufen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD in Meldung 3, die EZB-Nachfolge in Meldung 5.",
      terms: ["rendite"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "aktiencheck.de: DAX Wochenbilanz – 25.441 Punkte, Plus 2,6 Prozent, Rente, Zölle, EU-Gipfel und Fed", url: "https://aktiencheck.de/artikel/dax-wochenbilanz-25441-punkte-plus-26-prozent-rente-zoelle-eu-gipfel-und-fed" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach Asien-Impulsen 1,24 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-asien-impulsen-1-24-prozent-hoeher/70562911" },
        { title: "finanznachrichten.de: Veröffentlichungstermine des Statistischen Bundesamtes (Destatis) vom 30.11. bis 4.12.2026", url: "https://www.finanznachrichten.de/nachrichten-2026-11/70244297-veroeffentlichungstermine-des-statistischen-bundesamtes-destatis-vom-30-11-2026-bis-04-12-2026-007.htm" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES UNVERÄNDERT, WOCHE VORAUS */
    {
      id: "markets-us-indizes-woche-voraus-fed-blackout-jobsbericht-11-29", cats: ["markets"], when: "Schluss Fr 27.11.2026 · Woche voraus bis 4.12.2026",
      headline: "S&P 500, Nasdaq und Dow halten Freitagsniveau, Woche steht im Zeichen von Fed-Blackout und US-Arbeitsmarktbericht",
      sec30: "S&P 500 (7.297,49 Punkte), Nasdaq Composite (24.129,50) und Dow Jones (50.774,94) bleiben übers Wochenende auf ihrem Freitagsniveau – einem Wochenplus von 5,5 bis 6,7 %. Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal wurde von 3,4 auf 4,3 % nach oben revidiert, die wöchentlichen Erstanträge auf Arbeitslosenhilfe fielen auf einen Jahrestiefstand von 189.000. In der Woche ab 30.11. stehen ISM-Indizes, der US-Arbeitsmarktbericht (4.12.) und die Fed-Entscheidung (9./10.12.) an.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Freitag, und was gilt übers Wochenende?", items: [
          { tag: "fakt", text: "Der S&P 500 schloss bei 7.297,49 Punkten, die Nasdaq Composite bei 24.129,50, der Dow Jones bei 50.774,94 – ein Wochenplus von 5,5 bis 6,7 %. Diese Stände bleiben bis zum nächsten Handelstag unverändert.",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Was zeigen die neuesten US-Konjunkturdaten?", items: [
          { tag: "fakt", text: "Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal 2026 wurde von 3,4 auf 4,3 % annualisiert nach oben revidiert – das schnellste Wachstum seit drei Jahren; die Konsumausgaben wurden auf 4,2 % nach oben revidiert, Unternehmensinvestitionen in Ausrüstung legten um 21,8 % zu. Die wöchentlichen Erstanträge auf Arbeitslosenhilfe (Woche bis 21.11.) fielen auf 189.000 (erwartet: 200.000) – der niedrigste Stand des Jahres.",
            ask: [{ label: "Mehr zum Fed-Blackout und der Zinsdebatte", ref: "s:4" }] }
        ]},
        { h: "Was steht in der Woche vom 30.11. bis 4.12. an?", items: [
          { tag: "fakt", text: "Dienstag, 1.12.: ISM-Einkaufsmanagerindex Industrie und JOLTS-Stellenangebote (Oktober). Donnerstag, 3.12.: ISM-Index Dienstleistungen. Freitag, 4.12.: US-Arbeitsmarktbericht November (Konsens laut Berichten rund +90.000 Stellen, Arbeitslosenquote stabil bei 4,1 %). Die Fed-Zinsentscheidung folgt am 9.12., die Pressekonferenz von Fed-Chair Kevin Warsh ist für 20:30 Uhr MEZ angesetzt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Wirtschaft im dritten Quartal deutlich stärker wuchs als zunächst gemeldet, während die Kerninflation weiterhin über der Fed-Zielmarke liegt, untermauert laut Beobachtern die am Terminmarkt nahezu vollständig eingepreiste Zinserhöhung im Dezember – trotz der Aktienrally der Vorwoche. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zum Fed-Blackout", ref: "s:4" }] }
        ]}
      ],
      reaction: "DAX und Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD in Meldung 3, der Fed-Blackout ausführlich in Meldung 4.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "e:fed-hike"],
      sources: [
        { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" },
        { title: "carlocarrasco.com: America's 2026 3rd quarter GDP growth revised to 4.3%", url: "https://carlocarrasco.com/2026/11/27/americas-2026-3rd-quarter-gdp-growth-revised-to-4-3/" },
        { title: "247wallst.com: The Fed enters its blackout period this weekend with a December rate hike 100% priced in", url: "https://247wallst.com/investing/2026/11/28/the-fed-enters-its-blackout-period-this-weekend-with-a-december-rate-hike-100-priced-in/" },
        { title: "Rio Times Online: Key market events for the week of November 30 – December 4, 2026", url: "https://www.riotimesonline.com/key-market-events-for-the-week-of-november-30-december-4-2026/" }
      ]
    },
    /* 3 MÄRKTE: BITCOIN FÄLLT, GOLD STEIGT, EUR/USD STABIL */
    {
      id: "markets-bitcoin-einbruch-gold-eurusd-11-29", cats: ["markets"], when: "Stand So 29.11.2026, Vormittag (Gold/Bitcoin) · Fr 27.11.2026 (EUR/USD)",
      headline: "Bitcoin fällt übers Wochenende unter 60.000 Dollar, Gold legt weiter zu, Euro bleibt stabil",
      sec30: "Bitcoin fiel von rund 61.500 Dollar am Freitag auf rund 58.700 bis 59.500 Dollar am Sonntag – ein Rückgang von 3 bis 4 % binnen des Wochenendes; der November-Monatsverlust liegt laut Berichten bei rund 23 bis 27 %, Krypto-ETFs verzeichneten einen Rekord-Mittelabfluss von 5,78 Mrd. Dollar. Gold stieg dagegen weiter auf rund 3.645 bis 3.667 Dollar je Feinunze. Der Euro bewegte sich weitgehend seitwärts bei rund 1,093 bis 1,0935 Dollar.",
      blocks: [
        { h: "Wie stark fiel Bitcoin übers Wochenende?", items: [
          { tag: "fakt", text: "Bitcoin schloss Samstag bei rund 59.508 Dollar und notierte Sonntagvormittag je nach Quelle zwischen rund 58.200 und 59.650 Dollar – ein Rückgang von Freitags rund 61.500 Dollar. Berichte nennen einen November-Monatsverlust von rund 23 bis 27 % und Rekord-Abflüsse aus Krypto-ETFs von 5,78 Mrd. Dollar.",
            ask: [{ label: "Warum schwankt Bitcoin so stark?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie entwickelte sich Gold?", items: [
          { tag: "unbestaetigt", text: "Zwei Quellen nennen für Sonntagmorgen leicht unterschiedliche Goldpreise (3.667,48 Dollar bzw. 3.644,79 Dollar je Feinunze) – beide liegen über dem Freitagsstand von rund 3.654 Dollar. Eine einheitliche Zahl lässt sich aus den Quellen nicht bestimmen.",
            ask: [{ label: "Was bestimmt den Goldpreis?", ref: "n:gold" }] }
        ]},
        { h: "Wie stand der Euro zum Dollar?", items: [
          { tag: "fakt", text: "Der Euro notierte am Sonntag bei rund 1,093 bis 1,0935 Dollar, nahezu unverändert gegenüber dem Freitagsstand von 1,0926 Dollar.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Bitcoin und Gold sich übers Wochenende entgegengesetzt entwickelten, nachdem beide in der Vorwoche noch gemeinsam gestiegen waren, deutet laut Beobachtern darauf hin, dass Anleger wieder stärker zwischen risikoreicheren Kryptowerten und klassischen „sicheren Häfen” unterscheiden. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, der Ölpreis und OPEC+ in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning"],
      sources: [
        { title: "cryptotimes.io: Bitcoin price slips below $60K as $411M crypto liquidations hit long traders", url: "https://www.cryptotimes.io/2026/11/28/bitcoin-price-slips-below-60k-as-411m-crypto-liquidations-hit-long-traders/" },
        { title: "The Company Chronicle: Crypto prices today, November 29, 2026", url: "https://thecompanychronicle.com/story/crypto-prices-today-november-29-2026" },
        { title: "TokenPost: Bitcoin ETF outflows hit record in November", url: "https://www.tokenpost.com/news/investing/64498" },
        { title: "JM Bullion: Live Gold Spot Price", url: "https://www.jmbullion.com/charts/" }
      ]
    },
    /* 4 WIRTSCHAFT: FED-BLACKOUT-PERIODE/BIP-REVISION */
    {
      id: "fed-blackout-periode-bip-revision-jobless-claims-11-28", cats: ["economy"], when: "Fed-Blackout seit 28.11.2026 · Fed-Entscheidung 9./10.12.2026",
      headline: "Fed tritt in Blackout-Periode vor Dezember-Entscheidung ein, US-Wirtschaftswachstum im dritten Quartal kräftig nach oben revidiert",
      sec30: "Seit Samstag, 28.11., 0 Uhr US-Ostküstenzeit, befindet sich die Fed in der turnusmäßigen „Blackout”-Periode bis zur Zinsentscheidung am 9./10.12. – bis dahin äußern sich Fed-Mitglieder nicht mehr öffentlich zur Geldpolitik. Am Terminmarkt gilt eine Zinserhöhung um 25 Basispunkte inzwischen mit rund 98 bis 100 % Wahrscheinlichkeit als eingepreist. Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal wurde von 3,4 auf 4,3 % nach oben revidiert, die Erstanträge auf Arbeitslosenhilfe fielen auf einen Jahrestiefstand von 189.000.",
      blocks: [
        { h: "Was bedeutet die Blackout-Periode, und wie stehen die Zinswetten?", items: [
          { tag: "fakt", text: "Seit dem 28.11., 0 Uhr Ostküstenzeit, befindet sich die Fed in der Blackout-Periode vor ihrer Sitzung am 9./10.12. Das CME-FedWatch-Tool zeigte zuletzt eine Wahrscheinlichkeit von rund 98 bis 100 % für eine Zinserhöhung um 25 Basispunkte; für die Januar-Sitzung 2027 wird zusätzlich eine Wahrscheinlichkeit von rund 64 bis 65,5 % für einen weiteren Schritt gehandelt. Ein Prognosemarkt (Polymarket) nennt mit rund 94,5 % einen etwas niedrigeren Wert – alle Quellen zeigen aber eine seit Ende November weiter gestiegene Wahrscheinlichkeit.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Was sagten Fed-Vertreter zuletzt vor dem Blackout?", items: [
          { tag: "position", text: "Fed-Vizechef Philip Jefferson warnte am 26.11., der KI-Investitionsboom übe „Aufwärtsdruck auf Nachfrage und Inflation” aus. New-York-Fed-Präsident John Williams sagte am 23.11., die Inflation sei „einfach viel zu hoch”. Gouverneurin Michelle Bowman sprach am 25.11. bewusst nur zur Bankenaufsicht, ohne sich zu Zinsen zu äußern.",
            ask: [{ label: "Warum reagieren Zentralbanken auf Inflation?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Was zeigen die neuesten US-Konjunkturdaten?", items: [
          { tag: "fakt", text: "Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal 2026 wurde von 3,4 auf 4,3 % annualisiert nach oben revidiert – das schnellste Wachstum seit drei Jahren. Die wöchentlichen Erstanträge auf Arbeitslosenhilfe fielen auf 189.000, den niedrigsten Stand des Jahres. Die Kern-PCE-Inflation für Oktober lag weiterhin bei 3,3 % – über der Fed-Zielmarke.",
            ask: [{ label: "Was ist Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die US-Wirtschaft im dritten Quartal deutlich stärker wuchs als zunächst gemeldet, während die Kerninflation über dem Fed-Ziel verbleibt, stützt laut Beobachtern die inzwischen nahezu vollständig eingepreiste Dezember-Zinserhöhung. Die Entscheidung am 9./10.12. wird vom seit dem 22.5.2026 amtierenden Fed-Chair Kevin Warsh geleitet, der Jerome Powell in diesem Amt abgelöst hat.",
            ask: [{ label: "Mehr zu den US-Indizes", ref: "s:2" }] }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 1 bis 3, zur EZB-Nachfolge und Dezember-Zinsentscheidung in Meldung 5.",
      terms: ["inflation", "kerninflation", "leitzins", "basispunkt"],
      followups: ["e:inflation-what", "e:fed-hike", "e:central-banks-why", "e:inflation-expectations"],
      sources: [
        { title: "247wallst.com: The Fed enters its blackout period this weekend with a December rate hike 100% priced in", url: "https://247wallst.com/investing/2026/11/28/the-fed-enters-its-blackout-period-this-weekend-with-a-december-rate-hike-100-priced-in/" },
        { title: "Bloomberg: Steady US job growth set to keep the Fed's focus on inflation", url: "https://www.bloomberg.com/news/articles/2026-11-28/steady-us-job-growth-set-to-keep-the-fed-s-focus-on-inflation" },
        { title: "carlocarrasco.com: America's 2026 3rd quarter GDP growth revised to 4.3%", url: "https://carlocarrasco.com/2026/11/27/americas-2026-3rd-quarter-gdp-growth-revised-to-4-3/" },
        { title: "The Hill: Fed official warns AI investment boom is fueling inflation risk", url: "https://thehill.com/business/6231715-federal-reserve-ai-inflation/" }
      ]
    },
    /* 5 WIRTSCHAFT: EZB-NACHFOLGE VORGESCHLAGEN/DEZEMBER-ZINSENTSCHEID */
    {
      id: "ezb-nachfolge-de-cos-vorgeschlagen-dezember-zinsentscheid-ausblick-11-29", cats: ["economy"], when: "EU-Rat-Vorschlag 26.11.2026 · deutsche Inflationsdaten 30.11., Eurozone-Flash 1.12. · EZB-Entscheid 17.12.2026",
      headline: "EU-Rat schlägt de Cos offiziell als Lagarde-Nachfolger vor, formelle Ernennung steht noch aus",
      sec30: "Der Europäische Rat „schlug” am 26.11. offiziell den Spanier Pablo Hernández de Cos als Nachfolger von EZB-Chefin Christine Lagarde vor; die formelle Ernennung erfordert noch eine Anhörung im Europaparlament und die Konsultation des EZB-Rats und steht bis zum 29.11. weiter aus. Ein am 26.11. veröffentlichtes Protokoll der Oktober-Ratssitzung zeigt, dass mehrere Ratsmitglieder schon damals für eine Zinserhöhung waren. Neue deutsche und europäische Inflationsdaten für November werden erst am 30.11. und 1.12. veröffentlicht.",
      blocks: [
        { h: "Wie weit ist die EZB-Nachfolge gediehen?", items: [
          { tag: "fakt", text: "Der Europäische Rat schlug am 26.11. Pablo Hernández de Cos, Generaldirektor der Bank für Internationalen Zahlungsausgleich, als Nachfolger von Christine Lagarde vor. Die formelle Ernennung erfordert noch eine Anhörung im Europaparlament sowie die Konsultation des EZB-Rats und war bis zum 29.11. nicht abgeschlossen.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Was sagte Lagarde zur Personalie, und was zeigt das Sitzungsprotokoll?", items: [
          { tag: "position", text: "Christine Lagarde gratulierte de Cos am 26.11. öffentlich und lobte sinngemäß seinen Intellekt, seine Warmherzigkeit und seinen Humor. Das am selben Tag veröffentlichte Protokoll der Oktober-Ratssitzung zeigt, dass mehrere Ratsmitglieder – darunter Olaf Sleijpen, Gediminas Šimkus, Boris Vujčić und Martin Kocher – bereits im Oktober für eine Zinserhöhung eintraten.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Welche Daten stehen in den nächsten Tagen an?", items: [
          { tag: "fakt", text: "Die vorläufigen deutschen Verbraucherpreise für November werden am Montag, 30.11., um 14:00 Uhr von Destatis veröffentlicht; der Eurozone-Flash-Verbraucherpreisindex folgt am Dienstag, 1.12., um 11:00 Uhr. Beide Zahlen lagen zum Redaktionsschluss dieser Ausgabe noch nicht vor.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Wie steht es um die EZB-Zinserhöhung im Dezember?", items: [
          { tag: "fakt", text: "Der Terminmarkt preist eine Erhöhung des EZB-Einlagensatzes von 2,50 auf 2,75 % bei der Sitzung am 17.12. weiterhin mit rund 91 bis 95 % Wahrscheinlichkeit ein.",
            ask: [{ label: "Mehr zur ifo/PMI-Datenkorrektur", ref: "s:6" }] }
        ]}
      ],
      reaction: "Mehr zur Fed-Blackout-Periode in Meldung 4, zur ifo/PMI-Datenkorrektur in Meldung 6.",
      terms: ["leitzins", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:yield-meaning"],
      sources: [
        { title: "Consilium: European Council puts forward Pablo Hernández de Cos as next President of the European Central Bank", url: "https://www.consilium.europa.eu/en/press/press-releases/2026/11/26/european-council-puts-forward-pablo-hernandez-de-cos-as-next-president-of-the-european-central-bank/" },
        { title: "Euronews: Eurozone leaders back Hernández de Cos to succeed Lagarde at ECB", url: "https://www.euronews.com/2026/11/26/eurozone-leaders-back-hernandez-de-cos-to-succeed-lagarde-at-ecb" },
        { title: "onvista: EZB – Viele Ratsmitglieder waren schon im Oktober für Zinserhöhung", url: "https://www.onvista.de/news/2026/11-26-ezb-viele-ratsmitglieder-waren-schon-im-oktober-fuer-zinserhoehung-0-20-26580878" },
        { title: "finanznachrichten.de: Veröffentlichungstermine des Statistischen Bundesamtes (Destatis) vom 30.11. bis 4.12.2026", url: "https://www.finanznachrichten.de/nachrichten-2026-11/70244297-veroeffentlichungstermine-des-statistischen-bundesamtes-destatis-vom-30-11-2026-bis-04-12-2026-007.htm" }
      ]
    },
    /* 6 WIRTSCHAFT: IFO/PMI-WIDERSPRUCH AUFGELÖST */
    {
      id: "ifo-pmi-widerspruch-aufgeloest-deutschland-eurozone-11-29", cats: ["economy", "germany"], when: "Flash-PMI 23.11.2026 · Prüfung des Widerspruchs 29.11.2026",
      headline: "Deutscher Flash-Industrie-PMI für November liegt laut Originalmeldung bei 55,0 Punkten, frühere 47,0-Angabe lässt sich nicht bestätigen",
      sec30: "Die gestern gemeldeten widersprüchlichen Angaben zum deutschen Flash-Industrie-PMI für November lassen sich teilweise auflösen: Die Originalmitteilung von S&P Global/HCOB vom 23.11., 9:30 Uhr, nennt einen Composite-Wert von 55,0 Punkten (höchster Stand seit März 2022), einen Industrie-PMI von ebenfalls 55,0 und einen Dienstleistungs-PMI von 54,0. Eine zuvor kursierende Zahl von 47,0 Punkten lässt sich für November 2026 nicht bestätigen und dürfte auf eine Verwechslung mit älteren Daten zurückgehen.",
      blocks: [
        { h: "Was zeigt der korrigierte deutsche Flash-PMI für November?", items: [
          { tag: "fakt", text: "Laut der Originalmitteilung von S&P Global/HCOB (veröffentlicht 23.11., 9:30 Uhr MEZ, Erhebungszeitraum 12. bis 19.11.) liegt der Composite-Einkaufsmanagerindex für Deutschland bei 55,0 Punkten (Vormonat 53,4) – der höchste Stand seit März 2022. Der Industrie-PMI liegt ebenfalls bei 55,0 (Vormonat 54,2), der Dienstleistungs-PMI bei 54,0 (Vormonat 52,5).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "e:index-move" }] }
        ]},
        { h: "Wie kam es zu dem Widerspruch in früheren Meldungen?", items: [
          { tag: "unbestaetigt", text: "Eine zuvor kursierende Zahl von 47,0 Punkten für den deutschen Industrie-PMI im November 2026 lässt sich in der Originalquelle nicht bestätigen; sie dürfte auf eine Verwechslung mit einer älteren PMI-Meldung zurückgehen. Eine abschließende Klärung der genauen Fehlerquelle ist aus den verfügbaren Quellen nicht möglich." }
        ]},
        { h: "Wie entwickelte sich die Eurozone insgesamt?", items: [
          { tag: "fakt", text: "Der Composite-PMI für die Eurozone hielt bei 51,7 Punkten (fünfter Monat in Folge über der Wachstumsschwelle von 50). Die Kluft zwischen dem robusten deutschen Wachstum und der weiteren Kontraktion in Frankreich erreichte laut Berichten den größten Abstand seit sechs Jahren.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die jetzt klarere Datenlage zeigt für November durchgängig positive Signale beim ifo-Index und bei allen drei PMI-Teilindizes für Deutschland – anders als am Vortag mit widersprüchlichen Angaben vermutet. Das fällt zeitlich mit der EZB-Zinsdebatte zusammen (mehr in Meldung 5).",
            ask: [{ label: "Mehr zur EZB-Nachfolge und Zinsdebatte", ref: "s:5" }] }
        ]}
      ],
      reaction: "Mehr zur EZB-Nachfolge in Meldung 5, zur Fed-Blackout-Periode in Meldung 4.",
      terms: ["inflation"],
      followups: ["e:inflation-what", "e:inflation-expectations"],
      sources: [
        { title: "S&P Global PMI: Pressemitteilung Flash PMI Deutschland November 2026", url: "https://www.pmi.spglobal.com/Public/Home/PressRelease/f6792797b5b04f08a27727e1c3bee887" },
        { title: "Newsquawk: German S&P Global Services PMI Flash Nov 54.0 vs. Exp. 52.3 (Prev. 52.5)", url: "https://www.newsquawk.com/headlines/german-sp-global-services-pmi-flash-nov-540-vs-exp-523-prev-525" },
        { title: "Investing.com: Germany's composite PMI reaches 56-month high in November", url: "https://www.investing.com/news/economic-indicators/germanys-composite-pmi-reaches-56month-high-in-november-93CH-5044674" },
        { title: "ActionForex: Eurozone PMI Holds Steady as German Growth Hits Four-Year High, France Slumps Further", url: "https://www.actionforex.com/live-comments/661769-eurozone-pmi-holds-steady-as-german-growth-hits-four-year-high-france-slumps-further/" }
      ]
    },
    /* 7 DEUTSCHLAND: BUNDESHAUSHALT-REAKTIONEN */
    {
      id: "bundeshaushalt-2027-reaktionen-oekonomen-bundesrat-11-28", cats: ["germany"], when: "Nach Bundestagsbeschluss 27.11.2026 · Reaktionen bis 29.11.2026",
      headline: "Ökonomen und Bundesrat äußern sich kritisch zur Finanzierungskonstruktion des Bundeshaushalts 2027",
      sec30: "Nach dem Bundestagsbeschluss zum Haushalt 2027 (316 zu 260 Stimmen, 555,94 Mrd. Euro Ausgaben) äußerten sich mehrere Ökonomen kritisch zur Finanzierung: IfW-Ökonom Jens Boysen-Hogrefe und die Wirtschaftsweise Gabriel Felbermayr bemängelten das kurzfristige „Stopfen von Lücken” ohne langfristige Perspektive, der Heidelberger Rechtswissenschaftler Hanno Kube hält die Finanzierung über ein BA-Darlehen für verfassungsrechtlich problematisch. Der Bundesrat kritisierte zudem die Umleitung von ETS-Einnahmen aus dem Klima- und Transformationsfonds sowie eine Kürzung des Bundeszuschusses zur Rentenversicherung um 1 Mrd. Euro.",
      blocks: [
        { h: "Was wurde beschlossen (Rückblick)?", items: [
          { tag: "fakt", text: "Der Bundestag beschloss den Bundeshaushalt 2027 am 27.11. mit 316 Ja- zu 260 Nein-Stimmen; die Gesamtausgaben liegen bei 555,94 Mrd. Euro, die Nettokreditaufnahme im Kernhaushalt bei 122,97 Mrd. Euro.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }] }
        ]},
        { h: "Wer kritisiert die Finanzierungskonstruktion und womit?", items: [
          { tag: "position", text: "IfW-Ökonom Jens Boysen-Hogrefe kritisierte, es sei „kein ordentlicher Haushalt” aufgestellt worden. Die Wirtschaftsweise Gabriel Felbermayr sagte bereits am 27.11., es handle sich um „das kurzfristige Stopfen der Lücken”, es fehle „die Perspektive in der langen Frist”. Der Heidelberger Rechtswissenschaftler Hanno Kube hält die Finanzierungskonstruktion über ein Darlehen der Bundesagentur für Arbeit für „verfassungsrechtlich problematisch”.",
            ask: [{ label: "Was bedeutet die Schuldenbremse konkret?", ref: "e:debt-brake" }] }
        ]},
        { h: "Was kritisiert der Bundesrat konkret?", items: [
          { tag: "fakt", text: "Der Bundesrat kritisierte die Umleitung von ETS-Einnahmen (2,7 Mrd. Euro für 2027) aus dem Klima- und Transformationsfonds sowie eine Kürzung des Bundeszuschusses zur gesetzlichen Rentenversicherung um 1 Mrd. Euro.",
            ask: [{ label: "Was ist eine Umlage?", ref: "t:umlage" }] }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Dass der Bundesrat ausgerechnet eine Kürzung des Zuschusses zur Rentenversicherung bemängelt, verknüpft die Haushaltsdebatte direkt mit dem parallel laufenden Streit um die Rentenreform (mehr in Meldung 8).",
            ask: [{ label: "Mehr zum Rentenstreit", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zum Rentenstreit und den aktuellen Umfragen in Meldung 8.",
      terms: ["schuldenbremse", "umlage", "koalition"],
      followups: ["e:haushalt-basics", "e:debt-brake", "e:rente-basics"],
      sources: [
        { title: "werra-rundschau.de: Bundeshaushalt 2027 – Ökonom warnt vor Klingbeils Tricks", url: "https://www.werra-rundschau.de/wirtschaft/bundeshaushalt-2027-oekonom-warnt-vor-klingbeils-tricks-zr-94605901.html" },
        { title: "Deutscher Bundestag: hib-Kurzmeldungen", url: "https://www.bundestag.de/presse/hib/kurzmeldungen-1224770" },
        { title: "ZDFheute: Rekordhaushalt und Rekordschulden – Bundestag beschließt Etat 2027", url: "https://www.zdfheute.de/politik/deutschland/haushalt-2027-beschlossen-abstimmung-bundestag-100.html" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTENSTREIT ESKALIERT/NEUE UMFRAGEN */
    {
      id: "rentenstreit-klingbeil-csu-neue-umfragen-11-29", cats: ["germany"], when: "Stand 28.–29.11.2026 · Kabinettsentscheidung weiterhin 9. oder 16.12.2026 geplant",
      headline: "Rentenstreit verschärft sich: Klingbeil verteidigt Schweitzers Entwurf, CSU spricht von Kehrtwende, neue Umfragen zeigen abweichende Werte",
      sec30: "Der Rentenstreit verschärfte sich übers Wochenende: CDU-Politiker Pascal Reddig warf Arbeitsminister Schweitzer (SPD) am 28.11. einen Bruch des Koalitionskompromisses vor, CSU-Rentenexperte Florian Dorn nannte den Entwurf „nicht tragfähig”. SPD-Chef und Bundesfinanzminister Lars Klingbeil verteidigte den Entwurf am Sonntag als „klugen Kompromiss”, CSU-Landtagsfraktionschef Klaus Holetschek kritisierte dagegen eine „Kehrtwende” der SPD. Neue Wochenend-Umfragen weichen deutlich voneinander ab: INSA sieht die AfD bei 28 %, die Union bei 20 %; Allensbach sieht die Union bei 22 %, die AfD bei 26 %.",
      blocks: [
        { h: "Was wurde seit dem Haushaltsbeschluss im Rentenstreit gesagt?", items: [
          { tag: "position", text: "CDU-Politiker Pascal Reddig warf Arbeitsminister Alexander Schweitzer (SPD) am 28.11. vor, mit seinem Referentenentwurf den Koalitionskompromiss gebrochen zu haben. CSU-Rentenexperte Florian Dorn nannte den Entwurf am selben Tag „nicht tragfähig”.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Wer unterstützt den SPD-Entwurf und womit?", items: [
          { tag: "position", text: "SPD-Chef und Bundesfinanzminister Lars Klingbeil verteidigte Schweitzers Konzept am Sonntag, 29.11., gegenüber der Rheinischen Post als „klugen Kompromiss”, der die Rente „für die kommenden Jahrzehnte” sichere und „für alle Generationen” funktioniere.",
            ask: [{ label: "Was ist eine Koalition?", ref: "t:koalition" }] }
        ]},
        { h: "Wer kritisiert ihn und womit?", items: [
          { tag: "position", text: "CSU-Landtagsfraktionschef Klaus Holetschek kritisierte am 29.11. eine „Kehrtwende in der Rentendebatte” und bemängelte fehlende Generationengerechtigkeit. Der Tagesspiegel berichtete am 29.11. von einer rund achtstündigen Sitzung des Koalitionsausschusses ohne Ergebnis zu Stromsteuer und Rente." }
        ]},
        { h: "Was zeigen die neuen Wochenend-Umfragen, und was steht heute Abend an?", items: [
          { tag: "unbestaetigt", text: "Laut INSA für die Bild am Sonntag (veröffentlicht 29.11., Erhebung 23. bis 27.11.) liegt die AfD bei 28 %, die Union bei 20 %, die SPD bei 15 %, die Grünen bei 14 %, die Linke bei 10 %. Laut Allensbach liegt dagegen die Union bei 22 %, die AfD bei 26 %, die SPD bei 15 %, die Grünen bei 15,5 %, die Linke bei 10 % – eine größere Differenz zwischen den Instituten als in den Vorwochen üblich.",
            ask: [{ label: "Was bedeutet „keine Mehrheit” für eine Koalition?", ref: "e:coalition-majority" }] },
          { tag: "fakt", text: "Die ARD-Sendung „Caren Miosga” widmet sich am Sonntagabend (21:45 Uhr) dem Thema „Warum fehlt der Regierung der Wille zum Sparen?” mit SPD-Politiker Hubertus Heil, der Wirtschaftsweisen Monika Schnitzer und dem Journalisten Robin Alexander als Gästen; Aussagen aus der Sendung lagen zum Redaktionsschluss dieser Ausgabe noch nicht vor." }
        ]},
        { h: "Welche weiteren Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Die Kabinettsentscheidung zur Rente bleibt weiterhin für den 9. oder 16. Dezember vorgesehen. Dass der Bundesrat parallel eine Kürzung des Bundeszuschusses zur Rentenversicherung im Haushalt 2027 bemängelt (mehr in Meldung 7), zeigt laut Beobachtern, wie eng Haushalts- und Rentenpolitik derzeit miteinander verknüpft sind.",
            ask: [{ label: "Mehr zum Bundeshaushalt 2027", ref: "s:7" }] }
        ]}
      ],
      reaction: "Mehr zum Bundeshaushalt 2027 in Meldung 7.",
      terms: ["koalition", "schuldenbremse"],
      followups: ["e:rente-basics", "e:coalition-majority", "e:haushalt-basics"],
      sources: [
        { title: "ad-hoc-news.de: Rente – Reddig wirft Schweitzer Bruch des Kompromisses vor", url: "https://www.ad-hoc-news.de/politik/rente-reddig-wirft-schweitzer-bruch-des-kompromisses-vor/70567257" },
        { title: "taz: Geplante Rentenreform", url: "https://taz.de/Geplante-Rentenreform/!6234030/" },
        { title: "ariva.de: Klingbeil wirbt für Schweitzers Renten-Konzept", url: "https://www.ariva.de/news/klingbeil-wirbt-fuer-schweitzers-renten-konzept-12223696" },
        { title: "Tagesspiegel: Und wieder ein Rentenstreit – der Niedergang von CDU und SPD ist atemberaubend", url: "https://www.tagesspiegel.de/politik/und-wieder-ein-rentenstreit-der-niedergang-von-cdu-und-spd-ist-atemberaubend-16341904.html" },
        { title: "dawum.de: Bundestagswahl – Wahlumfrage INSA vom 29.11.2026", url: "https://dawum.de/Bundestag/INSA/2026-11-29/" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE-KRIEG/SELENSKYJ-TRUMP */
    {
      id: "ukraine-krieg-toedlichster-monat-zelenskyj-trump-hitler-vergleich-11-29", cats: ["world", "geo"], when: "Stand 28./29.11.2026",
      headline: "Ukraine meldet nach eigenen Angaben schwersten Kriegsmonat, Selenskyj vergleicht Trumps Putin-Aussage mit der Hitler-Wahrnehmung im Zweiten Weltkrieg",
      sec30: "Präsident Selenskyj verglich in einem BBC-Interview am 28.11. Präsident Trumps Bezeichnung Putins als „Freund” sinngemäß mit der Art, wie manche Hitler im historischen Kontext als „Freund” wahrgenommen hätten, und warf Washington vor, zu wenig Druck auf Putin auszuüben. Trump verteidigte seine Aussage am selben Tag gegenüber CNBC. Nach ukrainischer Darstellung war der November mit über 8.000 russischen Drohneneinsätzen an einem einzigen Tag der bislang schwerste Monat des Krieges. Der russische Urals-Ölpreis fiel wegen drohender US-Sanktionen auf 36,60 Dollar je Barrel – den tiefsten Stand seit Anfang 2023.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Selenskyj verglich am 28.11. in einem BBC-Interview Trumps Bezeichnung Putins als „Freund” sinngemäß mit der Wahrnehmung Hitlers als „Freund” im historischen Kontext des Zweiten Weltkriegs und kritisierte zu wenig US-Druck auf Russland. Laut Berichten vom 29.11. bot Selenskyj einen Waffenstillstand entlang der aktuellen Frontlinie an, lehnt aber eine Lösung ab, die nach seiner Einschätzung Russlands Kriegsführung belohnen würde." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Nach Darstellung der ukrainischen Führung war der November mit landesweit mehr als 8.000 russischen Drohneneinsätzen an einem Tag (28.11.) und anhaltenden Angriffen auf Energieinfrastruktur bislang der verlustreichste Monat des seit Februar 2022 laufenden Krieges.",
            ask: [{ label: "Mehr zur Golf-Eskalation", ref: "s:10" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind die USA (Präsident Trump, Vermittler Witkoff und Kushner), Russland (Präsident Putin) und die Ukraine (Präsident Selenskyj). Trump sagte CNBC am 28.11. zu seiner „Freund”-Aussage sinngemäß, man wolle einen Deal erreichen und das Töten beenden.",
            ask: [{ label: "Vom Konflikt zur Börse", ref: "chain:oil-to-markets" }] }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die zuvor berichteten Vorschlagsvarianten der USA, darunter ein Gebietsabtausch im Donbass gegen eine vollständige Nato-Mitgliedschaft der Ukraine, stammen aus Mitte November; eine neue Bestätigung oder Weiterentwicklung dieser Vorschläge für das Wochenende 28./29.11. liegt in den ausgewerteten Quellen nicht vor." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Der russische Urals-Ölpreis fiel in Novorossijsk auf 36,60 Dollar je Barrel – den tiefsten Stand seit Anfang 2023; der Abschlag zu Brent wuchs auf 23,50 Dollar, die größte Spanne seit Juni 2023. Berichte nennen als Hintergrund, dass indische und chinesische Käufer vor dem Auslaufen einer US-Sanktionsfrist (21.11.) gegen Rosneft und Lukoil zurückhaltender wurden. Die russische Raffineriekapazität fiel laut Berichten auf rund 2,6 bis 2,7 Mio. Barrel pro Tag – den niedrigsten Stand seit über 20 Jahren – nach ukrainischen Angriffen auf mindestens 18 Raffinerien seit Ende Oktober.",
            ask: [{ label: "Mehr zum Ölpreis und OPEC+", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Eskalation am Golf und zu OPEC+ in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "CBS News: Zelenskyy compares Trump calling Putin a friend to how some viewed Hitler as a friend during WWII", url: "https://www.cbsnews.com/news/zelenskyy-trump-calling-putin-friend-like-hitler-viewed-friend-wwii/" },
        { title: "CNBC: Zelenskyy, Trump, Putin war comments", url: "https://www.cnbc.com/2026/11/28/zelenskyy-trump-putin-war.html" },
        { title: "Kyiv Independent: Russia's flagship oil price drops as buyers retreat ahead of US sanctions", url: "https://kyivindependent.com/russias-flagship-oil-price-drops-as-buyers-retreat-ahead-of-us-sanctions/" },
        { title: "Yahoo News Canada: Ukraine-Russia war latest", url: "https://ca.news.yahoo.com/ukraine-russia-war-latest-kyiv-042028266.html" }
      ]
    },
    /* 10 GEOPOLITIK: GOLF-ESKALATION/HORMUZ/OPEC+ */
    {
      id: "golf-eskalation-houthi-hormuz-opec-plus-quoten-11-29", cats: ["geo", "world"], when: "Angriffe 28./29.11.2026 · OPEC+-Treffen 29.11.2026",
      headline: "Huthi-Rebellen greifen erneut Riad an, Iran meldet weitere Minentreffer nahe Hormus, OPEC+ friert Förderquoten für erstes Quartal 2027 ein",
      sec30: "Saudi-Arabien fing am 28.11. nach eigenen Angaben binnen zwölf Stunden fünf ballistische Huthi-Raketen ab, ein Marschflugkörper wurde über Riad abgefangen – der zweite Angriff auf die saudische Hauptstadtregion binnen vier Tagen. Irans Marine meldete am 29.11. zwei weitere von Minen getroffene Tanker nahe der Straße von Hormus. Beim OPEC+-Treffen aller 21 Mitglieder am 29.11. verständigten sich die Staaten nach Angaben von Insidern grundsätzlich darauf, die Förderquoten für das erste Quartal 2027 unverändert zu lassen. Brent war am Freitag auf 95,44 Dollar gestiegen (+rund 3 % Wochenplus).",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Saudi-arabische Luftabwehr fing am 28.11. binnen zwölf Stunden fünf ballistische Huthi-Raketen ab; ein Marschflugkörper wurde über Riad abgefangen. Koalitionsluftschläge trafen Ziele in Sanaa, 13 bis 15 Menschen wurden nach Berichten verletzt. Die Huthi-Rebellen drohten mit weiteren Angriffen auf Jeddah." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Dass ein Marschflugkörper erneut bis zur saudischen Hauptstadtregion vordrang – der zweite derartige Vorfall binnen vier Tagen –, zeigt laut Beobachtern eine weitere Eskalationsstufe gegenüber den vorangegangenen Tanker- und Stützpunktangriffen am Golf.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Pakistan kündigte eine Truppenentsendung nach Saudi-Arabien an; Pakistan, die Türkei und Saudi-Arabien führten Gespräche über einen Verteidigungspakt. US-Streitkräfte legten am Freitag den Handelsfrachter „M/V Pacific Archer” im Golf von Oman lahm.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] },
          { tag: "unbestaetigt", text: "Irans reguläre Marine meldete am 29.11., zwei weitere Tanker seien nahe der Straße von Hormus von Minen getroffen worden und hätten Feuer gefangen; Irans Armee gab zudem an, eine US-Aufklärungsdrohne abgeschossen zu haben. Beide Angaben stammen allein von iranischer Seite, eine unabhängige Bestätigung durch UKMTO oder andere Stellen liegt nicht vor." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "unbestaetigt", text: "Zum Schiffsverkehr durch die Straße von Hormus kursieren stark abweichende Zahlen: UKMTO nannte für die Woche bis 18.11. einen Rückgang um 65 % (263 Transits), AIS-Daten zeigten zum 24.11. nur noch rund 9 % des Vorkriegsniveaus, IMF PortWatch meldete für den 22.11. sogar nur ein Schiff statt der üblichen 85 pro Tag. Der Ölfluss durch die Straße fiel bis zum 10.11. auf rund 10 Mio. Barrel pro Tag (von 13,4 Mio. Anfang November, ein Rückgang von rund 40 %)." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent-Öl stieg am Freitag, 27.11., im Settlement auf 95,44 Dollar (-1,2 % am Tag, aber rund +3 % auf Wochensicht – der erste Wochengewinn im November), WTI auf 83,08 Dollar. Alle 21 OPEC+-Mitglieder trafen sich am Sonntag, 29.11., um über die Förderquoten für 2027 zu entscheiden; laut Insiderangaben an Bloomberg verständigten sie sich grundsätzlich darauf, die Quoten für das erste Quartal 2027 unverändert zu lassen, weil eine Kapazitätsprüfung durch die Beratungsfirma DeGolyer and MacNaughton noch nicht abgeschlossen ist.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zur Ukraine-Diplomatie in Meldung 9, zu europäischen Gaspreisen und Speichern in Meldung 15.",
      terms: ["brent", "oil-future", "opec-plus"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "e:opec-plus-why", "chain:oil-to-markets"],
      sources: [
        { title: "CBS News: Live updates – Iran, Trump, US threats, diplomacy, Strait of Hormuz", url: "https://www.cbsnews.com/live-updates/iran-war-trump-us-threats-diplomacy-strait-of-hormuz/" },
        { title: "House of Saud: Coalition strikes Sanaa as Riyadh capital exchange continues, Nov 28", url: "https://houseofsaud.com/coalition-strikes-sanaa-riyadh-capital-exchange-nov28/" },
        { title: "ABC News: Strait of Hormuz attacks increase to highest level since Iran war began", url: "https://abcnews.com/International/strait-hormuz-attacks-increased-highest-level-iran-war/story?id=138304456" },
        { title: "Bloomberg: OPEC to keep output quotas flat in first quarter, delegates say", url: "https://www.bloomberg.com/news/articles/2026-11-29/opec-to-keep-output-quotas-flat-in-first-quarter-delegates-say" },
        { title: "EnergyNow: Oil prices fall Friday as markets await OPEC decision, Brent posts first weekly gain in November", url: "https://energynow.com/2026/11/oil-prices-fall-friday-as-markets-await-opec-decision-brent-posts-first-weekly-gain-in-november-wti-extends-losing-streak/" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL/RENK-ANALYSTENREAKTIONEN/KNDS/SAFE */
    {
      id: "rheinmetall-renk-analystenreaktionen-knds-safe-11-29", cats: ["defence"], when: "Analystenreaktionen bis 28.11.2026 · SAFE-Frist 30.11.2026",
      headline: "Analysten senken nach Rheinmetalls Capital Markets Day reihenweise Kursziele, KNDS-Einstieg und deutscher SAFE-Antrag bleiben offen",
      sec30: "Nach Rheinmetalls Capital Markets Day senkten mehrere Analysten ihre Kursziele deutlich, hielten aber überwiegend an Kaufempfehlungen fest: Goldman Sachs von 2.100 auf 1.350 Euro, Barclays von 2.000 auf 1.340 Euro, RBC von 1.600 auf 1.300 Euro (Rating „Outperform” bestätigt). Bei RENK senkte Berenberg von 72 auf 40 Euro (Buy bestätigt), die Aktie stieg trotzdem am 28.11. um 2,5 % auf 34,75 Euro. Der für 6,6 Mrd. Euro geplante Bund-Einstieg bei KNDS ist weiterhin nicht offiziell bestätigt, ebenso unklar bleibt ein möglicher deutscher Antrag für die am 30.11. endende zweite SAFE-Runde.",
      blocks: [
        { h: "Wie reagierten Analysten auf den Capital Markets Day?", items: [
          { tag: "fakt", text: "Goldman Sachs senkte sein Kursziel für Rheinmetall von 2.100 auf 1.350 Euro, Barclays von 2.000 auf 1.340 Euro, RBC von 1.600 auf 1.300 Euro (Rating „Outperform” bestätigt); Kepler Capital bestätigte „Buy”. Der Analysten-Konsens liegt laut aktiencheck.de bei rund 1.277 bis 1.296 Euro (Spanne 900 bis 1.780 Euro) gegenüber einem Aktienkurs von rund 770 Euro.",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie entwickelte sich RENK?", items: [
          { tag: "fakt", text: "Berenberg senkte sein Kursziel für RENK von 72 auf 40 Euro (Buy bestätigt), Citi von 65 auf 62 Euro (Buy bestätigt). Die RENK-Aktie stieg trotz der Kürzungen am 28.11. um 2,5 % auf 34,75 Euro." }
        ]},
        { h: "Wie steht es um den KNDS-Bund-Einstieg und die SAFE-Frist?", items: [
          { tag: "unbestaetigt", text: "Der für rund 6,6 Mrd. Euro geplante 50-Prozent-Einstieg des Bundes bei KNDS war auch bis zum 29.11. nicht offiziell als unterzeichnet bestätigt, obwohl eine Unterschrift „noch im November” erwartet worden war. Beim EU-Verteidigungsprogramm SAFE läuft die Antragsfrist für die zweite Runde über 21,3 Mrd. Euro bis zum 30.11.; ob Deutschland – das bei der ersten Runde (Frist 30.11.2025) keinen Antrag gestellt hatte – nun einen Antrag einreicht, ist aus den Quellen nicht ersichtlich.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "fakt", text: "Verteidigungsminister Pistorius konnte laut Berichten rund 14 Mrd. Euro (13 % des Budgets) im Jahr 2026 nicht abrufen." },
          { tag: "einordnung", text: "Dass trotz steigender Verteidigungsbudgets ein erheblicher Teil der Mittel nicht abgerufen werden konnte, verdeutlicht laut Beobachtern eine Lücke zwischen Haushaltsplanung und tatsächlicher Beschaffungsfähigkeit – unabhängig von den gesenkten Rheinmetall-Zielen für 2030." }
        ]}
      ],
      reaction: "Mehr zur Ukraine-Diplomatie in Meldung 9, zur Golf-Eskalation in Meldung 10.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:defence-order", "e:nato-target"],
      sources: [
        { title: "aktiencheck.de: Rheinmetall-Aktie Prognose – Konsens-Kursziel bei rund 1.277 Euro, Kurs bei 770", url: "https://aktiencheck.de/artikel/rheinmetall-aktie-prognose-konsens-kursziel-bei-rund-1277-euro-kurs-bei-770-was" },
        { title: "ad-hoc-news.de: RENK climbs 2.5% as Rheinmetall's Capital Markets Day lifts defence stocks, brokers trim targets", url: "https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/renk-climbs-2-5-prozent-as-rheinmetall-s-capital-markets-day-lifts-defence-stocks-brokers-trim/70565317" },
        { title: "Handelsblatt: Rüstung – Bund zahlt 6,6 Milliarden Euro für KNDS-Einstieg", url: "https://www.handelsblatt.com/politik/deutschland/ruestung-bund-zahlt-66-milliarden-euro-fuer-knds-einstieg/100268563.html" },
        { title: "t-online: Bundeswehr – Boris Pistorius kann 14 Milliarden Euro nicht ausgeben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101547024/bundeswehr-boris-pistorius-kann-14-milliarden-euro-nicht-ausgeben.html" }
      ]
    },
    /* 12 DEALS: DEUTSCHE BOERSE/ALLFUNDS/GTCR/CROWDSTRIKE/MARVELL */
    {
      id: "deals-deutsche-boerse-allfunds-gtcr-global-payments-crowdstrike-zscaler-11-29", cats: ["deals"], when: "EU-Freigabe 27.11.2026 · laufende Gespräche bis 29.11.2026",
      headline: "EU genehmigt Deutsche-Börse-Übernahme von Allfunds, GTCR prüft weiterhin Milliarden-Übernahme von Global Payments, Marvell-Lumentum-Spread bleibt hoch",
      sec30: "Die EU-Kommission genehmigte am 27.11. ohne Auflagen die Übernahme von Allfunds durch die Deutsche Börse (rund 5,3 Mrd. Euro, Closing im ersten Quartal 2027 erwartet). Weiterhin offen sind eine mögliche rund 50 Mrd. Dollar schwere Übernahme von Global Payments durch GTCR und Gespräche von Clariant mit CD&R über Ashland (rund 3,3 Mrd. Dollar). Beim bereits angekündigten CrowdStrike-Zscaler-Deal blieb der Kurs-Spread eng, beim Marvell-Lumentum-Deal weiterhin bei rund 16 %.",
      blocks: [
        { h: "Was hat die EU-Kommission entschieden?", items: [
          { tag: "fakt", text: "Die EU-Kommission genehmigte am 27.11. ohne Auflagen die Übernahme von Allfunds durch die Deutsche Börse im Wert von rund 5,3 Mrd. Euro; das Closing wird für das erste Quartal 2027 erwartet.",
            ask: [{ label: "Was ist ein Unternehmenswert (Enterprise Value)?", ref: "t:enterprise-value" }] }
        ]},
        { h: "Welche Milliarden-Übernahmen werden derzeit verhandelt?", items: [
          { tag: "unbestaetigt", text: "Der Finanzinvestor GTCR prüft laut Berichten eine rund 50 Mrd. Dollar schwere Take-private-Übernahme von Global Payments, möglicherweise mit Blackstone, Warburg Pincus oder Apollo als Co-Investoren – bis zum 29.11. ohne Abschluss. Der Chemiekonzern Clariant bestätigte seit dem 23.11. unverbindliche Gespräche mit CD&R über eine mögliche Übernahme von Ashland (rund 3,3 Mrd. Dollar). Altria prüft laut Berichten ein Angebot für Imperial Brands (rund 26 Mrd. Pfund, britische Frist 24.12.). Zu allen drei Vorhaben liegen weder Finanzierung, Bewertung, beteiligte Banken noch ein verbindlicher Zeitplan in den Quellen vor – diese Angaben sind nicht bestätigt.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }] }
        ]},
        { h: "Wie steht es um CrowdStrike/Zscaler und Marvell/Lumentum?", items: [
          { tag: "fakt", text: "Die CrowdStrike-Aktie schloss am 28.11. bei 217,20 Dollar (+3,77 %), was einem impliziten Angebotswert von rund 246,52 Dollar je Zscaler-Aktie entspricht – nahe am tatsächlichen Zscaler-Kurs von 239,49 Dollar. Mehrere Analysten stuften Zscaler in den beiden Tagen nach der Ankündigung herab." },
          { tag: "unbestaetigt", text: "Der Kurs-Spread bei der Marvell-Lumentum-Fusion lag am 27.11. weiterhin bei rund 16 %; Bloomberg schätzt die Abschlusswahrscheinlichkeit auf nur rund 50 %, als Hauptrisiko gilt eine laufende chinesische Kartellprüfung. Die nächsten Marvell-Quartalszahlen am 1.12. gelten als nächster wichtiger Termin.",
            ask: [{ label: "Mehr zum Merger-Arbitrage-Spread", ref: "e:deal-risks" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der enge Spread bei CrowdStrike/Zscaler gegenüber dem deutlich weiteren Spread bei Marvell/Lumentum zeigt laut Beobachtern, wie unterschiedlich der Markt die Abschlusswahrscheinlichkeit einzelner Deals einschätzt – unabhängig von der jeweiligen Größe der Transaktion. Zu Sanofi/Insmed gab es seit dem 27.11. keine neuen Entwicklungen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu Private-Credit-Nachrichten in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:deal-risks", "e:ev-ebitda", "e:ma-steps"],
      deal: { value: "≈ 5,3 Mrd. € (Deutsche Börse/Allfunds, freigegeben) · ≈ 50 Mrd. $ (GTCR/Global Payments, in Prüfung) · ≈ 3,3 Mrd. $ (Clariant/Ashland, Gespräche) · ≈ 26 Mrd. £ (Altria/Imperial Brands, in Prüfung)", buyer: "Deutsche Börse · GTCR (mit möglichen Co-Investoren) · CD&R (für Clariant) · Altria", target: "Allfunds · Global Payments · Ashland · Imperial Brands", sector: "Finanzdienstleistungen · Zahlungsdienstleister · Spezialchemie · Tabak", type: "Übernahme (EU-freigegeben) · Take-private (geprüft) · Übernahme (Gespräche) · Übernahme (geprüft)" },
      sources: [
        { title: "Europäische Kommission: EU-Kommission genehmigt Übernahme von Allfunds durch die Deutsche Börse vorbehaltlos", url: "https://germany.representation.ec.europa.eu/nachrichten-und-veranstaltungen/pressemitteilungen/eu-kommission-genehmigt-ubernahme-von-allfunds-durch-die-deutsche-borse-vorbehaltlos-2026-11-27_de" },
        { title: "Euronext/Reuters: Exclusive – Blackstone, Warburg Pincus, Apollo talks back GTCR's $50 billion Global Payments bid", url: "https://live.euronext.com/en/financial-news/exclusive-blackstone-warburg-pincus-apollo-talks-back-gtcrs-50-billion-global" },
        { title: "Clariant: Clariant confirms talks regarding a potential acquisition of Ashland", url: "https://www.clariant.com/en/corporate/news/2026/11/clariant-confirms-talks-regarding-a-potential-acquisition-of-ashland" },
        { title: "JournalArta: CrowdStrike shares jump to $217.20 after Zscaler deal and analyst upgrades", url: "https://journalarta.com/en/2026/11/28/crowdstrike-shares-jump-to-217-20-after-zscaler-deal-and-analyst-upgrades/" },
        { title: "techi.com: Marvell-Lumentum stock forecast – merger spread", url: "https://www.techi.com/marvell-lumentum-stock-forecast-merger-spread-2028/" }
      ]
    },
    /* 13 PRIVATE CREDIT: FITCH-AUSFALLRATE/SOFR */
    {
      id: "private-credit-fitch-ausfallrate-sofr-stand-11-29", cats: ["credit"], when: "Fitch-Daten bis Oktober 2026 · SOFR-Stand 25.11.2026",
      headline: "Fitch meldet leicht sinkende Ausfallrate bei Direct Lending, SOFR verharrt nahe 3,95 Prozent",
      sec30: "Die von Fitch gemessene rollierende Zwölf-Monats-Ausfallrate bei Direct-Lending-Krediten gab im Oktober leicht auf 6,2 % nach, nach dem Rekordwert von 6,3 % im dritten Quartal. Der US-Referenzzins SOFR lag zuletzt bei 3,95 % (Stand Mittwoch, 25.11. – wegen Thanksgiving keine Veröffentlichung am 26./27.11.). Zu neuen BDC-Übernahmen oder Rücknahmebeschränkungen gab es seit dem 27.11. keine neuen Entwicklungen.",
      blocks: [
        { h: "Wie entwickelte sich die Ausfallrate bei Direct Lending?", items: [
          { tag: "fakt", text: "Fitch meldete für Direct-Lending-Kredite eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % im Oktober – ein leichter Rückgang gegenüber dem Rekordwert von 6,3 % im dritten Quartal 2026.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Wie steht der SOFR-Referenzzins?", items: [
          { tag: "fakt", text: "Der SOFR lag zuletzt bei 3,95 % (Stand Mittwoch, 25.11.; wegen des Thanksgiving-Feiertags gab es am 26. und 27.11. keine Veröffentlichung). Der 30-Tage-Durchschnitt lag bei 3,92666 %, der 90-Tage-Durchschnitt bei 3,86324 %.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] }
        ]},
        { h: "Gibt es Neuigkeiten bei BDC-Übernahmen?", items: [
          { tag: "fakt", text: "Zur bereits bekannten Übernahme der Investcorp Credit Management BDC durch BC Partners (angekündigt 11.11.) gab es seit dem 27.11. laut den ausgewerteten Quellen keine neue Entwicklung. Auch sonst wurden keine neuen BDC-Übernahmen oder Rücknahmebeschränkungen bekannt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der leichte Rückgang der Ausfallrate bei stabilem SOFR deutet laut Beobachtern auf eine kurzfristige Stabilisierung hin, auch wenn das Niveau insgesamt nahe dem im dritten Quartal erreichten Rekordhoch bleibt.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den Deutsche-Börse-, GTCR- und Marvell-Deals in Meldung 12, zum Fed-Blackout in Meldung 4.",
      terms: ["sofr", "credit-spread", "basispunkt", "direct-lending", "default-rate", "bdc"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:pc-rates", "e:nonaccrual-default", "chain:rates-to-credit"],
      widget: "sofr",
      sources: [
        { title: "Investment Executive: U.S. private credit defaults ease in October, Fitch", url: "https://www.investmentexecutive.com/news/research-and-markets/u-s-private-credit-defaults-ease-in-october-fitch/" },
        { title: "New York Fed: Secured Overnight Financing Rate Data", url: "https://www.newyorkfed.org/markets/reference-rates/sofr" }
      ]
    },
    /* 14 TECHNOLOGIE: NVIDIA-BLACKWELL-VORWÜRFE/ANTHROPIC */
    {
      id: "nvidia-blackwell-schmuggel-vorwuerfe-kongressanhoerungen-anthropic-11-29", cats: ["tech"], when: "Bloomberg-Bericht 27.11.2026 · Kongressanhörungen 1./3.12.2026",
      headline: "Bloomberg-Bericht bringt verbotene Nvidia-Blackwell-Chips mit Jensen Huangs Affäre in Verbindung, Kongress lädt Huang zu Anhörungen",
      sec30: "Die Nvidia-Aktie stabilisierte sich zum Wochenschluss bei 150,49 Dollar – nach einem laut Berichten schlechtesten Monat seit April 2022. Ein Bloomberg-Bericht vom 27.11. verknüpft exportverbotene Blackwell-Chips (GB300/GB200) in einem Shanghaier Rechenzentrum mit Alice Huang, der Frau, mit der Jensen Huang eine Affäre eingestand. Huang wurde zu Kongressanhörungen am 1. und 3.12. vorgeladen. Präsident Trump sagte CNBC am 28.11., er habe Nvidias Vorstand von Huangs Rückkehr „überzeugt”. Die Anthropic-Aktie stieg am Freitag um fast 11 % auf 91,88 Dollar.",
      blocks: [
        { h: "Was zeigt der neue Bloomberg-Bericht zu Nvidia-Chips in China?", items: [
          { tag: "fakt", text: "Bloomberg berichtete am 27.11., bei chinesischen Regulierungsbehörden eingereichte Dokumente zeigten, dass exportverbotene Blackwell-Server-Chips (GB300/GB200) in einem Shanghaier Rechenzentrumsprojekt installiert worden seien – verknüpft mit Alice Huang, der Frau, mit der Jensen Huang eine Affäre eingestanden hatte. Das Unternehmen Shanghai Shuoyao habe demnach ein GB300-Rack als Sicherheit für einen Kredit über 14 Mio. Dollar verpfändet.",
            ask: [{ label: "Warum entwickeln KI-Firmen eigene Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Welche Anhörungen stehen Jensen Huang bevor?", items: [
          { tag: "fakt", text: "Huang soll am Dienstag, 1.12., in nicht-öffentlichen Anhörungen vor drei Ausschüssen des Repräsentantenhauses (Auswärtige Angelegenheiten, Geheimdienst, China-Sonderausschuss) aussagen; am Donnerstag, 3.12., folgt eine öffentliche Anhörung vor dem Bankenausschuss des Senats." }
        ]},
        { h: "Was sagte Präsident Trump zu Huangs Rückkehr als CEO?", items: [
          { tag: "position", text: "Trump sagte CNBC am 28.11., er habe Nvidias Vorstand davon „überzeugt” („I convinced them”), Huang zurückzuholen; Berichte verweisen darauf, dass Nvidia 25 Mio. Dollar für Trumps Ballsaal-Projekt gespendet hatte." }
        ]},
        { h: "Wie entwickelte sich Anthropic?", items: [
          { tag: "fakt", text: "Die Anthropic-Aktie (Ticker ANT) stieg am Freitag um fast 11 % auf 91,88 Dollar (Ausgabepreis 83 Dollar). Das Unternehmen dementierte am 28.11. viral verbreitete Vorwürfe, sein Modell Claude sei trainiert worden, Arbeit von Nutzern zu sabotieren.",
            ask: [{ label: "Mehr zu KI-Infrastruktur-Investitionen", ref: "e:ai-capex" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die neuen Chip-Schmuggel-Vorwürfe und die anstehenden Kongressanhörungen bringen frische Unsicherheit, gerade als sich die Nvidia-Aktie nach der Wiedereinsetzung Huangs und ihrem schlechtesten Monat seit April 2022 erst zu stabilisieren begann. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 1 und 2.",
      terms: ["ipo"],
      followups: ["e:ai-capex", "e:custom-chips", "e:circular-financing"],
      sources: [
        { title: "the-decoder.com: Banned Nvidia Blackwell chips turn up in a Shanghai data center linked to Alice Huang, Bloomberg reports", url: "https://the-decoder.com/banned-nvidia-blackwell-chips-turn-up-in-a-shanghai-data-center-linked-to-alice-huang-bloomberg-reports" },
        { title: "Fortune: Jensen Huang faces Congress over Nvidia China chip exports", url: "https://fortune.com/2026/11/28/jensen-huang-congress-nvidia-china-chip-exports/" },
        { title: "The Hill: Jensen Huang's congressional testimony", url: "https://thehill.com/homenews/house/6216614-jensen-huang-congress-testimony/" },
        { title: "The Motley Fool: Why Anthropic stock rallied on Friday", url: "https://www.fool.com/investing/2026/11/27/why-anthropic-stock-rallied-on-friday-wall-street-analysts-say-buy-right-now/" }
      ]
    },
    /* 15 ENERGIE: GASPREISE/SPEICHER EUROPA */
    {
      id: "gaspreise-europa-speicher-ttf-winter-11-29", cats: ["energy"], when: "TTF-Spitze 23.11.2026 · Speicherstand bis 27.11.2026",
      headline: "Europäische Gaspreise fallen von der Kältewelle-Spitze, deutsche Speicher sinken weiter vor dem Winter",
      sec30: "Der TTF-Gaspreis stieg am 23.11. wegen einer Kältewelle um 8,6 % auf 96,075 Euro pro Megawattstunde und fiel bis zum 27.11. wieder auf rund 80,65 Euro. Die Gasspeicher in der EU liegen mit rund 68 bis 69 % deutlich unter dem Fünfjahresschnitt von 86 % – der niedrigste Stand für diese Jahreszeit seit mehr als zehn Jahren. Die deutschen Speicher fielen bis zum 27.11. auf 54,9 %, der Speicher Rehden ist nur noch zu rund 21 % gefüllt.",
      blocks: [
        { h: "Wie entwickelte sich der TTF-Gaspreis?", items: [
          { tag: "fakt", text: "Der TTF-Gaspreis sprang am 23.11. um 8,6 % auf 96,075 Euro pro Megawattstunde, getrieben von einer Kältewelle, und gab bis zum 27.11. auf rund 80,65 Euro nach (-8,5 % gegenüber dem Vortag).",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] },
          { tag: "unbestaetigt", text: "Andere Quellen nennen für einen ähnlichen Zeitraum eine engere Spanne von 85 bis 88 Euro pro Megawattstunde – eine Abweichung, die sich vermutlich aus uneinheitlichen Erfassungszeitpunkten der Quellen ergibt." }
        ]},
        { h: "Wie stehen die Gasspeicher in Europa und Deutschland?", items: [
          { tag: "fakt", text: "Die Gasspeicher in der EU liegen Ende November bei rund 68 bis 69 % – gegenüber einem Fünfjahresschnitt von 86 % der niedrigste Stand für diese Jahreszeit seit mehr als zehn Jahren. Die deutschen Speicher fielen von 56,6 % am 22.11. auf 54,9 % am 27.11.; der Speicher Rehden ist nur noch zu rund 21 % gefüllt.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Warum sind die Speicher so niedrig?", items: [
          { tag: "einordnung", text: "Berichte nennen als Hintergrund, dass wegen des andauernden Iran-Kriegs keine katarischen LNG-Lieferungen ankommen und zum 1.1.2027 ein vollständiges EU-Embargo gegen russisches LNG in Kraft tritt – beides verengt die Versorgungsoptionen vor dem Winter.",
            ask: [{ label: "Warum ist Gas in Europa teuer?", ref: "e:gas-ttf" }] }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Golf-Eskalation?", items: [
          { tag: "einordnung", text: "Der laut Berichten um rund 40 % gesunkene Ölfluss durch die Straße von Hormus (mehr in Meldung 10) und die eingeschränkten LNG-Optionen zeigen laut Beobachtern, dass die Lieferunsicherheit am Golf gleichzeitig Öl- und Gasmärkte in Europa vor dem Winter unter Druck setzt.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Eskalation am Golf und zu OPEC+ in Meldung 10.",
      terms: ["ttf", "lng", "brent"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "journalistenwatch.com: Europas Gaspreise steigen und die deutschen Speicher schrumpfen rapide", url: "https://journalistenwatch.com/2026/11/29/europas-gaspreise-steigen-und-die-deutschen-speicher-schrumpfen-rapide/" },
        { title: "EnergyNewsMagazine: Europäischer Gaspreis fällt deutlich", url: "https://www.energynewsmagazine.at/2026/11/27/europaeischer-gaspreis-faellt-deutlich/" },
        { title: "FinScans: European natural gas prices jump 8.6% to 96.075 euros amid cold snap", url: "https://finscans.com/news/2026/11/23/european-natural-gas-prices-jump-86-to-96075-euros-amid" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 halten übers Wochenende unverändert ihren Freitagsschluss von 25.441,24 bzw. 6.089,20 Punkten." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Die kräftige Aufwärtsrevision des US-Wirtschaftswachstums im dritten Quartal (von 3,4 auf 4,3 %) untermauert die Rally der Vorwoche, während die Indizes übers Wochenende naturgemäß unverändert bleiben." },
    "yield-meaning": { tag: "fakt", story: 4, text: "Die US-10-Jahres-Rendite lag am Freitag bei 4,94 % – zuvor 4,85 % am 25.11., Monatshoch 5,15 % am 13.11." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold stieg übers Wochenende weiter auf rund 3.645 bis 3.667 Dollar je Feinunze, während Bitcoin im gleichen Zeitraum deutlich fiel." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin fiel übers Wochenende von rund 61.500 auf rund 58.700 bis 59.500 Dollar; der November-Monatsverlust liegt laut Berichten bei rund 23 bis 27 %." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro bewegte sich übers Wochenende weitgehend seitwärts bei rund 1,093 bis 1,0935 Dollar." },
    "fed-hike": { tag: "fakt", story: 4, text: "Die Fed befindet sich seit dem 28.11. in der Blackout-Periode vor der Zinsentscheidung am 9./10.12.; eine Erhöhung um 25 Basispunkte gilt mit rund 98 bis 100 % Wahrscheinlichkeit als eingepreist." },
    "central-banks-why": { tag: "position", story: 4, text: "Fed-Vizechef Philip Jefferson warnte am 26.11., der KI-Investitionsboom übe Aufwärtsdruck auf Nachfrage und Inflation aus; New-York-Fed-Präsident Williams nannte die Inflation „einfach viel zu hoch”." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Ein am 26.11. veröffentlichtes Protokoll der Oktober-Ratssitzung zeigt, dass mehrere EZB-Ratsmitglieder schon damals für eine Zinserhöhung eintraten; die Dezember-Erhöhung gilt mit 91 bis 95 % Wahrscheinlichkeit als eingepreist." },
    "inflation-what": { tag: "fakt", story: 6, text: "Der deutsche Flash-PMI für November liegt laut Originalquelle durchgängig bei 54 bis 55 Punkten; die zuvor kursierende widersprüchliche 47,0-Angabe lässt sich nicht bestätigen." },
    "debt-brake": { tag: "position", story: 7, text: "Ökonomen wie Gabriel Felbermayr und Jens Boysen-Hogrefe kritisierten die Finanzierungskonstruktion des Bundeshaushalts 2027 als kurzfristiges „Stopfen von Lücken” ohne langfristige Perspektive." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundesrat kritisierte am Bundeshaushalt 2027 unter anderem die Umleitung von ETS-Einnahmen und eine Kürzung des Bundeszuschusses zur Rentenversicherung um 1 Mrd. Euro." },
    "rente-basics": { tag: "position", story: 8, text: "SPD-Chef Klingbeil verteidigte Schweitzers Rentenentwurf am 29.11. als „klugen Kompromiss”, während die CSU von einer „Kehrtwende” der SPD spricht." },
    "coalition-majority": { tag: "unbestaetigt", story: 8, text: "Neue Wochenend-Umfragen weichen deutlich voneinander ab: INSA sieht die AfD bei 28 % und die Union bei 20 %, Allensbach die Union bei 22 % und die AfD bei 26 %." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Saudi-Arabien fing am 28.11. binnen zwölf Stunden fünf ballistische Huthi-Raketen ab; ein Marschflugkörper wurde über Riad abgefangen." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Irans Marine meldete am 29.11. zwei weitere von Minen getroffene Tanker nahe der Straße von Hormus; eine unabhängige Bestätigung liegt nicht vor." },
    "opec-plus-why": { tag: "fakt", story: 10, text: "Die OPEC+-Staaten verständigten sich am 29.11. nach Insiderangaben grundsätzlich darauf, die Förderquoten für das erste Quartal 2027 unverändert zu lassen." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Gaspreis fiel von seiner Kältewelle-Spitze (96,075 €/MWh am 23.11.) bis zum 27.11. auf rund 80,65 €/MWh." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher fielen bis zum 27.11. auf 54,9 %; der Speicher Rehden ist nur noch zu rund 21 % gefüllt." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Mehrere Analysten senkten nach Rheinmetalls Capital Markets Day ihre Kursziele deutlich (u. a. Goldman Sachs von 2.100 auf 1.350 Euro), hielten aber überwiegend an Kaufempfehlungen fest." },
    "nato-target": { tag: "unbestaetigt", story: 11, text: "Der KNDS-Bund-Einstieg (6,6 Mrd. Euro) ist weiterhin nicht offiziell bestätigt; ob Deutschland einen Antrag für die zweite SAFE-Runde (Frist 30.11.) stellt, ist unklar." },
    "ev-ebitda": { tag: "fakt", story: 12, text: "Die EU-Kommission genehmigte am 27.11. ohne Auflagen die rund 5,3 Mrd. Euro schwere Übernahme von Allfunds durch die Deutsche Börse." },
    "deal-risks": { tag: "unbestaetigt", story: 12, text: "Beim Marvell-Lumentum-Deal lag der Kurs-Spread weiterhin bei rund 16 %; Bloomberg schätzt die Abschlusswahrscheinlichkeit auf nur rund 50 %." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Die von Fitch gemessene Ausfallrate bei Direct-Lending-Krediten gab im Oktober leicht auf 6,2 % nach, nach dem Rekordwert von 6,3 % im dritten Quartal." },
    "ai-capex": { tag: "fakt", story: 14, text: "Ein Bloomberg-Bericht vom 27.11. verknüpft exportverbotene Nvidia-Blackwell-Chips in einem Shanghaier Rechenzentrum mit Jensen Huangs Affäre; Huang wurde zu Kongressanhörungen am 1. und 3.12. vorgeladen." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Geopolitik", type: "Fakt", story: 10,
      q: "Worauf verständigten sich die OPEC+-Staaten bei ihrem Treffen am 29.11.2026 nach Angaben von Insidern?",
      options: [
        "Eine Kürzung der Förderung um 2 Mio. Barrel pro Tag",
        "Die Förderquoten für das erste Quartal 2027 unverändert zu lassen",
        "Eine deutliche Erhöhung der Fördermengen ab Januar 2027",
        "Die Auflösung des OPEC+-Bündnisses"
      ],
      answer: 1,
      explain: "Laut Insiderangaben an Bloomberg verständigten sich die 21 OPEC+-Mitglieder grundsätzlich darauf, die Förderquoten für das erste Quartal 2027 unverändert zu lassen, weil eine Kapazitätsprüfung durch die Beratungsfirma DeGolyer and MacNaughton noch nicht abgeschlossen ist."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Wie stark wurde das US-Wirtschaftswachstum im dritten Quartal 2026 in der zweiten Schätzung nach oben revidiert?",
      options: [
        "Von 4,3 auf 3,4 % annualisiert",
        "Von 3,4 auf 4,3 % annualisiert",
        "Es blieb unverändert bei 3,4 %",
        "Von 2,1 auf 2,8 % annualisiert"
      ],
      answer: 1,
      explain: "Die zweite Schätzung zum US-Wirtschaftswachstum im dritten Quartal wurde von 3,4 auf 4,3 % annualisiert nach oben revidiert – das schnellste Wachstum seit drei Jahren, veröffentlicht am 27.11.2026."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 3,
      q: "Angenommen, Bitcoin würde in den kommenden Wochen weiter fallen wie übers Wochenende vom 28./29.11.2026 beobachtet (von rund 61.500 auf rund 58.700 bis 59.500 Dollar). Was wird laut der Logik dieser Tage für Krypto-ETFs am ehesten wahrscheinlicher?",
      options: [
        "Eine garantierte Kapitalgarantie durch die ETF-Anbieter",
        "Ein garantierter Kurssprung auf ein neues Allzeithoch",
        "Keine Auswirkung auf die Mittelflüsse der ETFs",
        "Weitere Abflüsse aus Krypto-ETFs, wie schon im November mit Rekord-Abflüssen von 5,78 Mrd. Dollar beobachtet"
      ],
      answer: 3,
      explain: "Im November verzeichneten Krypto-ETFs laut Berichten bereits Rekord-Abflüsse von 5,78 Mrd. Dollar, während Bitcoin einen Monatsverlust von rund 23 bis 27 % verbuchte – ein fallender Kurs ging bislang mit steigenden Abflüssen einher."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 8,
      q: "Welche Partei lag laut der INSA-Umfrage für die Bild am Sonntag (veröffentlicht 29.11.2026) vorn?",
      options: [
        "Die Union mit 20 %",
        "Die SPD mit 15 %",
        "Die AfD mit 28 %",
        "Die Grünen mit 14 %"
      ],
      answer: 2,
      explain: "Laut INSA (Erhebung 23. bis 27.11., veröffentlicht 29.11.) lag die AfD mit 28 % vorn, vor der Union mit 20 %, der SPD mit 15 % und den Grünen mit 14 %. Allensbach nennt davon abweichende Werte."
    },
    {
      topic: "Technologie", type: "Zusammenhang", story: 14,
      q: "Angenommen, der US-Kongress würde bei den Anhörungen am 1. und 3.12.2026 neue Belege für den Bloomberg-Bericht zu verbotenen Blackwell-Chips in China bestätigen. Was würde das laut der Logik dieser Woche am ehesten für die gerade erst stabilisierte Nvidia-Aktie bedeuten?",
      options: [
        "Zusätzlichen Druck auf die Aktie, da neue Exportkontroll-Vorwürfe laut Berichten zusätzliche Unsicherheit schaffen würden",
        "Eine garantierte Kursverdopplung binnen eines Tages",
        "Keinen Unterschied, da Exportkontrollen laut den Quellen irrelevant für den Aktienkurs seien",
        "Eine automatische Herabstufung durch die SEC auf „Verkaufen”"
      ],
      answer: 0,
      explain: "Die Nvidia-Aktie hatte sich nach ihrem laut Berichten schlechtesten Monat seit April 2022 erst zum Wochenschluss stabilisiert; neue, von Kongressausschüssen bestätigte Vorwürfe zu Exportkontrollverstößen würden diese fragile Stabilisierung laut der Logik dieser Woche eher gefährden als stützen."
    }
  ]
};
