// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-03",
  dateLabel: "Donnerstag, 3. Dezember 2026",
  updatedLabel: "Recherchestand 03.12.2026",
  marketNote: "Diese Ausgabe entsteht am Donnerstag, 3.12.2026, am Vormittag (MEZ) – vor Handelsschluss in Europa und den USA. DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite und Dow Jones zeigen daher die Schlussstände vom Mittwoch, 2.12.2026; ebenso die Renditen von US- und Bundesanleihen. Gold, Brent-Rohöl und Bitcoin handeln dagegen durchgehend oder nahezu durchgehend; die hier angegebenen Werte sind Stände vom Donnerstagvormittag bzw., wo keine aktuelleren Angaben vorlagen, vom Mittwochnachmittag. Weil verschiedene Anbieter und Zeitpunkte bei Gold, Bitcoin und Brent teils deutlich abweichende Werte zeigen, sind diese Angaben unten als unbestätigter Bereich gekennzeichnet.",

  top: [
    { text: "Der DAX schloss am Mittwoch bei 25.801,24 Punkten (+0,95 %) und der Euro Stoxx 50 bei 6.210,59 Punkten (+1,19 %) – beide auf dem höchsten Stand seit rund zwei Wochen, gestützt von einer Pharma-Rally und starken Airbus-Auslieferungszahlen.", ref: "s:1" },
    { text: "Nvidia-Chef Jensen Huang räumte laut Ausschussmitgliedern in einer nichtöffentlichen Kongressanhörung ein, dass einige Nvidia-Chips nach China umgeleitet worden seien; am Donnerstag folgt eine öffentliche Senatsanhörung.", ref: "s:14" },
    { text: "Nach weiteren gemeldeten Tanker-Zwischenfällen in der Straße von Hormus stieg Brent-Rohöl den dritten Tag in Folge auf rund 95 bis 96 Dollar je Barrel.", ref: "s:10" },
    { text: "Der Bundestag beschloss den Haushalt 2027 mit einer Rekordneuverschuldung, während sich Union und SPD laut Berichten einem Rentenkompromiss nähern, der offiziell noch nicht bestätigt ist.", ref: "s:7" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.801,24 Pkt.", change: "+242,44 Pkt. / +0,95 % ggü. Dienstagsschluss (25.558,80 Pkt.)", dir: "up", asof: "Schlussstand Mi 2.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der DAX baute seine Erholung vom Dienstag am Mittwoch weiter aus und erreichte den höchsten Stand seit rund zwei Wochen." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Käufe bei Pharma- und Luftfahrtwerten stützten den Index: Airbus stieg laut Berichten um 4,4 bis 6,4 % nach einer gemeldeten starken Novemberauslieferung von 83 Flugzeugen, während ein schwächer als erwarteter US-Arbeitsmarktbericht (ADP) am Markt als Hoffnung auf eine vorsichtigere Fed gelesen wurde (mehr in Meldung 5)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zur Nvidia-Kongressanhörung und zur Nasdaq in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "aktiencheck.de: DAX-Tagesbilanz – 25.801 Punkte nach Airbus-Sprung, welche Termine entscheiden den Dezember", url: "https://aktiencheck.de/artikel/dax-tagesbilanz-25801-punkte-nach-airbus-sprung-welche-termine-entscheiden-den" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.210,59 Pkt.", change: "+1,19 % ggü. Dienstagsschluss (≈6.137 Pkt.)", dir: "up", asof: "Schlussstand Mi 2.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Treiber", text: "Eine Pharma-Rally – angeführt von Argenx mit einem Tagesplus von rund 17 % nach positiven Phase-3-Studiendaten – trieb den Index auf ein Zweiwochenhoch." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Neben Argenx stützten Bankenwerte (UniCredit, BNP Paribas je über +2 %) und Inditex (+1,8 % nach besser als erwarteten Ergebnissen) den Index; auch positive Vorgaben von der Wall Street wirkten unterstützend."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 Closes 1.19% Higher on Pharma Rally", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-closes-1-19-prozent-higher-on-pharma-rally/70586814" }
    },
    "sp500": {
      label: "S&P 500", value: "7.401,26 Pkt.", change: "-2,94 Pkt. / -0,04 % ggü. Dienstagsschluss (7.404,20 Pkt.)", dir: "flat", asof: "Schlussstand Mi 2.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Woche", text: "Der Index bewegt sich die fünfte Sitzung in Folge in einer engen Spanne, während einzelne Sektoren deutlich auseinanderlaufen." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Eine Kapitalrotation aus Technologie-/Chipwerten in Gesundheit und Finanzen (u.a. Amgen +3,4 %, UnitedHealth +2,5 %) hielt den Gesamtindex nahezu unverändert; Anleger warteten zudem auf die Erstanträge auf Arbeitslosenhilfe und den Fed-Entscheid am 9.12."
        ]
      },
      important: [
        { area: "Zentralbanken", text: "Mehr zur Fed-Zinsentscheidung und den US-Arbeitsmarktdaten in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "247wallst.com: Money Rotated Inside the Market as the Dow Added 364 Points", url: "https://247wallst.com/cards/money-rotated-inside-the-market-the-dow-added-364-points-wh-gspc-market-bell-01m8w95bej9pdr49dcrybjgv7q" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.689,01 Pkt.", change: "-0,45 % ggü. Dienstagsschluss (24.800,05 Pkt.)", dir: "down", asof: "Schlussstand Mi 2.12.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Einzelwerte", text: "Nvidia fiel laut Berichten um rund 3,2 % auf 151,72 Dollar, Marvell um rund 7 % trotz angehobener Umsatzprognose; Salesforce verlor nachbörslich rund 10 bis 11 % wegen einer schwachen Prognose." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Kongressanhörung von Nvidia-Chef Jensen Huang belastete die Aktie: Laut Ausschussmitgliedern räumte er ein, dass einige Nvidia-Chips nach China umgeleitet worden seien (mehr in Meldung 14); zugleich fiel ein schwächer als erwarteter ADP-Bericht auf (76.000 statt erwarteter 80.000 neue Stellen)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und Jensen Huang in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "TradingKey: Dow Rises, Nasdaq Slips as Nvidia Falls After Huang Testimony", url: "https://www.tradingkey.com/analysis/stocks/us-stocks/262332070-dow-rises-nasdaq-slips-as-nvidia-falls-after-huang-testimony-tradingkey" }
    },
    "dow": {
      label: "Dow Jones", value: "51.257,32 Pkt.", change: "+321,99 Pkt. / +0,63 % ggü. Dienstagsschluss (50.935,33 Pkt.)", dir: "up", asof: "Schlussstand Mi 2.12.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Serie", text: "Der Dow gewann die siebte Sitzung in Folge – die längste Gewinnserie seit Mai 2025." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Gesundheits- und Finanzwerte (Amgen, UnitedHealth) trieben den Index, während Technologiewerte wegen der Nvidia-Anhörung nachgaben – ein Rotationseffekt weg von Mega-Cap-Tech."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur US-Zehnjahresrendite und den Konjunkturdaten in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "Yahoo Finance/Motley Fool: Stock Market Today, Dec. 2", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-dec-2-222309769.html" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,0851–1,0862", change: "≈ -0,4 % ggü. EZB-Referenzkurs Vortag (1,0907), 20-Monatstief", dir: "down", asof: "Stand Mi 2./Do 3.12.26, früher Handel", story: 5, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben rund 1,09 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Dollar-Stärke", text: "Der Dollar profitiert laut Berichten vom Renditevorteil der USA und von der Erwartung einer Fed-Zinserhöhung am 9.12." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Steigende US-Anleiherenditen (Zehnjahresrendite nahe 5,08 %) und robuste US-Konjunkturdaten stützten den Dollar; zugleich wirken die steigenden Ölpreise laut einer Analyse als zusätzlicher Treiber für den Dollar als vermeintlich „sicheren Hafen“ (mehr in Meldung 5 und 10)."
        ]
      },
      important: [
        { area: "Zentralbanken", text: "Mehr zur Fed-Zinsentscheidung in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "aktiencheck.de: Euro-Dollar-Tief seit April 2025 bei 1,0851 – wie lange hält der Zinsvorteil der USA?", url: "https://aktiencheck.de/artikel/euro-dollar-tief-seit-april-2025-bei-10851-wie-lange-haelt-der-zinsvorteil-der" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 5,06–5,08 %", change: "weiterhin über der 5-%-Marke, kaum verändert ggü. Dienstag (≈5,05–5,07 %)", dir: "up", asof: "Schlussstand Mi 2.12.26 / Stand Do 3.12.26 Vormittag", story: 5, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 5 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Woche voraus", text: "Der US-Arbeitsmarktbericht (Erstanträge) am Donnerstag und weitere Daten vor der Fed-Sitzung am 9.12. gelten als nächste wichtige Marken." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Ein schwächer als erwarteter ADP-Bericht (76.000 neue Stellen) milderte den Aufwärtsdruck nur leicht; der Markt preist laut CME FedWatch weiterhin mit rund 99 % Wahrscheinlichkeit eine Fed-Zinserhöhung am 9.12. ein (mehr in Meldung 5)."
        ]
      },
      important: [
        { area: "US-Arbeitsmarkt", text: "Mehr zu den US-Konjunkturdaten und der Fed in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "CNBC: Treasury yields hold near 5% ahead of Fed decision", url: "https://www.cnbc.com/amp/2026/12/02/treasury-yields-bonds-fed.html" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,32–3,35 %", change: "≈ +1 Basispunkt ggü. Dienstag, nahe Zweiwochenhoch", dir: "up", asof: "Stand Mi 2.12.26, Nachmittag", story: 6, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "EZB-Erwartung", text: "Der Markt preist für die EZB-Sitzung am 17.12. mit rund 98 bis 99 % Wahrscheinlichkeit eine Anhebung des Einlagensatzes von 2,50 auf 2,75 % ein." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Aussagen von EZB-Chefvolkswirt Philip Lane und Bundesbank-Präsident Joachim Nagel, die laut Berichten einen weiteren Zinsschritt unterstützen, sowie der Mitzieheffekt der hohen US-Renditen hielten die Bund-Rendite nahe ihrem höchsten Stand seit zwei Wochen (mehr in Meldung 6)."
        ]
      },
      important: [
        { area: "EZB", text: "Mehr zur EZB-Zinsentscheidung und zur Lagarde-Nachfolge in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "aktiencheck.de: Bundesanleihen – Rendite der Zehnjährigen bei 3,33 Prozent, wie viel noch?", url: "https://aktiencheck.de/artikel/bundesanleihen-dezember-ohne-bund-auktion-zehnjaehrige-bei-333-prozent-wie-viel" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.640–3.660 $", change: "Mi +54,10 $ / +1,50 % ggü. Dienstag, Do-Vormittag leichter Rückzug", dir: "up", asof: "Stand Mi 2.12.26 PM / Do 3.12.26 Vormittag", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.640 bis 3.660 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Woche", text: "Gold erholt sich von den starken Novemberverlusten (laut Berichten über 6 % im Monat)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Ein schwächer als erwarteter ADP-Bericht (76.000 statt erwarteter 80.000 neue Stellen, Oktoberwert nach unten revidiert) dämpfte laut Berichten die Sorge vor dauerhaft hohen Zinsen und trieb den Goldpreis am Mittwoch um rund 1,5 % nach oben; am Donnerstagvormittag gab der Preis einen Teil davon wieder ab."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Kurs ebenfalls in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "Kitco: Gold Gains $54, Silver Jumps Over 3% Despite Rising Yields, Hawkish Fed", url: "https://www.kitco.com/news/article/2026-12-02/gold-gains-54-silver-jumps-over-3-despite-rising-yields-hawkish-fed" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 95–96 $", change: "dritter Gewinntag in Folge, in der Woche uneinheitlich zwischen rund +2 und +6 % je nach Quelle", dir: "up", asof: "Stand Do 3.12.26, früher Morgen (≈95,53 $, unbestätigter Bereich)", story: 10, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "Monat", text: "Auf Sicht von 30 Tagen liegt Brent laut einer Quelle dennoch noch rund 13 % niedriger als Anfang November – ein Hinweis auf die hohe Schwankungsbreite der vergangenen Wochen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Irans Revolutionsgarde meldete weitere Zwischenfälle an mehreren Tankern nahe der Straße von Hormus; eine unabhängige Bestätigung liegt nicht vor (mehr in Meldung 10). Gegenläufig wirkt ein nach Berichten hohes Angebot, u.a. durch saudische Förderung auf einem Mehrjahreshoch."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und den Huthi-Angriffen in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "OilPrice.com: Brent Tops $96 as Iran Reports Two More Tanker Mine Strikes", url: "https://oilprice.com/Latest-Energy-News/World-News/Brent-Tops-96-as-Iran-Reports-Two-More-Tanker-Mine-Strikes.html" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 58.800–61.400 $", change: "uneinheitlich, Schwerpunkt um 59.000 $ – ein kurzer Ausreißer auf rund 61.400 $ wurde wieder abgegeben", dir: "flat", asof: "Stand Do 3.12.26 Vormittag (unbestätigter Bereich)", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 58.800 und 61.400 US-Dollar, je nach Quelle und Zeitpunkt. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Zinsen", text: "Steigende US-Anleiherenditen über 5 % machen zinslose Anlagen wie Bitcoin laut Berichten vergleichsweise unattraktiver." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Rekord-Abflüsse aus US-Spot-Bitcoin-ETFs (rund 5,78 Mrd. Dollar), ein Dollar-Index nahe einem Mehrjahreshoch sowie eine Korrelation zur Schwäche bei KI-Aktien infolge der Nvidia-Kongressanhörung."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zum Goldpreis und zum Euro-Dollar-Kurs ebenfalls in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "CoinDesk Daybook: Bitcoin Hobbled as U.S. 10-Year Yield Tops 5%", url: "https://www.coindesk.com/daybook-us/2026/12/02/bitcoin-hobbled-as-u-s-10-year-yield-tops-5-nasdaq-nvidia-stabilize" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 MITTWOCH */
    {
      id: "markets-dax-eurostoxx-mittwoch-pharma-airbus-12-03", cats: ["markets"], when: "Schlussstand Mi 2.12.2026",
      headline: "DAX und Euro Stoxx 50 schließen am Mittwoch deutlich fester, Pharma-Rally und Airbus-Auslieferungen stützen",
      sec30: "Der DAX schloss am Mittwoch bei 25.801,24 Punkten (+0,95 % ggü. Dienstagsschluss 25.558,80 Punkte), der Euro Stoxx 50 bei 6.210,59 Punkten (+1,19 %) – beide auf dem höchsten Stand seit rund zwei Wochen. Eine Pharma-Rally, angeführt von Argenx mit einem Tagesplus von rund 17 %, sowie starke Airbus-Auslieferungszahlen trieben die Indizes.",
      blocks: [
        { h: "Wie entwickelten sich DAX und Euro Stoxx 50 am Mittwoch?", items: [
          { tag: "fakt", text: "Der DAX schloss am Mittwoch bei 25.801,24 Punkten (+242,44 Punkte bzw. +0,95 % ggü. Dienstagsschluss 25.558,80 Punkte). Der Euro Stoxx 50 schloss bei 6.210,59 Punkten (+1,19 % ggü. rund 6.137 Punkten) – beide Indizes erreichten damit den höchsten Stand seit rund zwei Wochen.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Welche Einzelwerte bewegten die Indizes?", items: [
          { tag: "fakt", text: "Im DAX stieg Airbus laut Berichten um 4,4 bis 6,4 % nach einer gemeldeten Novemberauslieferung von 83 Flugzeugen; Daimler Truck legte nach Aufnahme in eine Citigroup-Favoritenliste um rund 3,2 % zu. Munich Re (-0,8 %) und Hannover Rück (-0,5 %) gehörten nach einer Warnung von Goldman Sachs zum Rückversicherungssektor zu den Verlierern. Im Euro Stoxx 50 sprang die Biotech-Firma Argenx laut Berichten um rund 17 % nach positiven Phase-3-Studiendaten; die Bankenwerte UniCredit und BNP Paribas gewannen je über 2 %, Inditex legte nach besser als erwarteten Ergebnissen um 1,8 % zu." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Pharma- und Luftfahrtwerte die Indizes trotz der laufenden Kontroverse um Nvidia und schwankender US-Vorgaben stützten, zeigt laut Beobachtern, dass einzelne Unternehmensnachrichten die Marktstimmung an diesem Tag stärker prägten als die großen Linien aus Geopolitik und Zentralbankpolitik. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD/Brent in Meldung 3.",
      terms: ["rendite"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "aktiencheck.de: DAX-Tagesbilanz – 25.801 Punkte nach Airbus-Sprung, welche Termine entscheiden den Dezember", url: "https://aktiencheck.de/artikel/dax-tagesbilanz-25801-punkte-nach-airbus-sprung-welche-termine-entscheiden-den" },
        { title: "ARIVA.DE/dpa-AFX: ROUNDUP – Aktien Frankfurt Schluss – DAX setzt Erholung fort", url: "https://www.ariva.de/news/roundup-aktien-frankfurt-schluss-dax-setzt-erholung-12228284" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 Closes 1.19% Higher on Pharma Rally", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-closes-1-19-prozent-higher-on-pharma-rally/70586814" },
        { title: "ARIVA.DE/dpa-AFX: ROUNDUP – Aktien Europa Schluss – Gewinne treiben EuroStoxx auf", url: "https://www.ariva.de/news/roundup-aktien-europa-schluss-gewinne-treiben-eurostoxx-auf-12228294" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES MITTWOCH + UST10 ÜBER 5 PROZENT */
    {
      id: "markets-us-indizes-mittwoch-nvidia-rendite-ueber-5-prozent-12-03", cats: ["markets"], when: "Schlussstand Mi 2.12.2026",
      headline: "Dow gewinnt siebte Sitzung in Folge, Nasdaq gibt wegen Nvidia nach, US-Zehnjahresrendite bleibt über 5 Prozent",
      sec30: "Der Dow Jones schloss am Mittwoch bei 51.257,32 Punkten (+0,63 %), die siebte Gewinnsitzung in Folge. Der S&P 500 schloss mit 7.401,26 Punkten (-0,04 %) praktisch unverändert, die Nasdaq Composite fiel um 0,45 % auf 24.689,01 Punkte, belastet von einem Kursrückgang bei Nvidia nach der Kongressanhörung von CEO Jensen Huang. Die Rendite zehnjähriger US-Staatsanleihen blieb mit rund 5,06 bis 5,08 % über der Marke von 5 Prozent.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Mittwoch?", items: [
          { tag: "fakt", text: "Dow Jones: 51.257,32 Punkte (+321,99 Punkte bzw. +0,63 %) – siebter Gewinntag in Folge, die längste Serie seit Mai 2025. S&P 500: 7.401,26 Punkte (-2,94 Punkte bzw. -0,04 %), die fünfte Sitzung in enger Handelsspanne. Nasdaq Composite: 24.689,01 Punkte (-0,45 %), nach drei vorherigen Gewinntagen.",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Warum fiel die Nasdaq, während Dow und S&P kaum nachgaben?", items: [
          { tag: "fakt", text: "Nvidia fiel laut Berichten um rund 3,2 % auf 151,72 Dollar, nachdem Ausschussmitglieder erklärt hatten, Firmenchef Jensen Huang habe in einer nichtöffentlichen Kongressanhörung eingeräumt, dass einige Nvidia-Chips nach China umgeleitet worden seien. Marvell verlor rund 7 % trotz einer angehobenen Umsatzprognose, Salesforce fiel nachbörslich rund 10 bis 11 % wegen einer schwachen Prognose. Gleichzeitig trieben Gesundheits- und Finanzwerte (Amgen +3,4 %, UnitedHealth +2,5 %) den Dow – eine Kapitalrotation weg von Technologie-/Chipwerten.",
            ask: [{ label: "Mehr zu Nvidia und Jensen Huang", ref: "s:14" }] }
        ]},
        { h: "Warum blieb die US-Zehnjahresrendite über 5 Prozent?", items: [
          { tag: "fakt", text: "Die Zehnjahresrendite lag am Mittwoch und Donnerstagvormittag bei rund 5,06 bis 5,08 % – weiterhin über der psychologisch wichtigen 5-%-Marke, die sie am Dienstag erstmals seit längerem übersprungen hatte. Ein am Mittwoch veröffentlichter ADP-Bericht fiel mit 76.000 neuen Stellen im Privatsektor etwas schwächer aus als die erwarteten 80.000 (Oktoberwert nach unten auf 67.000 revidiert), dämpfte den Renditeanstieg aber nur leicht.",
            ask: [{ label: "Was bedeutet eine Rendite von 5 %?", ref: "n:ust10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Dow und S&P 500 kaum auf die Nvidia-Kontroverse reagierten, während die Nasdaq spürbar nachgab, deutet laut Beobachtern darauf hin, dass Anleger die Vorwürfe rund um Exportkontrollen bislang eher als spezifisches Nvidia- und Chip-Thema statt als breiteres Marktrisiko einordnen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu den US-Konjunkturdaten und der Fed", ref: "s:5" }] }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, die US-Konjunkturdaten und die Fed in Meldung 5, Nvidia und Jensen Huang in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "chain:nasdaq-why"],
      sources: [
        { title: "247wallst.com: Money Rotated Inside the Market as the Dow Added 364 Points", url: "https://247wallst.com/cards/money-rotated-inside-the-market-the-dow-added-364-points-wh-gspc-market-bell-01m8w95bej9pdr49dcrybjgv7q" },
        { title: "TradingKey: Dow Rises, Nasdaq Slips as Nvidia Falls After Huang Testimony", url: "https://www.tradingkey.com/analysis/stocks/us-stocks/262332070-dow-rises-nasdaq-slips-as-nvidia-falls-after-huang-testimony-tradingkey" },
        { title: "Yahoo Finance/Motley Fool: Stock Market Today, Dec. 2", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-dec-2-222309769.html" },
        { title: "CNBC: Treasury yields hold near 5% ahead of Fed decision", url: "https://www.cnbc.com/amp/2026/12/02/treasury-yields-bonds-fed.html" }
      ]
    },
    /* 3 MÄRKTE: GOLD/BITCOIN/EURUSD CROSS-ASSET */
    {
      id: "markets-gold-bitcoin-eurusd-mittwoch-donnerstag-12-03", cats: ["markets"], when: "Stand Mi 2./Do 3.12.2026, unterschiedliche Zeitpunkte",
      headline: "Gold legt nach schwachem US-Arbeitsmarktbericht zu, Bitcoin pendelt um 59.000 Dollar, Euro fällt auf 20-Monatstief",
      sec30: "Der Goldpreis stieg am Mittwoch um rund 1,5 % auf etwa 3.660 Dollar je Feinunze, nachdem ein schwächer als erwarteter US-Arbeitsmarktbericht (ADP) veröffentlicht wurde; am Donnerstagvormittag gab der Preis einen Teil des Anstiegs wieder ab. Bitcoin bewegte sich zwischen rund 58.800 und 61.400 Dollar, mit Schwerpunkt um 59.000 Dollar. Der Euro fiel auf ein 20-Monatstief von rund 1,085 bis 1,086 Dollar. Brent-Rohöl kletterte unterdessen weiter auf rund 95 bis 96 Dollar je Barrel – mehr dazu in Meldung 10.",
      blocks: [
        { h: "Wie entwickelte sich der Goldpreis?", items: [
          { tag: "fakt", text: "Der Goldpreis stieg am Mittwoch laut Kitco um 54,10 Dollar bzw. 1,5 % auf 3.659,70 Dollar je Feinunze; am Donnerstagvormittag gab der Preis einen Teil des Anstiegs auf rund 3.640 Dollar wieder ab. Als Hintergrund nennen Berichte den schwächer als erwarteten ADP-Beschäftigungsbericht (76.000 statt 80.000 erwartete neue Stellen), der Sorgen vor dauerhaft hohen Zinsen dämpfte.",
            ask: [{ label: "Warum gilt Gold als Krisenwährung?", ref: "n:gold" }] }
        ]},
        { h: "Wie entwickelten sich Bitcoin und der Euro?", items: [
          { tag: "unbestaetigt", text: "Angaben zum Bitcoin-Kurs schwanken je nach Quelle und Zeitpunkt zwischen rund 58.800 und 61.400 Dollar; die meisten Quellen für Donnerstagvormittag nennen einen Schwerpunkt um 59.000 Dollar, nachdem ein kurzer Ausreißer auf rund 61.400 Dollar am Mittwoch wieder abgegeben wurde." },
          { tag: "fakt", text: "Der Euro fiel auf ein 20-Monatstief von rund 1,0851 bis 1,0862 Dollar (EZB-Referenzkurs 1,0856 Dollar); als Hintergrund nennen Berichte den Renditevorteil der USA sowie die am Markt eingepreiste Fed-Zinserhöhung im Dezember.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Gold zulegt, während Bitcoin seitwärts tendiert, zeigt laut Beobachtern, dass Anleger an diesem Tag zwischen klassischen und digitalen Wertspeichern unterschiedlich reagierten – während steigende US-Renditen beide Anlageklassen grundsätzlich belasten. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, die Golf-Eskalation und der Ölpreis in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning"],
      sources: [
        { title: "Kitco: Gold Gains $54, Silver Jumps Over 3% Despite Rising Yields, Hawkish Fed", url: "https://www.kitco.com/news/article/2026-12-02/gold-gains-54-silver-jumps-over-3-despite-rising-yields-hawkish-fed" },
        { title: "CoinDesk Daybook: Bitcoin Hobbled as U.S. 10-Year Yield Tops 5%", url: "https://www.coindesk.com/daybook-us/2026/12/02/bitcoin-hobbled-as-u-s-10-year-yield-tops-5-nasdaq-nvidia-stabilize" },
        { title: "Berliner Zeitung: US-Dollar/Euro-Wechselkurs – was Reisende jetzt wissen müssen", url: "https://www.berliner-zeitung.de/article/us-dollar-euro-wechselkurs-usa-reisen-10659451" },
        { title: "aktiencheck.de: Euro-Dollar-Tief seit April 2025 bei 1,0851 – wie lange hält der Zinsvorteil der USA?", url: "https://aktiencheck.de/artikel/euro-dollar-tief-seit-april-2025-bei-10851-wie-lange-haelt-der-zinsvorteil-der" }
      ]
    },
    /* 4 WIRTSCHAFT: EUROZONE-PMI DIVERGENZ + INFLATION */
    {
      id: "wirtschaft-eurozone-pmi-divergenz-inflation-12-03", cats: ["economy"], when: "Veröffentlichung PMI 1.–3.12.2026 · Inflation Eurostat 1.12.2026",
      headline: "Eurozone-Wirtschaft wächst fünften Monat in Folge, Kluft zwischen Deutschland und Frankreich wächst",
      sec30: "Der Composite-Einkaufsmanagerindex für die Eurozone lag im November bei 51,7 Punkten (fünfter Wachstumsmonat in Folge), während sich die Entwicklung der großen Volkswirtschaften deutlich auseinanderbewegte: Deutschland erreichte mit 55,0 Punkten ein 56-Monats-Hoch, Frankreich fiel mit 46,2 Punkten weiter in die Kontraktion. Die am Dienstag gemeldete Inflation im Euroraum war im November überraschend auf 3,7 % gefallen.",
      blocks: [
        { h: "Wie entwickelte sich die Wirtschaft im Euroraum laut den Einkaufsmanagerindizes?", items: [
          { tag: "fakt", text: "Der Composite-PMI für die Eurozone (S&P Global/HCOB) lag im November bei 51,7 Punkten, unverändert ggü. Oktober und leicht unter der Erwartung von 51,9 – der fünfte Monat in Folge über der Wachstumsschwelle von 50. Der separate Einkaufsmanagerindex für die Industrie lag bei 52,9 Punkten und damit höher als erwartet.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Wie unterscheiden sich Deutschland und Frankreich?", items: [
          { tag: "fakt", text: "Deutschland erreichte mit einem Composite-PMI von 55,0 Punkten den höchsten Stand seit 56 Monaten, während Frankreich mit 46,2 Punkten weiterhin deutlich in der Kontraktion verblieb. Diese Kluft zwischen den beiden größten Volkswirtschaften der Eurozone gehört laut Berichten zu den auffälligsten Trends der aktuellen Konjunkturdaten." }
        ]},
        { h: "Wie stand die Inflation zuletzt?", items: [
          { tag: "fakt", text: "Eurostat hatte am Dienstag für November eine Flash-Inflationsrate von 3,7 % im Euroraum gemeldet (Oktober: 4,0 %), unter der Markterwartung; die Kernrate fiel auf rund 2,2 bis 2,4 % (Angaben unterscheiden sich leicht je nach Quelle). Deutschland meldete eine nationale Inflationsrate von 2,6 % (Oktober: 2,8 %), der HVPI lag bei 2,7 %. Finale Zahlen für den Euroraum folgen am 17.12., für Deutschland am 10.12." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass robustes Wachstum in Deutschland auf eine schrumpfende Wirtschaft in Frankreich trifft, während die Inflation im gesamten Euroraum zugleich fällt, erschwert laut Beobachtern eine einheitliche Zinspolitik der EZB für alle Mitgliedstaaten – mehr dazu in Meldung 6.",
            ask: [{ label: "Mehr zur EZB-Zinsentscheidung", ref: "s:6" }] }
        ]}
      ],
      reaction: "Mehr zur EZB-Zinsentscheidung und zur Lagarde-Nachfolge in Meldung 6, zu den US-Konjunkturdaten in Meldung 5.",
      terms: ["inflation", "kerninflation"],
      followups: ["e:inflation-what", "e:central-banks-why"],
      sources: [
        { title: "Eurostat: Euro area annual inflation down to 3.7%", url: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap" },
        { title: "Euronews: Eurozone inflation drops to 3.7% — where did inflation ease most?", url: "https://www.euronews.com/2026/12/01/eurozone-inflation-drops-to-37-where-did-inflation-ease-most" },
        { title: "S&P Global: HCOB Eurozone Composite PMI", url: "https://www.pmi.spglobal.com/Public/Home/PressRelease/85a7e7b2b2864290b945f2bd8d7c41eb" },
        { title: "FXStreet: Eurozone HCOB Manufacturing PMI arrives higher than expected at 52.9 in November", url: "https://www.fxstreet.com/news/eurozone-hcob-manufacturing-pmi-arrives-higher-than-expected-at-529-in-november-202611230904" }
      ]
    },
    /* 5 WIRTSCHAFT: FED/US-ARBEITSMARKT/WALLER-WILLIAMS */
    {
      id: "wirtschaft-fed-arbeitsmarkt-waller-williams-12-03", cats: ["economy"], when: "Daten veröffentlicht Ende Nov./1.–2.12.2026 · Fed-Entscheidung 9.12.2026",
      headline: "US-Arbeitsmarktdaten fallen uneinheitlich aus, Fed-Vertreter uneins über Tempo der nächsten Zinsschritte",
      sec30: "Der private ADP-Beschäftigungsbericht zeigte für November nur 76.000 neue Stellen (erwartet: 80.000), während der offizielle Bericht des Arbeitsministeriums für November ein Plus von 64.000 Stellen bei einer auf 4,6 % gestiegenen Arbeitslosenquote auswies. Die Fed befindet sich vor ihrer Zinsentscheidung am 9.12. in der Blackout-Periode; der Markt preist mit rund 99 % eine Erhöhung auf 4,00 bis 4,25 % ein. Fed-Gouverneur Christopher Waller und New-York-Fed-Chef John Williams äußerten sich zuvor öffentlich uneins über das richtige Tempo.",
      blocks: [
        { h: "Wie fielen die jüngsten US-Arbeitsmarktdaten aus?", items: [
          { tag: "fakt", text: "Der private ADP-Bericht meldete für November 76.000 neue Stellen im Privatsektor (Erwartung: 80.000); der Oktoberwert wurde auf 67.000 nach unten revidiert. Der offizielle Bericht des Arbeitsministeriums (BLS) wies für Oktober einen Stellenverlust von 105.000 aus, für November ein Plus von 64.000 – die Arbeitslosenquote stieg auf 4,6 %, den höchsten Stand seit September 2021. Die JOLTS-Stellenangebote lagen im Oktober bei 7,739 Millionen, über der Erwartung von rund 7,46 Millionen.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Wie steht es um die Fed-Zinsentscheidung am 9.12.?", items: [
          { tag: "fakt", text: "Die Fed befindet sich seit dem 28.11. in der Blackout-Periode vor der Zinsentscheidung am 9.12. Der aktuelle Leitzins liegt bei 3,75 bis 4,00 %; laut CME FedWatch preist der Markt mit rund 99 % Wahrscheinlichkeit eine Erhöhung auf 4,00 bis 4,25 % ein.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Worüber sind sich Fed-Vertreter uneinig?", items: [
          { tag: "position", text: "Fed-Gouverneur Christopher Waller sagte, eine Erhöhung um 50 Basispunkte im Dezember solle in Betracht gezogen werden, falls die Inflation weiter anziehe; man müsse der Öffentlichkeit notfalls einen Schock versetzen, um die Glaubwürdigkeit der Fed zu sichern (sinngemäße Übersetzung). New-York-Fed-Präsident John Williams widersprach: Die Lage rechtfertige keinen dramatischen Schritt; er sei aber offen für Erhöhungen auf mehreren aufeinanderfolgenden Sitzungen (sinngemäße Übersetzung)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Waller und Williams sich öffentlich über das Tempo uneins zeigen, verdeutlicht laut Beobachtern, dass innerhalb der Fed zwar Einigkeit über eine Erhöhung im Dezember besteht, aber nicht über das weitere Vorgehen danach. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur EZB in Meldung 6, zu den US-Indizes und zur Rendite in Meldung 2.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:fed-hike", "e:central-banks-why", "chain:rates-to-credit"],
      sources: [
        { title: "CNBC: Private companies added 76,000 jobs in November, close to expectations", url: "https://www.cnbc.com/2026/12/02/private-companies-added-76000-jobs-in-november-close-to-expectations.html" },
        { title: "U.S. Bureau of Labor Statistics: Employment Situation", url: "https://www.bls.gov/news.release/empsit.nr0.htm" },
        { title: "FXStreet: US JOLTS Job Openings increased to 7.739 million in October", url: "https://www.fxstreet.com/news/us-jolts-job-openings-increased-to-7739-million-in-october-202612011507" },
        { title: "CNBC: Fed Governor Waller sees December hike likely", url: "https://www.cnbc.com/2026/11/10/fed-governor-waller-sees-december-hike-likely.html" },
        { title: "Yahoo Finance: New York Fed's Williams rules out jumbo rate hike for December", url: "https://finance.yahoo.com/economy/policy/article/new-york-feds-williams-rules-out-jumbo-rate-hike-for-december-205144565.html" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB/DE COS/ZINSENTSCHEIDUNG */
    {
      id: "wirtschaft-ezb-de-cos-anhoerung-zinsentscheidung-12-03", cats: ["economy"], when: "Anhörung de Cos geplant 7.12.2026 · EZB-Zinsentscheidung 17.12.2026",
      headline: "EZB-Nachfolger de Cos vor Anhörung im Europaparlament, Zinserhöhung im Dezember gilt als nahezu sicher",
      sec30: "Pablo Hernández de Cos, der vom Europäischen Rat am 26.11. als Nachfolger von Christine Lagarde bestätigte künftige EZB-Präsident, soll sich am 7.12. einer Anhörung im Europaparlament stellen. Vor der EZB-Zinsentscheidung am 17.12. gilt eine Anhebung des Einlagensatzes von 2,50 auf 2,75 % mit rund 98 bis 99 % Wahrscheinlichkeit als nahezu sicher. EZB-Direktoriumsmitglied Isabel Schnabel und Governing-Council-Mitglied François Villeroy de Galhau äußerten sich zuletzt zu den Inflationsrisiken.",
      blocks: [
        { h: "Wie weit ist die EZB-Nachfolge gediehen?", items: [
          { tag: "fakt", text: "Der Europäische Rat bestätigte am 26.11. Pablo Hernández de Cos (Generaldirektor der Bank für Internationalen Zahlungsausgleich, zuvor Gouverneur der Banco de España) als Nachfolger von Christine Lagarde, gegen den Hauptkonkurrenten Klaas Knot. Vor der formellen Ernennung steht am 7.12. eine Anhörung im Europaparlament an; die Amtsübernahme ist für den 7.2.2027 geplant, wenn Lagardes Amtszeit endet." }
        ]},
        { h: "Was steht bei der EZB-Zinsentscheidung am 17.12. an?", items: [
          { tag: "fakt", text: "Der Markt preist eine Anhebung des EZB-Einlagensatzes von 2,50 auf 2,75 % mit rund 98 bis 99 % Wahrscheinlichkeit ein; eine Reuters-Umfrage unter 71 Ökonomen (Mitte November) sah diesen Schritt einstimmig voraus. Mehrere der befragten Ökonomen gehen zudem davon aus, dass dies vorerst der letzte Zinsschritt im aktuellen Zyklus sein könnte.",
            ask: [{ label: "Mehr zur Eurozone-Konjunktur", ref: "s:4" }] }
        ]},
        { h: "Was sagen EZB-Vertreter zu den Inflationsrisiken?", items: [
          { tag: "position", text: "EZB-Direktoriumsmitglied Isabel Schnabel sagte laut Berichten, Dienstleistungsinflation und Lohnwachstum seien stärker ausgefallen als erwartet; sie sehe die Inflationsrisiken inzwischen größer als die Risiken für die Konjunktur. François Villeroy de Galhau (Banque de France) hielt dagegen, Abwärtsrisiken für die Inflation – etwa durch schwächeres Lohnwachstum, einen stärkeren Euro oder günstige Importe aus China – seien mindestens ebenso bedeutend." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sich EZB-Vertreter öffentlich uneins über die Gewichtung der Risiken zeigen, deutet laut Beobachtern darauf hin, dass die Dezember-Erhöhung zwar nahezu sicher gilt, der weitere Zinspfad für 2027 aber offen bleibt." }
        ]}
      ],
      reaction: "Mehr zur Eurozone-Konjunktur in Meldung 4, zur Bund-Rendite in der Zahlenübersicht.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:ecb-hike", "e:central-banks-why"],
      sources: [
        { title: "CNBC: Pablo Hernández de Cos confirmed as next ECB president", url: "https://www.cnbc.com/2026/11/26/pablo-hernandez-de-cos-ecb-president.html" },
        { title: "France24: Spanish economist de Cos to succeed Lagarde as head of ECB", url: "https://www.france24.com/en/europe/20261126-spanish-economist-de-cos-succeed-lagarde-head-ecb" },
        { title: "fxnx.com: ECB Meeting December 2026 – 17 December Decision, Projections", url: "https://fxnx.com/en/blog/ecb-meeting-december-2026-17-december-decision-projections" },
        { title: "tradingandinvestmentnews.co.uk: ECB rate hike December still likely", url: "https://www.tradingandinvestmentnews.co.uk/ecb-rate-hike-december-still-likely/" }
      ]
    },
    /* 7 DEUTSCHLAND: HAUSHALT 2027 + RENTENKOMPROMISS */
    {
      id: "deutschland-haushalt-2027-rentenkompromiss-12-03", cats: ["germany"], when: "Haushalt 2027 Bundestag Anfang Dezember 2026 · Rentenkompromiss weiterhin ohne Kabinettsbeschluss",
      headline: "Bundestag beschließt Haushalt 2027 mit Rekordneuverschuldung, Koalition nähert sich laut Berichten einem Rentenkompromiss",
      sec30: "Der Bundestag hat den Haushalt 2027 mit Ausgaben von 560,9 Mrd. Euro und einer Nettokreditaufnahme von rund 210 Mrd. Euro (inklusive Sondervermögen) beschlossen – die höchste Neuverschuldung außerhalb der Pandemiejahre. Parallel zeichnet sich laut Medienberichten ein Kompromiss zwischen Union und SPD bei der Rentenreform ab, der die abschlagsfreie Rente nach 45 Beitragsjahren einschränken würde; ein offizieller Kabinettsbeschluss steht noch aus.",
      blocks: [
        { h: "Was wurde beim Haushalt 2027 beschlossen?", items: [
          { tag: "fakt", text: "Der Bundestag beschloss den Haushalt 2027 mit Gesamtausgaben von 560,9 Mrd. Euro (2026: 524,5 Mrd. Euro, ein Plus von 36,4 Mrd. Euro bzw. 6,9 %). Die Nettokreditaufnahme liegt bei rund 210 Mrd. Euro, wenn Kernhaushalt und Sondervermögen (u.a. 57,8 Mrd. Euro für Infrastruktur, 29,6 Mrd. Euro für die Bundeswehr) zusammengerechnet werden; für die Schuldenbremse selbst zählen davon nur rund 38,4 Mrd. Euro, weil Verteidigungs- und Sicherheitsausgaben sowie Kredite an Sondervermögen ausgenommen sind.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }] }
        ]},
        { h: "Was wird bei der Rente laut Berichten konkret vorgeschlagen?", items: [
          { tag: "unbestaetigt", text: "Laut Handelsblatt und weiteren Berichten vom 3.12. soll die abschlagsfreie Rente nach 45 Beitragsjahren („Rente mit 63“) künftig nur noch ein Jahr statt bisher zwei Jahre vor dem regulären Renteneintrittsalter möglich sein, in einer 17-jährigen Übergangszeit ab 2030. Der Abschlag pro vorzeitigem Monat soll für ab Juli 1965 Geborene von 0,3 auf 0,4 % steigen; Ausnahmen für Arbeitslosigkeits- und freiwillige Beitragszeiten sollen entgegen früherer Pläne erhalten bleiben. Eine offizielle Bestätigung dieser Details liegt nicht vor.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Warum wird die Reform laut Berichten vorgeschlagen?", items: [
          { tag: "einordnung", text: "Als Begründung nennen Berichte die demografische Entwicklung und steigende Rentenausgaben; Unionsfraktionschef Thorsten Frei sprach von einer unmittelbar bevorstehenden Einigung, die aber noch von der Durchrechnung der finanziellen Auswirkungen abhänge." }
        ]},
        { h: "Wer unterstützt die berichtete Einigung und womit?", items: [
          { tag: "position", text: "Bundeskanzler Friedrich Merz bekräftigte beim Arbeitgebertag der BDA sein Zeitziel: Kabinettsbeschluss noch 2026 (genannte Termine reichen von 9. bis 16.12.), Bundestagsbeschluss im ersten Quartal 2027." }
        ]},
        { h: "Wer kritisiert die berichtete Einigung und womit?", items: [
          { tag: "position", text: "DGB-Vorsitzende Yasmin Fahimi bezeichnete die bekannt gewordenen Grundzüge als „keine Erneuerung des Rentenversprechens, sondern auf absehbare Zeit nichts anderes als eine Rentenkürzung für alle“. Linken-Chefin Ines Schwerdtner nannte den Kompromiss eine „bodenlose Frechheit“, da den Menschen ein Jahr Rente „gestohlen“ werde. Der Paritätische Gesamtverband äußerte sich laut Berichten ebenfalls kritisch; mehrere Ökonomen bemängelten eine aus ihrer Sicht unzureichende Entlastung der jüngeren Generation." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Dass Haushalt und Rentenreform zeitgleich verhandelt werden, zeigt laut Beobachtern, wie eng beide Themen fiskalisch miteinander verknüpft sind: Höhere Rentenausgaben und ein Rekordhaushaltsdefizit stehen im selben politischen Zeitfenster zur Debatte.",
            ask: [{ label: "Mehr zur Sachsen-Anhalt-Wahl und den Umfragen", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zur Ministerpräsidentenwahl in Sachsen-Anhalt und zu Umfragen in Meldung 8.",
      terms: ["schuldenbremse", "koalition"],
      followups: ["e:rente-basics", "e:haushalt-basics", "e:debt-brake"],
      sources: [
        { title: "WirtschaftsWoche: Bundeshaushalt für 2027 steht – zumindest vorläufig", url: "https://www.wiwo.de/politik/deutschland/haushalt-bundeshaushalt-fuer-2027-steht-zumindest-vorlaeufig/100269598.html" },
        { title: "ZDFheute: Haushalt 2027 beschlossen – Abstimmung Bundestag", url: "https://www.zdfheute.de/politik/deutschland/haushalt-2027-beschlossen-abstimmung-bundestag-100.html" },
        { title: "Handelsblatt: Zukunft der Altersversorgung – Renten-Kompromiss in Sicht, aber es wird noch gerechnet", url: "https://www.handelsblatt.com/politik/deutschland/zukunft-der-altersversorgung-renten-kompromiss-in-sicht-aber-es-wird-noch-gerechnet/100273921.html" },
        { title: "onvista: DGB kritisiert Renten-Kompromiss der Koalition scharf", url: "https://www.onvista.de/news/2026/12-01-dgb-kritisiert-renten-kompromiss-der-koalition-scharf-0-20-26584179" },
        { title: "t-online: Linke zur Rentenentscheidung von Union und SPD – „Eine bodenlose Frechheit“", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101555240/linke-zur-rentenentscheidung-von-union-und-spd-eine-bodenlose-frechheit-.html" }
      ]
    },
    /* 8 DEUTSCHLAND: SACHSEN-ANHALT/UMFRAGEN/AFD-VERBOTSVERFAHREN */
    {
      id: "deutschland-sachsen-anhalt-wahl-umfragen-afd-verbotsverfahren-12-03", cats: ["germany"], when: "MP-Wahl Sachsen-Anhalt 8.12.2026 · Umfragen Stand 1.12.2026 · Innenministerkonferenz 2.–4.12.2026",
      headline: "Sachsen-Anhalt wählt am 8. Dezember einen Ministerpräsidenten, Umfragen sehen Koalition ohne Mehrheit, Innenminister beraten über AfD",
      sec30: "Am 8.12. wählt der Landtag von Sachsen-Anhalt einen neuen Ministerpräsidenten; AfD-Politiker Ulrich Siegmund benötigt dafür 42 Stimmen, verfügt aber nur über 39 Mandate. Aktuelle Umfragen sehen die Regierungskoalition aus Union und SPD zusammen nur bei rund 34 bis 35 %. Bei der Innenministerkonferenz in Hamburg wird parallel über den Umgang mit der AfD diskutiert, darunter die Frage eines möglichen Verbotsverfahrens.",
      blocks: [
        { h: "Was steht bei der Ministerpräsidentenwahl in Sachsen-Anhalt an?", items: [
          { tag: "fakt", text: "Der Landtag von Sachsen-Anhalt wählt am 8.12.2026 einen neuen Ministerpräsidenten. Die AfD-Fraktion schlägt Ulrich Siegmund vor, die Linksfraktion Eva von Angern. Siegmund benötigt in den ersten beiden Wahlgängen eine absolute Mehrheit von 42 Stimmen; die AfD-Fraktion verfügt nur über 39 der 97 Sitze. Das BSW kündigte an, sich der Stimme zu enthalten; die CDU-Fraktion hatte zunächst beschlossen, den Plenarsaal während der Wahl zu verlassen, berät laut Berichten vom 3.12. aber kurz vor der Wahl noch einmal über ihr Vorgehen.",
            ask: [{ label: "Warum sind Landtagswahlen bundespolitisch wichtig?", ref: "e:landtagswahl-why" }] }
        ]},
        { h: "Was zeigen aktuelle Umfragen zur Bundestagswahl?", items: [
          { tag: "fakt", text: "Forsa (Erhebung 24.–30.11., Stand 1.12.) sieht die AfD bei 26 %, die Union bei 21 %, die Grünen bei 16 %, die SPD bei 13 %. INSA (Erhebung 27.–30.11.) sieht die AfD bei 28 %, die Union bei 19,5 %, Grüne und SPD bei je 14,5 %. Im Durchschnitt aller erfassten Institute liegen Union und SPD zusammen bei rund 34 bis 35 % – unterhalb einer parlamentarischen Mehrheit.",
            ask: [{ label: "Was bedeutet „keine Mehrheit“?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Wie äußerte sich Angela Merkel zur Wahl?", items: [
          { tag: "position", text: "Die frühere Bundeskanzlerin Angela Merkel warnte bei einer Veranstaltung in Berlin laut Berichten vor der möglichen Wahl Siegmunds: Es wäre „ein Einschnitt, wenn das passiert“; sie äußerte den Wunsch, dass niemand – insbesondere aus der eigenen Partei – dazu beitrage." }
        ]},
        { h: "Was wurde bei der Innenministerkonferenz zur AfD diskutiert?", items: [
          { tag: "fakt", text: "Bei der Innenministerkonferenz in Hamburg (2.–4.12.) forderten SPD-Innenpolitiker, systematisch Erkenntnisse zur AfD für ein mögliches Verbotsverfahren zusammenzutragen. Thüringens Innenminister Georg Maier (SPD) sprach sich für ein Verbotsverfahren aus; Brandenburgs Innenminister Jan Redmann (CDU) hält eine entsprechende Prüfung derzeit für nicht gerechtfertigt, da die rechtlichen Hürden für ein Verbotsverfahren höher lägen als für eine Einstufung als gesichert rechtsextrem." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Debatte über ein mögliches AfD-Verbotsverfahren zeitgleich mit der Ministerpräsidentenwahl in Sachsen-Anhalt läuft, verdeutlicht laut Beobachtern, wie eng rechtliche und wahlpolitische Fragen rund um den Umgang mit der AfD derzeit miteinander verknüpft sind." }
        ]}
      ],
      reaction: "Mehr zum Haushalt 2027 und zur Rentenreform in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:landtagswahl-why", "e:coalition-majority"],
      sources: [
        { title: "Landtag Sachsen-Anhalt: Wahl des Ministerpräsidenten am 8. Dezember 2026", url: "https://www.landtag.sachsen-anhalt.de/artikel/wahl-des-ministerpraesidenten-am-8-dezember-2026" },
        { title: "ZDFheute: Sachsen-Anhalt – Ministerpräsident-Wahl", url: "https://www.zdfheute.de/politik/deutschland/sachsen-anhalt-ministerpraesident-wahl-100.html" },
        { title: "t-online: Siegmund-Wahl in Sachsen-Anhalt – CDU könnte doch sitzenbleiben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101555210/siegmund-wahl-in-sachsen-anhalt-cdu-koennte-doch-sitzenbleiben.html" },
        { title: "news.de: Ex-Kanzlerin Merkel – Siegmund-Wahl wäre „Einschnitt“", url: "https://www.news.de/politik/860238856/ex-kanzlerin-merkel-siegmund-wahl-waere-einschnitt-ulrich-siegmund-news-der-dpa-aktuell-zu-partei-und-landtag/1/" },
        { title: "dawum.de: Bundestagswahl – Wahlumfrage vom 01.12.2026 von Forsa", url: "https://dawum.de/Bundestag/Forsa/2026-12-01/" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE-ANGRIFFE/WITKOFF-KUSHNER-BRIEFING */
    {
      id: "international-ukraine-angriffe-witkoff-kushner-briefing-12-03", cats: ["world", "geo"], when: "Angriffe Kyjiw/Charkiw 2.12.2026 · Senats-Briefing Witkoff/Kushner 1.12.2026 · Nato-Außenministertreffen 2.12.2026",
      headline: "Russland greift erneut Kyjiw und Charkiw an, US-Vermittler geben erstmals Senat Einblick in Verhandlungsstand",
      sec30: "Russland griff am 2.12. Kyjiw, Charkiw, Saporischschja und zehn weitere Regionen an; landesweit starben nach ukrainischen Angaben mindestens 14 Menschen. Die US-Sondergesandten Steve Witkoff und Jared Kushner gaben dem Senats-Außenausschuss am 1.12. erstmals ein rund zweistündiges, nichtöffentliches Briefing zum Verhandlungsstand mit Russland. Nato-Generalsekretär Mark Rutte bestätigte beim Außenministertreffen in Brüssel am 2.12. eine mögliche US-Beteiligung an künftigen Sicherheitsgarantien für die Ukraine.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Russland griff in der Nacht zum 2.12. und tagsüber Kyjiw, Charkiw, Saporischschja und zehn weitere ukrainische Regionen mit 77 Drohnen (davon 57 abgefangen) sowie Marschflugkörpern an. In Charkiw tötete ein Raketenangriff auf einen Busbahnhof 6 Menschen, in Kyjiw starben 8 Menschen bei Angriffen nahe dem historischen Zentrum; insgesamt wurden landesweit mindestens 14 Tote gemeldet." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Angriffe erfolgten zeitgleich mit dem ersten öffentlich bestätigten Senats-Briefing der US-Sondergesandten Steve Witkoff und Jared Kushner zum Stand der Verhandlungen mit Russland. Kushner sagte laut Berichten, die Gespräche mit Russland seien „sehr detailliert“ gewesen, man mache Fortschritte bei der Frage, wie eine Sicherheitsarchitektur nach dem Krieg aussehen könnte; Russland habe zugleich US-Forderungen zurückgewiesen, Angriffe auf ukrainische Zivilisten zu stoppen.",
            ask: [{ label: "Mehr zur Golf-Eskalation", ref: "s:10" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine (Präsident Wolodymyr Selenskyj), die USA (Sondergesandte Witkoff und Kushner) sowie die Nato. Nato-Generalsekretär Mark Rutte bestätigte beim Außenministertreffen in Brüssel am 2.12., dass sich die USA nach einem langfristigen Waffenstillstand oder Friedensabkommen an Sicherheitsgarantien für die Ukraine beteiligen würden." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Russland führt seit der Vollinvasion am 24.2.2022 Krieg gegen die Ukraine. Unter Vermittlung der Trump-Regierung laufen seit 2025 mehrere Gesprächsrunden, zuletzt unter anderem in Abu Dhabi und Moskau. Präsident Selenskyj lehnte zuletzt einen von den USA vorgeschlagenen Rahmen für eine neue europäische Sicherheitsordnung skeptisch ab und verglich ihn sinngemäß mit der Nachkriegsteilung Europas 1945 in Jalta." },
          { tag: "position", text: "Selenskyj sagte laut Berichten: „Wir wollen kein zweites Jalta“ (sinngemäße Übersetzung) und fordert verlässliche Sicherheitsgarantien statt eines bloßen Einfrierens der Frontlinie." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Ein für den 14./15.12. geplanter G20-Gipfel in Miami könnte laut Berichten auch Gespräche zu einem möglichen Ukraine-Friedensabschluss einschließen; eine Teilnahme von Putin und Selenskyj ist nicht bestätigt. Eine direkte Markt- oder Preisreaktion auf die jüngsten Angriffe lässt sich aus den vorliegenden Quellen nicht belegen." }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und dem Ölpreis in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Meduza: Witkoff and Kushner brief the Senate on Russia-Ukraine peace talks for the first time, draw Democratic criticism", url: "https://meduza.io/en/feature/2026/12/02/witkoff-and-kushner-brief-the-senate-on-russia-ukraine-peace-talks-for-the-first-time-draw-democratic-criticism" },
        { title: "Washington Post: Kushner, Witkoff brief Senate on Russia-Ukraine war talks", url: "https://www.washingtonpost.com/politics/2026/12/01/kushner-witkoff-russia-ukraine-war-talks/2eb521bc-ede4-11f1-9a60-dca748881cec_story.html" },
        { title: "PBS NewsHour: Russian attacks in the cities of Kyiv and Kharkiv kill a total of 14 people, Ukrainian officials say", url: "https://www.pbs.org/newshour/world/russian-attacks-in-the-cities-of-kyiv-and-kharkiv-kill-a-total-of-14-people-ukrainian-officials-say" },
        { title: "Kyiv Independent: Russian attacks kill 10, injure 107 across Ukraine over past day", url: "https://kyivindependent.com/russian-attacks-kill-10-injure-107-across-ukraine-over-past-day-as-massive-daytime-attack-hit-kyiv/" },
        { title: "aroundprague.cz: 'We don't need a second Yalta' – Zelensky slams US peace plans", url: "https://www.aroundprague.cz/en/news/war-in-ukraine/we-dont-need-a-second-yalta-zelensky-slams-us-peace-plans" }
      ]
    },
    /* 10 GEOPOLITIK: HORMUZ/HUTHI/OEL/TRUMP */
    {
      id: "geopolitik-hormuz-huthi-oelpreis-trump-12-03", cats: ["geo", "world"], when: "Zwischenfälle 1.–2.12.2026 · OPEC+-Entscheidung 1.11.2026 · Trump-Aussage 2.12.2026",
      headline: "Weitere Tanker-Zwischenfälle in der Straße von Hormus treiben Brent-Rohöl auf rund 95 bis 96 Dollar",
      sec30: "Irans Revolutionsgarde meldete Anfang Dezember weitere Tanker-Zwischenfälle in der Straße von Hormus; laut Berichten liefen mehrere Schiffe beim Ausfahren auf Seeminen. Die saudisch geführte Koalition und Huthi-Rebellen setzten ihre gegenseitigen Angriffe fort. Brent-Rohöl stieg dadurch auf rund 95 bis 96 Dollar je Barrel, den dritten Tag in Folge. US-Präsident Donald Trump äußerte sich am 2.12. zur Lage, die OPEC+-Staaten hatten ihre Förderquoten bereits am 1.11. unverändert gelassen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "unbestaetigt", text: "Irans Revolutionsgarde meldete, mehrere Öltanker seien beim Auslaufen aus der Straße von Hormus auf Seeminen gelaufen und hätten gebrannt; eine unabhängige Bestätigung der genauen Zahl liegt nicht vor, Berichte sprechen von bis zu sechs betroffenen Schiffen seit dem 1.12." },
          { tag: "fakt", text: "Der liberianisch geflaggte LNG-Tanker „MT Glasgow“ wurde laut Berichten am 2.12. beim Auslaufen aus der Straße von Hormus von einem nicht identifizierten Projektil getroffen; die Besatzung blieb unverletzt. Die saudisch geführte Koalition flog zuvor Luftschläge gegen Huthi-Ziele, die Huthi-Rebellen drohten im Gegenzug mit Angriffen auf den Hafen von Dschidda und alle saudischen Rotmeer-Häfen." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Straße von Hormus ist die wichtigste Öltransportroute der Welt; rund ein Fünftel der weltweiten Ölexporte läuft nach Angaben mehrerer Quellen durch sie. US-Präsident Trump sagte am 2.12. laut CNBC, man glaube nicht mehr, dass man eine Vereinbarung mit Iran brauche (sinngemäße Übersetzung); einen Regimewechsel strebe er nicht aktiv an, halte ihn aber für vertretbar, falls er eintrete.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Irans Revolutionsgarde, die Huthi-Rebellen, die von Saudi-Arabien geführte Militärkoalition sowie die USA. Seit dem 28.2.2026 befinden sich die USA und Israel in einem offenen militärischen Konflikt mit Iran; Iran reagierte unter anderem mit einer Sperrung der Straße von Hormus für als „feindlich“ eingestufte Staaten, die USA mit einer Gegenblockade iranischer Häfen." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die OPEC+-Staaten (u.a. Saudi-Arabien, Russland, Irak) hatten sich bereits am 1.11. getroffen und die Fördermengen für Dezember unverändert gelassen – auch mit Verweis auf die Spannungen im Nahen Osten. Saudi-Arabien produzierte im Oktober laut Berichten rund 10,5 Mio. Barrel pro Tag, den höchsten Stand seit 2022.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent-Rohöl stieg auf rund 95 bis 96 Dollar je Barrel, den dritten Gewinntag in Folge; auf Sicht von 30 Tagen liegt der Preis laut einer Quelle dennoch noch rund 13 % niedriger als Anfang November. Analysten von Goldman Sachs halten laut Berichten einen Anstieg auf bis zu 140 Dollar bis 2027 für möglich, falls die Förderung am Golf dauerhaft niedrig bleibt; gegenläufig verweisen IEA, Goldman Sachs und JPMorgan auf ein hohes globales Ölangebot.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zu Gold/Bitcoin/EUR-USD in Meldung 3, zu den deutschen Energiepreisen in Meldung 15.",
      terms: ["brent", "opec-plus"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "e:opec-plus-why", "chain:oil-to-markets"],
      sources: [
        { title: "OilPrice.com: Brent Tops $96 as Iran Reports Two More Tanker Mine Strikes", url: "https://oilprice.com/Latest-Energy-News/World-News/Brent-Tops-96-as-Iran-Reports-Two-More-Tanker-Mine-Strikes.html" },
        { title: "CNBC: Iran, Trump, and the fight over the Strait of Hormuz", url: "https://www.cnbc.com/2026/12/02/iran-trump-hormuz-oil-.html" },
        { title: "Berliner Zeitung: Iran, Hormus, Straße – Tanker-Angriffe, Seeminen", url: "https://www.berliner-zeitung.de/article/iran-hormus-strasse-tanker-angriffe-seeminen-10608224" },
        { title: "aktiencheck.de: Ölpreis – Brent bei 91,55 Dollar zwischen Hormus-Angst und Angebotsflut", url: "https://aktiencheck.de/artikel/oelpreis-brent-bei-9155-dollar-zwischen-hormus-angst-und-angebotsflut-wer" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL/RENK/HENSOLDT/TKMS/SAFE/PISTORIUS */
    {
      id: "defence-rheinmetall-renk-hensoldt-tkms-safe-pistorius-12-03", cats: ["defence"], when: "Kursbewegungen 1.–2.12.2026 · SAFE-Frist 30.11.2026 · Pistorius-Budget Stand 26.11.2026",
      headline: "RENK und Hensoldt legen weiter zu, Rheinmetall bleibt unter Druck, zweite SAFE-Runde bleibt deutlich unterzeichnet",
      sec30: "Während die Rheinmetall-Aktie nach der Kapitalmarkttag-Korrektur weiter unter Druck steht, setzten RENK und Hensoldt ihre Erholung fort – Hensoldt stieg am Mittwoch um 4,84 % auf 88,88 Euro, auch gestützt durch eine gemeldete BlackRock-Beteiligung von 4,91 %. Die zweite SAFE-Finanzierungsrunde der EU (21,3 Mrd. Euro, Frist 30.11.) blieb laut Berichten mit nur rund drei Antragstellern und zusammen rund 4 Mrd. Euro deutlich unterzeichnet. Verteidigungsminister Boris Pistorius konnte laut einem Bericht vom 26.11. rund 14 Mrd. Euro des Verteidigungsbudgets 2026 nicht abrufen.",
      blocks: [
        { h: "Wie entwickelten sich Rheinmetall, RENK und Hensoldt zuletzt?", items: [
          { tag: "fakt", text: "Die Rheinmetall-Aktie bewegte sich am 1./2.12. zwischen rund 768 und 776 Euro, nach einem Kursverlust von rund 49 % seit Jahresbeginn 2026 infolge der beim Kapitalmarkttag am 27.11. gesenkten Umsatzziele. RENK stieg auf 34,76 Euro (Wochenplus 8,9 bis 14,7 %); S&P hob das Rating von RENK von BB auf BB+ an. Hensoldt schloss am Mittwoch bei 88,88 Euro (+4,84 %, zweitstärkster MDAX-Wert), nachdem BlackRock eine Beteiligung von 4,91 % gemeldet hatte; als weiterer Treiber wird eine EASA-Zulassung für den Flugdatenschreiber SferiRec CVFDR genannt.",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie steht es um TKMS und die SAFE-Finanzierung?", items: [
          { tag: "fakt", text: "Die TKMS-Aktie schloss am Mittwoch bei 81,90 Euro (+2,12 %, Wochenplus 6,89 %) vor dem für den 7.12. erwarteten Jahresbericht." },
          { tag: "unbestaetigt", text: "Die zweite SAFE-Runde der EU-Kommission über 21,3 Mrd. Euro (Frist 30.11.) blieb laut Berichten mit nur rund drei Ländern (u.a. Rumänien, Litauen, Slowenien) und zusammen rund 4 Mrd. Euro deutlich unterzeichnet. Diese Zahlen stammen aus Suchmaschinen-Ergebnissen ohne direkt zugängliche Primärquelle und sollten vor einer Weiterverwendung noch einmal gegengeprüft werden.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "fakt", text: "Laut einem Bericht vom 26.11. konnte Verteidigungsminister Boris Pistorius rund 14 Mrd. Euro (etwa 13 % des verfügbaren Budgets von rund 108 Mrd. Euro) des Verteidigungsbudgets 2026 nicht abrufen – nach bereits 7,4 Mrd. Euro im Vorjahr; betroffen sind unter anderem die Beschaffungsprogramme Boxer, Fregatte F127 und Skyranger." },
          { tag: "einordnung", text: "Dass dieser Rückstand trotz steigender Budgets anhält, verdeutlicht laut Beobachtern eine Lücke zwischen Haushaltsplanung und tatsächlicher Beschaffungsfähigkeit – unabhängig von den positiven Kursbewegungen bei RENK und Hensoldt." }
        ]}
      ],
      reaction: "Mehr zum Bundeshaushalt 2027 in Meldung 7, zur Golf-Eskalation in Meldung 10.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "aktiencheck.de: Rheinmetall-Aktie – Kursbewegung 01.12.2026", url: "https://www.finanzen.ch/nachrichten/aktien/rheinmetall-aktie-kursbewegung-01-12-2026-1035061928" },
        { title: "boerse-express.com: RENK-Aktie – RBC kappt Kursziel auf 1.300 Euro", url: "https://www.boerse-express.com/news/articles/renk-aktie-rbc-kappt-kursziel-auf-1300-euro-967109" },
        { title: "aktiencheck.de: Hensoldt-Aktie – MDAX-Gewinner des Tages", url: "https://aktiencheck.de/artikel/hensoldt-aktie-mdax-gewinner-des-tages-2026-12-02" },
        { title: "aktiencheck.de: TKMS-Aktie – MDAX-Gewinner des Tages", url: "https://aktiencheck.de/artikel/tkms-aktie-mdax-gewinner-des-tages-2026-12-02" },
        { title: "t-online: Bundeswehr – Boris Pistorius kann 14 Milliarden Euro nicht ausgeben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101547024/bundeswehr-boris-pistorius-kann-14-milliarden-euro-nicht-ausgeben.html" }
      ]
    },
    /* 12 DEALS: MERCK/BIO-TECHNE/MARVELL-LUMENTUM/COGNEX-REALSENSE */
    {
      id: "deals-merck-biotechne-marvell-lumentum-cognex-realsense-12-03", cats: ["deals"], when: "Merck/Bio-Techne Closing 2./3.12.2026 · Marvell/Lumentum angekündigt 2.11.2026 · Cognex/RealSense Closing 1.12.2026",
      headline: "Merck KGaA schließt 11,3-Milliarden-Dollar-Übernahme von Bio-Techne ab, Marvell treibt Lumentum-Integration voran",
      sec30: "Merck KGaA gab am 2./3.12. den Abschluss der 11,3 Mrd. Dollar schweren Übernahme von Bio-Techne bekannt – die zweitgrößte Akquisition der Firmengeschichte. Marvell Technology treibt derweil seine am 2.11. angekündigte 115-Milliarden-Dollar-All-Stock-Übernahme von Lumentum voran. Cognex schloss zudem die rund 500 Millionen Dollar schwere Übernahme von RealSense ab.",
      blocks: [
        { h: "Was wurde bei Merck/Bio-Techne abgeschlossen?", items: [
          { tag: "fakt", text: "Merck KGaA (Darmstadt) gab den Abschluss der Übernahme von Bio-Techne Corp. (USA) für rund 11,3 Mrd. Dollar bekannt – die zweitgrößte Akquisition in der Geschichte des Konzerns. Bio-Techne stellt Life-Science-Werkzeuge für Spatial Biology, Multi-Omics, Proteomics sowie Diagnostik und Zell-/Gentherapie her. Merck erwartet jährliche Kostensynergien von rund 140 Mio. Euro bis zum dritten Jahr nach Closing.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }] },
          { tag: "unbestaetigt", text: "Finanzierungsdetails, beteiligte Banken und ein Bewertungsmultiplikator wurden in den vorliegenden Quellen nicht genannt." }
        ]},
        { h: "Wie steht es um die Marvell-Übernahme von Lumentum?", items: [
          { tag: "fakt", text: "Marvell Technology hatte am 2.11. eine All-Stock-Übernahme von Lumentum Holdings (optische Komponenten für KI-Netzwerke) im Gesamtwert von rund 115 Mrd. Dollar (Enterprise Value) angekündigt: 4,500 Lumentum-Aktien je Marvell-Aktie, entsprechend rund 1.132 Dollar je Lumentum-Aktie beim Ankündigungskurs (23,9 % Prämie). Marvell erwartet Kosteneinsparungen von über 1 Mrd. Dollar jährlich; das Closing wird laut Berichten Ende 2027 oder in der ersten Hälfte 2028 erwartet.",
            ask: [{ label: "Was ist der Enterprise Value?", ref: "t:enterprise-value" }] }
        ]},
        { h: "Was wurde bei Cognex/RealSense bekannt?", items: [
          { tag: "fakt", text: "Cognex Corporation schloss am 1.12. die Übernahme von RealSense (Bildverarbeitungs-/Sensorik-Technologie) für rund 500 Mio. Dollar ab." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass gleich mehrere größere Technologie- und Life-Science-Übernahmen in dieser Woche abgeschlossen wurden oder vorankommen, zeigt laut Beobachtern, dass der M&A-Markt trotz hoher Zinsen und geopolitischer Unsicherheit aktiv bleibt. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu Private Equity und Private Credit in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:ma-steps", "e:ev-ebitda", "e:deal-risks"],
      deal: { value: "≈ 11,3 Mrd. $ (Merck/Bio-Techne, abgeschlossen) · ≈ 115 Mrd. $ (Marvell/Lumentum, All-Stock, angekündigt) · ≈ 500 Mio. $ (Cognex/RealSense, abgeschlossen)", buyer: "Merck KGaA · Marvell Technology · Cognex Corporation", target: "Bio-Techne · Lumentum Holdings · RealSense", sector: "Life Sciences/Diagnostik · Halbleiter/optische Komponenten · Bildverarbeitung/Sensorik", type: "Übernahme (abgeschlossen) · Fusion (All-Stock, angekündigt) · Übernahme (abgeschlossen)" },
      sources: [
        { title: "GlobeNewswire/Merck: Merck Completes US$11.3 Billion Acquisition of Bio-Techne", url: "https://www.globenewswire.com/news-release/2026/12/02/3414178/0/en/merck-completes-us-11-3-billion-acquisition-of-bio-techne.html" },
        { title: "AZoLifeSciences: Merck KGaA Darmstadt, Germany, Completes US$11.3 Billion Acquisition of Bio-Techne", url: "https://www.azolifesciences.com/news/20261202/Merck-KGaA-Darmstadt-Germany-Completes-US24-113-Billion-Acquisition-of-Bio-Techne.aspx" },
        { title: "TechCrunch: In one of the largest deals in tech history, Marvell buys Lumentum for $115B", url: "https://techcrunch.com/2026/11/02/in-one-of-the-largest-deals-in-tech-history-marvell-buys-lumentum-for-115b/" },
        { title: "CNBC: Marvell, Lumentum AI deal", url: "https://www.cnbc.com/2026/11/02/marvell-lumentum-ai-deal.html" },
        { title: "SEC EDGAR: Cognex Corporation, Form 8-K (RealSense acquisition)", url: "https://www.sec.gov/Archives/edgar/data/851205/000085120526000092/cgnx-20261201.htm" }
      ]
    },
    /* 13 PRIVATE EQUITY/CREDIT: GTCR/ARDIAN/SOFR/AUSFALLRATEN/CLO/BDC */
    {
      id: "privatequity-credit-gtcr-ardian-sofr-ausfallraten-12-03", cats: ["pe", "credit"], when: "GTCR Closing 30.11.2026 · Ardian Closing 2.12.2026 · SOFR-Stand 1./2.12.2026 · Proskauer-Daten Q3 2026",
      headline: "GTCR und Ardian schließen Rekordfonds, SOFR bleibt über dem Fed-Leitzins, Private-Credit-Ausfallrate sinkt laut Proskauer weiter",
      sec30: "Die Private-Equity-Gesellschaft GTCR schloss ihren 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar – deutlich über dem Zielvolumen von 13,5 Mrd. Dollar. Der Vermögensverwalter Ardian schloss parallel seine sechste Private-Credit-Plattform für den europäischen Mid-Market bei rund 8 Mrd. Euro, der größten Plattform seiner Geschichte. Der SOFR-Referenzzins lag zuletzt bei 4,02 %, über der Fed-Zielspanne von 3,75 bis 4,00 %. Der Proskauer Private Credit Default Index zeigte für das dritte Quartal 2026 eine Ausfallrate von 2,41 % – der zweite Rückgang in Folge.",
      blocks: [
        { h: "Was wurde bei GTCR und Ardian abgeschlossen?", items: [
          { tag: "fakt", text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds (Fund XV) nach rund sieben Monaten Fundraising bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen von 13,5 Mrd. Dollar; der Vorgängerfonds (2023) hatte 11,5 Mrd. Dollar eingesammelt. GTCR investiert vorrangig in Kontrollmehrheits-Deals im Upper-Middle-Market in Nordamerika.",
            ask: [{ label: "Wie verdient Private Equity Geld?", ref: "e:pe-money" }] },
          { tag: "fakt", text: "Ardian schloss seine sechste Private-Credit-Plattform für den europäischen Mid-Market (APC Fund VI) bei rund 8 Mrd. Euro Gesamtkapital – der größten Plattform in der Geschichte des europäischen Mid-Market-Lending von Ardian; rund 170 Investoren aus 22 Ländern beteiligten sich, davon 90 erstmals." }
        ]},
        { h: "Wie steht der SOFR-Referenzzins, und wie entwickelte sich die Ausfallrate?", items: [
          { tag: "fakt", text: "Der SOFR-Referenzzins lag am 1./2.12. bei rund 4,02 %, leicht über der Fed-Zielspanne von 3,75 bis 4,00 % – ein Hinweis auf eine gewisse Verknappung der kurzfristigen Dollar-Liquidität.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] },
          { tag: "fakt", text: "Der Proskauer Private Credit Default Index (Senior-Secured- und Unitranche-Kredite in den USA) zeigte für das dritte Quartal 2026 eine Ausfallrate von 2,41 %, nach 2,51 % im zweiten und 2,73 % im ersten Quartal – der zweite Rückgang in Folge. Andere Indizes mit abweichender Methodik (u.a. Fitch, Moody's) kommen auf deutlich höhere Werte von bis zu 6 %, weil sie auch Zinszahlungs-Aufschübe und Payment-in-Kind-Vereinbarungen als „weiche Ausfälle“ einrechnen.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Was gab es Neues bei CLOs und BDCs?", items: [
          { tag: "fakt", text: "Monroe Capital resettete seinen Middle-Market-CLO XIV mit einem Volumen von 477,8 Mio. Dollar – die vierte CLO-Transaktion des Jahres für Monroe. Mehrere Business Development Companies (u.a. Barings BDC, Chicago Atlantic BDC, Crescent Capital BDC, Kayne Anderson BDC) kündigten reguläre Quartalsdividenden zwischen 0,26 und 0,40 Dollar je Aktie für das vierte Quartal 2026 an; Crescent Capital BDC kündigte zusätzlich ein Aktienrückkaufprogramm über 50 Mio. Dollar an." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sowohl ein klassischer Buyout-Fonds (GTCR) als auch eine Private-Credit-Plattform (Ardian) in dieser Woche Rekordvolumina einsammelten, während die Ausfallrate laut Proskauer weiter sinkt, deutet laut Beobachtern darauf hin, dass institutionelle Anleger trotz hoher Zinsen weiterhin bereit sind, Kapital in beide Anlageklassen zu stecken.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den M&A-Deals in Meldung 12, zur Fed-Zinsentscheidung in Meldung 5.",
      widget: "sofr",
      terms: ["sofr", "credit-spread", "default-rate", "bdc", "direct-lending", "private-equity"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:nonaccrual-default", "e:pe-money", "chain:rates-to-credit"],
      sources: [
        { title: "PR Newswire: GTCR Announces $15.7 Billion Fund XV", url: "https://www.prnewswire.com/news-releases/gtcr-announces-15-7-billion-fund-xv-302952170.html" },
        { title: "Alternative Credit Investor: Ardian closes sixth-generation private credit platform at record €8bn", url: "https://alternativecreditinvestor.com/2026/12/02/ardian-closes-sixth-generation-private-credit-platform-at-record-e8bn/" },
        { title: "sofrrate.com: SOFR – aktueller Stand", url: "https://www.sofrrate.com/" },
        { title: "Legal500/Proskauer: Proskauer's Private Credit Default Index reveals rate of 2.41% for Q3 2026", url: "https://www.legal500.com/intelligence/united-states/finance-and-banking/proskauers-private-credit-default-index-reveals-rate-of-241-for-q3-2026" },
        { title: "Alternative Credit Investor: Monroe Capital resets middle-market CLO", url: "https://alternativecreditinvestor.com/2026/12/01/monroe-capital-resets-middle-market-clo/" }
      ]
    },
    /* 14 TECHNOLOGIE: NVIDIA/JENSEN HUANG SENATSANHOERUNG/GTC */
    {
      id: "tech-nvidia-jensen-huang-senatsanhoerung-gtc-12-03", cats: ["tech"], when: "Nichtöffentliche Anhörung 1.12.2026 · Anhörung General Counsel 2.12.2026 · öffentliche Senatsanhörung 3.12.2026",
      headline: "Nvidia-Chef Jensen Huang räumt laut Abgeordneten Chip-Umleitungen nach China ein, öffentliche Senatsanhörung am Donnerstag",
      sec30: "Nvidia-CEO Jensen Huang wurde am Dienstag rund elf Stunden lang vom House Foreign Affairs Committee und dem House Select Committee on China zu möglichem Chip-Schmuggel nach China befragt. Laut Ausschussmitgliedern räumte er dabei ein, dass einige Nvidia-Chips nach China umgeleitet worden seien. Am Mittwoch wurde Nvidias Chefjustiziar Tim Teter separat befragt; am Donnerstag, 3.12., findet vor dem Senats-Bankenausschuss eine öffentliche Anhörung statt. Die Nvidia-Aktie fiel am Mittwoch um rund 3,2 Prozent.",
      blocks: [
        { h: "Was geschah bei der Anhörung am Dienstag?", items: [
          { tag: "fakt", text: "Huang wurde am 1.12. rund elf Stunden lang vom House Foreign Affairs Committee und dem House Select Committee on China befragt – zu mutmaßlichem Chip-Schmuggel nach China über die Firma Megaspeed sowie zu seiner Beziehung zur Megaspeed-Mitarbeiterin Alice Huang. Laut dem Abgeordneten Gregory Meeks räumte Huang ein, dass einige Nvidia-Chips nach China umgeleitet worden seien; Ausschussvorsitzender John Moolenaar erklärte, Huang habe sein bisheriges Argument, Chip-Schmuggel sei eine Falschbehauptung, fallen gelassen." }
        ]},
        { h: "Was kam bei der Befragung von Nvidias Chefjustiziar am Mittwoch heraus?", items: [
          { tag: "fakt", text: "Nvidias General Counsel Tim Teter wurde am 2.12. separat befragt und widersprach laut Ausschussmitgliedern Teilen von Huangs Aussage. Laut Teter habe US-Präsident Donald Trump persönlich mit Huang über den Umfang der Chip-Verkäufe nach China verhandelt; zudem habe Nvidia bei bereits ausgelieferten H200-Chips keine Überprüfung nach dem Versand durchgeführt, sodass keine Bestätigung vorliege, dass diese Chips nicht nach China umgeleitet wurden." }
        ]},
        { h: "Was sagt Huang vor der öffentlichen Senatsanhörung?", items: [
          { tag: "position", text: "In seinem schriftlichen Zeugnis für die Anhörung des Senats-Bankenausschusses am 3.12. erklärte Huang im Original: \"I did not believe Megaspeed was diverting chips to China\" und \"NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China.\"" }
        ]},
        { h: "Wie reagierte die Nvidia-Aktie, und was zeigte Huang bei der GTC-Konferenz?", items: [
          { tag: "fakt", text: "Die Nvidia-Aktie fiel am Mittwoch um rund 2,7 bis 3,2 % auf etwa 151 bis 152 Dollar; Optionsmärkte preisten vor der Senatsanhörung eine mögliche Kursschwankung von bis zu 9 % ein. Trotz der Kontroverse trat Huang am Mittwochabend bei der Nvidia-eigenen GTC-Konferenz in Washington auf und stellte unter anderem das Rechensystem „Kyber Galaxy“ sowie die offenen KI-Modelle der Nemotron-4-Reihe vor; Nvidia und Cerebras gaben zudem eine mehrjährige Kooperation bei der Aufteilung von KI-Rechenlasten bekannt.",
            ask: [{ label: "Warum entwickeln KI-Firmen eigene Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Nvidia trotz der laufenden Kongress-Kontroverse neue Produkte vorstellte, zeigt laut Beobachtern, dass das Unternehmen versucht, das Geschäft mit KI-Infrastruktur von der politischen Debatte über Exportkontrollen zu trennen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion bei der Nasdaq in Meldung 2.",
      terms: [],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "CNBC: Jensen Huang admitted that Nvidia chips had been diverted to China, lawmakers say", url: "https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html" },
        { title: "CNBC: 'I did not believe Megaspeed was diverting chips to China,' Jensen Huang says ahead of public hearing", url: "https://www.cnbc.com/2026/12/03/jensen-huang-nvidia-congress-testimony.html" },
        { title: "Bloomberg: Nvidia's Top Lawyer Heads Into Lawmakers' Grilling on Compliance", url: "https://www.bloomberg.com/news/articles/2026-12-02/nvidia-s-top-lawyer-heads-into-lawmakers-grilling-on-compliance" },
        { title: "TechCrunch: Nvidia CEO Jensen Huang's hearing in a word: Yikes", url: "https://techcrunch.com/2026/12/02/nvidia-ceo-jensen-huangs-hearing-in-a-word-yikes/" },
        { title: "Fortune: Jensen Huang admits some Nvidia chips ended up in China after 11-hour grilling in Congress", url: "https://fortune.com/2026/12/02/government-warn-nvidia-jensen-huang-hearings-testimony-congress/" }
      ]
    },
    /* 15 ENERGIE: TTF/GASSPEICHER/STROMPREIS/UNIPER */
    {
      id: "energie-ttf-gasspeicher-strompreis-dunkelflaute-uniper-12-03", cats: ["energy"], when: "Stand 1.–3.12.2026",
      headline: "Deutscher Börsenstrompreis springt wegen Windflaute auf über 550 Euro, Gasspeicher sinken weiter, RWE/KKR aus Uniper-Bieterkreis ausgeschlossen",
      sec30: "Der deutsche Börsenstrompreis stieg am 3.12. laut Berichten auf rund 558 Euro pro Megawattstunde – mehr als eine Verdopplung gegenüber den Vortagen und der höchste Stand seit der Energiekrise 2022, weil die Windstromerzeugung von über 20 auf rund 2 Gigawatt einbrach. Die deutschen Gasspeicher fielen weiter auf rund 51 bis 51,4 %, deutlich unter dem Vorjahreswert von rund 68 %. Beim Verkauf des Bundesanteils an Uniper wurde das Konsortium RWE/KKR aus dem Bieterkreis ausgeschlossen; im Rennen bleiben Brookfield/CPPIB und Equinor.",
      blocks: [
        { h: "Warum sprang der deutsche Strompreis auf über 550 Euro?", items: [
          { tag: "fakt", text: "Der Börsenstrompreis stieg am 3.12. laut Berichten auf rund 558 Euro pro Megawattstunde, nach einem Tagesdurchschnitt von rund 21,76 Cent/kWh am 1.12. und bis zu 28,0 Cent/kWh am 2.12. Als Hintergrund nennen Berichte eine ausgeprägte Windflaute – die deutsche Windstromerzeugung fiel von über 20 Gigawatt auf rund 2 Gigawatt – in Kombination mit einer Kältewelle, die den Verbrauch laut Berichten auf eine Spitzenlast von über 70 Gigawatt treiben könnte.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Wie entwickelten sich TTF-Gaspreis und Gasspeicher?", items: [
          { tag: "unbestaetigt", text: "Angaben zum TTF-Gaspreis schwanken je nach Quelle und Zeitpunkt zwischen rund 83 und 87 Euro pro Megawattstunde für den Frontmonat-Kontrakt; eine Quelle nennt für den 1.12. einen leichten Rückgang um 0,3 % auf 85,60 Euro.",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] },
          { tag: "fakt", text: "Die deutschen Gasspeicher fielen auf rund 51 bis 51,4 % (Vorjahr zur selben Zeit: rund 68 %); EU-weit lag der Füllstand am 2.12. bei rund 64 %, gegenüber einem Fünfjahresschnitt von 83 bis 84 % zu dieser Jahreszeit – der schnellste Rückgang seit 2016. Das DIW Berlin bewertete die niedrigen Füllstände als keine akute Versorgungskrise; Vorsorge bleibe aber notwendig." }
        ]},
        { h: "Was wurde beim Uniper-Verkauf entschieden?", items: [
          { tag: "fakt", text: "Das Bundesfinanzministerium schloss das Bieterkonsortium RWE/KKR aus dem Verkaufsprozess um den Bundesanteil an Uniper aus; im Rennen bleiben die Konsortien Brookfield/CPPIB und Equinor. RWE-Chef Markus Krebber hatte zuvor öffentlich Interesse an einer Uniper-Übernahme bestätigt." }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Golf-Eskalation?", items: [
          { tag: "einordnung", text: "Dass Brent-Rohöl zeitgleich wegen der Zwischenfälle in der Straße von Hormus auf rund 95 bis 96 Dollar je Barrel kletterte, während die deutschen Gasspeicher weiter sinken und der Strompreis wegen einer Windflaute kurzfristig sprang, verstärkt laut Beobachtern den Eindruck mehrerer gleichzeitig wirkender Belastungsfaktoren für die Energiekosten in Deutschland vor dem Winter.",
            ask: [{ label: "Mehr zur Golf-Eskalation und dem Ölpreis", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und OPEC+ in Meldung 10.",
      terms: ["ttf", "brent"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "kettner-edelmetalle.de: Dunkelflaute-Schock – Strompreis in Deutschland klettert auf 558 Euro", url: "https://www.kettner-edelmetalle.de/news/dunkelflaute-schock-strompreis-in-deutschland-klettert-auf-558-euro-02-12-2026" },
        { title: "Berliner Zeitung: EU-Gasspeicher leeren sich so schnell wie seit zehn Jahren nicht, Deutschland bei nur 51 Prozent", url: "https://www.berliner-zeitung.de/article/eu-gasspeicher-leeren-sich-so-schnell-wie-seit-zehn-jahren-nicht-deutschland-bei-nur-51-prozent-10658286" },
        { title: "DIW Berlin: Niedrige Füllstände bedeuten keine akute Versorgungskrise, Vorsorge bleibt aber notwendig", url: "https://www.diw.de/de/diw_01.c.1027318.de/publikationen/diw_aktuell/2026_0132/gasspeicher_im_winter_2026/27__niedrige_fuellstaende_bedeuten_keine_akute_versorgungskrise__vorsorge_bleibt_aber_notwendig.html" },
        { title: "marketscreener.com: RWE-Chef bestätigt Interesse an Übernahme von Deutschlands Uniper", url: "https://de.marketscreener.com/boerse-nachrichten/rwe-chef-bestaetigt-interesse-an-uebernahme-von-deutschlands-uniper-ce785fd9d980f424" },
        { title: "WirtschaftsWoche: Uniper-Verkauf – darum hat die Bundesregierung RWE und EP Group aussortiert", url: "https://www.wiwo.de/unternehmen/energie/uniper-verkauf-darum-hat-die-bundesregierung-rwe-und-ep-group-aussortiert/100273767.html" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 schlossen am Mittwoch bei 25.801,24 bzw. 6.210,59 Punkten deutlich höher – jeweils der höchste Stand seit rund zwei Wochen." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Eine Kapitalrotation aus Technologie-/Chipwerten in Gesundheit und Finanzen sowie die Nvidia-Kongressanhörung prägten die US-Indizes am Mittwoch unterschiedlich." },
    "yield-meaning": { tag: "fakt", story: 2, text: "Die US-Zehnjahresrendite blieb am Mittwoch und Donnerstag mit rund 5,06 bis 5,08 % über der Marke von 5 %, die Bund-Rendite lag bei rund 3,32 bis 3,35 %." },
    "gold-why": { tag: "fakt", story: 3, text: "Der Goldpreis stieg am Mittwoch um rund 1,5 % auf etwa 3.660 Dollar je Feinunze, nachdem ein schwächer als erwarteter US-Arbeitsmarktbericht veröffentlicht wurde." },
    "bitcoin-what": { tag: "unbestaetigt", story: 3, text: "Bitcoin bewegte sich zwischen rund 58.800 und 61.400 Dollar, mit Schwerpunkt um 59.000 Dollar am Donnerstagvormittag." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro fiel auf ein 20-Monatstief von rund 1,0851 bis 1,0862 Dollar, belastet vom Renditevorteil der USA." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die Inflation im Euroraum fiel im November auf 3,7 % (Oktober: 4,0 %); Deutschland meldete 2,6 %." },
    "central-banks-why": { tag: "einordnung", story: 5, text: "Sowohl Fed als auch EZB gelten vor ihren Zinsentscheidungen am 9. und 17.12. als nahezu sicher auf dem Weg zu weiteren Zinserhöhungen." },
    "fed-hike": { tag: "fakt", story: 5, text: "Die Fed befindet sich in der Blackout-Periode vor der Zinsentscheidung am 9.12.; der Markt preist mit rund 99 % eine Erhöhung auf 4,00 bis 4,25 % ein." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Der Markt preist für die EZB-Sitzung am 17.12. mit rund 98 bis 99 % eine Anhebung des Einlagensatzes auf 2,75 % ein; Pablo Hernández de Cos durchläuft als künftiger EZB-Präsident am 7.12. eine Anhörung im Europaparlament." },
    "rente-basics": { tag: "unbestaetigt", story: 7, text: "Laut Berichten soll die abschlagsfreie Rente nach 45 Beitragsjahren künftig nur noch ein Jahr vor dem regulären Renteneintrittsalter möglich sein; eine offizielle Bestätigung steht aus." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundestag beschloss den Haushalt 2027 mit Ausgaben von 560,9 Mrd. Euro und einer Nettokreditaufnahme von rund 210 Mrd. Euro." },
    "debt-brake": { tag: "fakt", story: 7, text: "Für die Schuldenbremse zählen von der Nettokreditaufnahme nur rund 38,4 Mrd. Euro, weil Verteidigungsausgaben und Sondervermögen ausgenommen sind." },
    "coalition-majority": { tag: "fakt", story: 8, text: "Umfragen vom 1.12. sehen Union und SPD zusammen nur bei rund 34 bis 35 % – unterhalb einer parlamentarischen Mehrheit." },
    "landtagswahl-why": { tag: "fakt", story: 8, text: "Am 8.12. wählt der Landtag von Sachsen-Anhalt einen neuen Ministerpräsidenten; AfD-Kandidat Ulrich Siegmund benötigt 42 Stimmen, verfügt aber nur über 39." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Nach weiteren gemeldeten Tanker-Zwischenfällen in der Straße von Hormus stieg Brent-Rohöl auf rund 95 bis 96 Dollar je Barrel." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Irans Revolutionsgarde meldete weitere Tanker-Zwischenfälle in der Straße von Hormus; eine unabhängige Bestätigung liegt nicht vor." },
    "opec-plus-why": { tag: "fakt", story: 10, text: "Die OPEC+-Staaten hatten die Fördermengen für Dezember bereits am 1.11. unverändert gelassen." },
    "defence-stocks": { tag: "fakt", story: 11, text: "RENK und Hensoldt setzten ihre Erholung fort, während die Rheinmetall-Aktie nach der Kapitalmarkttag-Korrektur unter Druck blieb." },
    "nato-target": { tag: "unbestaetigt", story: 11, text: "Die zweite SAFE-Runde (21,3 Mrd. Euro) blieb mit nur rund drei Antragstellern deutlich unterzeichnet." },
    "ma-steps": { tag: "fakt", story: 12, text: "Merck KGaA schloss die Übernahme von Bio-Techne für rund 11,3 Mrd. Dollar ab." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Der Proskauer Private Credit Default Index zeigte für das dritte Quartal 2026 eine Ausfallrate von 2,41 % – der zweite Rückgang in Folge." },
    "pe-money": { tag: "fakt", story: 13, text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nvidia-Chef Jensen Huang räumte laut Ausschussmitgliedern ein, dass einige Nvidia-Chips nach China umgeleitet worden seien; am Donnerstag folgt eine öffentliche Senatsanhörung." },
    "gas-ttf": { tag: "unbestaetigt", story: 15, text: "Angaben zum TTF-Gaspreis schwanken je nach Quelle zwischen rund 83 und 87 Euro pro Megawattstunde." },
    "energy-germany": { tag: "fakt", story: 15, text: "Der deutsche Börsenstrompreis sprang am 3.12. wegen einer Windflaute auf rund 558 Euro pro Megawattstunde, während die Gasspeicher auf rund 51 % fielen." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Wirtschaft", type: "Fakt", story: 5,
      q: "Wie viele neue Stellen im Privatsektor meldete der ADP-Bericht für November 2026?",
      options: ["76.000", "64.000", "80.000", "105.000"],
      answer: 0,
      explain: "Der ADP-Bericht meldete für November 76.000 neue Stellen im Privatsektor, unter der Erwartung von 80.000; der offizielle BLS-Bericht wies für November ein Plus von 64.000 aus, nachdem im Oktober 105.000 Stellen verloren gegangen waren."
    },
    {
      topic: "Märkte", type: "Fakt", story: 2,
      q: "Wie viele Gewinnsitzungen in Folge verzeichnete der Dow Jones am Mittwoch, 2.12.2026?",
      options: ["Drei", "Fünf", "Sieben", "Zehn"],
      answer: 2,
      explain: "Der Dow Jones schloss am Mittwoch die siebte Sitzung in Folge im Plus – die längste Gewinnserie seit Mai 2025."
    },
    {
      topic: "Geopolitik", type: "Zusammenhang", story: 10,
      q: "Angenommen, es gäbe in den kommenden Tagen weitere bestätigte Tanker-Zwischenfälle in der Straße von Hormus. Was würde das laut der Logik der Berichte vom 3.12.2026 am ehesten wahrscheinlicher machen?",
      options: ["Einen sinkenden Brent-Preis wegen eines globalen Angebotsüberschusses", "Einen weiter steigenden Risikoaufschlag beim Ölpreis", "Eine automatische Verdopplung der OPEC+-Förderquoten", "Eine sofortige, dauerhafte Öffnung der Straße von Hormus"],
      answer: 1,
      explain: "Brent-Rohöl stieg bereits nach mehreren gemeldeten Tanker-Zwischenfällen auf rund 95 bis 96 Dollar; weitere Zwischenfälle würden laut dieser Logik die Risikoprämie eher erhöhen als senken."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 8,
      q: "Wie viele Stimmen benötigt AfD-Kandidat Ulrich Siegmund für die Wahl zum Ministerpräsidenten in Sachsen-Anhalt am 8.12.2026, und über wie viele Sitze verfügt die AfD-Fraktion?",
      options: ["50 benötigt, 45 Sitze", "42 benötigt, 42 Sitze", "39 benötigt, 42 Sitze", "42 benötigt, 39 Sitze"],
      answer: 3,
      explain: "Siegmund benötigt in den ersten beiden Wahlgängen eine absolute Mehrheit von 42 Stimmen; die AfD-Fraktion verfügt nur über 39 der 97 Sitze im Landtag."
    },
    {
      topic: "Technologie", type: "Zusammenhang", story: 14,
      q: "Angenommen, Nvidia könnte bei der öffentlichen Senatsanhörung am 3.12.2026 die Vorwürfe zu umgeleiteten Chips vollständig entkräften. Was würde das laut der Logik dieser Woche am ehesten für die Nvidia-Aktie bedeuten?",
      options: ["Eine weitere Verschärfung der Exportkontrollen unabhängig vom Ausgang der Anhörung", "Einen garantierten Ausschluss aus dem Nasdaq-100-Index", "Einen voraussichtlich stabilisierenden Effekt, da ein Großteil der zuletzt beobachteten Unsicherheit laut Berichten mit der ungeklärten Vorwurfslage zusammenhängt", "Keinen Zusammenhang, da die Aktie laut den Quellen ausschließlich auf Quartalszahlen reagiert"],
      answer: 2,
      explain: "Die Nvidia-Aktie fiel im Vorfeld der Anhörungen unter anderem wegen der Unsicherheit rund um die Vorwürfe zu Chip-Umleitungen; Optionsmärkte preisten vor der Senatsanhörung eine Kursschwankung von bis zu 9 % ein, was auf eine starke Marktreaktion je nach Ausgang hindeutet."
    }
  ]
};
