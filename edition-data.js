// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-01",
  dateLabel: "Dienstag, 1. Dezember 2026",
  updatedLabel: "Recherchestand 01.12.2026",
  marketNote: "Diese Ausgabe entsteht am Dienstag, 1.12.2026, nach Handelsschluss in Europa und den USA. DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite und Dow Jones zeigen daher die Schlussstände vom Dienstag. Bei EUR/USD, Gold und Bitcoin weichen die für den heutigen Tag verfügbaren Quellen ungewöhnlich stark voneinander ab – vermutlich wegen unterschiedlicher Erfassungszeitpunkte und Börsenplätze; dies ist unten jeweils als unbestätigt gekennzeichnet. Der Brent-Preis wird als Tagesabschluss (Settlement) angegeben, weil er im Tagesverlauf wegen der Zwischenfälle in der Straße von Hormus stark schwankte (Angaben zwischenzeitlich zwischen rund 91,50 und 94,79 Dollar). Bitcoin handelt durchgehend (24/7); der hier angegebene Wert ist ein unbestätigter Bereich vom Dienstagnachmittag.",

  top: [
    { text: "DAX (25.558,80 Pkt., +0,73 %) und Euro Stoxx 50 (6.137,36 Pkt., +0,48 %) schlossen am Dienstag fester, nachdem Eurostat eine überraschend niedrigere Inflationsrate für den Euroraum von 3,7 % (Oktober: 4,0 %) gemeldet hatte.", ref: "s:1" },
    { text: "Nvidia-Chef Jensen Huang sagte in einer nicht-öffentlichen, aber protokollierten Anhörung vor zwei Ausschüssen des US-Repräsentantenhauses zu seiner früheren Beziehung zu Alice Huang und möglichem Chip-Schmuggel nach China aus; eine öffentliche Senatsanhörung folgt am 3.12.", ref: "s:14" },
    { text: "Nach weiteren Tanker-Zwischenfällen in der Straße von Hormus und Huthi-Angriffen auf Saudi-Arabien stieg Brent-Rohöl auf ein Tagesabschluss von 94,79 Dollar je Barrel (+4,8 %).", ref: "s:10" },
    { text: "Medienberichten zufolge einigte sich die Koalition in der Nacht auf einen Rentenkompromiss mit gestreckter abschlagsfreier Rente nach 45 Beitragsjahren; eine offizielle Bestätigung stand bei Redaktionsschluss noch aus.", ref: "s:7" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.558,80 Pkt.", change: "+0,73 % ggü. Montagsschluss (25.373,68 Pkt.)", dir: "up", asof: "Schlussstand Di 1.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Nach einem schwächeren Monatsende im November setzte der DAX seine Erholung am Dienstag fort." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Die überraschend niedrigere Eurozone-Inflation (3,7 % statt erwarteter 3,8–3,9 %) sowie Käufe bei Wind- und Pharmawerten stützten den Index; Siemens Energy, Bayer und Nordex gehörten zu den Tagesgewinnern (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Inflation", text: "Mehr zur Eurozone-Inflation für November in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "aktiencheck.de: DAX-Tagesbilanz – 25.558 Punkte zum Dezember-Auftakt, Windwerte und Bayer vorn", url: "https://aktiencheck.de/artikel/dax-tagesbilanz-25558-punkte-zum-dezember-auftakt-windwerte-und-bayer-vorn" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.137,36 Pkt.", change: "+0,48 % ggü. Montagsschluss (6.107,84 Pkt.)", dir: "up", asof: "Schlussstand Di 1.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Treiber", text: "Eine fortgesetzte Technologie-Erholung („Tech-Rally“) und die schwächere Eurozone-Inflation stützten den Index." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Kombination aus sinkender Inflation und einer Fortsetzung der US-Technologie-Erholung wirkte europaweit stützend."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 Closes 0.48% Higher as Tech Rally Extends", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-closes-0-48-prozent-higher-as-tech-rally-extends/70573233" }
    },
    "sp500": {
      label: "S&P 500", value: "7.404,20 Pkt.", change: "+0,81 % ggü. Montagsschluss (7.344,73 Pkt.)", dir: "up", asof: "Schlussstand Di 1.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Monat", text: "Der S&P 500 erholt sich nach dem laut Berichten schlechtesten November seit 2008 (rund -3,1 % im Monat)." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Eine Nvidia-geführte KI-Aktien-Rally sowie stärker als erwartete US-Konjunkturdaten (ISM, JOLTS) stützten die Stimmung – dritter Gewinntag in Folge."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und der Kongressanhörung in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Yahoo Finance: Stock market today – Tuesday, December 1 (Nvidia, Jensen Huang)", url: "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-december-1-dow-sp-500-nasdaq-nvidia-jensen-huang-151344304.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.800,05 Pkt.", change: "+1,31 % ggü. Montagsschluss (24.479,21 Pkt.)", dir: "up", asof: "Schlussstand Di 1.12.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Einzelwerte", text: "Nvidia, Broadcom (+5,1 %) und AMD (+7,6 %) gehörten laut Berichten zu den Treibern der KI-Aktien-Rally." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia habe seinen Kursverlust vom Rekordhoch (6.10.) auf rund -34 % eingegrenzt; die Erholung bei KI-Werten überlagerte die Unsicherheit vor Jensen Huangs Kongressauftritt."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und Anthropic in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Invezz: Nasdaq rises 1.3% as Nvidia leads AI stocks higher in December", url: "https://invezz.com/za/news/2026/12/01/nasdaq-rises-13percent-as-nvidia-leads-ai-stocks-higher-in-december/" }
    },
    "dow": {
      label: "Dow Jones", value: "50.935,33 Pkt.", change: "+0,22 % ggü. Montagsschluss (50.823,73 Pkt.)", dir: "up", asof: "Schlussstand Di 1.12.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Monat", text: "Der Dow kam im November laut Berichten mit rund -1,8 % besser durch den Monat als S&P 500 und Nasdaq." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die geringere Technologiegewichtung dämpfte den Dezember-Auftakt-Gewinn gegenüber den technologienahen Indizes."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur US-Zehnjahresrendite und den Konjunkturdaten in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "ad-hoc-news.de: Dow Jones Closes at 50,823.73 as AI Shares Rebound", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dow-jones-closes-at-50-823-73-as-ai-shares-rebound/70570463" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,086–1,089", change: "uneinheitlich (zwischen -0,25 % und +0,03 %), Tendenz etwas schwächer", dir: "down", asof: "Stand Di 1.12.26, verschiedene Zeitpunkte", story: 5, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben etwa 1,09 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Dollar-Stärke", text: "Der Dollar notierte laut Berichten nahe einem 20-Monats-Hoch, da der Markt weitere Fed-Zinserhöhungen einpreist." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund, widersprechen sich aber beim genauen Tagesverlauf:",
        items: [
          "Stärker als erwartete US-Konjunkturdaten (ISM, JOLTS) stützten den Dollar; der Geldmarkt preist für Dezember sowohl eine Fed- als auch eine EZB-Zinserhöhung ein (mehr in Meldung 5)."
        ]
      },
      important: [
        { area: "Zentralbanken", text: "Mehr zu Fed und EZB in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "FinScans: EUR/USD Hovers Near Lows as Fed Hike Bets Bolster US Dollar", url: "https://finscans.com/news/2026/11/30/eurusd-hovers-near-10881-lows-as-fed-hike-bets-bolster-us" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 5,05–5,07 %", change: "+13 bis +14 Basispunkte ggü. Montag (≈4,92–4,93 %) – erstmals seit längerem über 5 %", dir: "up", asof: "Stand Di 1.12.26, Nachmittag", story: 2, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 5 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Woche voraus", text: "Der US-Arbeitsmarktbericht am Freitag, 4.12., gilt als letzter wichtiger Datenpunkt vor der Fed-Zinsentscheidung am 9.12." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Ein stärker als erwarteter ISM-Index und deutlich mehr offene Stellen (JOLTS) als prognostiziert trieben die Rendite über die psychologisch wichtige 5-%-Marke; der rund 5-prozentige Ölpreisanstieg nährte zusätzliche Inflationssorgen."
        ]
      },
      important: [
        { area: "Woche voraus", text: "Mehr zu den US-Konjunkturdaten und der Fed in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "CNBC: 10-year Treasury yield moves back above 5%", url: "https://www.cnbc.com/2026/12/01/treasury-yields-bonds-fed.html" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,29–3,33 %", change: "+rund 5 bis 8 Basispunkte ggü. Montag (≈3,25–3,28 %), höchster Stand seit fast zwei Wochen", dir: "up", asof: "Stand Di 1.12.26, Nachmittag", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "EZB-Erwartung", text: "Alle 71 von Reuters befragten Ökonomen erwarten für die EZB-Sitzung am 17.12. eine Anhebung des Einlagensatzes von 2,50 auf 2,75 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die sinkende Eurozone-Inflation (3,7 %) änderte laut Berichten wenig an der EZB-Erwartung, da die Kernrate mit 2,4 % weiterhin über dem Zielwert liegt."
        ]
      },
      important: [
        { area: "Inflation", text: "Mehr zur Eurozone-Inflation für November in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "aktiencheck.de: Bundesanleihen – Rendite der Zehnjährigen steigt auf 3,3 Prozent", url: "https://aktiencheck.de/artikel/bundesanleihen-rendite-der-zehnjaehrigen-steigt-auf-33-prozent-wie-viel" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.605–3.668 $", change: "uneinheitlich je Quelle/Zeitpunkt", dir: "flat", asof: "Stand Di 1.12.26, stark abweichende Zeitpunkte", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.600 bis 3.670 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Spannbreite", text: "Die verfügbaren Quellen für den Dienstag weichen je nach Tageszeit und Anbieter um bis zu 60 Dollar voneinander ab." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund, widersprechen sich aber im Ausmaß:",
        items: [
          "Schwankungen des Dollar-Kurses werden als Haupttreiber genannt – je nach Quelle „Dollar eases from high“ oder „Dollar extends advance“."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Kurs in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "USA Gold: Daily Precious Metals Market Report, December 1, 2026", url: "https://www.usagold.com/daily-precious-metals-market-report-december-1-2026/" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 94,79 $ (Tagesabschluss)", change: "+4,35 $ / +4,8 % ggü. Montag", dir: "up", asof: "Settlement Di 1.12.26", story: 10, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "Monat", text: "Öl hatte im November laut Berichten den größten Monatsverlust seit März 2020 verzeichnet; der heutige Anstieg kehrt einen Teil davon um." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Irans Revolutionsgarde meldete einen weiteren, den dritten Tanker-Zwischenfall nahe der Straße von Hormus binnen einer Woche; zugleich griffen Huthi-Rebellen erneut saudische Ziele an (mehr in Meldung 10)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "US News America: Brent settles at $94.79 and WTI at $86.41 as Hormuz tanker attacks lift oil nearly 5%", url: "https://usnewsamerica.com/brent-settles-at-94-79-and-wti-at-86-41-as-hormuz-tanker-attacks-lift-oil-nearly-5/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 59.000–61.200 $", change: "uneinheitlich, Tendenz Erholung über 60.000 $", dir: "up", asof: "Stand Di 1.12.26, Nachmittag (unbestätigter Bereich)", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 59.000 und 61.200 US-Dollar, je nach Quelle und Börse. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Monat", text: "Bitcoin beendete den November laut Berichten mit rund -23 % – dem schlechtesten Monat seit Juni 2022." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nach dem neunten Tag in Folge mit Spot-Bitcoin-ETF-Mittelabflüssen erholt sich der Kurs laut Berichten durch zurückkehrende Hebel-Positionen und auflösende Put-Optionen."
        ]
      },
      important: [
        { area: "Risikoanlage", text: "Bitcoin wird von vielen Anlegern wie eine riskante Anlage behandelt.", ref: "e:bitcoin-what" }
      ],
      source: { title: "CoinDesk: Bitcoin bounces above $61,000 after worst month since 2022 as ETF outflows hit ninth day", url: "https://www.coindesk.com/markets/2026/12/01/bitcoin-bounces-above-usd61-000-after-worst-month-since-2022-as-etf-outflows-hit-ninth-day" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 DIENSTAG-SCHLUSS + EUROZONE-INFLATION */
    {
      id: "markets-dax-eurostoxx-dienstag-inflation-12-01", cats: ["markets"], when: "Schlussstand Di 1.12.2026",
      headline: "DAX und Euro Stoxx 50 schließen fester, Inflation im Euroraum fällt überraschend auf 3,7 Prozent",
      sec30: "Der DAX schloss am Dienstag bei 25.558,80 Punkten (+0,73 % ggü. dem Montagsschluss von 25.373,68 Punkten), der Euro Stoxx 50 bei 6.137,36 Punkten (+0,48 % ggü. 6.107,84). Parallel veröffentlichte Eurostat die Flash-Schätzung der Inflation im Euroraum für November: 3,7 % nach 4,0 % im Oktober – mehr dazu in Meldung 4.",
      blocks: [
        { h: "Wie entwickelten sich DAX und Euro Stoxx 50 am Dienstag?", items: [
          { tag: "fakt", text: "Der DAX schloss am Dienstag bei 25.558,80 Punkten (+0,73 % ggü. Montagsschluss 25.373,68 Punkte). Der Euro Stoxx 50 schloss bei 6.137,36 Punkten (+0,48 % ggü. 6.107,84 Punkte).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Welche Einzelwerte bewegten den DAX?", items: [
          { tag: "fakt", text: "Laut Berichten gehörten Siemens Energy (je nach Quelle +3,3 bis +3,9 %, nach einer Kurszielanhebung von Bank of America), Bayer (+3,3 %, nach einer günstigen Bewertung des Pharmageschäfts durch BofA) und Nordex (+3,3 bis +4,9 %) zu den Tagesgewinnern." }
        ]},
        { h: "Was veröffentlichte Eurostat parallel?", items: [
          { tag: "fakt", text: "Eurostat meldete die Flash-Schätzung der Inflation im Euroraum für November: 3,7 % ggü. Vorjahresmonat (Oktober: 4,0 %), unter der Markterwartung von rund 3,8 bis 3,9 %. Die Kernrate fiel von 2,6 auf 2,4 %.",
            ask: [{ label: "Mehr zur Eurozone-Inflation", ref: "s:4" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass beide Indizes zulegten, nachdem die Eurozone-Inflation stärker als erwartet gefallen war, deutet laut Beobachtern auf eine fortgesetzte Erholung nach dem schwachen November hin. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD in Meldung 3, die Eurozone-Inflation in Meldung 4.",
      terms: ["rendite", "inflation"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "aktiencheck.de: DAX-Tagesbilanz – 25.558 Punkte zum Dezember-Auftakt, Windwerte und Bayer vorn", url: "https://aktiencheck.de/artikel/dax-tagesbilanz-25558-punkte-zum-dezember-auftakt-windwerte-und-bayer-vorn" },
        { title: "ad-hoc-news.de: DAX schließt 0,73 Prozent höher – Inflation gibt Rückenwind", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-schliesst-0-73-prozent-hoeher-inflation-gibt-rueckenwind/70573246" },
        { title: "deraktionaer.de: DAX klar im Plus – Siemens Energy und Bayer ziehen an", url: "https://www.deraktionaer.de/artikel/aktien/dax-klar-im-plus-siemens-energy-und-bayer-ziehen-an-pne-und-gerresheimer-legen-zweistellig-zu-20457751.html" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 Closes 0.48% Higher as Tech Rally Extends", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-closes-0-48-prozent-higher-as-tech-rally-extends/70573233" },
        { title: "Eurostat: Euro area annual inflation down to 3.7%", url: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES DIENSTAG + US-RENDITE ÜBER 5 PROZENT */
    {
      id: "markets-us-indizes-dienstag-rendite-ueber-5-prozent-12-01", cats: ["markets"], when: "Schlussstand Di 1.12.2026",
      headline: "S&P 500, Nasdaq und Dow legen zu, US-Zehnjahresrendite steigt erstmals seit längerem über 5 Prozent",
      sec30: "Der S&P 500 schloss am Dienstag bei 7.404,20 Punkten (+0,81 % ggü. Montag 7.344,73), die Nasdaq Composite bei 24.800,05 Punkten (+1,31 % ggü. 24.479,21), der Dow Jones bei 50.935,33 Punkten (+0,22 % ggü. 50.823,73). Eine von Nvidia angeführte Erholung bei KI-Aktien sowie stärker als erwartete US-Konjunkturdaten trieben zugleich die Rendite zehnjähriger US-Staatsanleihen über die Marke von 5 %.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Dienstag?", items: [
          { tag: "fakt", text: "S&P 500: 7.404,20 Punkte (+0,81 %). Nasdaq Composite: 24.800,05 Punkte (+1,31 %). Dow Jones: 50.935,33 Punkte (+0,22 %). Broadcom stieg laut Berichten um rund 5,1 %, AMD um rund 7,6 %.",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Warum stieg die US-Zehnjahresrendite über 5 Prozent?", items: [
          { tag: "fakt", text: "Der ISM-Einkaufsmanagerindex Industrie lag im November bei 55,4 Punkten (11. Monat in Folge Expansion, über der Erwartung von rund 55,0), die JOLTS-Stellenangebote bei 7,739 Mio. (gegenüber einer Erwartung von rund 7,44 Mio.). Die Zehnjahresrendite stieg daraufhin auf rund 5,05 bis 5,07 % (+13 bis 14 Basispunkte ggü. Montag).",
            ask: [{ label: "Was bedeutet eine Rendite von 5 %?", ref: "n:ust10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass starke Konjunkturdaten zugleich Aktien und Anleiherenditen nach oben trieben, zeigt laut Beobachtern, dass der Markt die Daten derzeit eher als Bestätigung einer robusten Konjunktur liest als als Belastung für Zinssenkungshoffnungen – weil ohnehin eine Zinserhöhung statt einer Senkung erwartet wird (mehr in Meldung 5). Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu den US-Konjunkturdaten und der Fed", ref: "s:5" }] }
        ]}
      ],
      reaction: "DAX und Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD in Meldung 3, die US-Konjunkturdaten und Zentralbanken in Meldung 5, Nvidia und Anthropic in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "e:fed-hike"],
      sources: [
        { title: "Yahoo Finance: Stock market today – Tuesday, December 1 (Nvidia, Jensen Huang)", url: "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-december-1-dow-sp-500-nasdaq-nvidia-jensen-huang-151344304.html" },
        { title: "CNBC: 10-year Treasury yield moves back above 5%", url: "https://www.cnbc.com/2026/12/01/treasury-yields-bonds-fed.html" },
        { title: "stockanalysis.com: US manufacturing index edges down to 55.4 in November, beating forecasts", url: "https://stockanalysis.com/news/ism-manufacturing-november-2026/" },
        { title: "helious.io: JOLTS Job Openings · Dec 1, 2026: 7.74M vs 7.46M forecast", url: "https://helious.io/news/rel-ev-b1bb85dc0d6c1698/jolts-job-openings-7-74m" },
        { title: "Invezz: Nasdaq rises 1.3% as Nvidia leads AI stocks higher in December", url: "https://invezz.com/za/news/2026/12/01/nasdaq-rises-13percent-as-nvidia-leads-ai-stocks-higher-in-december/" }
      ]
    },
    /* 3 MÄRKTE: BITCOIN/GOLD/EUR-USD/BRENT DIENSTAG */
    {
      id: "markets-bitcoin-gold-eurusd-brent-dienstag-12-01", cats: ["markets"], when: "Stand Di 1.12.2026, unterschiedliche Zeitpunkte",
      headline: "Bitcoin erholt sich über 60.000 Dollar, Brent springt nach Hormus-Zwischenfällen auf fast 95 Dollar, Euro bleibt unter Druck",
      sec30: "Bitcoin kletterte am Dienstag über die Marke von 60.000 Dollar zurück, nach dem laut Berichten schlechtesten Monat seit Juni 2022. Gold bewegte sich uneinheitlich zwischen rund 3.605 und 3.668 Dollar je Feinunze. Der Euro blieb mit rund 1,086 bis 1,089 Dollar unter Druck. Brent-Rohöl sprang nach weiteren Zwischenfällen in der Straße von Hormus auf einen Tagesabschluss von 94,79 Dollar je Barrel (+4,8 %) – mehr dazu in Meldung 10.",
      blocks: [
        { h: "Wie entwickelte sich Bitcoin am Dienstag?", items: [
          { tag: "unbestaetigt", text: "Angaben zum Bitcoin-Kurs am Dienstag schwanken je nach Quelle und Börse zwischen rund 59.000 und 61.200 Dollar. Übereinstimmend berichten mehrere Quellen von einer Erholung über die Marke von 60.000 Dollar, nachdem Spot-Bitcoin-ETFs den neunten Tag in Folge Mittelabflüsse verzeichnet hatten.",
            ask: [{ label: "Warum schwankt Bitcoin so stark?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie entwickelten sich Gold und der Euro?", items: [
          { tag: "unbestaetigt", text: "Der Goldpreis wird für den Dienstag je nach Quelle und Zeitpunkt zwischen rund 3.605 und 3.668 Dollar je Feinunze angegeben – eine ungewöhnlich große Spanne." },
          { tag: "fakt", text: "Der Euro notierte am Dienstag mit rund 1,086 bis 1,089 Dollar nahe einem mehrmonatigen Tief; als Hintergrund nennen Berichte die am Markt eingepreiste Fed-Zinserhöhung im Dezember, die den Dollar stützt.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Wie entwickelte sich der Ölpreis?", items: [
          { tag: "fakt", text: "Brent-Rohöl schloss am Dienstag mit einem Tagesabschluss von 94,79 Dollar je Barrel (+4,35 Dollar bzw. +4,8 % ggü. Montag); WTI schloss bei 86,41 Dollar. Als Hintergrund nennen Berichte einen weiteren, den dritten Tanker-Zwischenfall nahe der Straße von Hormus binnen einer Woche.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Bitcoin sich erholt, während Öl wegen der Golf-Eskalation kräftig zulegt, zeigt laut Beobachtern, dass Anleger an diesem Tag zwischen geopolitischem Risiko (Öl) und einer technischen Erholung bei Risikoanlagen (Bitcoin, Aktien) unterschieden. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, die Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning"],
      sources: [
        { title: "CoinDesk: Bitcoin bounces above $61,000 after worst month since 2022 as ETF outflows hit ninth day", url: "https://www.coindesk.com/markets/2026/12/01/bitcoin-bounces-above-usd61-000-after-worst-month-since-2022-as-etf-outflows-hit-ninth-day" },
        { title: "The Motley Fool: Crypto Market Today Dec 1 – Bitcoin, Ethereum and Solana rally to start December", url: "https://fool.com/coverage/stock-market-today/2026/12/01/crypto-market-today-dec-1-bitcoin-ethereum-and-solana-rally-to-start-december-is-crypto-finally-turning-a-corner" },
        { title: "USA Gold: Daily Precious Metals Market Report, December 1, 2026", url: "https://www.usagold.com/daily-precious-metals-market-report-december-1-2026/" },
        { title: "FinScans: EUR/USD Hovers Near Lows as Fed Hike Bets Bolster US Dollar", url: "https://finscans.com/news/2026/11/30/eurusd-hovers-near-10881-lows-as-fed-hike-bets-bolster-us" },
        { title: "US News America: Brent settles at $94.79 and WTI at $86.41 as Hormuz tanker attacks lift oil nearly 5%", url: "https://usnewsamerica.com/brent-settles-at-94-79-and-wti-at-86-41-as-hormuz-tanker-attacks-lift-oil-nearly-5/" }
      ]
    },
    /* 4 WIRTSCHAFT: EUROZONE-INFLATION NOVEMBER 3,7 PROZENT */
    {
      id: "wirtschaft-eurozone-inflation-november-3-7-prozent-12-01", cats: ["economy"], when: "Veröffentlichung Eurostat Di 1.12.2026",
      headline: "Inflation im Euroraum fällt im November überraschend auf 3,7 Prozent, Kernrate auf 2,4 Prozent",
      sec30: "Eurostat meldete für November 2026 eine Flash-Inflationsrate von 3,7 % im Euroraum (Oktober: 4,0 %), unter der Markterwartung von rund 3,8 bis 3,9 %. Die Kernrate (ohne Energie, Lebensmittel, Alkohol, Tabak) fiel von 2,6 auf 2,4 %. Deutschland (national 2,6 %, HVPI 2,7 %), Frankreich (HVPI 3,2 %) und Spanien (4,1 %) meldeten ebenfalls sinkende Werte, Italien hielt bei 5,6 %.",
      blocks: [
        { h: "Wie hoch ist die Inflation im Euroraum im November?", items: [
          { tag: "fakt", text: "Eurostat meldete eine Flash-Inflationsrate von 3,7 % ggü. Vorjahresmonat (Oktober: 4,0 %), unter der Erwartung von rund 3,8 bis 3,9 %. Monatlich sanken die Preise um 0,6 %. Vollständige Daten folgen am 17.12.2026.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Wie entwickelten sich Kernrate und Energiepreise?", items: [
          { tag: "fakt", text: "Die Kernrate fiel von 2,6 auf 2,4 %. Energiepreise verteuerten sich mit 18,1 % ggü. Vorjahr weiterhin stark, aber schwächer als im Oktober (21,0 %). Dienstleistungen verteuerten sich um 3,1 % (Oktober: 3,3 %), Lebensmittel/Alkohol/Tabak um 1,7 % (Oktober: 1,5 %).",
            ask: [{ label: "Was ist Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Wie unterscheiden sich die großen Euro-Länder?", items: [
          { tag: "fakt", text: "Deutschland meldete eine nationale Inflationsrate von 2,6 % (HVPI 2,7 %), Frankreich einen HVPI von 3,2 %, Spanien 4,1 % (von 4,9 % im Oktober) und Italien unverändert 5,6 %. Die Spannweite in der EU reicht von 2,2 % (Slowakei) bis 6,1 % (Litauen und Bulgarien)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Inflation im Euroraum stärker fiel als erwartet, ändert laut Berichten wenig an der Erwartung einer EZB-Zinserhöhung im Dezember, da die Kernrate mit 2,4 % weiterhin über dem 2-%-Ziel liegt und die EZB Sorgen vor Zweitrundeneffekten hat.",
            ask: [{ label: "Mehr zu Fed, EZB und der EZB-Nachfolge", ref: "s:5" }] }
        ]}
      ],
      reaction: "Mehr zu den Zentralbanken in Meldung 5, zum deutschen Arbeitsmarkt und ifo-Index in Meldung 6.",
      terms: ["inflation", "kerninflation"],
      followups: ["e:inflation-what", "e:central-banks-why"],
      sources: [
        { title: "Eurostat: Euro area annual inflation down to 3.7%", url: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap" },
        { title: "CNBC: Euro zone inflation eases from three-year high — but rate hike still looms", url: "https://www.cnbc.com/2026/12/01/euro-zone-inflation-interest-rates.html" },
        { title: "Euronews: Eurozone inflation drops to 3.7% — where did inflation ease most?", url: "https://www.euronews.com/2026/12/01/eurozone-inflation-drops-to-37-where-did-inflation-ease-most" },
        { title: "Destatis: Inflationsrate im November 2026 voraussichtlich +2,6 %", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html" },
        { title: "Investing.com: Spain's inflation drops to 4.1% in November, led by fuel prices", url: "https://www.investing.com/news/economic-indicators/spains-inflation-drops-to-41-in-november-led-by-fuel-prices-93CH-5053119" }
      ]
    },
    /* 5 WIRTSCHAFT: FED-BLACKOUT/ISM/JOLTS + EZB-NACHFOLGE */
    {
      id: "wirtschaft-fed-blackout-ezb-nachfolge-us-daten-12-01", cats: ["economy"], when: "Stand Di 1.12.2026 · Fed-Entscheidung 9.12. · EZB-Entscheidung 17.12.",
      headline: "US-Industrie wächst elften Monat in Folge, Fed-Zinserhöhung gilt als nahezu sicher, EZB-Nachfolge offiziell nominiert",
      sec30: "Der US-Einkaufsmanagerindex ISM Industrie stieg im November auf 55,4 Punkte (elfter Expansionsmonat in Folge), die JOLTS-Stellenangebote lagen mit 7,739 Mio. deutlich über der Erwartung. Die Fed befindet sich in der Blackout-Periode vor der Zinsentscheidung am 9.12.; eine Erhöhung auf 4,00–4,25 % gilt als nahezu vollständig eingepreist. Der Europäische Rat hatte am 26.11. Pablo Hernández de Cos als Nachfolger von Christine Lagarde nominiert; die formelle Ernennung wird beim EU-Gipfel am 17./18.12. erwartet, parallel zur EZB-Zinsentscheidung am 17.12.",
      blocks: [
        { h: "Wie fielen die US-Konjunkturdaten aus?", items: [
          { tag: "fakt", text: "Der ISM-Einkaufsmanagerindex Industrie lag im November bei 55,4 Punkten (Oktober: 55,5), der elfte Expansionsmonat in Folge; der Neuaufträge-Index stieg auf 56,9, der Beschäftigungsindex auf 54,2 – den höchsten Stand seit 2022. Die JOLTS-Stellenangebote lagen bei 7,739 Mio. (Erwartung rund 7,44 Mio.), nach 7,525 Mio. im Vormonat.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Wie steht es um die Fed-Zinsentscheidung?", items: [
          { tag: "fakt", text: "Die Fed befindet sich seit dem 28.11. in der Blackout-Periode vor der Zinsentscheidung am 9.12. (Bekanntgabe 14 Uhr Ortszeit). Der aktuelle Leitzins liegt bei 3,75 bis 4,00 %; der Markt preist laut Berichten mit rund 95 bis 100 % Wahrscheinlichkeit eine Erhöhung auf 4,00 bis 4,25 % ein – begründet mit anhaltendem Inflationsdruck und einem robusten Arbeitsmarkt.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Wie weit ist die EZB-Nachfolge gediehen?", items: [
          { tag: "fakt", text: "Der Europäische Rat nominierte am 26.11. Pablo Hernández de Cos (Generaldirektor der BIZ, zuvor Gouverneur der Banco de España) als Nachfolger von Christine Lagarde. Vor der formellen Ernennung stehen noch eine Anhörung im Europaparlament und die Konsultation des EZB-Rats aus; die formelle Ernennung wird beim EU-Gipfel am 17./18.12. erwartet. Lagardes Amtszeit endet regulär am 7.2.2027." }
        ]},
        { h: "Was steht bei der EZB-Zinsentscheidung am 17.12. an?", items: [
          { tag: "fakt", text: "Alle 71 von Reuters befragten Ökonomen erwarten eine Anhebung des EZB-Einlagensatzes von 2,50 auf 2,75 %; Marktpreise implizieren eine Wahrscheinlichkeit von rund 93 bis 96 % für diesen Schritt.",
            ask: [{ label: "Mehr zur Eurozone-Inflation", ref: "s:4" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sowohl Fed als auch EZB im Dezember voraussichtlich die Zinsen erhöhen statt senken, zeigt laut Beobachtern, dass beide Notenbanken trotz zuletzt sinkender Inflationsraten weiterhin vorrangig Preisdruck bekämpfen, nicht konjunkturelle Schwäche." }
        ]}
      ],
      reaction: "Mehr zur Eurozone-Inflation in Meldung 4, zum deutschen Arbeitsmarkt in Meldung 6.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:fed-hike", "e:ecb-hike", "e:central-banks-why"],
      sources: [
        { title: "stockanalysis.com: US manufacturing index edges down to 55.4 in November, beating forecasts", url: "https://stockanalysis.com/news/ism-manufacturing-november-2026/" },
        { title: "finobird.com: U.S. JOLTS Job Openings Dec 1 2026: 7.739M vs 7.44M forecast", url: "https://finobird.com/calendar/economic/us-u-s-jolts-job-openings-2026-12-01/" },
        { title: "The National: US Fed enters quiet period as policymakers see inflation broadening", url: "https://www.thenationalnews.com/business/economy/2026/11/29/us-fed-enters-quiet-period-as-policymakers-see-inflation-broadening/" },
        { title: "ZDFheute: Spanier Hernández de Cos wird Nachfolger von EZB-Chefin Lagarde", url: "https://www.zdfheute.de/wirtschaft/ezb-chef-lagarde-nachfolge-de-cos-100.html" },
        { title: "aktiencheck.de: EZB vor der dritten Zinserhöhung – warum alle 71 befragten Ökonomen im Dezember mit 2,75 Prozent rechnen", url: "https://aktiencheck.de/artikel/ezb-dritte-zinserhoehung-dezember-2-75-prozent-kw48-2026" }
      ]
    },
    /* 6 WIRTSCHAFT/DEUTSCHLAND: ARBEITSMARKT/IFO/GFK */
    {
      id: "wirtschaft-deutschland-arbeitsmarkt-ifo-gfk-november-12-01", cats: ["economy", "germany"], when: "Veröffentlichungen 24.–26.11. und Anfang Dezember 2026",
      headline: "Deutscher Arbeitsmarkt bleibt schwach, ifo-Index steigt siebten Monat in Folge, Konsumklima verharrt im Minus",
      sec30: "Die Bundesagentur für Arbeit meldete für November 2.936.000 Arbeitslose (-19.000 ggü. Oktober, Quote 6,2 %), saisonbereinigt aber ein Plus von 9.000. Der ifo-Geschäftsklimaindex stieg im November auf 90,6 Punkte, den siebten Monat in Folge, getragen von Dienstleistungen und Handel, während die Industrie zurückfiel. Das GfK-Konsumklima für Dezember verbesserte sich nur marginal auf -30,2 Punkte und verfehlte die Erwartung von -29,0 Punkten deutlich.",
      blocks: [
        { h: "Wie steht der deutsche Arbeitsmarkt im November?", items: [
          { tag: "fakt", text: "Die Bundesagentur für Arbeit meldete 2.936.000 Arbeitslose (-19.000 ggü. Oktober, unbereinigt), Arbeitslosenquote 6,2 %. Saisonbereinigt stieg die Zahl um 9.000, obwohl der November saisonal üblich einen Rückgang zeigt. Ggü. Vorjahr waren es 51.000 Arbeitslose mehr.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Wie entwickelte sich die Stimmung in der Wirtschaft?", items: [
          { tag: "fakt", text: "Der ifo-Geschäftsklimaindex stieg im November auf 90,6 Punkte (+0,5 ggü. Oktober), den siebten Anstieg in Folge und den höchsten Stand seit Frühjahr 2023; getragen von Dienstleistungssektor und Handel, während das verarbeitende Gewerbe nach sechs Anstiegen in Folge zurückfiel." }
        ]},
        { h: "Wie entwickelte sich das Konsumklima?", items: [
          { tag: "fakt", text: "Das GfK-Konsumklima für Dezember stieg nur marginal auf -30,2 Punkte (+0,7 ggü. November) und verfehlte die Erwartung von -29,0 Punkten deutlich; die Konjunkturerwartung sank erstmals nach sechs Anstiegen in Folge, Inflationssorgen nahmen trotz Tankrabatt zu." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Das uneinheitliche Bild aus robusterem ifo-Index und stagnierendem Konsumklima deutet laut Beobachtern darauf hin, dass sich die deutsche Erholung bislang auf Dienstleistungen und Handel konzentriert, während Industrie und private Konsumstimmung noch zurückbleiben." }
        ]}
      ],
      reaction: "Mehr zur Eurozone-Inflation in Meldung 4, zum Rentenkompromiss in Meldung 7.",
      terms: ["inflation"],
      followups: ["e:inflation-what", "e:central-banks-why"],
      sources: [
        { title: "Bundesagentur für Arbeit: Arbeitsmarkt im November 2026", url: "https://www.arbeitsagentur.de/presse/2026-47-arbeitsmarkt-im-november-2026" },
        { title: "netz-trends.de: ifo-Geschäftsklimaindex steigt im November auf 90,6 Punkte", url: "https://www.netz-trends.de/ifo-geschaeftsklima-november-2026/" },
        { title: "etailment.de: GfK-Konsumklima – Minus 30,2 Punkte belasten Weihnachtsgeschäft", url: "https://www.etailment.de/magazin/2026-11-27-konsumklima-minus-30-punkte-unterm-weihnachtsbaum" },
        { title: "FinScans: German GfK Consumer Climate Stagnates at -30.2 as Inflation", url: "https://finscans.com/news/2026/11/26/german-gfk-consumer-climate-stagnates-at-302-as-inflation" }
      ]
    },
    /* 7 DEUTSCHLAND: RENTENKOMPROMISS NACH KOALITIONSGIPFEL */
    {
      id: "deutschland-rentenkompromiss-kanzleramt-nacht-12-01", cats: ["germany"], when: "Koalitionsgespräch Mo 30.11. abends bis Di 1.12. früh · Bestätigung ausstehend · Kabinettsbeschluss weiterhin für 9.12. geplant",
      headline: "Koalition einigt sich laut Berichten in der Nacht auf einen Rentenkompromiss, offizielle Bestätigung steht noch aus",
      sec30: "Nach einem bis in die frühen Morgenstunden dauernden Spitzengespräch im Bundeskanzleramt berichteten mehrere Medien (Bild, Spiegel, Handelsblatt), Union und SPD hätten sich auf eine stufenweise Verkürzung der abschlagsfreien Rente nach 45 Beitragsjahren verständigt. Arbeitsminister Alexander Schweitzer (SPD) sprach von „ein, zwei, drei Punkten“, über die noch gesprochen werde; Regierungskreise betonten, es sei „noch nicht alles geeint“. Die Linke kritisierte den berichteten Kompromiss scharf.",
      blocks: [
        { h: "Was wurde laut Berichten vereinbart?", items: [
          { tag: "unbestaetigt", text: "Mehrere Medien berichten übereinstimmend: Die abschlagsfreie Rente nach 45 Beitragsjahren soll erhalten bleiben, der mögliche Vorlauf vor dem regulären Renteneintrittsalter aber gestreckt werden – von bisher bis zu 24 Monaten früher auf ab 2030 beginnend weniger, 2035 noch 18 Monate früher möglich, ab 2047 nur noch 12 Monate früher. Für jüngere Jahrgänge (ab Geburtsjahr 1964) liefe das faktisch auf eine Rente mit 66 statt 63 hinaus. Eine offizielle Bestätigung dieser Details liegt nicht vor.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Was ändert sich laut den Berichten noch konkret?", items: [
          { tag: "unbestaetigt", text: "Weitere berichtete Elemente: eine dauerhafte Haltelinie von 48 % beim Rentenniveau, eine kapitalgedeckte Säule ab 2028 (0,5 % Beitrag) und 2031 (2 %, paritätisch), das Auslaufen des Altersteilzeit-Blockmodells bis Anfang 2030 sowie eine Erhöhung der Abschläge von 0,3 auf 0,4 % pro vorgezogenem Monat. Laut einer Modellrechnung sollen sich dadurch bis zu 6,5 Mrd. Euro je Rentenzugangsjahrgang einsparen lassen." }
        ]},
        { h: "Wer unterstützt die berichtete Einigung und womit?", items: [
          { tag: "position", text: "Arbeitsminister Alexander Schweitzer (SPD) sagte, von 33 Vorschlägen der Rentenkommission seien bereits „29 oder 30“ geeint, es gebe noch „ein, zwei, drei Punkte“, über die gesprochen werde. CSU-Chef Markus Söder hatte zuvor seine Forderung nach vollständiger Abschaffung der Rente mit 63 relativiert: „Die Rente mit 63 muss reduziert werden“, Übergangsfristen seien verhandelbar." }
        ]},
        { h: "Wer kritisiert die berichtete Einigung und womit?", items: [
          { tag: "position", text: "Linken-Chefin Ines Schwerdtner bezeichnete den berichteten Kompromiss als „eine bodenlose Frechheit“; Beschäftigte gingen nach 45 Arbeitsjahren künftig erst mit 66 statt 63 in Rente. Die rentenpolitische Sprecherin der Linksfraktion, Sarah Vollath, kritisierte die geplante Erhöhung der Abschläge von 0,3 auf 0,4 % als „besonders perfide“ und sah junge Menschen, Frauen und Ostdeutsche besonders benachteiligt." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "unbestaetigt", text: "Regierungskreise erklärten, es gebe „noch Arbeiten an der Substanz, Berechnungen und Feinarbeit“; eine offizielle Bestätigung der Einigung lag bei Redaktionsschluss nicht vor. Der Kabinettsbeschluss zum Gesetzentwurf bleibt laut Berichten für den 9.12. geplant, eine Abstimmung im Bundestag wird frühestens im ersten Quartal 2027 erwartet.",
            ask: [{ label: "Mehr zur EEG-Novelle und den Umfragen", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zur EEG-Novelle, zu Umfragen und zur Ministerpräsidentenwahl in Sachsen-Anhalt in Meldung 8.",
      terms: ["koalition", "umlage"],
      followups: ["e:rente-basics", "e:coalition-majority"],
      sources: [
        { title: "Handelsblatt: Zukunft der Altersversorgung – Renten-Kompromiss in Sicht, aber es wird noch gerechnet", url: "https://www.handelsblatt.com/politik/deutschland/zukunft-der-altersversorgung-renten-kompromiss-in-sicht-aber-es-wird-noch-gerechnet/100273921.html" },
        { title: "Stuttgarter Zeitung: „Rente mit 66“ statt „Rente mit 63“?", url: "https://www.stuttgarter-zeitung.de/politik/rente-mit-66-statt-rente-mit-63-79804540.html" },
        { title: "euronews: Koalition einigt sich bei Rente – aber wieder alles anders", url: "https://de.euronews.com/2026/12/01/koalition-einigt-sich-bei-rente-aber-wieder-alles-anders" },
        { title: "t-online: Linke zur Rentenentscheidung von Union und SPD – „Eine bodenlose Frechheit“", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101555240/linke-zur-rentenentscheidung-von-union-und-spd-eine-bodenlose-frechheit-.html" },
        { title: "ariva.de/dpa: ROUNDUP 2/Kreise – Renten-Kompromiss in Sicht, aber es wird noch gerechnet", url: "https://www.ariva.de/news/roundup-2-kreise-renten-kompromiss-in-sicht-aber-es-wird-12226620" }
      ]
    },
    /* 8 DEUTSCHLAND: EEG-NOVELLE/NETZPAKET + UMFRAGEN + SACHSEN-ANHALT */
    {
      id: "deutschland-eeg-netzpaket-umfragen-sachsen-anhalt-12-01", cats: ["germany"], when: "EEG-Einigung Mo 30.11.2026 · Umfragen Stand 1.12.2026 · MP-Wahl Sachsen-Anhalt 8.12.2026",
      headline: "Koalition einigt sich auf EEG-Novelle und Netzpaket, Umfragen sehen Koalition ohne Mehrheit vor Ministerpräsidentenwahl in Sachsen-Anhalt",
      sec30: "Union und SPD einigten sich am Montag auf eine EEG-Novelle und ein Netzpaket: Die Einspeisevergütung für kleine Solaranlagen bleibt fünf weitere Jahre erhalten, beim Netzausbau setzt die Koalition auf „systemdienliche Anschlussleistung“ statt eines Redispatch-Vorbehalts. Aktuelle Umfragen (INSA, Forsa) sehen die Regierungskoalition aus Union und SPD zusammen nur bei rund 34 % – unterhalb einer parlamentarischen Mehrheit. Am 8.12. wählt der Landtag von Sachsen-Anhalt einen neuen Ministerpräsidenten.",
      blocks: [
        { h: "Was wurde bei der EEG-Novelle und dem Netzpaket vereinbart?", items: [
          { tag: "fakt", text: "Die stellvertretenden Fraktionsvorsitzenden Sepp Müller (CDU) und Armand Zorn (SPD) gaben am 30.11. eine Einigung bekannt: Die feste Einspeisevergütung für neue Solaranlagen auf Einfamilienhäusern bis 20 Kilowatt bleibt fünf weitere Jahre erhalten; danach soll die „geförderte Direktvermarktung“ folgen. Beim Netzpaket entschied sich die Koalition gegen den von Wirtschaftsministerin Katherina Reiche favorisierten „Redispatch-Vorbehalt“ und für das Instrument der „systemdienlichen Anschlussleistung“ zur Begrenzung von Wind- und Solareinspeisung in überlasteten Netzregionen. Das Gesetz soll zum 1.1.2027 in Kraft treten.",
            ask: [{ label: "Mehr zu den Gaspreisen und Speichern", ref: "s:15" }] }
        ]},
        { h: "Was zeigen aktuelle Umfragen?", items: [
          { tag: "fakt", text: "INSA (Erhebung 27.–30.11.) sieht die AfD bei 28,0 %, CDU/CSU bei 19,5 %, SPD bei 14,5 %. Forsa (Erhebung 24.–30.11.) sieht die AfD bei 26 %, CDU/CSU bei 21 %, SPD bei 13 %. Im Durchschnitt aller Institute kämen Union und SPD zusammen auf rund 34 %.",
            ask: [{ label: "Was bedeutet „keine Mehrheit“?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Was steht bei der Ministerpräsidentenwahl in Sachsen-Anhalt an?", items: [
          { tag: "fakt", text: "Am 8.12.2026 wählt der Landtag von Sachsen-Anhalt einen neuen Ministerpräsidenten. AfD-Politiker Ulrich Siegmund tritt an, benötigt aber 42 Stimmen in den ersten beiden Wahlgängen; die AfD-Fraktion verfügt nur über 39 Sitze. Linke-Fraktionschefin Eva von Angern kündigte eine Gegenkandidatur an; die Position der CDU-Fraktion in Sachsen-Anhalt war zum Redaktionsschluss noch offen.",
            ask: [{ label: "Warum sind Landtagswahlen bundespolitisch wichtig?", ref: "e:landtagswahl-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Koalition trotz des Streits um die Rente zeitgleich eine Einigung bei der Energiepolitik vorlegte, zeigt laut Beobachtern, dass einzelne Streitpunkte die Zusammenarbeit in anderen Themenfeldern bislang nicht blockieren – während die Umfragelage die Ausgangsposition für die Ministerpräsidentenwahl in Sachsen-Anhalt zusätzlich erschwert.",
            ask: [{ label: "Mehr zum Rentenkompromiss", ref: "s:7" }] }
        ]}
      ],
      reaction: "Mehr zum Rentenkompromiss in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:landtagswahl-why", "e:coalition-majority"],
      sources: [
        { title: "Yahoo Finance/dpa: Koalition einigt sich – EEG-Novelle und Netzpaket", url: "https://de.finance.yahoo.com/nachrichten/koalition-einigt-eeg-novelle-netzpaket-150617951.html" },
        { title: "t-online: Netzpaket und EEG-Novelle – Einspeisevergütung bleibt doch", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101553574/netzpaket-und-eeg-novelle-einspeiseverguetung-bleibt-doch.html" },
        { title: "dawum.de: Bundestagswahl – Wahlumfrage vom 01.12.2026 von INSA", url: "https://dawum.de/Bundestag/INSA/2026-12-01/" },
        { title: "dawum.de: Bundestagswahl – Wahlumfrage vom 01.12.2026 von Forsa", url: "https://dawum.de/Bundestag/Forsa/2026-12-01/" },
        { title: "Yahoo Nachrichten: Sachsen-Anhalt – AfD will Kabinett am Tag der Ministerpräsidentenwahl vereidigen", url: "https://de.nachrichten.yahoo.com/sachsen-anhalt-afd-will-kabinett-171545224.html" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE-GROSSANGRIFF/EU-NATO-DELEGATION/HITLER-VERGLEICH */
    {
      id: "international-ukraine-grossangriff-eu-nato-kiew-12-01", cats: ["world", "geo"], when: "Angriff Nacht 30.11./1.12.2026 · EU/Nato-Delegation und Senats-Briefing 1.12.2026",
      headline: "Russland greift in der Nacht zum 1. Dezember erneut Energieanlagen in der Ukraine an, EU- und Nato-Vertreter besuchen Kiew",
      sec30: "Russland startete in der Nacht zum 1.12. einen Großangriff mit 105 Drohnen und Marschflugkörpern von fünf Tu-160-Bombern auf Energieanlagen in sechs bis sieben ukrainischen Regionen; in Kiew starben nach Angaben der Behörden mindestens fünf Menschen, 58 wurden verletzt. Der Angriff erfolgte kurz vor einem geplanten Besuch von EU- und Nato-Vertretern in Kiew. Parallel gaben die US-Sondergesandten Steve Witkoff und Jared Kushner dem Senats-Außenausschuss ein vertrauliches Briefing zum Stand der Verhandlungen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Russland griff in der Nacht zum 1.12. mit 105 Angriffsdrohnen (davon 86 Shahed-Modelle) sowie Marschflugkörpern von fünf Tu-160-Bombern Energieanlagen in sechs bis sieben ukrainischen Regionen an. In Kiew starben nach Behördenangaben mindestens fünf Menschen, 58 wurden verletzt; es gab Stromausfälle in Kiew und Tschernihiw." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Der Angriff erfolgte unmittelbar vor einem geplanten Besuch hochrangiger EU- und Nato-Vertreter in Kiew – Björn Seibert, Kabinettschef von EU-Kommissionspräsidentin Ursula von der Leyen, und General Alexus Grynkewich, Nato-Oberbefehlshaber für Europa (sein erster Kiew-Besuch seit Kriegsbeginn). Themen waren laut Berichten Sicherheitsgarantien für die Ukraine und ein „Ukraine Prosperity Plan“." },
          { tag: "position", text: "Ukrainische Offizielle bezeichnen die winterlichen Angriffe auf das Stromnetz laut Berichten seit Jahren als „Weaponizing Winter“." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine (stellvertretender Energieminister Artem Nekrasow, der von 79 Angriffen auf die Energieinfrastruktur allein in der Vorwoche sprach), die EU- und Nato-Delegation sowie die USA. Die US-Sondergesandten Steve Witkoff und Jared Kushner gaben dem Senats-Außenausschuss am 1.12. ein als „Top Secret“ eingestuftes Briefing zum Verhandlungsstand; eine weitere Gesprächsrunde in Abu Dhabi soll folgen." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "position", text: "Bei einem Treffen am Rande des APEC-Gipfels in Shenzhen am 19.11. hatte US-Präsident Donald Trump Wladimir Putin öffentlich „my friend“ genannt. Präsident Wolodymyr Selenskyj sagte daraufhin der BBC, es sei „seltsam“, Putin als Freund zu bezeichnen: „Er ist ein Aggressor und ein Mörder... Er kann kein Freund sein“, und verglich dies sinngemäß mit einer historischen Wahrnehmung Hitlers als „Freund“. Kreml-Sprecher Dmitri Peskow wies den Vergleich zurück und erklärte, Selenskyj „beleidige seinen Gesprächspartner“ und zeige damit, er sei „nicht gewillt, den Weg einer Friedensregelung zu verfolgen“." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Angriffe auf Energieinfrastruktur erhöhen nach ukrainischen Angaben den Bedarf an Importstrom und Reparaturen vor dem Winter; eine direkte Markt- oder Preisreaktion lässt sich aus den vorliegenden Quellen nicht belegen.",
            ask: [{ label: "Mehr zur Golf-Eskalation und dem Ölpreis", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Censor.NET: Russia attacked Kyiv and a dozen regions on 1 December", url: "https://censor.net/en/news/4036474/massive-strike-on-1-december-energy-infrastructure-and-residential-areas-were-targeted" },
        { title: "U.S. News: Russia Wants to 'Break' Ukraine as Strikes Hit Infrastructure, Zelenskiy Says", url: "https://www.usnews.com/news/world/articles/2026-12-01/kyiv-closes-bridges-to-traffic-as-ukraine-prepares-for-russian-strikes" },
        { title: "PBS NewsHour: Zelenskyy urges the U.S. to pressure Putin, calling Trump's 'my friend' remark strange", url: "https://www.pbs.org/newshour/world/zelenskyy-urges-the-u-s-to-pressure-putin-calling-trumps-my-friend-remark-strange" },
        { title: "TimesLIVE/Reuters: Trump envoys give confidential Senate briefing as Ukraine talks loom", url: "https://www.timeslive.co.za/news/world/2026-12-01-trump-envoys-give-confidential-senate-briefing-as-ukraine-talks-loom/" },
        { title: "The Hill: Jared Kushner labels Zelensky meeting 'intense and serious'", url: "https://thehill.com/homenews/administration/6250903-kushner-zelensky-peace-talks/" }
      ]
    },
    /* 10 GEOPOLITIK: HORMUZ/HUTHI/OPEC+ */
    {
      id: "geopolitik-hormuz-huthi-opec-oelpreis-12-01", cats: ["geo", "world"], when: "Hormus-Zwischenfall 30.11.2026 · Huthi-Angriffe 1.12.2026 · OPEC+-Vertagung auf 6.6.2027",
      headline: "Weitere Tanker-Zwischenfälle in der Straße von Hormus und Huthi-Angriffe treiben den Ölpreis auf fast 95 Dollar",
      sec30: "Irans Revolutionsgarde meldete einen weiteren, den dritten Tanker-Zwischenfall nahe der Straße von Hormus binnen einer Woche. Huthi-Rebellen griffen eine Gasanlage in Khamis Mushait an, die saudisch geführte Koalition fing zwei Marschflugkörper und sechs Drohnen Richtung Riad ab. Die OPEC+-Staaten hatten bereits am 29.11. die vollständigen Jahresquoten 2027 wegen eines Streits mit dem Irak auf den 6.6.2027 vertagt. Brent-Rohöl schloss am Dienstag mit einem Tagesabschluss von 94,79 Dollar je Barrel (+4,8 %).",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "unbestaetigt", text: "Irans Revolutionsgarde erklärte über die halbamtliche Agentur Tasnim, ein Tanker sei nahe Ghanam Island auf eine Seemine gelaufen – der dritte derartige Zwischenfall binnen einer Woche. Eine unabhängige Bestätigung liegt nicht vor." },
          { tag: "fakt", text: "Huthi-Militärsprecher Yahya Saree übernahm die Verantwortung für einen Drohnenangriff auf eine zivile Gasanlage in Khamis Mushait, der einen begrenzten Brand ohne Opfer auslöste. Die saudisch geführte Koalition meldete die Abfangung von zwei Marschflugkörpern und sechs Drohnen in Richtung Riad und Südsaudi-Arabien." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Der Öltankerverkehr durch die Straße von Hormus fiel laut Lloyd's List in den vorangegangenen zwei Wochen um rund 40 %; seit dem 1.3.2026 wurden 203 maritime Sicherheitsvorfälle dokumentiert.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Irans Revolutionsgarde, die Huthi-Rebellen, die von Saudi-Arabien geführte Militärkoalition sowie das US-Zentralkommando (CENTCOM), das am 30.11. mitteilte, ein iranisches unbemanntes Seefahrzeug zerstört zu haben, bevor dieses Minen legen konnte." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die OPEC+-Staaten hatten sich am 29.11. getroffen und die Förderquoten für das erste Quartal 2027 unverändert belassen, die vollständigen Jahresquoten 2027 aber auf den 6.6.2027 vertagt. Hintergrund ist ein Streit mit dem Irak, der eine externe Kapazitätsbewertung von 4,9 Mio. Barrel/Tag als zu niedrig zurückweist.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent-Rohöl schloss am Dienstag mit einem Tagesabschluss von 94,79 Dollar je Barrel (+4,35 Dollar bzw. +4,8 % ggü. Montag), WTI mit 86,41 Dollar. Öl hatte im November den größten Monatsverlust seit März 2020 verzeichnet; der heutige Anstieg kehrt einen Teil davon um.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis am Dienstag?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zu Bitcoin/Gold/EUR-USD/Brent in Meldung 3, zu den europäischen Gaspreisen in Meldung 15.",
      terms: ["brent", "opec-plus"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "e:opec-plus-why", "chain:oil-to-markets"],
      sources: [
        { title: "UPI: Iran reports third oil tanker hit mine on Strait of Hormuz", url: "https://www.upi.com/Top_News/World-News/2026/11/30/iran-strait-of-hormuz-third-oil-tanker-hits-naval-mine/9831796054262" },
        { title: "Al Jazeera: Houthis attack Saudi gas station as fighting in Yemen displaces 370,000", url: "https://www.aljazeera.com/news/2026/12/1/houthis-attack-saudi-gas-station-as-fighting-in-yemen-displaces-370000" },
        { title: "KAOHOON International: OPEC+ Delays 2027 Oil Quota Decision After Iraq Disputes Capacity Review", url: "https://www.kaohooninternational.com/markets/595682" },
        { title: "US News America: Brent settles at $94.79 and WTI at $86.41 as Hormuz tanker attacks lift oil nearly 5%", url: "https://usnewsamerica.com/brent-settles-at-94-79-and-wti-at-86-41-as-hormuz-tanker-attacks-lift-oil-nearly-5/" },
        { title: "France24/AFP: Houthi strike kills 60 Yemeni soldiers across Saudi border, Yemeni military sources say", url: "https://www.france24.com/en/live-news/20261201-houthi-strike-kills-60-yemeni-soldiers-across-saudi-border-yemeni-military-sources-to-afp" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL/RENK/HENSOLDT/TKMS/SAFE/KNDS/PISTORIUS */
    {
      id: "defence-rheinmetall-renk-safe-knds-pistorius-12-01", cats: ["defence"], when: "Kursbewegungen Di 1.12.2026 · SAFE-Frist Runde 2 war 30.11.2026 · KNDS weiterhin ohne finale Unterschrift",
      headline: "Rheinmetall gibt nach starker Vorwochen-Rally nach, RENK und Hensoldt legen zu, zweite SAFE-Runde bleibt deutlich unterzeichnet",
      sec30: "Die Rheinmetall-Aktie schloss am Dienstag bei 767,90 Euro (-0,84 %), nachdem das Unternehmen sein 2030-Umsatzziel beim Kapitalmarkttag von rund 45 auf 33 bis 37 Mrd. Euro gesenkt hatte; JPMorgan und Mediobanca senkten ihre Kursziele weiter. RENK (34,80 Euro, +1,3 %) und Hensoldt (84,52 Euro, +0,5 %) erholten sich. TKMS legte nach einer gezogenen Fregatten-Option zu. Die zweite SAFE-Finanzierungsrunde (21,3 Mrd. Euro, Frist 30.11.) blieb laut Berichten mit nur rund drei Antragstellern deutlich unterzeichnet; Deutschland verzichtete erneut auf einen Antrag.",
      blocks: [
        { h: "Wie entwickelten sich Rheinmetall, RENK und Hensoldt am Dienstag?", items: [
          { tag: "fakt", text: "Die Rheinmetall-Aktie schloss am Dienstag bei 767,90 Euro (-0,84 % ggü. Vortag), nach Gewinnmitnahmen im Anschluss an die Kapitalmarkttag-Korrektur: Das Unternehmen senkte sein 2030-Umsatzziel von rund 45 auf 33 bis 37 Mrd. Euro. JPMorgan senkte sein Kursziel auf 930 Euro (Rating „Neutral“), Mediobanca auf 1.520 Euro (weiterhin „Outperform“). RENK stieg auf 34,80 Euro (+1,3 %), Hensoldt auf 84,52 Euro (+0,5 %) – beide zählten laut Berichten zu den MDAX-Gewinnern.",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Was wurde bei TKMS bekannt?", items: [
          { tag: "fakt", text: "Das Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr (BAAINBw) zog die Option für vier zusätzliche MEKO-A-200-Fregatten; das Gesamtprogramm umfasst damit acht Schiffe. Die TKMS-Aktie reagierte mit einem Plus von rund 2,1 % und notierte am Dienstag bei rund 80,10 bis 80,20 Euro." }
        ]},
        { h: "Wie steht es um die zweite SAFE-Runde und den KNDS-Einstieg?", items: [
          { tag: "unbestaetigt", text: "Die EU-Kommission hatte die zweite SAFE-Runde über 21,3 Mrd. Euro mit Frist 30.11. eröffnet. Kurz vor Fristende hatten laut Berichten nur rund drei Länder (darunter Tschechien, Lettland und Irland als genannte Interessenten) zusammen rund 4 Mrd. Euro beantragt. Deutschland nimmt laut mehreren Quellen erneut nicht teil, da der Bund günstigere Finanzierungskonditionen über den eigenen Haushalt sieht. Eine offizielle Zuteilung wird für Mitte Dezember erwartet.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] },
          { tag: "unbestaetigt", text: "Der für rund 6,5 bis 6,6 Mrd. Euro vereinbarte 50-Prozent-Einstieg des Bundes bei KNDS ist weiterhin nicht final unterzeichnet; eine offizielle Bestätigung des Vollzugs lag zum 1.12. nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "fakt", text: "Verteidigungsminister Boris Pistorius konnte laut Berichten rund 14 Mrd. Euro (rund 13 % des verfügbaren Budgets von rund 108 Mrd. Euro) des Verteidigungsbudgets 2026 nicht abrufen, nach bereits 7,4 Mrd. Euro im Vorjahr." },
          { tag: "einordnung", text: "Dass dieser Rückstand trotz steigender Budgets anhält, verdeutlicht laut Beobachtern eine Lücke zwischen Haushaltsplanung und tatsächlicher Beschaffungsfähigkeit – unabhängig von den heutigen Kursbewegungen bei Rheinmetall, RENK und Hensoldt." }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation in Meldung 10, zu den M&A-Deals in Meldung 12.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "finanzen.ch: Rheinmetall-Aktie – Kursbewegung 01.12.2026", url: "https://www.finanzen.ch/nachrichten/aktien/rheinmetall-aktie-kursbewegung-01-12-2026-1035061928" },
        { title: "finanzen.net: ANALYSE-FLASH – JPMorgan senkt Ziel für Rheinmetall auf 930 Euro, 'Neutral'", url: "https://www.finanzen.net/nachricht/aktien/analyse-flash-jpmorgan-senkt-ziel-fuer-rheinmetall-auf-930-euro-neutral-16092631" },
        { title: "boerse-express.com: TKMS-Aktie – Option für vier MEKO-Fregatten gezogen", url: "https://www.boerse-express.com/news/articles/tkms-aktie-option-fuer-vier-meko-fregatten-gezogen-968388" },
        { title: "rt-english.com: Brussels struggles to sell military loans to member states", url: "https://rt-english.com/news/649525-eu-safe-loans-ukraine/" },
        { title: "t-online.de: Bundeswehr – Boris Pistorius kann 14 Milliarden Euro nicht ausgeben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101547024/bundeswehr-boris-pistorius-kann-14-milliarden-euro-nicht-ausgeben.html" }
      ]
    },
    /* 12 DEALS: TARGA/KINETIK/ADVANCE-LINDBLAD/CLARIANT/ALTRIA/MARVELL */
    {
      id: "deals-targa-kinetik-lindblad-clariant-altria-marvell-12-01", cats: ["deals"], when: "Targa/Kinetik und Advance/Lindblad angekündigt 30.11.2026 · Marvell-Zahlen 1.12.2026 nach Börsenschluss",
      headline: "Targa Resources übernimmt Kinetik für 13,3 Milliarden Dollar, Advance kauft Lindblad Expeditions, Marvell übertrifft Erwartungen vor Lumentum-Integration",
      sec30: "Targa Resources und Kinetik Holdings unterzeichneten einen Cash-and-Stock-Deal im Gesamtwert von rund 13,3 Mrd. Dollar. Die Newhouse-Familienholding Advance kündigte eine Bar-Übernahme von Lindblad Expeditions für rund 3,2 Mrd. Dollar an. Bei Clariant/Ashland stellte sich Großaktionär SABIC voll hinter den Deal. Altria prüft weiterhin nur ein mögliches Angebot für Imperial Brands, Verizon/Fidium bleiben Gerücht. Marvell übertraf am Dienstag nach Börsenschluss die Erwartungen, die Aktie fiel nachbörslich dennoch wegen Sorgen um die Lumentum-Übernahme.",
      blocks: [
        { h: "Was wurde bei Targa/Kinetik und Advance/Lindblad vereinbart?", items: [
          { tag: "fakt", text: "Targa Resources übernimmt Kinetik Holdings in einem Cash-and-Stock-Deal im Gesamtwert von rund 13,3 Mrd. Dollar (inklusive rund 4,1 Mrd. Dollar Nettoverschuldung); Kinetik-Aktionäre erhalten 26,25 Dollar in bar plus 0,1042 Targa-Aktien je Anteil. Die Finanzierung des Bar-Anteils ist über eine Kreditzusage von 7 Mrd. Dollar gesichert.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }] },
          { tag: "fakt", text: "Advance, die Holding der Newhouse-Familie, kündigte eine vollständige Bar-Übernahme von Lindblad Expeditions an: Unternehmenswert rund 3,2 Mrd. Dollar, 41,00 Dollar je Aktie (Prämie von rund 26 % zum Schlusskurs vom 27.11.). Das Closing wird für das Frühjahr 2027 erwartet." }
        ]},
        { h: "Wie steht es um Clariant/Ashland und Altria/Imperial Brands?", items: [
          { tag: "fakt", text: "Beim unterzeichneten Clariant/Ashland-Deal (74 Dollar je Aktie, Unternehmenswert rund 4,7 Mrd. Dollar) stellte sich Großaktionär SABIC, bislang mit 31,5 % größter Clariant-Anteilseigner, voll hinter die geplante CD&R-Kapitalerhöhung; SABICs Anteil soll dadurch auf rund 22 % sinken. Die Aktionärsabstimmung ist für Januar 2027 geplant." },
          { tag: "unbestaetigt", text: "Altria prüft weiterhin nur ein mögliches reines Bar-Angebot für Imperial Brands, laut eigener Aussage ggf. gemeinsam mit einem „Dritten“ (Berichten zufolge Japan Tobacco); ein Angebotspreis liegt nicht vor. Die britische Frist für ein verbindliches Angebot läuft bis 24.12.2026, 17 Uhr Londoner Zeit.",
            ask: [{ label: "Mehr zum Enterprise Value", ref: "t:enterprise-value" }] }
        ]},
        { h: "Wie fielen Marvells Quartalszahlen aus, und was bedeutet das für Lumentum?", items: [
          { tag: "fakt", text: "Marvell meldete am Dienstag nach Börsenschluss einen Umsatz von 3,155 Mrd. Dollar (+52 % ggü. Vorjahr) und einen GAAP-Gewinn von 0,75 Dollar je Aktie (Erwartung: 0,54 Dollar); das Unternehmen hob seine Umsatzprognose für das laufende Geschäftsjahr auf 12 Mrd. Dollar an. Die Aktie schloss im regulären Handel 6,03 % höher bei 153,67 Dollar, fiel nachbörslich aber um rund 6 % auf 144,45 Dollar." },
          { tag: "unbestaetigt", text: "Die geplante Übernahme von Lumentum durch Marvell (All-Stock, Unternehmenswert rund 115 Mrd. Dollar, angekündigt am 2.11.) steht laut Analysten vor einer rechnerischen EPS-Verwässerung von rund 5 % im Geschäftsjahr 2029; die genaue Höhe eines etwaigen Kurs-Spreads zu Lumentum ließ sich aus den vorliegenden Quellen nicht einheitlich bestimmen." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Marvell trotz übertroffener Erwartungen nachbörslich verlor, zeigt laut Beobachtern, dass Anleger die Lumentum-Integration und mögliche Verwässerungseffekte derzeit stärker gewichten als die laufenden Geschäftszahlen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu Private-Credit-Nachrichten in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:deal-risks", "e:ev-ebitda", "e:ma-steps"],
      deal: { value: "≈ 13,3 Mrd. $ (Targa/Kinetik, unterzeichnet) · ≈ 3,2 Mrd. $ (Advance/Lindblad, unterzeichnet) · ≈ 4,7 Mrd. $ (Clariant/Ashland, unterzeichnet) · noch kein Angebotspreis (Altria/Imperial Brands, geprüft) · ≈ 6 Mrd. $ (Verizon/Fidium, Gespräche, unbestätigt)", buyer: "Targa Resources · Advance (Newhouse-Familie) · Clariant (mit CD&R) · Altria (ggf. mit Japan Tobacco) · Verizon", target: "Kinetik Holdings · Lindblad Expeditions · Ashland · Imperial Brands · Fidium Fiber", sector: "Erdgas-Infrastruktur · Expeditionsreisen/Tourismus · Spezialchemie · Tabak · Telekommunikation/Glasfaser", type: "Übernahme (unterzeichnet) · Übernahme (unterzeichnet) · Übernahme (unterzeichnet) · Übernahme (geprüft) · Übernahme (Gespräche, unbestätigt)" },
      sources: [
        { title: "tipranks.com: Kinetik Enters $13.3 Billion Merger Agreement With Targa Resources", url: "https://tipranks.com/news/company-announcements/kinetik-enters-13-3-billion-merger-agreement-with-targa-resources" },
        { title: "csq.com: Newhouse Family's Advance Signs $3.2 Billion Deal to Buy Lindblad Expeditions", url: "https://csq.com/2026/12/newhouse-family-advance-lindblad-expeditions-acquisition/" },
        { title: "GlobeNewswire/Clariant: Clariant to become a global Consumer Solutions leader through the acquisition of Ashland", url: "https://www.globenewswire.com/news-release/2026/11/30/3411636/0/en/clariant-to-become-a-global-consumer-solutions-leader-through-the-acquisition-of-ashland-and-the-divestment-of-adsorbents.html" },
        { title: "CSP Daily News: Altria confirms it is weighing a bid for Imperial Brands", url: "https://www.cspdailynews.com/tobacco/altria-confirms-it-weighing-bid-imperial-brands" },
        { title: "GuruFocus: Marvell Technology (MRVL) Q3 FY2027 – GAAP EPS of $0.75 Beats $0.54 Estimate", url: "https://www.gurufocus.com/news/9233427/" }
      ]
    },
    /* 13 PRIVATE CREDIT: SOFR/FITCH/CLOS/BDC */
    {
      id: "private-credit-sofr-fitch-clo-bdc-12-01", cats: ["credit"], when: "SOFR-Stand 30.11./1.12.2026 · Fitch-Daten Oktober 2026 · CLOs platziert 30.11./1.12.2026",
      headline: "SOFR-Satz bleibt bei rund 4 Prozent, Fitch-Ausfallrate bei Direct Lending sinkt leicht, zwei neue US-CLOs platziert",
      sec30: "Der SOFR-Referenzzins lag zuletzt bei 4,03 % (Overnight, Stand 30.11.) bzw. 3,93 % (3-Monats-Satz, Stand 1.12.). Fitch meldete für Oktober eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % bei Direct-Lending-Krediten (September: 6,3 %); rund 49 % der Ausfallereignisse waren Zinszahlungs-Deferrals oder Payment-in-Kind-Vereinbarungen statt klassischer Ausfälle. CVC Credit und Canyon Partners platzierten je einen neuen US-CLO über 550 bzw. 500 Mio. Dollar.",
      blocks: [
        { h: "Wie steht der SOFR-Referenzzins?", items: [
          { tag: "fakt", text: "Der Overnight-SOFR lag am 30.11. bei 4,03 %, der 3-Monats-SOFR am 1.12. bei 3,93 %. Beide Sätze folgen dem aktuellen Fed-Leitzins von 3,75 bis 4,00 %.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] }
        ]},
        { h: "Wie entwickelte sich die Ausfallrate bei Direct Lending?", items: [
          { tag: "fakt", text: "Fitch meldete für Direct-Lending-Kredite eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % im Oktober (September: 6,3 %); 90 „unique defaulters“. Rund 49 % der Ausfallereignisse waren Zinszahlungs-Deferrals bzw. Payment-in-Kind-Vereinbarungen, nur 0,4 % tatsächliche Insolvenzen/Liquidationen. Ein alternativer Index (Proskauer, 746 Senior-/Unitranche-Kredite) zeigt mit 2,41 % für das dritte Quartal eine deutlich niedrigere Rate – ein Hinweis auf unterschiedliche Messmethoden.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Wie entwickelte sich der CLO-Markt?", items: [
          { tag: "fakt", text: "CVC Credit platzierte am 30.11. seinen vierten US-CLO des Jahres (Apidos LIX) über 550 Mio. Dollar. Canyon Partners schloss am 1.12. seinen vierten US-CLO des Jahres (Canyon CLO 2026-3) über 500 Mio. Dollar, mit einem Spread von SOFR plus 150 Basispunkten bei der gewichteten durchschnittlichen Verschuldung." }
        ]},
        { h: "Was gibt es Neues bei BDCs?", items: [
          { tag: "fakt", text: "Investcorp Credit Management BDC (ICMB) kündigte eine Fusion mit der von Sierra Crest Investment Management verwalteten BCP Investment Corporation (BCIC) an; das Merger Agreement wurde am 11.11. unterzeichnet und steht noch unter dem Vorbehalt der Zustimmung der ICMB-Aktionäre." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die leicht sinkende Ausfallrate bei gleichzeitig hohem Anteil von Deferrals und PIK-Lösungen deutet laut Beobachtern darauf hin, dass viele Kreditgeber Probleme eher strecken als Ausfälle offen auszuweisen – während der weiterhin aktive CLO-Markt zeigt, dass institutionelle Anleger trotzdem bereit bleiben, neues Kapital in Kreditportfolios zu stecken.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den M&A-Deals in Meldung 12, zu den Zentralbanken in Meldung 5.",
      widget: "sofr",
      terms: ["sofr", "credit-spread", "default-rate", "bdc", "direct-lending"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:nonaccrual-default", "chain:rates-to-credit"],
      sources: [
        { title: "FRED (St. Louis Fed): Secured Overnight Financing Rate (SOFR)", url: "https://fred.stlouisfed.org/series/SOFR" },
        { title: "Connect Money: Private Credit Defaults Hit Record 6.3% in Q3 – Fitch", url: "https://www.connectmoney.com/stories/private-credit-defaults-hit-record-6-3-in-q3-fitch/" },
        { title: "Alternative Credit Investor: CVC prices fourth US CLO of 2026 at $550m", url: "https://alternativecreditinvestor.com/2026/11/30/cvc-prices-fourth-us-clo-of-2026-at-550m/" },
        { title: "PR Newswire: Canyon Partners Closes $500 Million CLO, Fourth of 2026", url: "https://www.prnewswire.com/news-releases/canyon-partners-closes-500-million-clo-fourth-of-2026-302952957.html" }
      ]
    },
    /* 14 TECHNOLOGIE: JENSEN HUANG KONGRESSANHÖRUNG/NVIDIA/ANTHROPIC */
    {
      id: "tech-nvidia-huang-kongress-anthropic-12-01", cats: ["tech"], when: "Nicht-öffentliche Anhörung 1.12.2026 · öffentliche Senatsanhörung 3.12.2026",
      headline: "Nvidia-Chef Jensen Huang sagt im Kongress zu Exportkontrollen und China-Vorwürfen aus, Anthropic-Aktie springt über 100 Dollar",
      sec30: "Nvidia-CEO Jensen Huang sagte am Dienstag in einem geschlossenen, aber protokollierten Interview vor dem Foreign Affairs Committee und dem China Select Committee des US-Repräsentantenhauses aus – zu seiner früheren Beziehung zu Alice Huang und Vorwürfen, Nvidia-Chips seien über das Unternehmen Megaspeed nach China umgeleitet worden. Huang wies dies in seinem Eröffnungsstatement zurück. Eine öffentliche Anhörung vor dem Senats-Bankenausschuss folgt am 3.12. Die Anthropic-Aktie (ANT) schloss am Dienstag erstmals über 100 Dollar, nachdem J.P. Morgan eine mögliche Nasdaq-100-Aufnahme ins Spiel gebracht hatte.",
      blocks: [
        { h: "Was geschah bei der Anhörung am 1.12.?", items: [
          { tag: "fakt", text: "Huang erschien zu einem geschlossenen, beeideten und transkribierten Interview vor den Spitzen des House Foreign Affairs Committee und des House Select Committee on China; ein ursprünglich geplanter dritter Termin vor dem Intelligence Committee wurde laut Berichten aus dem Zeitplan gestrichen." }
        ]},
        { h: "Was sagte Huang in seinem Eröffnungsstatement?", items: [
          { tag: "position", text: "In seinem Eröffnungsstatement erklärte Huang laut mehreren übereinstimmenden Quellen: „NVIDIA hat alle geltenden Exportkontroll- und Sicherheitsgesetze eingehalten; NVIDIA hat keine kontrollierten Chips an Kunden verkauft, von denen das Unternehmen glaubte, dass sie Chips nach China umleiten oder umleiten würden; Megaspeed hat nach meinem besten Wissen keine Chips nach China umgeleitet; und ich glaube nicht, dass ich je sensible oder vertrauliche Informationen über NVIDIA oder anderes an Alice Huang weitergegeben habe“ (sinngemäße Übersetzung). Zu seiner Affäre mit Alice Huang sagte er laut denselben Quellen, er habe „ernste Fehler“ in seinem Privatleben gemacht und sei seiner Frau untreu gewesen.",
            ask: [{ label: "Warum entwickeln KI-Firmen eigene Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Welche Vorwürfe stehen im Raum?", items: [
          { tag: "fakt", text: "Ein Bloomberg-Bericht vom 28.11. hatte Nvidia-Blackwell-Chips (unter anderem GB300- und GB200-Server) in Rechenzentren in Shanghai identifiziert, die mit Unternehmen in Verbindung stehen, die Alice Huang zugeordnet werden; Bloomberg fand dabei keine Beweise, dass Megaspeed selbst die Hardware dorthin verbracht hatte." },
          { tag: "position", text: "Der demokratische Abgeordnete Ro Khanna sagte bei NBC „Meet the Press“ am 29.11.: „Wenn diese Chips nach Singapur gingen und Alice Huang sie dann buchstäblich über ihren Ehemann Kang Wei nach China schmuggelte und sie in von der chinesischen Regierung finanzierten Rechenzentren standen, ist das ein klarer Verstoß“ (sinngemäße Übersetzung)." }
        ]},
        { h: "Wie reagierten Nvidia-Aktie und Exportkontrollen?", items: [
          { tag: "fakt", text: "Nvidia hatte bereits am 30.11. neue interne Kontrollrollen angekündigt (Chief Compliance Officer, Chief Security Officer, Vice President für Global Intelligence and National Security) sowie ein Audit-Tool („Fleet Intelligence“) für nicht-US-Cloud-Anbieter ausgeweitet. Die Nvidia-Aktie bewegte sich am Dienstag je nach Quelle zwischen rund +1,4 und +2,7 %." }
        ]},
        { h: "Wie entwickelte sich Anthropic?", items: [
          { tag: "fakt", text: "Die Anthropic-Aktie (ANT) schloss am Dienstag laut Berichten erstmals über 100 Dollar (ein Tagesplus von rund 15,9 %), nachdem J.P. Morgan eine mögliche Aufnahme in den Nasdaq-100-Index noch im Dezember ins Spiel gebracht hatte.",
            ask: [{ label: "Mehr zu KI-Infrastruktur-Investitionen", ref: "e:ai-capex" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Nvidia zeitgleich mit der Kongressanhörung neue Compliance-Strukturen ankündigte, während Anthropic von Index-Spekulationen profitiert, zeigt laut Beobachtern zwei gegenläufige Erzählungen im KI-Sektor: zunehmende regulatorische Kontrolle bei Nvidia gegenüber fortgesetztem Anlegeroptimismus bei Anthropic. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 2.",
      terms: ["ipo"],
      followups: ["e:ai-capex", "e:custom-chips"],
      sources: [
        { title: "NPR: Congress, Nvidia, Jensen Huang hearings", url: "https://www.npr.org/2026/12/01/nx-s1-6059384/congress-nvidia-jensen-huang-hearings" },
        { title: "CBS News: Read Jensen Huang's opening statement from his closed-door congressional hearing", url: "https://www.cbsnews.com/news/nvidia-jensen-huang-alice-huang-congress-hearing/" },
        { title: "stockanalysis.com: Bloomberg identifies Nvidia's Blackwell chips at Shanghai data center linked to Alice Huang", url: "https://stockanalysis.com/news/nvidia-blackwell-chips-shanghai-site-alice-huang/" },
        { title: "CNBC: Nvidia strengthens AI chip export controls as Jensen Huang heads to Congress", url: "https://www.cnbc.com/2026/11/30/nvidia-ai-chip-export-controls-jensen-huang.html" },
        { title: "TradingKey: Anthropic Closes Above $100 for the First Time After a 15.9% Jump", url: "https://www.tradingkey.com/analysis/stocks/us-stocks/262329428-anthropic-closes-above-100-first-time-15-9-percent-jump-106-71-pivot-december-1-2026-tradingkey" }
      ]
    },
    /* 15 ENERGIE: GASPREISE/SPEICHER/STROMPREISE/ÖL */
    {
      id: "energie-gaspreise-speicher-strompreise-hormus-12-01", cats: ["energy"], when: "TTF- und Speicherstand Di 1.12.2026 · RWE-Interview 30.11.2026",
      headline: "TTF-Gaspreis gibt leicht nach, deutsche Gasspeicher sinken weiter, Ölpreis steigt wegen Golf-Eskalation",
      sec30: "Der TTF-Gaspreis gab am Dienstag nach, wobei die Angaben zum Ausmaß zwischen rund -0,3 und -2,1 % schwanken. Die deutschen Gasspeicher fielen auf rund 51,4 % (Vortag: 52,06 %); der Speicher Rehden ist nur noch zu rund 21,5 % gefüllt. RWE-Chef Markus Krebber warnte vor Preissprüngen bei Extremwetter, das DIW hält die Lage dagegen für „vor allem eine Preiskrise“, keine akute Versorgungskrise. Der Börsenstrompreis lag im November 2026 im Monatsdurchschnitt bei rund 237 Euro pro Megawattstunde. Brent-Rohöl stieg zugleich wegen der Zwischenfälle in der Straße von Hormus auf einen Tagesabschluss von 94,79 Dollar je Barrel.",
      blocks: [
        { h: "Wie entwickelte sich der TTF-Gaspreis?", items: [
          { tag: "unbestaetigt", text: "Angaben zum TTF-Gaspreis am Dienstag widersprechen sich im Ausmaß: Eine Quelle nennt einen Rückgang um 2,1 % auf rund 91 Dollar bzw. rund 83 Euro pro Megawattstunde, eine andere nur ein leichtes Minus von 0,3 % auf rund 85,60 Euro pro Megawattstunde – vermutlich wegen unterschiedlicher Erfassungszeitpunkte.",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] }
        ]},
        { h: "Wie stehen die deutschen Gasspeicher?", items: [
          { tag: "fakt", text: "Die deutschen Gasspeicher fielen auf rund 51,4 % am 1.12. (Vortag 30.11.: 52,06 %) – gegenüber rund 68 % vor einem Jahr. Der Speicher Rehden, der größte deutsche Porenspeicher, ist nur noch zu rund 21,5 % gefüllt.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Was warnte der RWE-Chef, und was hält das DIW dagegen?", items: [
          { tag: "position", text: "RWE-Chef Markus Krebber sagte der Süddeutschen Zeitung (Interview vom 30.11.): „Bei normalen Wintern reicht das“, aber bei Extremwetter oder Lieferausfällen würden die Preise „sehr stark steigen“; zudem: „Ein Energiesystem sollte nicht auf Kante genäht sein.“" },
          { tag: "position", text: "Das DIW hielt am 1.12. dagegen, die „erneute Krise in diesem Jahr“ sei „bislang vor allem eine Preiskrise“ – niedrige Füllstände bedeuteten keine akute Versorgungskrise, da wirtschaftlich unattraktive Preisabstände zwischen Sommer und Winter das Einspeichern zusätzlich erschwert hätten." }
        ]},
        { h: "Wie entwickelten sich die Strompreise?", items: [
          { tag: "fakt", text: "Der Börsenstrompreis lag im November 2026 im Monatsdurchschnitt bei rund 237 Euro pro Megawattstunde – mehr als doppelt so hoch wie im November 2025. Am 9.11. erreichte er zeitweise ein Hoch von rund 653 Euro pro Megawattstunde; das Stahlwerk Feralpi in Riesa musste deswegen laut Berichten mehrfach die Produktion unterbrechen." }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Golf-Eskalation?", items: [
          { tag: "einordnung", text: "Dass Brent-Rohöl wegen der Zwischenfälle in der Straße von Hormus auf einen Tagesabschluss von 94,79 Dollar je Barrel stieg, während die deutschen Gasspeicher gleichzeitig weiter sinken, verstärkt laut Beobachtern den Zusammenhang zwischen der Golf-Eskalation und den Energiekosten in Europa vor dem Winter.",
            ask: [{ label: "Mehr zur Golf-Eskalation und OPEC+", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: ["ttf", "brent"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "FinScans: Dutch TTF Gas Price Slips 2.1% to $91 as LNG Arbitrage Favors Europe", url: "https://finscans.com/de/news/2026/12/01/niederlaendischer-ttf-gaspreis-gibt-um-21-nach-und-notiert" },
        { title: "Telepolis: Gasspeicher-Füllstand bei 51,4 Prozent, RWE-Chef warnt vor Preissprüngen", url: "https://www.telepolis.de/article/Gasspeicher-Fuellstand-bei-51-4-Prozent-RWE-Chef-warnt-vor-Preisspruengen-11545137.html" },
        { title: "windkraft-journal.de: DIW – niedrige Gas-Füllstände bedeuten keine Versorgungskrise", url: "https://www.windkraft-journal.de/2026/12/01/diw-niedrige-gas-fuellstaende-bedeuten-keine-versorgungskrise/229914" },
        { title: "stromauskunft.de: Strompreis-Entwicklung", url: "https://www.stromauskunft.de/strompreise/strompreis-entwicklung/" },
        { title: "US News America: Brent settles at $94.79 and WTI at $86.41 as Hormuz tanker attacks lift oil nearly 5%", url: "https://usnewsamerica.com/brent-settles-at-94-79-and-wti-at-86-41-as-hormuz-tanker-attacks-lift-oil-nearly-5/" }
      ]
    }
  ],
  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 schlossen am Dienstag bei 25.558,80 bzw. 6.137,36 Punkten höher." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Eine von Nvidia angeführte KI-Aktien-Rally und stärker als erwartete US-Konjunkturdaten stützten die US-Indizes am Dienstag." },
    "yield-meaning": { tag: "fakt", story: 2, text: "Die US-10-Jahres-Rendite stieg am Dienstag erstmals seit längerem über 5 % (≈5,05–5,07 %), die Bund-Rendite auf rund 3,29 bis 3,33 %." },
    "gold-why": { tag: "unbestaetigt", story: 3, text: "Der Goldpreis bewegte sich am Dienstag uneinheitlich zwischen rund 3.605 und 3.668 Dollar je Feinunze." },
    "bitcoin-what": { tag: "unbestaetigt", story: 3, text: "Bitcoin erholte sich am Dienstag über die Marke von 60.000 Dollar, nach dem laut Berichten schlechtesten Monat seit Juni 2022." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro notierte am Dienstag mit rund 1,086 bis 1,089 Dollar nahe einem mehrmonatigen Tief, belastet von der am Markt eingepreisten Fed-Zinserhöhung im Dezember." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die Inflation im Euroraum fiel im November überraschend auf 3,7 % (Oktober: 4,0 %); die Kernrate fiel auf 2,4 %." },
    "central-banks-why": { tag: "einordnung", story: 5, text: "Sowohl Fed als auch EZB gelten im Dezember trotz sinkender Inflation als nahezu sicher auf dem Weg zu weiteren Zinserhöhungen." },
    "fed-hike": { tag: "fakt", story: 5, text: "Die Fed befindet sich in der Blackout-Periode vor der Zinsentscheidung am 9.12.; eine Erhöhung auf 4,00–4,25 % gilt als nahezu vollständig eingepreist." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Der Europäische Rat nominierte Pablo Hernández de Cos als EZB-Nachfolger; die EZB-Zinsentscheidung am 17.12. gilt mit einer Anhebung auf 2,75 % als nahezu sicher." },
    "rente-basics": { tag: "position", story: 7, text: "Arbeitsminister Alexander Schweitzer sagte, von 33 Vorschlägen der Rentenkommission seien bereits 29 oder 30 geeint; eine offizielle Bestätigung der berichteten Einigung stand aber noch aus." },
    "coalition-majority": { tag: "fakt", story: 8, text: "Umfragen vom 1.12. sehen Union und SPD zusammen nur bei rund 34 % – unterhalb einer parlamentarischen Mehrheit." },
    "landtagswahl-why": { tag: "fakt", story: 8, text: "Am 8.12. wählt der Landtag von Sachsen-Anhalt einen neuen Ministerpräsidenten; die AfD-Fraktion verfügt über 39 von in den ersten beiden Wahlgängen nötigen 42 Stimmen." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Nach weiteren Tanker-Zwischenfällen in der Straße von Hormus und Huthi-Angriffen auf Saudi-Arabien stieg Brent-Rohöl auf einen Tagesabschluss von 94,79 Dollar je Barrel (+4,8 %)." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Irans Revolutionsgarde meldete einen dritten Tanker-Zwischenfall nahe der Straße von Hormus binnen einer Woche – unabhängig nicht bestätigt." },
    "opec-plus-why": { tag: "fakt", story: 10, text: "Die OPEC+-Staaten vertagten die vollständigen Jahresquoten 2027 wegen eines Streits mit dem Irak über die Förderkapazität auf den 6.6.2027." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Die Rheinmetall-Aktie fiel am Dienstag um 0,84 % auf 767,90 Euro, während RENK und Hensoldt zulegten." },
    "nato-target": { tag: "unbestaetigt", story: 11, text: "Nur rund drei Länder beantragten kurz vor Fristende der zweiten SAFE-Runde (21,3 Mrd. Euro) Mittel; Deutschland verzichtete erneut auf einen Antrag." },
    "ev-ebitda": { tag: "fakt", story: 12, text: "Targa Resources übernimmt Kinetik Holdings in einem Cash-and-Stock-Deal im Gesamtwert von rund 13,3 Mrd. Dollar." },
    "deal-risks": { tag: "unbestaetigt", story: 12, text: "Altria prüft weiterhin nur ein mögliches Bar-Angebot für Imperial Brands, ohne genannten Preis; die britische Frist läuft bis 24.12." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Fitch meldete für Oktober eine rollierende Zwölf-Monats-Ausfallrate von 6,2 % bei Direct-Lending-Krediten, nach 6,3 % im September." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nvidia-Chef Jensen Huang sagte am Dienstag in einer nicht-öffentlichen Kongressanhörung zu Exportkontrollen und Vorwürfen rund um seine frühere Beziehung zu Alice Huang aus." },
    "gas-ttf": { tag: "unbestaetigt", story: 15, text: "Der TTF-Gaspreis gab am Dienstag laut einer Quelle um 2,1 %, laut einer anderen nur um 0,3 % nach – die Angaben weichen je nach Zeitpunkt deutlich ab." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher fielen auf rund 51,4 %; der Speicher Rehden ist nur noch zu rund 21,5 % gefüllt." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Auf welchen Wert fiel die Flash-Inflationsrate im Euroraum für November 2026 laut Eurostat?",
      options: ["3,7 %", "4,0 %", "2,6 %", "2,4 %"],
      answer: 0,
      explain: "Eurostat meldete für November 2026 eine Flash-Inflationsrate von 3,7 % im Euroraum, nach 4,0 % im Oktober – unter der Markterwartung von rund 3,8 bis 3,9 %. Die Kernrate fiel auf 2,4 %."
    },
    {
      topic: "Märkte", type: "Fakt", story: 2,
      q: "Über welche Marke stieg die Rendite zehnjähriger US-Staatsanleihen am Dienstag, 1.12.2026, erstmals seit längerem?",
      options: ["2 %", "3 %", "4 %", "5 %"],
      answer: 3,
      explain: "Stärker als erwartete US-Konjunkturdaten (ISM-Index, JOLTS-Stellenangebote) trieben die US-Zehnjahresrendite am Dienstag auf rund 5,05 bis 5,07 % – erstmals seit längerem über die Marke von 5 %."
    },
    {
      topic: "Geopolitik", type: "Zusammenhang", story: 10,
      q: "Angenommen, es käme in den kommenden Wochen zu weiteren Tanker-Zwischenfällen in der Straße von Hormus. Was würde das laut der Logik der Berichte vom 1.12.2026 am ehesten wahrscheinlicher machen?",
      options: ["Einen sinkenden Brent-Preis wegen eines globalen Angebotsüberschusses", "Weiter steigende Risikoprämien beim Ölpreis", "Eine automatische Aufhebung der OPEC+-Förderquoten", "Eine sofortige, dauerhafte Wiedereröffnung der Straße von Hormus"],
      answer: 1,
      explain: "Brent-Rohöl stieg am 1.12. bereits nach dem dritten gemeldeten Tanker-Zwischenfall binnen einer Woche auf einen Tagesabschluss von 94,79 Dollar; weitere Zwischenfälle würden laut dieser Logik die Risikoprämie eher erhöhen als senken."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 7,
      q: "Was berichteten Medien in der Nacht zum 1.12.2026 zum Koalitionsgipfel über die Rente?",
      options: ["Die Koalition habe sich laut Berichten auf eine stufenweise Verkürzung der abschlagsfreien Rente nach 45 Jahren verständigt", "Die Koalition sei endgültig gescheitert und zurückgetreten", "Die Rente mit 63 werde vollständig und sofort abgeschafft", "Der Gesetzentwurf sei noch in derselben Nacht im Bundestag verabschiedet worden"],
      answer: 0,
      explain: "Mehrere Medien berichteten übereinstimmend, Union und SPD hätten sich nach einem nächtlichen Spitzengespräch auf eine stufenweise Verkürzung des Vorlaufs der abschlagsfreien Rente nach 45 Beitragsjahren verständigt; eine offizielle Bestätigung stand aber noch aus."
    },
    {
      topic: "Technologie", type: "Zusammenhang", story: 14,
      q: "Angenommen, der Senats-Bankenausschuss würde bei der öffentlichen Anhörung am 3.12.2026 neue, von Jensen Huang nicht entkräftete Belege zu den in Shanghai gefundenen Blackwell-Chips vorlegen. Was würde das laut der Logik dieser Woche am ehesten für Nvidias Exportkontrollen bedeuten?",
      options: ["Eine Lockerung der Exportkontrollen für Südostasien und China", "Zusätzlichen Druck auf weitere Verschärfungen, da Nvidia bereits als Reaktion neue Kontrollrollen eingeführt hat", "Keinen Zusammenhang, da Exportkontrollen laut den Quellen unabhängig von Kongressanhörungen beschlossen werden", "Eine automatische Aufhebung aller US-Chip-Exportbeschränkungen gegenüber China"],
      answer: 1,
      explain: "Nvidia hatte bereits vor der Anhörung neue Compliance-Rollen und ein Audit-Tool für nicht-US-Cloud-Anbieter eingeführt; neue, unwiderlegte Belege zu den in Shanghai gefundenen Chips würden den politischen Druck für weitere Verschärfungen laut der Logik dieser Woche eher erhöhen als verringern."
    }
  ]
};
