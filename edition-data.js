// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-04",
  dateLabel: "Freitag, 4. Dezember 2026",
  updatedLabel: "Recherchestand 04.12.2026",
  marketNote: "Diese Ausgabe entsteht am Freitag, 4.12.2026, am Vormittag (MEZ) – vor Handelsschluss in Europa und den USA. DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite und Dow Jones zeigen daher die Schlussstände vom Donnerstag, 3.12.2026; ebenso die Renditen von US- und Bundesanleihen. Gold, Brent-Rohöl und Bitcoin handeln dagegen durchgehend oder nahezu durchgehend; die hier angegebenen Werte sind Stände vom Freitagvormittag bzw., wo keine aktuelleren Angaben vorlagen, vom Donnerstagnachmittag. Weil verschiedene Anbieter und Zeitpunkte bei Gold, Bitcoin und Brent teils deutlich abweichende Werte zeigen, sind diese Angaben unten als unbestätigter Bereich gekennzeichnet.",

  top: [
    { text: "NSA, CISA und acht große Tech-Konzerne warnten am 3.12. gemeinsam, dass künftige KI-Systeme heutige Verschlüsselungsverfahren gefährden könnten; am selben Tag räumte Nvidia-Chef Jensen Huang vor dem Senats-Bankenausschuss erstmals ein, dass Nvidia-Chips über Umwege nach China gelangt seien.", ref: "s:14" },
    { text: "Nach der NSA-Warnung brach Bitcoin binnen 24 Stunden um rund 10 bis 14 % auf ein rund zweijähriges Tief von etwa 51.700 bis 53.600 Dollar ein, während Gold auf rund 3.733 bis 3.765 Dollar stieg und der Euro auf ein neues Tief seit April 2025 fiel.", ref: "s:3" },
    { text: "Der deutsche Börsenstrompreis stieg am 3.12. wegen einer Windflaute zeitweise auf 994,19 Euro pro Megawattstunde, den höchsten Viertelstundenwert seit Oktober 2018; der Tagesdurchschnitt von 558,05 Euro war der höchste seit September 2022.", ref: "s:15" },
    { text: "Vor der Ministerpräsidentenwahl in Sachsen-Anhalt am 8.12. fehlen AfD-Kandidat Ulrich Siegmund rechnerisch drei Stimmen zur Mehrheit, während auch CDU, SPD, Grüne und Linke ohne das BSW nicht auf eine Mehrheit kommen.", ref: "s:8" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.812,68 Pkt.", change: "+10,44 Pkt. / +0,04 % ggü. Mittwochsschluss (25.801,24 Pkt.)", dir: "flat", asof: "Schlussstand Do 3.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der DAX hielt sich am Donnerstag nahezu unverändert, nachdem er am Mittwoch durch eine Pharma-Rally auf ein Zweiwochenhoch gestiegen war." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Cybersecurity-Werte wie Secunet legten laut Berichten rund 15 % zu, nachdem US-Behörden und große Tech-Konzerne gemeinsam vor möglichen künftigen Risiken von KI für heutige Verschlüsselung gewarnt hatten; Bankenwerte wie Commerzbank (-1,5 %) und Deutsche Bank (-2,5 %) gaben dagegen nach, belastet von der Verunsicherung rund um den gleichzeitig eingebrochenen Bitcoin-Kurs (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zur NSA-Warnung und zur Nvidia-Senatsanhörung in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "ARIVA.DE/dpa-AFX: ROUNDUP – Aktien Frankfurt Schluss – DAX-Erholung stockt", url: "https://www.ariva.de/news/roundup-aktien-frankfurt-schluss-dax-erholung-stockt-12229834" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.221,01 Pkt.", change: "+10,42 Pkt. / +0,17 % ggü. Mittwochsschluss (6.210,59 Pkt.)", dir: "up", asof: "Schlussstand Do 3.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Treiber", text: "Technologiewerte stützten den Index trotz eines laut Berichten „nervösen KI-Umfelds“; der Markt wartete zudem auf US-Konjunkturdaten." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Cybersecurity- und Chipwerte profitierten von der Debatte um KI und Verschlüsselung, während Bankenwerte unter Druck gerieten – ein ähnliches Muster wie beim DAX (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 schließt trotz KI-Sorgen 0,17 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-trotz-ki-sorgen-0-17-prozent-hoeher/70612095" }
    },
    "sp500": {
      label: "S&P 500", value: "7.405,97 Pkt.", change: "+4,72 Pkt. / +0,06 % ggü. Mittwochsschluss (7.401,26 Pkt.)", dir: "flat", asof: "Schlussstand Do 3.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Woche", text: "Der Index bewegt sich die sechste Sitzung in Folge in einer engen Spanne, während Technologie- und Cybersecurity-Werte deutlich auseinanderliefen." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Halbleiter-Konkurrenten von Nvidia wie Micron (+6 %) und AMD (+7 %) sowie Cybersecurity-Aktien (CrowdStrike, Cloudflare je rund +13 %, Palo Alto Networks +14 %) stützten den Markt, während Nvidia selbst während der Senatsaussage von Jensen Huang zeitweise nachgab (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zur Nvidia-Senatsanhörung und zur NSA-Warnung in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "swingfolio.com: US Markets Daily – 3.12.2026 Afternoon", url: "https://swingfolio.com/daily/us/2026-12-03/afternoon" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.773,02 Pkt.", change: "+84,01 Pkt. / +0,34 % ggü. Mittwochsschluss (24.689,01 Pkt.)", dir: "up", asof: "Schlussstand Do 3.12.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Einzelwerte", text: "Chip- und Cybersecurity-Werte trieben den Index trotz einer zeitweisen Nvidia-Schwäche nach oben." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die öffentliche Senatsanhörung von Nvidia-Chef Jensen Huang sorgte zunächst für Kursdruck, wurde aber von einer Rally bei Cybersecurity-Aktien nach der NSA-Warnung zu Post-Quanten-Kryptografie mehr als ausgeglichen; Nvidia selbst schloss laut einer Quelle nur 0,76 % niedriger (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia, Jensen Huang und der NSA-Warnung in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "bbntimes.com: Nasdaq Gains 0.34% to 24,773.02 as Chipmakers and Cybersecurity Stocks Rally During Jensen Huang Testimony", url: "https://bbntimes.com/technology/nasdaq-gains-0-34-to-24-773-02-as-chipmakers-and-cybersecurity-stocks-rally-during-jensen-huang-testimony" }
    },
    "dow": {
      label: "Dow Jones", value: "51.156,87 Pkt.", change: "-100,45 Pkt. / -0,20 % ggü. Mittwochsschluss (51.257,32 Pkt.)", dir: "down", asof: "Schlussstand Do 3.12.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Serie", text: "Der Dow beendete damit seine siebentägige Gewinnserie, die am Mittwoch die längste seit Mai 2025 gewesen war." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Salesforce und weitere Technologie-/Software-Werte belasteten laut Berichten wegen der Verunsicherung rund um die NSA-Warnung zu KI und Verschlüsselung, während Gesundheits- und Finanzwerte den Index stützten."
        ]
      },
      important: [
        { area: "US-Arbeitsmarkt", text: "Mehr zu den US-Konjunkturdaten und der Fed in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "bbntimes.com: Dow Jones (DJIA) Snaps Seven-Day Winning Streak, Falls 100 Points to 51,156.87 as Salesforce Slides", url: "https://bbntimes.com/global-economy/dow-jones-djia-snaps-seven-day-winning-streak-falls-100-points-to-51-156-87-as-salesforce-slides" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,0811–1,0822", change: "≈ -0,2 % ggü. Mittwoch (≈1,0851–1,0862), tiefster Stand seit April 2025", dir: "down", asof: "Stand Do 3./Fr 4.12.26, früher Handel", story: 3, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben rund 1,08 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Dollar-Stärke", text: "Der Dollar-Index stieg laut Berichten auf ein 21-Monats-Hoch, gestützt von robusten US-Konjunkturdaten und einer Flucht in sichere Häfen nach dem Kryptomarkt-Rückgang." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Starke US-Daten (ISM-Dienstleistungsindex 55,8 Punkte) sowie Safe-Haven-Nachfrage nach der NSA-Warnung zu Post-Quanten-Kryptografie stützten den Dollar zusätzlich zum ohnehin bestehenden Renditevorteil der USA (mehr in Meldung 5 und 14)."
        ]
      },
      important: [
        { area: "Zentralbanken", text: "Mehr zur Fed-Zinsentscheidung in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "finscans.com: Dollar Hits 21-Month Highs as Bitcoin Slides on NSA Crypto Warning", url: "https://finscans.com/news/2026/12/04/dollar-hits-21-month-highs-as-bitcoin-slides-on" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 5,09–5,11 %", change: "weiterhin über der 5-%-Marke, leicht höher ggü. Mittwoch (≈5,06–5,08 %)", dir: "up", asof: "Schlussstand Do 3.12.26 / Stand Fr 4.12.26 Vormittag", story: 5, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 5 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Tag voraus", text: "Der offizielle US-Arbeitsmarktbericht für November wird am Freitagnachmittag (MEZ) veröffentlicht; die wöchentlichen Erstanträge auf Arbeitslosenhilfe waren bereits am Donnerstag auf 181.000 gefallen, den niedrigsten Stand seit 1969." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Ein überraschend starker ISM-Dienstleistungsindex (55,8 Punkte) und die nahezu sicher erwartete Fed-Zinserhöhung am 9.12. hielten die Rendite über 5 %; US-Präsident Trump äußerte sich öffentlich gegen eine weitere Erhöhung, nachdem er laut eigenen Angaben mit Fed-Chef Kevin Warsh telefoniert hatte (mehr in Meldung 5)."
        ]
      },
      important: [
        { area: "Fed", text: "Mehr zur Fed-Zinsentscheidung und zum Telefonat zwischen Trump und Warsh in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "CNBC: Trump says he received phone call from Warsh ahead of Fed meeting", url: "https://cnbc.com/2026/12/03/trump-says-he-received-phone-call-from-warsh-ahead-of-fed-meeting.html" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,27–3,29 %", change: "≈ -3 bis -6 Basispunkte ggü. Mittwoch (≈3,32–3,35 %)", dir: "down", asof: "Stand Do 3.12.26, Nachmittag", story: 6, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "EZB-Erwartung", text: "Der Markt preist für die EZB-Sitzung am 17.12. weiterhin mit hoher Wahrscheinlichkeit eine Anhebung des Einlagensatzes auf 2,75 % ein; laut einer Reuters-Umfrage erwarteten alle 71 befragten Ökonomen diesen Schritt." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Bund-Rendite fiel, weil Anleger nach der NSA-Warnung zu Post-Quanten-Kryptografie und dem Kursrückgang bei Bitcoin verstärkt in als sicher geltende Staatsanleihen umschichteten (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "EZB", text: "Mehr zur EZB-Zinsentscheidung und zur Lagarde-Nachfolge in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "ARIVA.DE: Deutsche Anleihen legen deutlich zu – sichere Anlagen gefragt", url: "https://www.ariva.de/news/deutsche-anleihen-legen-deutlich-zu-sichere-anlagen-12229161" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.733–3.765 $", change: "≈ +2 bis +2,7 % ggü. Mittwochsschluss (≈3.660 $)", dir: "up", asof: "Stand Fr 4.12.26 Vormittag (unbestätigter Bereich)", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.733 bis 3.765 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Woche", text: "Gold baut seine Erholung von den starken Novemberverlusten weiter aus." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nach der NSA-Warnung zu möglichen künftigen Risiken von KI für heutige Verschlüsselung und dem damit verbundenen Kursrückgang bei Bitcoin suchten Anleger laut Berichten verstärkt Zuflucht in Gold (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Kurs ebenfalls in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "aktiencheck.de: Goldpreis springt auf 3.738 Dollar – 9 Prozent über dem Novembertief", url: "https://aktiencheck.de/artikel/goldpreis-springt-auf-3738-dollar-9-prozent-ueber-dem-novembertief-34-prozent" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 92–93 $", change: "Mi -2,39 $ / -2,5 % auf 92,94 $, Fr-Vormittag uneinheitlich zwischen rund 92,13 und 93,00 $", dir: "down", asof: "Schlussstand Do 3.12.26 / Stand Fr 4.12.26 früher Morgen (unbestätigter Bereich)", story: 10, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "Woche", text: "Trotz der anhaltenden Zwischenfälle nahe der Straße von Hormus gab Brent zuletzt nach, nachdem es an den Vortagen drei Tage in Folge gestiegen war." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Hohe US-Lagerbestände (laut EIA-Bericht +3,3 Mio. Barrel) und eine steigende US-Produktion wirkten laut Berichten stärker als die Risikoprämie aus den Tanker-Zwischenfällen und dem Huthi-Angriff auf Riad (mehr in Meldung 10)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Golf-Eskalation und dem Huthi-Angriff auf Riad in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "urgent.news: Crude Oil Price Today – Brent Futures Fall as US Production Increases", url: "https://urgent.news/2026/12/04/crude-oil-price-today-brent-futures-fall-as-us-production-increases" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 51.700–53.600 $", change: "≈ -10 bis -14 % binnen 24 Stunden ggü. zuvor rund 59.000–60.000 $, rund zweijähriges Tief", dir: "down", asof: "Stand Fr 4.12.26 Vormittag (unbestätigter Bereich)", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 51.700 und 53.600 US-Dollar, je nach Quelle und Zeitpunkt. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Auslöser", text: "Der Rückgang folgte auf eine gemeinsame Warnung von NSA, CISA und acht großen Tech-Konzernen, fortschreitende KI-Systeme könnten künftig heutige Verschlüsselungsverfahren untergraben." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Liquidierungen gehebelter Positionen im Wert von über 1,4 Mrd. Dollar sowie erneute Abflüsse aus US-Spot-Bitcoin-ETFs verstärkten laut Berichten die Bewegung (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zur NSA-Warnung und zur Nvidia-Senatsanhörung in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "cryptoticker.io: Bitcoin-Crash – Gründe NSA-Quantenwarnung, Kurs bei rund 52.000 Dollar", url: "https://cryptoticker.io/de/bitcoin-crash-gruende-nsa-quanten-52000/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 DONNERSTAG */
    {
      id: "markets-dax-eurostoxx-donnerstag-cyberwerte-12-04", cats: ["markets"], when: "Schlussstand Do 3.12.2026",
      headline: "DAX und Euro Stoxx 50 schließen am Donnerstag kaum verändert, Cybersecurity-Werte gefragt",
      sec30: "Der DAX schloss am Donnerstag bei 25.812,68 Punkten (+0,04 % ggü. Mittwochsschluss 25.801,24 Punkte), der Euro Stoxx 50 bei 6.221,01 Punkten (+0,17 %). Cybersecurity-Aktien wie Secunet legten nach einer Warnung von US-Behörden und großen Tech-Konzernen vor möglichen künftigen Risiken von KI für heutige Verschlüsselung deutlich zu, während Bankenwerte nachgaben.",
      blocks: [
        { h: "Wie entwickelten sich DAX und Euro Stoxx 50 am Donnerstag?", items: [
          { tag: "fakt", text: "Der DAX schloss am Donnerstag bei 25.812,68 Punkten (+10,44 Punkte bzw. +0,04 % ggü. Mittwochsschluss 25.801,24 Punkte) – nach der Pharma-Rally vom Vortag bewegte sich der Index kaum. Der Euro Stoxx 50 schloss bei 6.221,01 Punkten (+10,42 Punkte bzw. +0,17 %).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Welche Einzelwerte bewegten die Indizes?", items: [
          { tag: "fakt", text: "Cybersecurity-Titel wie Secunet legten laut Berichten um rund 15 % zu, nachdem NSA, CISA und acht große Tech-Konzerne (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) gemeinsam davor gewarnt hatten, dass fortschreitende KI-Systeme künftig heutige Verschlüsselungsverfahren untergraben könnten. Bankenwerte wie Commerzbank (-1,5 %) und Deutsche Bank (-2,5 %) gehörten dagegen zu den Verlierern, belastet von der Verunsicherung rund um den gleichzeitig eingebrochenen Bitcoin-Kurs.",
            ask: [{ label: "Mehr zur NSA-Warnung und zum Bitcoin-Kurs", ref: "s:14" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass ausgerechnet Cybersecurity-Werte von einer Warnung vor möglichen KI-Risiken profitierten, während Bankenwerte nachgaben, zeigt laut Beobachtern, wie unmittelbar sich Nachrichten aus der Technologiebranche inzwischen auf die breite Marktstimmung auswirken können. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, die NSA-Warnung und die Nvidia-Senatsanhörung in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "ARIVA.DE/dpa-AFX: ROUNDUP – Aktien Frankfurt Schluss – DAX-Erholung stockt", url: "https://www.ariva.de/news/roundup-aktien-frankfurt-schluss-dax-erholung-stockt-12229834" },
        { title: "aktiencheck.de: Tagesbilanz und Ausblick – DAX schließt bei 25.812,68 Punkten, welche Termine bis Jahresende entscheiden", url: "https://aktiencheck.de/artikel/tagesbilanz-und-ausblick-dax-schliesst-bei-2581268-punkten-welche-termine-bis" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 schließt trotz KI-Sorgen 0,17 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-trotz-ki-sorgen-0-17-prozent-hoeher/70612095" },
        { title: "finanzen.at: ROUNDUP – Aktien Europa Schluss – Eurostoxx etwas höher in nervösem KI-Umfeld", url: "https://www.finanzen.at/nachrichten/aktien/roundup-aktien-europa-schluss-eurostoxx-etwas-hoeher-in-nervoesem-ki-umfeld-1036822119" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES DONNERSTAG + UST10 ÜBER 5 PROZENT */
    {
      id: "markets-us-indizes-donnerstag-cyberwerte-rendite-ueber-5-prozent-12-04", cats: ["markets"], when: "Schlussstand Do 3.12.2026",
      headline: "Dow beendet Gewinnserie, Nasdaq gewinnt dank Cybersecurity- und Chip-Werten, US-Zehnjahresrendite bleibt über 5 Prozent",
      sec30: "Der Dow Jones schloss am Donnerstag bei 51.156,87 Punkten (-0,20 %) und beendete damit seine siebentägige Gewinnserie. Der S&P 500 schloss bei 7.405,97 Punkten (+0,06 %), die Nasdaq Composite stieg um 0,34 % auf 24.773,02 Punkte – getragen von Chip- und Cybersecurity-Werten, während Nvidia während der öffentlichen Senatsanhörung von CEO Jensen Huang zeitweise nachgab. Die Rendite zehnjähriger US-Staatsanleihen blieb mit rund 5,09 bis 5,11 % über der Marke von 5 Prozent.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Donnerstag?", items: [
          { tag: "fakt", text: "Dow Jones: 51.156,87 Punkte (-100,45 Punkte bzw. -0,20 %) – Ende der siebentägigen Gewinnserie. S&P 500: 7.405,97 Punkte (+4,72 Punkte bzw. +0,06 %). Nasdaq Composite: 24.773,02 Punkte (+84,01 Punkte bzw. +0,34 %).",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Warum stiegen Chip- und Cybersecurity-Werte, während Nvidia schwankte?", items: [
          { tag: "fakt", text: "Halbleiterwerte wie Micron (+6 %) und AMD (+7 %) sowie Cybersecurity-Aktien wie Cloudflare und CrowdStrike (je rund +13 %) und Palo Alto Networks (+14 %) legten laut Berichten deutlich zu, nachdem US-Behörden und große Tech-Konzerne vor möglichen künftigen Risiken von KI für heutige Verschlüsselung gewarnt hatten. Nvidia selbst fiel im Tagesverlauf zeitweise um bis zu 3,5 bis 4,3 %, schloss aber laut einer Quelle nur 0,76 % niedriger bei 150,57 Dollar, nachdem CEO Jensen Huang vor dem Senats-Bankenausschuss ausgesagt hatte.",
            ask: [{ label: "Mehr zur Nvidia-Senatsanhörung und zur NSA-Warnung", ref: "s:14" }] }
        ]},
        { h: "Warum blieb die US-Zehnjahresrendite über 5 Prozent?", items: [
          { tag: "fakt", text: "Die Zehnjahresrendite lag am Donnerstag und Freitagvormittag bei rund 5,09 bis 5,11 %. Ein überraschend starker ISM-Dienstleistungsindex (55,8 Punkte, erwartet: 54,6) und niedrige wöchentliche Erstanträge auf Arbeitslosenhilfe (181.000, niedrigster Stand seit 1969) stützten die Markterwartung einer weiteren Fed-Zinserhöhung am 9.12.",
            ask: [{ label: "Was bedeutet eine Rendite von 5 %?", ref: "n:ust10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Dow und S&P 500 kaum auf die NSA-Warnung reagierten, während Nasdaq und einzelne Sektoren deutlich ausschlugen, deutet laut Beobachtern darauf hin, dass Anleger das Thema bislang eher als Technologiefrage denn als breiteres Marktrisiko einordnen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu den US-Konjunkturdaten und der Fed", ref: "s:5" }] }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, die US-Konjunkturdaten und die Fed in Meldung 5, die Nvidia-Senatsanhörung und die NSA-Warnung in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "chain:nasdaq-why"],
      sources: [
        { title: "bbntimes.com: Dow Jones (DJIA) Snaps Seven-Day Winning Streak, Falls 100 Points to 51,156.87 as Salesforce Slides", url: "https://bbntimes.com/global-economy/dow-jones-djia-snaps-seven-day-winning-streak-falls-100-points-to-51-156-87-as-salesforce-slides" },
        { title: "bbntimes.com: Nasdaq Gains 0.34% to 24,773.02 as Chipmakers and Cybersecurity Stocks Rally During Jensen Huang Testimony", url: "https://bbntimes.com/technology/nasdaq-gains-0-34-to-24-773-02-as-chipmakers-and-cybersecurity-stocks-rally-during-jensen-huang-testimony" },
        { title: "HeyGoTrade: Nvidia (NVDA) Stock News – Dec 4, 2026", url: "https://www.heygotrade.com/en/news/nvidia-nvda-stock-news-december-4-2026/" },
        { title: "Seoul Economic Daily: US Jobless Claims Fall to Lowest Since 1969", url: "https://en.sedaily.com/world/2026/12/04/us-jobless-claims-fall-to-lowest-since-1969" }
      ]
    },
    /* 3 MÄRKTE: BITCOIN-CRASH/GOLD/EURUSD CROSS-ASSET */
    {
      id: "markets-bitcoin-crash-gold-eurusd-nsa-quantenwarnung-12-04", cats: ["markets"], when: "Stand Do 3./Fr 4.12.2026, unterschiedliche Zeitpunkte",
      headline: "Bitcoin fällt nach NSA-Warnung zu Post-Quanten-Kryptografie auf Zweijahrestief, Gold und Dollar gefragt, Euro auf neuem Tief",
      sec30: "Bitcoin brach binnen 24 Stunden um rund 10 bis 14 % auf etwa 51.700 bis 53.600 Dollar ein – das niedrigste Niveau seit August 2024 – nachdem NSA, CISA und acht große Tech-Konzerne gemeinsam vor möglichen künftigen Risiken von KI für heutige Verschlüsselung gewarnt hatten. Gold stieg im Gegenzug auf rund 3.733 bis 3.765 Dollar, der Dollar auf ein 21-Monats-Hoch; der Euro fiel auf ein neues Tief seit April 2025. Brent-Rohöl gab dagegen nach – mehr dazu in Meldung 10.",
      blocks: [
        { h: "Was löste den Rückgang bei Bitcoin aus?", items: [
          { tag: "fakt", text: "NSA, CISA, der National Cyber Director sowie acht große Tech-Konzerne (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) riefen am 3.12. gemeinsam dazu auf, zügig auf vom NIST festgelegte Post-Quanten-Verschlüsselungsstandards umzusteigen. Begründung: Leistungsfähige KI-Systeme könnten künftig heutige Verschlüsselungsverfahren – etwa für Online-Banking oder E-Mail – brechen; aktuell bestehe zwar keine unmittelbare, breite Bedrohung, das Entwicklungstempo erfordere aber vorsorgliche Maßnahmen.",
            ask: [{ label: "Mehr zur NSA-Warnung und zur Nvidia-Senatsanhörung", ref: "s:14" }] },
          { tag: "unbestaetigt", text: "Angaben zum Bitcoin-Kurs schwanken je nach Quelle und Zeitpunkt zwischen rund 51.700 und 53.600 Dollar; mehrere Quellen nennen einen Rückgang um 10 bis 14 % binnen 24 Stunden gegenüber einem vorherigen Niveau von rund 59.000 bis 60.000 Dollar. Als Verstärker nennen Berichte Liquidierungen gehebelter Positionen von über 1,4 Mrd. Dollar sowie erneute Abflüsse aus US-Spot-Bitcoin-ETFs.",
            ask: [{ label: "Wie hoch ist der Bitcoin-Kurs genau?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie reagierten Gold, Euro und Dollar?", items: [
          { tag: "fakt", text: "Der Goldpreis stieg auf rund 3.733 bis 3.765 Dollar je Feinunze, ein Plus von rund 2 bis 2,7 % ggü. dem Mittwochsschluss von rund 3.660 Dollar – getrieben von der Flucht in sichere Häfen. Der Dollar-Index stieg laut Berichten auf ein 21-Monats-Hoch, der Euro fiel auf rund 1,0811 bis 1,0822 Dollar, den tiefsten Stand seit April 2025.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Gold und Bundesanleihen von der Unsicherheit profitierten, während Bitcoin trotz seines Rufs als digitaler Wertspeicher deutlich fiel, zeigt laut Beobachtern, dass Anleger in diesem Fall zwischen klassischen und digitalen Anlagen unterschiedlich reagierten – anders als bei rein zinsgetriebenen Bewegungen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, die NSA-Warnung und die Nvidia-Senatsanhörung in Meldung 14, die Golf-Eskalation und der Ölpreis in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning", "chain:nasdaq-why"],
      sources: [
        { title: "cryptoticker.io: Bitcoin-Crash – Gründe NSA-Quantenwarnung, Kurs bei rund 52.000 Dollar", url: "https://cryptoticker.io/de/bitcoin-crash-gruende-nsa-quanten-52000/" },
        { title: "finscans.com: Dollar Hits 21-Month Highs as Bitcoin Slides on NSA Crypto Warning", url: "https://finscans.com/news/2026/12/04/dollar-hits-21-month-highs-as-bitcoin-slides-on" },
        { title: "aktiencheck.de: Goldpreis springt auf 3.738 Dollar – 9 Prozent über dem Novembertief", url: "https://aktiencheck.de/artikel/goldpreis-springt-auf-3738-dollar-9-prozent-ueber-dem-novembertief-34-prozent" },
        { title: "aktiencheck.de: EUR/USD – Euro fällt auf 1,0820 und damit auf den tiefsten Stand seit April 2025", url: "https://aktiencheck.de/artikel/eurusd-euro-faellt-auf-10820-und-damit-auf-den-tiefsten-stand-seit-april-2025" },
        { title: "Euronews: US-Regierung und Big Tech drängen auf Post-Quanten-Kryptografie", url: "https://de.euronews.com/2026/12/03/us-regierung-und-big-tech-drangen-auf-post-quanten-kryptografie" }
      ]
    },
    /* 4 WIRTSCHAFT: PMI DEUTSCHLAND/EUROZONE + INFLATION */
    {
      id: "wirtschaft-pmi-inflation-eurozone-deutschland-12-04", cats: ["economy"], when: "PMI final Anfang Dezember 2026 · Inflation Eurostat/Destatis 1.12.2026",
      headline: "Deutsche Wirtschaft wächst laut Einkaufsmanagerindex so stark wie seit Monaten nicht, Inflation im Euroraum fällt auf 3,7 Prozent",
      sec30: "Der finale Composite-Einkaufsmanagerindex für Deutschland stieg im November auf 55,9 Punkte, den höchsten Stand seit mehreren Monaten, während der Eurozone-Composite-PMI bei 51,7 Punkten stagnierte. Die Inflation im Euroraum war bereits am 1.12. auf 3,7 % gefallen (Vormonat: 4,0 %), Deutschland meldete 2,6 %. Frankreichs Wirtschaft bleibt laut Berichten weiterhin in der Kontraktion.",
      blocks: [
        { h: "Wie entwickelte sich die deutsche Wirtschaft laut PMI?", items: [
          { tag: "fakt", text: "Der finale Composite-Einkaufsmanagerindex für Deutschland (S&P Global/HCOB) stieg im November auf 55,9 Punkte (Oktober: 53,4) – getragen von einem starken Dienstleistungswachstum (Teilindex 55,1 Punkte)." }
        ]},
        { h: "Wie stand es um die Eurozone insgesamt und um Frankreich?", items: [
          { tag: "fakt", text: "Der Composite-PMI für die Eurozone lag im November unverändert bei 51,7 Punkten (Dienstleistungen 51,4, Industrie 52,9) – der fünfte Monat in Folge über der Wachstumsschwelle von 50 Punkten." },
          { tag: "unbestaetigt", text: "Frankreichs Wirtschaft blieb laut mehreren Berichten auch im November unterhalb der Wachstumsschwelle von 50 Punkten; eine exakte, einheitlich bestätigte Novemberzahl für den französischen Composite-PMI ließ sich in den vorliegenden Quellen nicht eindeutig feststellen.",
            ask: [{ label: "Mehr zur EZB-Zinsentscheidung", ref: "s:6" }] }
        ]},
        { h: "Wie stand die Inflation zuletzt?", items: [
          { tag: "fakt", text: "Eurostat meldete für November eine Flash-Inflationsrate von 3,7 % im Euroraum (Oktober: 4,0 %), unter der Markterwartung von 3,9 %; die Kernrate lag bei 2,4 %. Energie blieb mit +18,1 % (Oktober: +21,0 %) der größte Preistreiber. Deutschland meldete laut Destatis-Vorabschätzung eine nationale Inflationsrate von 2,6 % (Oktober: 2,8 %), der HVPI lag bei 2,7 %; die Kernrate wird mit rund 2,2 % angegeben. Endgültige Zahlen folgen am 17.12. für den Euroraum und am 10.12. für Deutschland.",
            ask: [{ label: "Was ist die Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die deutsche Wirtschaft laut PMI kräftig wächst, während die Inflation im gesamten Euroraum gleichzeitig weiter fällt und Frankreich in der Kontraktion verbleibt, erschwert laut Beobachtern eine einheitliche Zinspolitik der EZB für alle Mitgliedstaaten.",
            ask: [{ label: "Mehr zur EZB-Zinsentscheidung", ref: "s:6" }] }
        ]}
      ],
      reaction: "Mehr zur EZB-Zinsentscheidung und zur Lagarde-Nachfolge in Meldung 6, zu den US-Konjunkturdaten und der Fed in Meldung 5.",
      terms: ["inflation", "kerninflation"],
      followups: ["e:inflation-what", "e:central-banks-why"],
      sources: [
        { title: "Eurostat: Euro area annual inflation down to 3.7%", url: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap" },
        { title: "Destatis: Inflationsrate im November 2026 voraussichtlich +2,6 %", url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html" },
        { title: "S&P Global: HCOB Eurozone Composite PMI", url: "https://www.pmi.spglobal.com/Public/Home/PressRelease/85a7e7b2b2864290b945f2bd8d7c41eb" }
      ]
    },
    /* 5 WIRTSCHAFT: FED/WARSH/US-ARBEITSMARKT/TRUMP */
    {
      id: "wirtschaft-fed-warsh-arbeitsmarkt-trump-12-04", cats: ["economy"], when: "Daten veröffentlicht Ende Nov./2.-4.12.2026 · Fed-Entscheidung 9.12.2026",
      headline: "Fed-Chef Kevin Warsh telefoniert laut Trump vor der Zinsentscheidung, US-Erstanträge auf Arbeitslosenhilfe fallen auf niedrigsten Stand seit 1969",
      sec30: "US-Präsident Donald Trump berichtete am 3.12., Fed-Chef Kevin Warsh habe ihn vor der Zinsentscheidung am 9.12. angerufen; Trump sprach sich öffentlich gegen die vom Markt erwartete Zinserhöhung aus. Die wöchentlichen Erstanträge auf Arbeitslosenhilfe fielen auf 181.000, den niedrigsten Stand seit 1969, während der ISM-Dienstleistungsindex überraschend auf 55,8 Punkte stieg. Der offizielle US-Arbeitsmarktbericht für November wird am Freitag veröffentlicht.",
      blocks: [
        { h: "Was sagte Trump über das Telefonat mit Fed-Chef Warsh?", items: [
          { tag: "fakt", text: "Trump erklärte am Donnerstag, Fed-Chef Kevin Warsh habe ihn vor der Zinssitzung angerufen und gesagt, er habe „noch nie eine solche Wirtschaft gesehen“ – mit Verweis auf starke Beschäftigungszahlen und ein schnelles Wachstum der Industrieproduktion (sinngemäße Übersetzung)." },
          { tag: "position", text: "Trump widersprach der erwarteten Zinserhöhung öffentlich: Man solle die Zinsen jetzt senken, und die USA sollten „den niedrigsten Zinssatz der Welt“ zahlen (sinngemäße Übersetzung). Die Fed äußerte sich nicht zu dem Anruf oder zu Trumps Darstellung.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Wie fielen die jüngsten US-Konjunkturdaten aus?", items: [
          { tag: "fakt", text: "Die wöchentlichen Erstanträge auf Arbeitslosenhilfe (Woche bis 28.11., veröffentlicht am 3.12.) fielen auf 181.000 – den niedrigsten Wochenwert seit Mai 1969 und unter der Erwartung von rund 192.000; die Folgeanträge stiegen dagegen auf rund 1,73 Millionen. Der ISM-Dienstleistungsindex stieg überraschend um 1,3 Punkte auf 55,8 (Prognose: 54,6). Der offizielle Arbeitsmarktbericht für November (Veröffentlichung am 4.12., 14:30 Uhr MEZ) lag zum Zeitpunkt dieser Ausgabe noch nicht vor; Analysten erwarteten rund 86.000 bis 90.000 neue Stellen und eine unveränderte Arbeitslosenquote von 4,1 %.",
            ask: [{ label: "Was bedeutet eine Rendite von 5 %?", ref: "n:ust10" }] }
        ]},
        { h: "Wie steht es um die Fed-Zinsentscheidung am 9.12.?", items: [
          { tag: "fakt", text: "Die Fed befindet sich seit dem 28.11. in der Blackout-Periode vor der Zinsentscheidung am 9.12. Laut CME FedWatch preiste der Markt zuletzt (Stand 2.12.) mit rund 91 % eine Erhöhung um 25 Basispunkte ein, mit einer Resterwartung von rund 9 % für einen Schritt um 50 Basispunkte; eine unveränderte Entscheidung wurde praktisch ausgeschlossen. Fed-Chef Kevin Warsh, seit Mai 2026 im Amt, hatte die Fed bereits im September 2026 erstmals seit 2023 wieder die Zinsen anheben lassen." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Trump öffentlich Druck gegen eine von der Fed erwartete Zinserhöhung macht, obwohl die Notenbank formal unabhängig von der Regierung entscheidet, verdeutlicht laut Beobachtern die anhaltende Spannung zwischen Geldpolitik und politischer Einflussnahme in diesem Zyklus. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur EZB in Meldung 6, zu den US-Indizes und zur Rendite in Meldung 2.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:fed-hike", "e:central-banks-why", "chain:rates-to-credit"],
      sources: [
        { title: "CNBC: Trump says he received phone call from Warsh ahead of Fed meeting", url: "https://cnbc.com/2026/12/03/trump-says-he-received-phone-call-from-warsh-ahead-of-fed-meeting.html" },
        { title: "Seoul Economic Daily: US Jobless Claims Fall to Lowest Since 1969", url: "https://en.sedaily.com/world/2026/12/04/us-jobless-claims-fall-to-lowest-since-1969" },
        { title: "CNBC: The November 2026 jobs report will be released Friday. Here's what to expect", url: "https://www.cnbc.com/2026/12/03/jobs-report-november-2026-expectation.html" },
        { title: "Binance: CME FedWatch Puts December Fed Rate-Hike Probability at 91.2%", url: "https://www.binance.com/en/square/post/12-02-2026-cme-fedwatch-puts-december-fed-rate-hike-probability-at-91-2-394551967772631" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB/DE COS/ZINSENTSCHEIDUNG */
    {
      id: "wirtschaft-ezb-de-cos-zinsentscheidung-dezember-12-04", cats: ["economy"], when: "Anhörung de Cos geplant 7.12.2026 · EZB-Zinsentscheidung 17.12.2026",
      headline: "EZB-Vertreter signalisieren Zinserhöhung im Dezember, Nachfolger de Cos vor Anhörung im Europaparlament",
      sec30: "Vor der EZB-Zinsentscheidung am 17.12. erwarten laut einer Reuters-Umfrage alle 71 befragten Ökonomen eine Anhebung des Einlagensatzes von 2,50 auf 2,75 %. EZB-Präsidentin Christine Lagarde deutete in einem Interview einen weiteren Zinsschritt an, Bundesbank-Präsident Joachim Nagel sprach von einer „sehr wahrscheinlich notwendigen“ Erhöhung. Pablo Hernández de Cos, der künftige EZB-Präsident, soll sich am 7.12. einer Anhörung im Europaparlament stellen.",
      blocks: [
        { h: "Was steht bei der EZB-Zinsentscheidung am 17.12. an?", items: [
          { tag: "fakt", text: "Der EZB-Rat tagt am 16./17.12., die Entscheidung wird am 17.12. gegen 14:15 Uhr bekanntgegeben. Laut einer Reuters-Umfrage unter 71 Ökonomen (Stand 10.11.) erwarteten alle Befragten eine Anhebung des Einlagensatzes von 2,50 auf 2,75 %; die Geldmärkte preisten diesen Schritt laut LSEG-Daten mit rund 91 % Wahrscheinlichkeit ein.",
            ask: [{ label: "Mehr zur Eurozone-Konjunktur", ref: "s:4" }] }
        ]},
        { h: "Was sagen EZB-Vertreter zu den Zinsaussichten?", items: [
          { tag: "position", text: "EZB-Präsidentin Christine Lagarde deutete in einem Interview Anfang Dezember eine erneute Zinserhöhung im Dezember an und sagte, es bräuchte „signifikante Veränderungen“, damit die Marschrichtung anders ausfalle als erwartet (sinngemäße Übersetzung). Bundesbank-Präsident Joachim Nagel sprach von einer aus heutiger Sicht „sehr wahrscheinlich notwendigen“ Zinserhöhung im Dezember. Direktoriumsmitglied Isabel Schnabel äußerte sich ebenfalls offen für einen weiteren Zinsschritt. François Villeroy de Galhau (Banque de France) mahnte dagegen, die EZB müsse „agil und offen“ bleiben, und sehe „keinen Grund“, für längere Zeit mit einer weiteren Erhöhung zu rechnen (sinngemäße Übersetzung)." }
        ]},
        { h: "Wie weit ist die EZB-Nachfolge gediehen?", items: [
          { tag: "fakt", text: "Der Europäische Rat hatte Pablo Hernández de Cos (Generaldirektor der Bank für Internationalen Zahlungsausgleich, zuvor Gouverneur der Banco de España) bereits Ende November als Nachfolger von Christine Lagarde bestätigt. Vor der formellen Ernennung steht am 7.12. eine Anhörung im Europaparlament an; die Amtsübernahme ist für den 7.2.2027 geplant, wenn Lagardes Amtszeit endet.",
            ask: [{ label: "Was bedeutet eine Bund-Rendite von rund 3,3 %?", ref: "n:bund10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sich EZB-Vertreter wie Nagel und Schnabel einerseits und Villeroy de Galhau andererseits unterschiedlich zur Dringlichkeit weiterer Zinsschritte äußern, deutet laut Beobachtern darauf hin, dass die Dezember-Erhöhung zwar nahezu sicher gilt, der weitere Zinspfad für 2027 aber offen bleibt." }
        ]}
      ],
      reaction: "Mehr zur Eurozone-Konjunktur in Meldung 4, zu den US-Konjunkturdaten in Meldung 5.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:ecb-hike", "e:central-banks-why"],
      sources: [
        { title: "aktiencheck.de: EZB-Zinserhöhung am 17. Dezember – alle 71 befragten Ökonomen erwarten 2,75 Prozent", url: "https://aktiencheck.de/artikel/ezb-zinserhoehung-am-17-dezember-alle-71-befragten-oekonomen-erwarten-275" },
        { title: "finanznachrichten.de: EZB-Präsidentin Lagarde deutet Zinserhöhung im Dezember an", url: "https://www.finanznachrichten.de/nachrichten-2026-11/70071825-ezb-praesidentin-lagarde-deutet-zinserhoehung-im-dezember-an-015.htm" },
        { title: "cash-online.de: Pablo Hernández de Cos soll neuer EZB-Präsident werden", url: "https://www.cash-online.de/a/pablo-hernandez-de-cos-soll-neuer-ezb-praesident-werden-731774/" }
      ]
    },
    /* 7 DEUTSCHLAND: RENTENKOMPROMISS + HAUSHALT + EEG-REFORM */
    {
      id: "deutschland-rentenkompromiss-haushalt-eeg-reform-12-04", cats: ["germany"], when: "Haushalt 2027 beschlossen 27.11.2026 · Rentenkompromiss ohne Kabinettsbeschluss · EEG-Einigung 3.12.2026",
      headline: "Union und SPD einigen sich auf EEG-Reform, Rentenkompromiss soll vor Weihnachten ins Kabinett, Haushalt 2027 geht an den Bundesrat",
      sec30: "Der Bundestag hatte den Haushalt 2027 mit Ausgaben von rund 555,9 Mrd. Euro und einer Nettokreditaufnahme von rund 123 Mrd. Euro bereits am 27.11. beschlossen; am 18.12. befasst sich der Bundesrat damit. Der Rentenkompromiss zwischen Union und SPD – eine Verkürzung der abschlagsfreien Rente nach 45 Beitragsjahren von zwei auf ein Jahr vor der Regelaltersgrenze – soll laut Berichten vor Weihnachten ins Kabinett. Die Koalition einigte sich zudem am 3.12. grundsätzlich auf eine Reform des Erneuerbare-Energien-Gesetzes.",
      blocks: [
        { h: "Was wurde beim Haushalt 2027 beschlossen und wie geht es weiter?", items: [
          { tag: "fakt", text: "Der Bundestag beschloss den Haushalt 2027 bereits am 27.11. mit 316 Ja- gegen 260 Nein-Stimmen; Gesamtausgaben: rund 555,9 Mrd. Euro, Nettokreditaufnahme: rund 123 Mrd. Euro, Investitionen: rund 61,9 Mrd. Euro. Zwei Unionsabgeordnete (Saskia Ludwig, Dieter Stier) stimmten gegen den Entwurf. Der Bundesrat befasst sich am 18.12. mit dem Haushaltsgesetz.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }] }
        ]},
        { h: "Was wird beim Rentenkompromiss konkret vorgeschlagen?", items: [
          { tag: "unbestaetigt", text: "Laut Berichten soll die abschlagsfreie Rente nach 45 Beitragsjahren („Rente mit 63“) künftig nur noch ein Jahr statt bisher zwei Jahre vor dem regulären Renteneintrittsalter möglich sein; das Renteneintrittsalter soll ab 2032 alle zehn Jahre um sechs Monate an die Lebenserwartung gekoppelt werden. Ein offizieller Kabinettsbeschluss steht weiterhin aus, wird aber laut Berichten noch vor Weihnachten angestrebt.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Wer unterstützt den Rentenkompromiss und womit?", items: [
          { tag: "position", text: "Das Institut der deutschen Wirtschaft (IW) kritisierte zwar, dass die Babyboomer-Jahrgänge „weitgehend verschont“ blieben, sieht im Grundsatz aber Reformbedarf. BDA-Hauptgeschäftsführer Steffen Kampeter ging weiter und bezeichnete den Kompromiss als „organisierte Reformverweigerung“, weil notwendige Änderungen bis 2047 verschoben würden." }
        ]},
        { h: "Wer kritisiert den Rentenkompromiss und womit?", items: [
          { tag: "position", text: "DGB-Vorsitzende Yasmin Fahimi nannte die bekannten Grundzüge „keine Erneuerung des Rentenversprechens, sondern auf absehbare Zeit nichts anderes als eine Rentenkürzung für alle“. IG-Metall-Chefin Christiane Benner erklärte, man sei „nicht zufrieden mit dem Rentenkompromiss der Koalition“." }
        ]},
        { h: "Was wurde bei der EEG-Reform vereinbart?", items: [
          { tag: "fakt", text: "Union und SPD einigten sich am 3.12. nach monatelangem Streit grundsätzlich auf eine Reform des Erneuerbare-Energien-Gesetzes. Der Entwurf sieht laut Berichten eine Obergrenze für Subventionen und eine stärkere Verpflichtung größerer Projekte zur Marktfinanzierung vor; für Dachanlagen bis 20 kW soll die feste Einspeisevergütung für weitere fünf Jahre bestehen bleiben." },
          { tag: "unbestaetigt", text: "Laut Berichten könnte die Reform rund 20 Mrd. Euro mehr kosten als ursprünglich geplant; am 4.12. berieten die Fraktionsspitzen weiter über Details, ohne dass eine endgültige Einigung bestätigt wurde.",
            ask: [{ label: "Mehr zu den deutschen Energiepreisen", ref: "s:15" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Haushalt, Rentenreform und EEG-Reform zeitgleich verhandelt werden, zeigt laut Beobachtern, wie eng fiskalische und energiepolitische Fragen in der laufenden Legislaturperiode miteinander verknüpft sind.",
            ask: [{ label: "Mehr zur Sachsen-Anhalt-Wahl und den Umfragen", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zur Ministerpräsidentenwahl in Sachsen-Anhalt und zu Umfragen in Meldung 8, zu den deutschen Energiepreisen in Meldung 15.",
      terms: ["schuldenbremse", "koalition"],
      followups: ["e:rente-basics", "e:haushalt-basics", "e:debt-brake"],
      sources: [
        { title: "Deutscher Bundestag: Abstimmung Haushaltsgesetz 2027", url: "https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=1048" },
        { title: "Berlin.de: Vorschau auf die Bundesratssitzung am 18. Dezember 2026", url: "https://www.berlin.de/rbmskzl/politik/senatskanzlei/bundesangelegenheiten/der-bundesrat/vorschau-auf-die-bundesratssitzung-1616077.php" },
        { title: "Yahoo Nachrichten: Rentenkompromiss soll bald Gesetz werden – Kabinettsvotum vor Weihnachten", url: "https://de.nachrichten.yahoo.com/rentenkompromiss-bald-gesetz-kabinettsvotum-weihnachten-142141002.html" },
        { title: "onvista: DGB kritisiert Renten-Kompromiss der Koalition scharf", url: "https://www.onvista.de/news/2026/12-01-dgb-kritisiert-renten-kompromiss-der-koalition-scharf-0-20-26584179" },
        { title: "taz: Zeitdruck bei EEG-Reform – Branche fürchtet Verschiebung des Energiegesetzes", url: "https://taz.de/Zeitdruck-bei-EEG-Reform/!6235809/" }
      ]
    },
    /* 8 DEUTSCHLAND: SACHSEN-ANHALT/UMFRAGEN/IMK-AFD-VERBOTSVERFAHREN */
    {
      id: "deutschland-sachsen-anhalt-wahl-umfragen-imk-afd-12-04", cats: ["germany"], when: "MP-Wahl Sachsen-Anhalt 8.12.2026 · Umfragen Stand 1.-3.12.2026 · Innenministerkonferenz bis 4.12.2026",
      headline: "Sachsen-Anhalt wählt am 8. Dezember einen Ministerpräsidenten, Innenministerkonferenz berät über Umgang mit der AfD",
      sec30: "Am 8.12. wählt der Landtag von Sachsen-Anhalt (83 Sitze) einen neuen Ministerpräsidenten; AfD-Kandidat Ulrich Siegmund benötigt dafür 42 Stimmen, verfügt aber nur über 39 Mandate, während CDU, SPD, Grüne und Linke zusammen ebenfalls nur auf 39 kommen. Aktuelle Umfragen sehen die AfD bundesweit bei rund 27 bis 29 %. Die Innenministerkonferenz in Hamburg (bis 4.12.) brachte keine Einigung auf eine Arbeitsgruppe zu einem möglichen AfD-Verbotsverfahren, schaffte aber das bisherige Einstimmigkeitsprinzip ab.",
      blocks: [
        { h: "Was steht bei der Ministerpräsidentenwahl in Sachsen-Anhalt an?", items: [
          { tag: "fakt", text: "Der Landtag von Sachsen-Anhalt (83 Sitze, 9. Wahlperiode) wählt am 8.12.2026 einen neuen Ministerpräsidenten. Die AfD-Fraktion schlägt Ulrich Siegmund vor, die Linksfraktion Eva von Angern. Siegmund benötigt in den ersten beiden Wahlgängen eine absolute Mehrheit von 42 Stimmen; die AfD-Fraktion verfügt über 39 der 83 Sitze (CDU 15, SPD 8, Grüne 8, Linke 8, BSW 5). CDU, SPD, Grüne und Linke kämen zusammen ebenfalls nur auf 39 Stimmen; erst mit den fünf BSW-Stimmen wäre eine Mehrheit von 44 rechnerisch möglich.",
            ask: [{ label: "Warum sind Landtagswahlen bundespolitisch wichtig?", ref: "e:landtagswahl-why" }] }
        ]},
        { h: "Wie positionieren sich die Fraktionen?", items: [
          { tag: "fakt", text: "Die CDU-Fraktion beschloss, im ersten und zweiten Wahlgang den Plenarsaal zu verlassen, um auszuschließen, dass Siegmund mit CDU-Stimmen gewählt wird. Die fünf BSW-Abgeordneten wollen sich der Stimme enthalten, bestehen aber darauf, bei Gesprächen über eine gemeinsame Gegenkandidatur beteiligt zu werden. CDU, SPD, Grüne und Linke suchen laut Berichten weiterhin nach einer gemeinsamen Gegenkandidatin oder einem Gegenkandidaten." },
          { tag: "position", text: "AfD-Kandidat Ulrich Siegmund äußerte sich nach außen zuversichtlich und erklärte, die AfD werde bei Neuwahlen eine absolute Mehrheit erreichen (sinngemäße Übersetzung)." }
        ]},
        { h: "Was zeigen aktuelle Umfragen zur Bundestagswahl?", items: [
          { tag: "fakt", text: "Infratest dimap (3.12.) sieht die AfD bei 27 %, die Union bei 20 %, die Grünen bei 16 %, die SPD bei 13 %, die Linke bei 11 %. INSA (1.12.) sieht die AfD bei 28 %, die Union bei 19,5 %. Im Durchschnitt aller erfassten Institute liegt die AfD bei rund 27,4 %, die Union bei rund 20,5 % – die AfD liegt damit in allen Instituten klar vorn.",
            ask: [{ label: "Was bedeutet „keine Mehrheit“?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Was wurde bei der Innenministerkonferenz zur AfD diskutiert?", items: [
          { tag: "fakt", text: "Bei der 226. Innenministerkonferenz in Hamburg (bis 4.12.) wollte sich Bremens Innensenatorin Eva Högl (SPD) für eine Bund-Länder-Arbeitsgruppe zur Beweissammlung für ein mögliches AfD-Verbotsverfahren einsetzen; der Vorschlag schaffte es laut Berichten nicht auf die offizielle Tagesordnung. Brandenburgs Innenminister Jan Redmann (CDU) hält eine entsprechende Prüfung derzeit für nicht gerechtfertigt." },
          { tag: "position", text: "Bundesinnenminister Alexander Dobrindt (CSU) wiederholte seine Position, die AfD müsse abgewählt und nicht verboten werden. Die Konferenz beschloss zudem, künftig nicht mehr zwingend einstimmig, sondern mit einer Mehrheit von mindestens 13 der 16 Landesinnenminister zu entscheiden; Dobrindt begründete dies damit, dass radikale Positionen die Handlungsfähigkeit der Konferenz nicht beeinträchtigen dürften (sinngemäße Übersetzung)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Innenministerkonferenz das Einstimmigkeitsprinzip just vor einer möglichen AfD-Regierungsbeteiligung in einzelnen Ländern abschaffte, während in Sachsen-Anhalt rechnerisch keine Mehrheit für einen AfD-Ministerpräsidenten besteht, verdeutlicht laut Beobachtern, wie eng rechtliche, organisatorische und wahlpolitische Fragen rund um den Umgang mit der AfD derzeit miteinander verknüpft sind." }
        ]}
      ],
      reaction: "Mehr zum Rentenkompromiss, Haushalt 2027 und der EEG-Reform in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:landtagswahl-why", "e:coalition-majority"],
      sources: [
        { title: "Landtag Sachsen-Anhalt: Landtag kommt zur Wahl des Ministerpräsidenten am 8. Dezember 2026 zusammen", url: "https://www.landtag.sachsen-anhalt.de/artikel/wahl-des-ministerpraesidenten-am-8-dezember-2026-1" },
        { title: "Berliner Zeitung: Siegmund greift nach der Macht – so positionieren sich Linke, BSW und CDU", url: "https://www.berliner-zeitung.de/article/siegmund-greift-nach-der-macht-so-positionieren-sich-linke-bsw-und-cdu-10446438" },
        { title: "DAWUM: Bundestagswahl – Wahlumfrage vom 03.12.2026 von Infratest dimap", url: "https://dawum.de/Bundestag/Infratest_dimap/2026-12-03/" },
        { title: "ARIVA.DE: ROUNDUP – Bei der Innenministerkonferenz steht ein blauer Elefant im Raum", url: "https://www.ariva.de/news/roundup-bei-der-innenministerkonferenz-steht-ein-blauer-12228674" },
        { title: "Tagesspiegel/dpa: Innenministerkonferenz beschließt künftig nicht mehr zwingend einstimmig", url: "https://www.tagesspiegel.de/politik/dpa-reaktion-auf-mogliche-afd-beteiligung-innenministerkonferenz-beschliesst-kunftig-nicht-mehr-zwingend-einstimmig-16112098.html" }
      ]
    },
    /* 9 INTERNATIONAL: UKRAINE-ANGRIFFE/WITKOFF-KUSHNER-RUBIO-G20 */
    {
      id: "international-ukraine-angriffe-witkoff-kushner-rubio-g20-12-04", cats: ["world", "geo"], when: "Angriffe Kyjiw 2./3.12.2026 · Treffen Witkoff/Kushner mit Europäern 3.12.2026 · Nato-Warnung Rubio 2.12.2026 · G20 Miami 14./15.12.2026",
      headline: "Russland greift Kyjiw erneut an, Nato-Außenminister Rubio warnt vor Ausweitung des Krieges, G20-Gipfel in Miami rückt näher",
      sec30: "Russland griff in der Nacht zum 3.12. Kyjiw mit 88 Drohnen an, mindestens sechs Menschen starben landesweit. Die US-Sondergesandten Steve Witkoff und Jared Kushner trafen sich am 3.12. in Washington mit europäischen Sicherheitsberatern, nachdem sie zuvor erstmals den Senats-Außenausschuss gebrieft hatten; Nato-Außenminister Marco Rubio warnte vor einer möglichen Ausweitung des Krieges. Ein G20-Gipfel in Miami am 14./15.12. könnte laut Berichten auch Gespräche zu einem möglichen Friedensabschluss einschließen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Russland griff in der Nacht zum 3.12. Kyjiw mit 88 Drohnen an (76 abgefangen), Treffer wurden an elf Orten gemeldet; ein Treffer auf ein Einkaufszentrum im Stadtteil Obolon tötete mindestens vier Menschen, landesweit starben laut ukrainischen Angaben mindestens sechs Menschen, über 50 wurden verletzt. Der ukrainische Generalstab meldete 113 Gefechte binnen 24 Stunden; russische Truppen nahmen das Dorf Jurjiwka ein." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Angriffe erfolgten, während die US-Sondergesandten Steve Witkoff und Jared Kushner am 3.12. in Washington mit europäischen Sicherheitsberatern aus Berlin, London und Paris über mögliche Friedenskonzepte für Russland berieten; beide bezeichneten das Treffen als produktiv bzw. konstruktiv, ohne Details zu nennen (sinngemäße Übersetzung). Zuvor hatten Witkoff und Kushner am 1.12. erstmals den Senats-Außenausschuss gebrieft; 38 US-Abgeordnete forderten Trump danach auf, Witkoff von den Verhandlungen abzuziehen.",
            ask: [{ label: "Mehr zur Golf-Eskalation", ref: "s:10" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine (Präsident Wolodymyr Selenskyj), die USA (Sondergesandte Witkoff und Kushner, Außenminister Marco Rubio) sowie die Nato. Rubio warnte am 2.12. vor dem Nato-Außenministertreffen in Brüssel, das Risiko einer Ausweitung des Krieges sei durch eine Serie Kreml-zugeschriebener Sabotageakte gewachsen; Polen forderte, Abschüsse von in den Nato-Luftraum eindringenden Flugkörpern zu prüfen." },
          { tag: "position", text: "Rubio sagte laut Berichten, das Einzige, was schlimmer sei als der aktuelle Krieg, sei ein Krieg, der sich auf andere Länder ausweite – der Konflikt drohe in kaum vorstellbarer Weise zu eskalieren (sinngemäße Übersetzung)." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Russland führt seit der Vollinvasion am 24.2.2022 Krieg gegen die Ukraine. Die aktuellen Gespräche unter Vermittlung von Witkoff und Kushner reihen sich in mehrere 2026 bereits stattgefundene US-Ukraine-Russland-Treffen ein." },
          { tag: "position", text: "Präsident Selenskyj bezeichnete Teile eines US-Vorschlags zu einer neuen europäischen Sicherheitsordnung im CNN-Interview als möglicherweise gefährlich und warnte vor Großmacht-Absprachen zulasten der Ukraine: Man wolle „kein Jalta, kein zweites Jalta“ (sinngemäße Übersetzung)." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Der für den 14./15.12. geplante G20-Gipfel in Miami könnte laut Berichten auch Gespräche zu einem möglichen Ukraine-Friedensabschluss einschließen; Trump sagte, er werde auch Selenskyj einladen, eine Teilnahme Putins gilt laut Berichten als unwahrscheinlich. Eine direkte Markt- oder Preisreaktion auf die jüngsten Angriffe lässt sich aus den vorliegenden Quellen nicht belegen." }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und dem Ölpreis in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Kyiv Independent: Ukraine war latest – Russia bombards Kyiv Oblast with drones on third day, kills 6, injures over 50", url: "https://kyivindependent.com/ukraine-war-latest-russia-bombards-kyiv-oblast-with-drones-on-third-day-of-terror-kills-6-people-and-injures-over-50/" },
        { title: "Al Jazeera: As Rubio warns Ukraine war could spread, how could Nato be drawn in?", url: "https://www.aljazeera.com/news/2026/12/3/as-rubio-warns-ukraine-war-could-spread-how-could-nato-be-drawn-in" },
        { title: "PBS NewsHour: Rubio warns against widening the Ukraine war as Poland seeks missile shootdowns at Nato", url: "https://www.pbs.org/newshour/world/rubio-warns-against-widening-the-ukraine-war-as-poland-seeks-missile-shootdowns-at-nato" },
        { title: "Euromaidan Press: US and Europe work on peace concepts for Moscow as senators push back on Kushner and Witkoff", url: "https://euromaidanpress.com/2026/12/02/us-and-europe-work-on-peace-concepts-for-moscow-as-senators-push-back-on-kushner-and-witkoff/" },
        { title: "Tagesspiegel/dpa: Selenskyj nennt Trumps Friedensplan möglicherweise gefährlich", url: "https://www.tagesspiegel.de/internationales/dpa-ukraine-krieg-selenskyj-nennt-trumps-friedensplan-gefahrlich-16255522.html" }
      ]
    },
    /* 10 GEOPOLITIK: HORMUZ/HUTHI-RIAD/OELPREIS */
    {
      id: "geopolitik-hormuz-huthi-riad-oelpreis-12-04", cats: ["geo", "world"], when: "Tanker-Zwischenfälle 1.-4.12.2026 · Huthi-Angriff auf Riad 3.12.2026",
      headline: "Huthi-Angriff trifft laut Berichten erstmals das Zentrum von Riad, weitere Tanker-Zwischenfälle in der Straße von Hormus, Ölpreis gibt nach",
      sec30: "Die Huthi-Rebellen griffen am 3.12. nach eigenen Angaben vier Ziele in Saudi-Arabien an; dabei schlugen laut saudischem Zivilschutz erstmals Trümmer einer abgefangenen Rakete im Zentrum Riads ein. Irans Revolutionsgarde meldete weitere Tanker-Zwischenfälle in der Straße von Hormus. Brent-Rohöl gab trotz der anhaltenden Spannungen nach, auf rund 92 bis 93 Dollar je Barrel.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "unbestaetigt", text: "Irans Revolutionsgarde meldete am 3./4.12. einen weiteren Tanker, der nach einem Minentreffer beim Verlassen der Straße von Hormus über eine „nicht autorisierte Route“ Feuer gefangen habe; eine unabhängige Bestätigung liegt nicht vor. Das US Central Command hat die iranischen Darstellungen bislang nicht bestätigt." },
          { tag: "fakt", text: "Die Huthi-Rebellen griffen am 3.12. nach eigenen Angaben vier Ziele in Saudi-Arabien an, darunter den King-Khalid-Flughafen in Riad und das Shuqaiq-Kraftwerk. Dabei schlugen laut saudischem Zivilschutz erstmals seit Beginn des jahrelangen Huthi-Kriegs Trümmer einer abgefangenen Rakete im Zentrum Riads ein, im Taawanyah Tower im Stadtteil Al-Olaya; vier Menschen wurden verletzt." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Straße von Hormus ist die wichtigste Öltransportroute der Welt; rund ein Fünftel der weltweiten Ölexporte läuft laut mehreren Quellen durch sie.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] },
          { tag: "position", text: "Ein iranischer Militärsprecher erklärte, jeder US-Angriff werde mit einer „unmittelbaren, massiven und wirksamen Antwort“ beantwortet (sinngemäße Übersetzung)." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Irans Revolutionsgarde, die Huthi-Rebellen, die von Saudi-Arabien geführte Militärkoalition sowie die USA. Seit dem 28.2.2026 befinden sich die USA und Israel in einem offenen militärischen Konflikt mit Iran; parallel griffen laut Berichten iranische Kräfte seit Mitte November mindestens 15 Handelsschiffe unter US-Schutz an, während die USA durch eine Blockade 163 Handelsschiffe umgeleitet und Iran laut Berichten am Export von Öl im Wert von über 30 Mrd. Dollar gehindert haben." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die Huthi-Rebellen sind seit 2015 in einen von Saudi-Arabien unterstützten Bürgerkrieg im Jemen verwickelt und griffen seither wiederholt saudisches und israelisches Gebiet an; die Kämpfe im Jemen haben laut einer Quelle rund 370.000 Menschen vertrieben.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent-Rohöl gab trotz der anhaltenden Zwischenfälle nach: Der Donnerstagsschluss lag bei 92,94 Dollar (-2,5 % ggü. Mittwoch), am Freitagvormittag uneinheitlich zwischen rund 92 und 93 Dollar. Als Hintergrund nennen Berichte hohe US-Lagerbestände (laut EIA-Bericht +3,3 Mio. Barrel) und eine steigende US-Produktion, die die Risikoprämie aus der Golf-Region zuletzt überwogen.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zu Gold/Bitcoin/EUR-USD in Meldung 3, zu den deutschen Energiepreisen in Meldung 15.",
      terms: ["brent"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "chain:oil-to-markets"],
      sources: [
        { title: "US News/AP: Iran Says Tanker Catches Fire After Hitting Sea Mine in Strait of Hormuz", url: "https://www.usnews.com/news/world/articles/2026-12-02/iran-says-tanker-catches-fire-after-hitting-sea-mine-in-strait-of-hormuz" },
        { title: "France 24: Attack hits heart of Saudi capital for first time in Houthi war", url: "https://www.france24.com/en/live-news/20261203-attack-hits-heart-of-saudi-capital-for-first-time-in-houthi-war" },
        { title: "Al Jazeera: Four hurt in Saudi Arabia as debris from Houthi missile hits Riyadh tower", url: "https://www.aljazeera.com/news/2026/12/3/four-hurt-in-saudi-arabia-as-debris-from-houthi-missile-hits-riyadh-tower" },
        { title: "CBS News: Live Updates – Iran claims more tankers hitting sea mines in Strait of Hormuz despite US military protection", url: "https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/" },
        { title: "urgent.news: Crude Oil Price Today – Brent Futures Fall as US Production Increases", url: "https://urgent.news/2026/12/04/crude-oil-price-today-brent-futures-fall-as-us-production-increases" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL/RENK/HENSOLDT/TKMS/SAFE/PISTORIUS */
    {
      id: "defence-rheinmetall-renk-hensoldt-tkms-safe-pistorius-12-04", cats: ["defence"], when: "Kursbewegungen 3./4.12.2026 · SAFE-Stand Anfang Dezember 2026 · Pistorius-Budget Stand Ende Nov. 2026",
      headline: "RENK und Hensoldt setzen Erholung fort, SAFE-Programm zu 94 Prozent ausgeschöpft, Boxer-Großauftrag verzögert sich",
      sec30: "Rheinmetall legte trotz einer Gegenbewegung auf 780,90 Euro (+1,53 %) nur leicht zu und bleibt rund 49 % unter seinem Jahresbeginn-Niveau 2026; RENK und Hensoldt setzten ihre Erholung mit weiteren Kursgewinnen fort. Von den 150 Mrd. Euro der EU-SAFE-Finanzierungsrunde für Verteidigung sind laut Berichten bereits über 141 Mrd. Euro (94 %) beansprucht, neun Länder wollen zusätzliche Mittel aus den verbleibenden rund 9 Mrd. Euro. Der milliardenschwere Boxer-Festauftrag „Arminius“ verzögert sich laut Berichten von Dezember 2026 auf Februar 2027.",
      blocks: [
        { h: "Wie entwickelten sich Rheinmetall, RENK, Hensoldt und TKMS zuletzt?", items: [
          { tag: "fakt", text: "Rheinmetall stieg am 3.12. um 1,53 % auf 780,90 Euro (Euro-Stoxx-50-Gewinner), bleibt aber seit Jahresbeginn 2026 rund 49 % im Minus – der schwächste DAX-Wert des Jahres – nach gesenkten Mittelfristzielen beim Kapitalmarkttag Ende November. Moody's hob den Ratingausblick für Rheinmetall von „stabil“ auf „positiv“ an (Langfrist-Rating weiter Baa1). RENK stieg auf rund 36,35 bis 36,69 Euro und meldete einen Rekord-Auftragsbestand von 7,6 Mrd. Euro. Hensoldt legte um rund 4,85 % zu und peilt laut eigenen Angaben bis 2035 zehn Mrd. Euro Umsatz an. TKMS gewann rund 3,3 % vor dem für den 7.12. erwarteten Jahresbericht.",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie steht es um die SAFE-Finanzierung der EU?", items: [
          { tag: "fakt", text: "Von den insgesamt 150 Mrd. Euro SAFE-Kreditvolumen der EU für gemeinsame Rüstungsbeschaffung wurden laut Berichten bereits über 141 Mrd. Euro (rund 94 %) von Mitgliedstaaten beansprucht; rund 9 Mrd. Euro sind nach der zweiten Antragsrunde noch unbeansprucht. Neun Länder (u.a. Zypern, Tschechien, Griechenland, Rumänien) beantragten zusätzliche Mittel von über 12 Mrd. Euro aus diesem Restbetrag – mehr, als überhaupt noch verfügbar ist.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] }
        ]},
        { h: "Was gab es Neues bei deutschen Beschaffungsprogrammen?", items: [
          { tag: "fakt", text: "Laut einem Bericht von Ende November konnte Verteidigungsminister Boris Pistorius rund 14 Mrd. Euro des Verteidigungsbudgets 2026 nicht abrufen, weil mehrere geplante Rüstungsverträge nicht zustande kamen und Hersteller bei Lieferungen im Zeitplan zurückhängen." },
          { tag: "unbestaetigt", text: "Berichte deuten darauf hin, dass der milliardenschwere Boxer-Festauftrag „Arminius“ (Rahmenvertrag inkl. Optionen über 75 Mrd. Euro) statt im Dezember 2026 erst im Februar 2027 unter Vertrag genommen wird; die Lieferung des Flugabwehrsystems Skyranger 30 soll sich auf Mitte 2027 verzögern." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass RENK und Hensoldt trotz Verzögerungen bei konkreten Beschaffungsprogrammen und nicht abgerufenem Budget weiter zulegten, deutet laut Beobachtern darauf hin, dass Anleger die langfristige Nachfrage nach Rüstungsgütern höher gewichten als kurzfristige Lieferverzögerungen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zum Bundeshaushalt 2027 in Meldung 7, zur Golf-Eskalation in Meldung 10.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "aktiencheck.de: RENK-Aktie – MDAX-Gewinner am Morgen", url: "https://aktiencheck.de/artikel/renk-aktie-mdax-gewinner-am-morgen-2026-12-03" },
        { title: "euperspectives.eu: 'Total success' – Most SAFE defence loans taken, but €9bn left without home", url: "https://euperspectives.eu/2026/12/safe-defence-loans-nine-countries-e9bn-unclaimed-funds/" },
        { title: "euronews.com: Nine countries want another slice of the EU's €150bn defence loan programme", url: "https://www.euronews.com/2026/12/02/nine-countries-want-another-slice-of-the-eus-150bn-defence-loan-programme" },
        { title: "t-online: Bundeswehr – Boris Pistorius kann 14 Milliarden Euro nicht ausgeben", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101547024/bundeswehr-boris-pistorius-kann-14-milliarden-euro-nicht-ausgeben.html" },
        { title: "hartpunkt.de: Boxer-Großbestellung Arminius kommt offenbar erst im Februar 2027", url: "https://www.hartpunkt.de/boxer-grossbestellung-arminius-kommt-offenbar-erst-im-februar-2027/" }
      ]
    },
    /* 12 DEALS: APOLLO/CPPIB-CAPITAL POWER + CORE & MAIN/HARRINGTON */
    {
      id: "deals-apollo-capitalpower-core-main-harrington-12-04", cats: ["deals"], when: "Capital Power/Apollo-CPPIB angekündigt 3.12.2026 · Core & Main/Harrington angekündigt 3.12.2026",
      headline: "Apollo und CPP Investments übernehmen kanadischen Stromerzeuger Capital Power für rund 14 Milliarden kanadische Dollar",
      sec30: "Apollo Funds und der kanadische Pensionsfonds CPP Investments übernehmen den Stromerzeuger Capital Power in einer All-Cash-Transaktion mit einem Eigenkapitalwert von rund 14 Mrd. kanadischen Dollar (rund 21 Mrd. kanadische Dollar Enterprise Value) – als Treiber nennen Berichte den steigenden Strombedarf durch KI-Rechenzentren. Parallel kündigte Core & Main die Übernahme von Harrington Process Solutions von Bain Capital für 2,05 Mrd. Dollar an.",
      blocks: [
        { h: "Was wurde bei Capital Power/Apollo-CPPIB angekündigt?", items: [
          { tag: "fakt", text: "Apollo Funds und CPP Investments gaben am 3.12. eine All-Cash-Übernahme des kanadischen Stromerzeugers Capital Power (Edmonton) bekannt: Eigenkapitalwert rund 14 Mrd. kanadische Dollar, Enterprise Value rund 21 Mrd. kanadische Dollar. Die Prämie liegt bei 23 % auf den Schlusskurs vom 2.12. bzw. 33 % auf den 30-Tage-Durchschnittskurs. CPP Investments investiert rund 5 Mrd. US-Dollar und hält damit rund 35 % an der Transaktion, weitere Co-Investoren sind OMERS und Temasek. Capital Power betreibt 34 Anlagen mit rund 12 Gigawatt Erzeugungskapazität; als Treiber nennen Berichte den steigenden Strombedarf durch KI-Rechenzentren.",
            ask: [{ label: "Was ist der Enterprise Value?", ref: "t:enterprise-value" }] },
          { tag: "unbestaetigt", text: "Die Transaktion soll laut Berichten ohne Fremdfinanzierungsbedingung rein aus Eigenkapital finanziert werden; Angaben zu beteiligten Banken und einem genauen Closing-Zeitplan wurden in den vorliegenden Quellen nicht genannt." }
        ]},
        { h: "Was wurde bei Core & Main/Harrington Process Solutions bekannt?", items: [
          { tag: "fakt", text: "Core & Main kündigte am 3.12. die Übernahme von Harrington Process Solutions (Rohrleitungs- und Prozesslösungen) von Bain Capital für 2,05 Mrd. Dollar in bar an – ein Multiplikator von rund 10,7x des erwarteten EBITDA für 2026. Die Finanzierung erfolgt über vorhandene Mittel, rund 1,25 Mrd. Dollar neue Fremdfinanzierung und 750 Mio. Dollar Wandelvorzugskapital von CD&R (7 % Dividende, Wandlungspreis 52 Dollar je Aktie); die Pro-forma-Verschuldung soll nach Closing bei rund 3,3x Nettoverschuldung/EBITDA liegen. Harrington erzielte 2026 rund 1,0 Mrd. Dollar Umsatz bei rund 13 % EBITDA-Marge; erwartete Synergien liegen bei 60 Mio. Dollar jährlich ab dem dritten Jahr. Das Closing ist für das erste Quartal 2027 geplant.",
            ask: [{ label: "Was ist EBITDA?", ref: "t:ebitda" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass ein Finanzinvestor wie Apollo gemeinsam mit einem Pensionsfonds einen klassischen Stromerzeuger übernimmt, während Core & Main eine Fremdkapital- und Vorzugskapital-Struktur für eine mittelgroße Übernahme nutzt, zeigt laut Beobachtern, wie unterschiedlich aktuell Kapital für Energie- und Industrie-Deals strukturiert wird. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu Private Equity und Private Credit", ref: "s:13" }] }
        ]}
      ],
      reaction: "Mehr zu Private Equity und Private Credit in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:ma-steps", "e:ev-ebitda", "e:deal-risks"],
      deal: { value: "≈ 14 Mrd. C$ Eigenkapital / ≈ 21 Mrd. C$ Enterprise Value (Capital Power) · 2,05 Mrd. $ (Core & Main/Harrington)", buyer: "Apollo Funds/CPP Investments · Core & Main", target: "Capital Power · Harrington Process Solutions (von Bain Capital)", sector: "Energieerzeugung/Stromversorgung · Industrie/Rohrleitungstechnik", type: "Übernahme (All-Cash, angekündigt) · Übernahme (angekündigt)" },
      sources: [
        { title: "GlobeNewswire: Capital Power Announces Agreement to be Acquired by Apollo Funds and CPP Investments in $14 Billion All-Cash Transaction", url: "https://www.globenewswire.com/news-release/2026/12/03/3414664/0/en/capital-power-announces-agreement-to-be-acquired-by-apollo-funds-and-cpp-investments-in-14-billion-all-cash-transaction.html" },
        { title: "BNN Bloomberg: CPP Investments and Apollo Funds Sign Deal to Buy Capital Power", url: "https://www.bnnbloomberg.ca/business/company-news/2026/12/03/cpp-investments-and-apollo-funds-sign-deal-to-buy-capital-power/" },
        { title: "SEC EDGAR: Core & Main, Inc., Form 8-K (Harrington Process Solutions acquisition)", url: "https://www.sec.gov/Archives/edgar/data/0001856525/000119312526485974/d93295dex991.htm" },
        { title: "mlq.ai: Core & Main to Buy Harrington from Bain for $2.05 Billion with $750 Million from CD&R", url: "https://mlq.ai/news/core-main-to-buy-harrington-from-bain-for-205-billion-with-750-million-from-cdr/" }
      ]
    },
    /* 13 PRIVATE EQUITY/CREDIT: GTCR/GOLDMAN/T.ROWE PRICE/SOFR/PROSKAUER/BDC/CLO */
    {
      id: "privatequity-credit-gtcr-goldman-trowe-sofr-proskauer-12-04", cats: ["pe", "credit"], when: "GTCR/Goldman Sachs/T. Rowe Price Closings 1.-3.12.2026 · SOFR-Stand 1./2.12.2026 · Proskauer-Daten Q3 2026",
      headline: "GTCR, Goldman Sachs und T. Rowe Price schließen neue Fonds, SOFR bleibt über dem Fed-Leitzins",
      sec30: "Die Private-Equity-Gesellschaft GTCR schloss ihren 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen von 13,5 Mrd. Dollar. Goldman Sachs Alternatives schloss seinen Growth-Equity-Fonds „West Street Growth Equity Partners II“ überzeichnet bei 6,2 Mrd. Dollar, T. Rowe Price seinen ersten Late-Stage-Venture-Fonds bei rund 880 Mio. Dollar. Der SOFR-Referenzzins lag zuletzt bei rund 4,02 %, über der Fed-Zielspanne von 3,75 bis 4,00 %; der Proskauer Private Credit Default Index zeigte für das dritte Quartal 2026 weiterhin eine Ausfallrate von 2,41 %.",
      blocks: [
        { h: "Welche Fonds wurden diese Woche geschlossen?", items: [
          { tag: "fakt", text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds (Fund XV) bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen von 13,5 Mrd. Dollar; der Vorgängerfonds (2023) hatte 11,5 Mrd. Dollar eingesammelt.",
            ask: [{ label: "Wie verdient Private Equity Geld?", ref: "e:pe-money" }] },
          { tag: "fakt", text: "Goldman Sachs Alternatives schloss seinen Growth-Equity-Fonds „West Street Growth Equity Partners II“ überzeichnet bei 6,2 Mrd. Dollar. T. Rowe Price schloss seinen ersten dedizierten Late-Stage-Fonds, „Private Opportunities Fund“, bei rund 880 Mio. Dollar; der Fonds investiert in Unternehmen zwei bis vier Jahre vor einem möglichen Börsengang oder Exit, darunter laut Berichten Anthropic, Databricks, Revolut und K2 Space als größte Positionen." }
        ]},
        { h: "Wie steht der SOFR-Referenzzins, und wie entwickelte sich die Ausfallrate?", items: [
          { tag: "fakt", text: "Der SOFR-Tagessatz lag am 1./2.12. bei rund 4,02 bzw. 3,99 % – weiterhin über der Fed-Zielspanne von 3,75 bis 4,00 %, ein Hinweis auf eine gewisse Verknappung der kurzfristigen Dollar-Liquidität.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] },
          { tag: "fakt", text: "Der Proskauer Private Credit Default Index (Senior-Secured- und Unitranche-Kredite in den USA, 746 Loans mit 205,7 Mrd. Dollar ursprünglichem Kapitalvolumen) zeigte für das dritte Quartal 2026 weiterhin eine Ausfallrate von 2,41 % (Q2: 2,51 %, Q1: 2,73 %) – der zweite Rückgang in Folge; aktuellere Q4-Daten liegen noch nicht vor.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Was gab es Neues bei CLOs und BDCs?", items: [
          { tag: "fakt", text: "Barings BDC zahlte eine Quartalsdividende von 0,26 Dollar je Aktie (Ex-Div 2.12., NAV 10,92 Dollar je Aktie, nahezu unverändert); Chicago Atlantic BDC kündigte eine Dividende von 0,34 Dollar je Aktie für das vierte Quartal an. Am CLO-Markt rechnen Analysten für das Gesamtjahr 2026 mit einem Neuemissionsvolumen von 150 bis 230 Mrd. Dollar bei US-BSL- und Middle-Market-CLOs; das Novemberemissionsvolumen fiel laut Egan-Jones schwach aus. Monroe Capital resettete seinen Middle-Market-CLO XIV mit 477,8 Mio. Dollar Volumen – das vierte CLO-Deal des Unternehmens 2026." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sowohl klassische Buyout-Fonds (GTCR) als auch Wachstumskapital- und Late-Stage-Venture-Fonds (Goldman Sachs, T. Rowe Price) diese Woche größere Summen einsammelten, während die Ausfallrate bei Private Credit laut Proskauer weiter sinkt, deutet laut Beobachtern darauf hin, dass institutionelle Anleger trotz hoher Zinsen weiterhin bereit sind, Kapital in verschiedene Formen privater Kapitalmärkte zu stecken.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den M&A-Deals in Meldung 12, zur Fed-Zinsentscheidung in Meldung 5.",
      widget: "sofr",
      terms: ["sofr", "credit-spread", "default-rate", "bdc", "direct-lending", "private-equity"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:nonaccrual-default", "e:pe-money", "chain:rates-to-credit"],
      sources: [
        { title: "PE Professional: GTCR Closes Fund XV at $15.7 Billion", url: "https://peprofessional.com/2026/12/gtcr-closes-fund-xv-at-15-7-billion/" },
        { title: "Goldman Sachs Asset Management: Goldman Sachs Alternatives – West Street Growth Equity Partners II Final Close", url: "https://am.gs.com/en-gb/institutions/news/press-release/2026/goldman-sachs-alternatives-west-street-growth-equity-partners-ii-final-close" },
        { title: "TechCrunch: T. Rowe Price Raises $880M for Late-Stage Startups", url: "https://techcrunch.com/2026/12/03/t-rowe-price-raises-880m-for-late-stage-startups/" },
        { title: "Proskauer: Proskauer's Private Credit Default Index Reveals Rate of 2.41% for Q3 2026", url: "https://www.proskauer.com/report/proskauers-private-credit-default-index-reveals-rate-of-241-for-q3-2026" },
        { title: "sofrrate.com: SOFR – aktueller Stand", url: "https://www.sofrrate.com/" }
      ]
    },
    /* 14 TECHNOLOGIE: NSA-QUANTENWARNUNG/NVIDIA-HUANG-SENATSANHOERUNG */
    {
      id: "tech-nsa-quantenkryptografie-nvidia-huang-senatsanhoerung-12-04", cats: ["tech"], when: "NSA/Big-Tech-Warnung 3.12.2026 · öffentliche Senatsanhörung Jensen Huang 3.12.2026",
      headline: "NSA und acht große Tech-Konzerne warnen vor KI-Risiko für heutige Verschlüsselung, Nvidia-Chef Huang sagt vor dem Senat aus",
      sec30: "NSA, CISA und der National Cyber Director riefen am 3.12. gemeinsam mit Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI und Oracle dazu auf, zügig auf Post-Quanten-Verschlüsselungsstandards umzusteigen, da leistungsfähige KI-Systeme künftig heutige Verschlüsselung gefährden könnten. Am selben Tag sagte Nvidia-Chef Jensen Huang rund drei Stunden vor dem Senats-Bankenausschuss aus und räumte erstmals ein, dass Nvidia-Chips über Umwege nach China gelangt seien; Senatorin Elizabeth Warren brachte eine mögliche Aufspaltung des Unternehmens ins Gespräch.",
      blocks: [
        { h: "Was haben NSA und die Tech-Konzerne zu KI und Verschlüsselung erklärt?", items: [
          { tag: "fakt", text: "NSA, CISA, der National Cyber Director sowie acht große Tech-Konzerne (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) riefen am 3.12. gemeinsam dazu auf, so schnell wie möglich auf die vom NIST festgelegten Post-Quanten-Kryptografie-Standards umzusteigen. Begründung: Fortschreitende KI-Systeme könnten künftig heutige Verschlüsselungsverfahren – etwa für Online-Banking oder E-Mail – brechen; aktuell bestehe zwar keine „unmittelbare und weit verbreitete Bedrohung“, das Entwicklungstempo erfordere aber vorsorgliche Maßnahmen.",
            ask: [{ label: "Wie reagierten die Märkte auf die Warnung?", ref: "s:3" }] }
        ]},
        { h: "Was geschah bei der öffentlichen Senatsanhörung von Jensen Huang?", items: [
          { tag: "fakt", text: "Nvidia-CEO Jensen Huang sagte am 3.12. rund drei Stunden lang öffentlich vor dem Senate Banking Committee aus, unter dem Titel „Protecting America's AI Advantage: Oversight of US Export Controls“. Er vollzog dabei eine Kehrtwende gegenüber früheren Aussagen, es gebe keine Beweise für Chip-Schmuggel nach China: Er glaube, dass Computer mit Nvidia-Chips nach China geschmuggelt würden, bestritt zugleich aber, dass Nvidia wissentlich exportbeschränkte Technologie an Umgeher verkauft habe, und verwies auf „Leckagen“ tief in einer komplexen globalen Lieferkette (sinngemäße Übersetzung)." }
        ]},
        { h: "Wie reagierten Ausschussmitglieder, und welche Folgen zeichnen sich ab?", items: [
          { tag: "position", text: "Ausschussvorsitzender Senator Tim Scott (Republikaner) warnte, Profit dürfe nie vor Patriotismus kommen (sinngemäße Übersetzung). Senatorin Elizabeth Warren (Demokratin) warf Huang vor, wiederholt die amerikanische Öffentlichkeit und seine Investoren belogen zu haben, um die Chip-Verkäufe nach China zu rechtfertigen, und brachte laut Berichten eine mögliche Aufspaltung von Nvidia ins Gespräch." },
          { tag: "fakt", text: "Der Ausschuss erwägt laut Berichten parteiübergreifend, Vorladungen für den gesamten Nvidia-Vorstand auszustellen; eine tatsächliche Vorstands-Aussage könnte laut Senator Scott angesichts der knappen verbleibenden Zeit dieses Kongresses erst 2027 erzwungen werden. Der Ausschuss stimmte zudem dafür, Handelsminister Howard Lutnick vorzuladen, falls er einer für den 17.12. angesetzten öffentlichen Anhörung nicht erscheint." }
        ]},
        { h: "Wie reagierte die Nvidia-Aktie?", items: [
          { tag: "fakt", text: "Die Nvidia-Aktie fiel im Tagesverlauf zeitweise um bis zu 3,5 bis 4,3 %, erholte sich aber größtenteils wieder und schloss laut einer Quelle nur 0,76 % niedriger bei 150,57 Dollar.",
            ask: [{ label: "Wie schloss die Nasdaq insgesamt?", ref: "n:nasdaq" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass eine Warnung vor möglichen künftigen KI-Risiken für heutige Verschlüsselung und eine Senatsanhörung zu Exportkontrollen am selben Tag stattfanden, zeigt laut Beobachtern, wie stark KI-Technologie inzwischen gleichzeitig als Sicherheits-, Wirtschafts- und Geopolitik-Thema behandelt wird. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion bei Bitcoin, Gold und dem Dollar in Meldung 3, zu den US-Indizes in Meldung 2.",
      terms: [],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "Euronews: US-Regierung und Big Tech drängen auf Post-Quanten-Kryptografie", url: "https://de.euronews.com/2026/12/03/us-regierung-und-big-tech-drangen-auf-post-quanten-kryptografie" },
        { title: "Euronews: Experten warnen – KI könnte Verschlüsselung für Online-Banking und E-Mails brechen", url: "https://de.euronews.com/2026/12/03/experten-warnen-ki-konnte-verschlusselung-fur-online-banking-und-e-mails-brechen" },
        { title: "Tech Policy Press: Transcript of Nvidia CEO Jensen Huang's Testimony Before the Senate Banking Committee", url: "https://www.techpolicy.press/transcript-of-nvidia-ceo-jensen-huangs-testimony-before-the-senate-banking-committee/" },
        { title: "Washington Post: Nvidia's Huang faces a blistering Senate grilling: 'You sold out your country'", url: "https://www.washingtonpost.com/technology/2026/12/03/nvidias-huang-faces-blistering-senate-grilling-you-sold-out-your-country/" },
        { title: "Semafor: Senate looking at subpoenas for Nvidia board members", url: "https://www.semafor.com/article/12/03/2026/senate-looking-at-subpoenas-for-nvidia-board-members" }
      ]
    },
    /* 15 ENERGIE: DUNKELFLAUTE-REKORDPREIS/GASSPEICHER/UNIPER/ULTRANET */
    {
      id: "energie-dunkelflaute-rekordpreis-gasspeicher-uniper-ultranet-12-04", cats: ["energy"], when: "Rekord-Strompreis 3.12.2026 · Gasspeicher-Stand 2.12.2026 · Uniper-Bieterrunde Stand Ende Nov./Anfang Dez. 2026 · Ultranet-Start 4.12.2026",
      headline: "Deutscher Börsenstrompreis erreicht mit 994 Euro pro Megawattstunde höchsten Wert seit 2018, Stromautobahn Ultranet geht in Betrieb",
      sec30: "Der deutsche Börsenstrompreis stieg am 3.12. in der Spitze auf 994,19 Euro pro Megawattstunde – den höchsten Viertelstundenwert seit Oktober 2018 – weil die Windstromerzeugung von 25,3 auf 5,5 Gigawatt einbrach; der Tagesdurchschnitt von 558,05 Euro war der höchste seit September 2022. Die deutschen Gasspeicher fielen auf rund 50 bis 51 %, den niedrigsten Stand für dieses Datum seit 2011. Im Uniper-Verkaufsprozess gingen die Konsortien Brookfield/CPPIB, Equinor und Centrica in die nächste Bieterrunde. Am 4.12. ging zudem die neue Stromautobahn Ultranet in Betrieb.",
      blocks: [
        { h: "Warum erreichte der deutsche Strompreis einen Rekordwert?", items: [
          { tag: "fakt", text: "Der Börsenstrompreis erreichte am 3.12. in der Viertelstunde 16:45 bis 17:00 Uhr mit 994,19 Euro pro Megawattstunde den höchsten je in der deutsch-luxemburgischen Strompreiszone gemessenen Wert seit Oktober 2018; der Spitzenlastpreis lag bei 786,69 Euro, der Tagesdurchschnitt bei 558,05 Euro – der höchste seit dem 1.9.2022. Als Hintergrund nennen Berichte den Einbruch der Windstromerzeugung von 25,3 Gigawatt (Mittwoch) auf nur 5,5 Gigawatt (Donnerstag), kombiniert mit einer Kältewelle und hoher Residuallast von 59,5 statt rund 39 Gigawatt. Am 4.12. blieb die Lage laut Marktbeobachtern angespannt, mit einer teuersten Stunde von rund 72,30 Cent/kWh.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Wie entwickelten sich TTF-Gaspreis und Gasspeicher?", items: [
          { tag: "unbestaetigt", text: "Angaben zum TTF-Gaspreis schwanken je nach Quelle zwischen rund 83,6 Euro (2.12.) und 85,4 Euro pro Megawattstunde (Vormittag 3.12.); der deutsche Gaspreis liegt laut Argus Media derzeit rund 1,85 Euro über dem TTF-Referenzpreis.",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] },
          { tag: "fakt", text: "Die deutschen Gasspeicher fielen auf rund 50 bis 51 % (2.12.) – 16 Prozentpunkte unter dem Vorjahreswert und der niedrigste Stand für dieses Datum seit 2011; der EU-Durchschnitt lag laut Gas Infrastructure Europe bei rund 64,5 %. Das DIW Berlin bewertete die Lage als Preiskrise, aber keine akute Mangellage." }
        ]},
        { h: "Was wurde beim Uniper-Verkauf entschieden?", items: [
          { tag: "fakt", text: "Nach dem Ausschluss von RWE/KKR und der tschechischen EP-Gruppe gingen die Konsortien Brookfield/CPPIB, Equinor und Centrica in die nächste, verbindliche Bieterrunde um den Bundesanteil an Uniper; die Bewertung liegt je nach Quelle bei bis zu 14 bis 16 Mrd. Euro. Der Bund hält derzeit rund 99 % an Uniper und muss den Anteil laut EU-Beihilfeauflagen bis Ende 2028 auf höchstens 25 % plus eine Aktie senken." }
        ]},
        { h: "Was ging am 4.12. mit Ultranet in Betrieb?", items: [
          { tag: "fakt", text: "Die erste Nord-Süd-Stromautobahn Deutschlands, die 340 Kilometer lange Gleichstromtrasse Ultranet zwischen Meerbusch-Osterath (NRW) und Philippsburg (Baden-Württemberg), ging am 4.12. offiziell in Betrieb; sie kann bis zu 2 Gigawatt Windstrom von Nord nach Südwest transportieren. Betreiber sind Amprion und TransnetBW." }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Golf-Eskalation?", items: [
          { tag: "einordnung", text: "Dass der deutsche Strompreis wegen einer Windflaute kurzfristig auf einen Mehrjahreshoch sprang, während die Gasspeicher auf einen Mehrjahrestief fielen und Brent-Rohöl zeitgleich wegen der Zwischenfälle in der Straße von Hormus schwankte, verstärkt laut Beobachtern den Eindruck mehrerer gleichzeitig wirkender Belastungsfaktoren für die Energiekosten in Deutschland vor dem Winter.",
            ask: [{ label: "Mehr zur Golf-Eskalation und dem Ölpreis", ref: "s:10" }] }
        ]}
      ],
      reaction: "Mehr zur Golf-Eskalation und dem Ölpreis in Meldung 10, zur EEG-Reform in Meldung 7.",
      terms: ["ttf", "brent"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "pv magazine: Dunkelflaute lässt Strompreis auf Höchstwert von 994,19 Euro pro Megawattstunde steigen", url: "http://www.pv-magazine.de/2026/12/03/dunkelflaute-laesst-strompreis-auf-hoechstwert-von-99419-euro-pro-megawattstunde-steigen/" },
        { title: "Telepolis: Strompreis auf höchstem Stand seit 2022 – Windflaute trifft auf Kälte", url: "https://www.telepolis.de/article/Strompreis-auf-hoechstem-Stand-seit-2022-Windflaute-trifft-auf-Kaelte-11547639.html" },
        { title: "Handelsblatt: Energie – Kanadier, Norweger und Briten in Auswahl für Uniper-Übernahme", url: "https://www.handelsblatt.com/unternehmen/industrie/energie-kanadier-norweger-und-briten-in-auswahl-fuer-uniper-uebernahme/100269874.html" },
        { title: "Badische Zeitung: Erste Nord-Süd-Stromautobahn «Ultranet» geht in Betrieb", url: "https://www.badische-zeitung.de/erste-nord-sued-stromautobahn-ultranet-geht-in-betrieb" },
        { title: "BDEW: Gasversorgung – Aktueller Füllstand der Gasspeicher", url: "https://www.bdew.de/energie/gas-wasserstoff-biogas/gasversorgung-gasspeicher-fuellstand/" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 schlossen am Donnerstag bei 25.812,68 bzw. 6.221,01 Punkten nur leicht verändert, nachdem die Mittwochs-Rally abgeklungen war." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Cybersecurity- und Chipwerte trieben die US-Indizes nach der NSA-Warnung zu Post-Quanten-Kryptografie, während der Dow seine siebentägige Gewinnserie beendete." },
    "yield-meaning": { tag: "fakt", story: 5, text: "Die US-Zehnjahresrendite blieb mit rund 5,09 bis 5,11 % über der Marke von 5 %, während die Bund-Rendite nach der Flucht in sichere Häfen auf rund 3,27 bis 3,29 % fiel." },
    "gold-why": { tag: "fakt", story: 3, text: "Der Goldpreis stieg auf rund 3.733 bis 3.765 Dollar je Feinunze, nachdem Anleger nach der NSA-Warnung zu KI und Verschlüsselung verstärkt Zuflucht in sichere Häfen suchten." },
    "bitcoin-what": { tag: "unbestaetigt", story: 3, text: "Bitcoin brach binnen 24 Stunden um rund 10 bis 14 % auf etwa 51.700 bis 53.600 Dollar ein, das niedrigste Niveau seit August 2024." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro fiel auf rund 1,0811 bis 1,0822 Dollar, den tiefsten Stand seit April 2025, während der Dollar-Index auf ein 21-Monats-Hoch stieg." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die Inflation im Euroraum fiel im November auf 3,7 % (Oktober: 4,0 %); Deutschland meldete 2,6 %." },
    "central-banks-why": { tag: "einordnung", story: 5, text: "Sowohl Fed als auch EZB gelten vor ihren Zinsentscheidungen am 9. und 17.12. als nahezu sicher auf dem Weg zu weiteren Zinserhöhungen, obwohl Trump öffentlich gegen eine Erhöhung durch die Fed argumentiert." },
    "fed-hike": { tag: "fakt", story: 5, text: "Die Fed befindet sich in der Blackout-Periode vor der Zinsentscheidung am 9.12.; der Markt preist laut CME FedWatch mit rund 91 % eine Erhöhung um 25 Basispunkte ein." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Alle 71 von Reuters befragten Ökonomen erwarten für die EZB-Sitzung am 17.12. eine Anhebung des Einlagensatzes auf 2,75 %; Pablo Hernández de Cos durchläuft als künftiger EZB-Präsident am 7.12. eine Anhörung im Europaparlament." },
    "rente-basics": { tag: "unbestaetigt", story: 7, text: "Laut Berichten soll die abschlagsfreie Rente nach 45 Beitragsjahren künftig nur noch ein Jahr vor dem regulären Renteneintrittsalter möglich sein; ein Kabinettsbeschluss wird noch vor Weihnachten erwartet." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundestag beschloss den Haushalt 2027 bereits am 27.11. mit Ausgaben von rund 555,9 Mrd. Euro und einer Nettokreditaufnahme von rund 123 Mrd. Euro; der Bundesrat befasst sich am 18.12. damit." },
    "debt-brake": { tag: "fakt", story: 7, text: "Der Haushalt 2027 wurde mit 316 Ja- gegen 260 Nein-Stimmen beschlossen, zwei Unionsabgeordnete stimmten dagegen." },
    "coalition-majority": { tag: "fakt", story: 8, text: "Umfragen vom 3.12. sehen die AfD bundesweit bei rund 27 bis 29 % und damit klar vor der Union; CDU, SPD, Grüne und Linke kommen in Sachsen-Anhalt ohne das BSW nicht auf eine Mehrheit." },
    "landtagswahl-why": { tag: "fakt", story: 8, text: "Am 8.12. wählt der Landtag von Sachsen-Anhalt (83 Sitze) einen neuen Ministerpräsidenten; AfD-Kandidat Ulrich Siegmund benötigt 42 Stimmen, verfügt aber nur über 39." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Trotz weiterer gemeldeter Tanker-Zwischenfälle in der Straße von Hormus und eines Huthi-Angriffs auf Riad gab Brent-Rohöl zuletzt nach, auf rund 92 bis 93 Dollar je Barrel." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Irans Revolutionsgarde meldete weitere Tanker-Zwischenfälle in der Straße von Hormus; eine unabhängige Bestätigung liegt nicht vor." },
    "defence-stocks": { tag: "fakt", story: 11, text: "RENK und Hensoldt setzten ihre Erholung mit weiteren Kursgewinnen fort, während Rheinmetall trotz einer leichten Gegenbewegung seit Jahresbeginn rund 49 % im Minus bleibt." },
    "nato-target": { tag: "fakt", story: 11, text: "Von den 150 Mrd. Euro der EU-SAFE-Finanzierungsrunde sind bereits über 141 Mrd. Euro (94 %) beansprucht; neun Länder beantragten zusätzliche Mittel aus dem Restbetrag." },
    "ma-steps": { tag: "fakt", story: 12, text: "Apollo Funds und CPP Investments kündigten die Übernahme des kanadischen Stromerzeugers Capital Power für rund 14 Mrd. kanadische Dollar Eigenkapitalwert an." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Der Proskauer Private Credit Default Index zeigte für das dritte Quartal 2026 weiterhin eine Ausfallrate von 2,41 % – der zweite Rückgang in Folge." },
    "pe-money": { tag: "fakt", story: 13, text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen von 13,5 Mrd. Dollar." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nvidia-Chef Jensen Huang räumte vor dem Senats-Bankenausschuss erstmals ein, dass Nvidia-Chips über Umwege nach China gelangt seien; der Ausschuss erwägt Vorladungen für den gesamten Vorstand." },
    "gas-ttf": { tag: "unbestaetigt", story: 15, text: "Angaben zum TTF-Gaspreis schwanken je nach Quelle zwischen rund 83,6 und 85,4 Euro pro Megawattstunde." },
    "energy-germany": { tag: "fakt", story: 15, text: "Der deutsche Börsenstrompreis sprang am 3.12. wegen einer Windflaute auf 994,19 Euro pro Megawattstunde (Spitze) bzw. 558,05 Euro (Tagesdurchschnitt), während die Gasspeicher auf rund 50 bis 51 % fielen." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Technologie", type: "Fakt", story: 14,
      q: "Wie viele große Tech-Konzerne riefen am 3.12.2026 gemeinsam mit NSA und CISA zum Umstieg auf Post-Quanten-Kryptografie auf?",
      options: ["Vier", "Sechs", "Acht", "Zehn"],
      answer: 2,
      explain: "Acht große Tech-Konzerne – Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI und Oracle – riefen gemeinsam mit NSA, CISA und dem National Cyber Director zum Umstieg auf Post-Quanten-Kryptografie auf."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 3,
      q: "Angenommen, es gäbe in den kommenden Tagen weitere große Abflüsse aus US-Spot-Bitcoin-ETFs. Was würde das laut der Logik der Berichte vom 4.12.2026 am ehesten wahrscheinlicher machen?",
      options: ["Eine schnelle Rückkehr des Bitcoin-Kurses auf über 59.000 Dollar", "Eine sofortige Zinssenkung der Fed", "Eine automatische Verdopplung der Goldnachfrage unabhängig von anderen Faktoren", "Einen weiteren Abwärtsdruck auf den Bitcoin-Kurs"],
      answer: 3,
      explain: "Berichte nennen Abflüsse aus US-Spot-Bitcoin-ETFs bereits als einen Verstärker des aktuellen Kursrückgangs; weitere Abflüsse würden diesen Abwärtsdruck der Logik nach eher verstärken als abschwächen."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 8,
      q: "Wie viele Stimmen benötigt AfD-Kandidat Ulrich Siegmund für die Wahl zum Ministerpräsidenten in Sachsen-Anhalt am 8.12.2026, und über wie viele der 83 Sitze verfügt die AfD-Fraktion?",
      options: ["42 benötigt, 39 Sitze", "39 benötigt, 42 Sitze", "44 benötigt, 39 Sitze", "42 benötigt, 44 Sitze"],
      answer: 0,
      explain: "Siegmund benötigt in den ersten beiden Wahlgängen eine absolute Mehrheit von 42 Stimmen; die AfD-Fraktion verfügt über 39 der 83 Sitze im Landtag."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 5,
      q: "Auf welchen Wert fielen die wöchentlichen US-Erstanträge auf Arbeitslosenhilfe laut dem am 3.12.2026 veröffentlichten Bericht?",
      options: ["86.000", "181.000", "55,8 Punkte", "4,1 Prozent"],
      answer: 1,
      explain: "Die Erstanträge fielen auf 181.000 – den niedrigsten Wochenwert seit Mai 1969. 86.000 war dagegen die Konsensschätzung für die im offiziellen Arbeitsmarktbericht erwarteten neuen Stellen, der erst am 4.12. veröffentlicht wurde."
    },
    {
      topic: "Energie", type: "Zusammenhang", story: 15,
      q: "Angenommen, die Windstromerzeugung in Deutschland würde sich in den kommenden Tagen schnell wieder normalisieren. Was würde das laut der Logik der Berichte vom 3./4.12.2026 am ehesten für den Börsenstrompreis bedeuten?",
      options: ["Einen weiteren Anstieg auf neue Rekordwerte", "Keinen Zusammenhang, da der Preis ausschließlich vom Gaspreis abhängt", "Eine Entlastung gegenüber den Rekordwerten vom 3.12.", "Eine automatische Erhöhung der Gasspeicher-Füllstände"],
      answer: 2,
      explain: "Der Rekord-Strompreis vom 3.12. wird in den Berichten auf den Einbruch der Windstromerzeugung zurückgeführt; eine schnelle Normalisierung der Windstromerzeugung würde diese Preisspitze der Logik nach eher abschwächen."
    }
  ]
};
