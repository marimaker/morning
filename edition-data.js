// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-06",
  dateLabel: "Sonntag, 6. Dezember 2026",
  updatedLabel: "Recherchestand 06.12.2026",
  marketNote: "Diese Ausgabe entsteht am Sonntag, 6.12.2026. Die Börsen für Aktien und Anleihen sind seit Freitagabend geschlossen; DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite, Dow Jones sowie die Renditen von US- und Bundesanleihen zeigen daher die Schlussstände vom Freitag, 4.12.2026. Gold, Bitcoin und Brent-Rohöl handeln auch am Wochenende (Bitcoin durchgehend, Gold und Brent eingeschränkt); die hier angegebenen Werte sind, wo verfügbar, Stände vom Samstag- oder Sonntagvormittag. Weil verschiedene Anbieter und Zeitpunkte bei Gold, Bitcoin und Brent teils deutlich abweichende Werte zeigen, sind diese Angaben unten als unbestätigter Bereich gekennzeichnet.",

  top: [
    { text: "Ein Bericht des Wall Street Journal über angeblich verfehlte interne Umsatzziele von OpenAI löste am Freitag, 4.12., einen globalen Ausverkauf bei Technologie- und KI-Werten aus: Die Nasdaq Composite fiel um 2,37 %, Nvidia um 7,93 % – zusätzlich belastet durch eine von der US-Börsenaufsicht SEC gewährte Fristverlängerung für den Quartalsbericht.", ref: "s:14" },
    { text: "Bitcoin setzte seinen am Donnerstag begonnenen Rückgang übers Wochenende fort und fiel am Samstag auf rund 40.700 bis 40.800 Dollar, den niedrigsten Stand seit Januar 2024, bevor er sich am Sonntagvormittag leicht auf rund 44.000 Dollar erholte – ein Rückgang von mehr als 25 % binnen fünf Tagen.", ref: "s:3" },
    { text: "Vor der Ministerpräsidentenwahl in Sachsen-Anhalt am 8.12. öffnete sich der CDU-Landesvorstand am Samstag für einen eigenen Kandidaten; die von SPD und Grünen vorgeschlagene Gegenkandidatin Petra Grimm-Benne stößt auf Widerstand in Teilen der CDU-Fraktion.", ref: "s:6" },
    { text: "Nach dem Treffer im Zentrum Riads am 3.12. tauschten die saudisch geführte Koalition und die Huthi-Rebellen übers Wochenende weitere Angriffe aus, während Irans Revolutionsgarde zusätzliche Tanker-Zwischenfälle in der Straße von Hormus meldete.", ref: "s:9" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.917,05 Pkt.", change: "+104,37 Pkt. / +0,40 % ggü. Donnerstagsschluss (25.812,68 Pkt.)", dir: "up", asof: "Schlussstand Fr 4.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der DAX legte am Freitag zu, obwohl die US-Indizes wegen eines Tech-Ausverkaufs deutlich nachgaben – gestützt vor allem von Rheinmetall." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Rheinmetall war mit einem Plus von 4,55 % stärkster DAX-Wert, nachdem ein neuer Bundeswehr-Auftrag für 30-mm-Übungsmunition im zweistelligen Millionen-Euro-Bereich bekannt wurde; der globale Ausverkauf bei Technologiewerten nach einem Bericht über verfehlte Umsatzziele von OpenAI belastete den DAX dagegen kaum (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Defence", text: "Mehr zu Rheinmetall, Hensoldt, RENK und TKMS in Meldung 10.", ref: "s:10" }
      ],
      source: { title: "finanznachrichten.de: Rheinmetall-Aktie +4% – Ist der Boden jetzt gefunden?", url: "https://www.finanznachrichten.de/nachrichten-2026-12/70308817-rheinmetall-aktie-4-ist-der-boden-jetzt-gefunden-486.htm" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.201,54 Pkt.", change: "-19,47 Pkt. / -0,31 % ggü. Donnerstagsschluss (6.221,01 Pkt.)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Trotz des Rückgangs am Freitag verbuchte der Index für die Woche laut Berichten noch ein Plus von rund 1,84 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Euro Stoxx 50 geriet unter Druck durch die schwache Vorgabe aus New York, nachdem ein Bericht über verfehlte interne Umsatzziele von OpenAI einen globalen Ausverkauf bei Technologie- und KI-Werten auslöste (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zum OpenAI-Bericht und dem US-Tech-Ausverkauf in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach KI-Sorgen 0,32 Prozent tiefer", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-ki-sorgen-0-32-prozent-tiefer/70642058" }
    },
    "sp500": {
      label: "S&P 500", value: "7.297,07 Pkt.", change: "-108,90 Pkt. / -1,47 % ggü. Donnerstagsschluss (7.405,97 Pkt.)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Woche", text: "Der Index durchbrach damit seine zuvor rund sechs Tage andauernde enge Handelsspanne nach unten." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Ein Bericht über angeblich verfehlte interne Umsatzziele von OpenAI löste einen breiten Ausverkauf bei Technologie- und KI-nahen Werten aus; der IT-Sektor im Index verlor laut Berichten knapp 4 % (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zum OpenAI-Bericht und zur Nvidia-Aktie in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "easternherald.com: S&P 500 Today – December 4, 2026", url: "https://easternherald.com/market/sp-500-today-december-4-2026/" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.186,78 Pkt.", change: "-586,24 Pkt. / -2,37 % ggü. Donnerstagsschluss (24.773,02 Pkt.)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Einzelwerte", text: "Nvidia gehörte mit einem Minus von 7,93 % zu den größten Verlierern im Index." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Ein Bericht des Wall Street Journal, wonach OpenAI seine internen Umsatzziele um rund 20 % verfehle, löste einen globalen Ausverkauf bei KI-nahen Werten aus; Microsoft, CoreWeave, Nebius und Oracle gehörten neben Nvidia zu den größten Verlierern (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zum OpenAI-Bericht und zur Nvidia-Aktie in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Kiplinger: Nasdaq Drops 586 Points as OpenAI Sinks Tech Stocks", url: "https://www.kiplinger.com/investing/stocks/nasdaq-drops-586-points-as-openai-sinks-tech-stocks-stock-market-today" }
    },
    "dow": {
      label: "Dow Jones", value: "50.760,79 Pkt.", change: "-396,08 Pkt. / -0,77 % ggü. Donnerstagsschluss (51.156,87 Pkt.)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Konjunktur", text: "Der offizielle US-Arbeitsmarktbericht für November fiel überraschend schwach aus, konnte den Tech-Ausverkauf aber nicht ausgleichen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Technologie- und Software-Werte belasteten den Dow im Sog des globalen KI-Ausverkaufs, während die Reaktion insgesamt schwächer ausfiel als bei S&P 500 und Nasdaq (mehr in Meldung 4 und 14)."
        ]
      },
      important: [
        { area: "US-Arbeitsmarkt", text: "Mehr zum US-Arbeitsmarktbericht und der Fed in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Yahoo Finance: Major US stock indexes fared – Friday 12/4/2026", url: "https://finance.yahoo.com/markets/stocks/articles/major-us-stock-indexes-fared-211829885.html" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,0820–1,0827", change: "nahezu unverändert ggü. Donnerstag (≈1,0811–1,0822), nach Wochentief bei 1,0795 am Freitag", dir: "flat", asof: "Stand So 6.12.26 Vormittag (unbestätigter Bereich)", story: 3, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben rund 1,08 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Woche", text: "Der Euro fiel am Freitag zeitweise auf ein Tief von 1,0795 Dollar, bevor er sich übers Wochenende wieder auf rund 1,0820 bis 1,0827 Dollar erholte." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der schwächer als erwartete US-Arbeitsmarktbericht dämpfte den Dollar zunächst etwas, der aber weiterhin von der laut Berichten nahezu sicheren Fed-Zinserhöhung am 9.12. gestützt wird (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Zentralbanken", text: "Mehr zum US-Arbeitsmarktbericht und der Fed in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "exchange-rates.org: EUR/USD Exchange Rate History 2026", url: "https://www.exchange-rates.org/exchange-rate-history/eur-usd-2026" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 5,01 %", change: "leicht niedriger ggü. Donnerstag (≈5,09–5,11 %), nach schwachem Arbeitsmarktbericht", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 5 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Spanne", text: "Die Rendite schwankte am Freitag laut einer Quelle zwischenzeitlich bis rund 5,08 %, bevor sie zum Handelsschluss auf rund 5,01 % fiel." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die überraschend schwachen November-Beschäftigungsdaten (-6.000 Stellen) drückten die Rendite leicht, obwohl eine Fed-Zinserhöhung am 9.12. weiterhin als nahezu sicher gilt (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Fed", text: "Mehr zum Arbeitsmarktbericht und zur Fed-Zinsentscheidung in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "CNBC: Treasury yields, bonds — Fed", url: "https://www.cnbc.com/amp/2026/12/04/treasury-yields-bonds-fed.html" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,22 %", change: "≈ -5 bis -7 Basispunkte ggü. Donnerstag (≈3,27–3,29 %)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 5, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "EZB-Erwartung", text: "Der Markt preist für die EZB-Sitzung am 17.12. weiterhin mit hoher Wahrscheinlichkeit eine Anhebung des Einlagensatzes auf 2,75 % ein." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der schwache US-Arbeitsmarktbericht strahlte laut Berichten auch auf Bundesanleihen aus und drückte die Rendite zusätzlich zur bereits bestehenden Nachfrage nach sicheren Anlagen (mehr in Meldung 3 und 4)."
        ]
      },
      important: [
        { area: "EZB", text: "Mehr zur Anhörung von Pablo Hernández de Cos am 7.12. und zur EZB-Zinsentscheidung in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "aktiencheck.de: Bundesanleihen – Jobschock drückt die Zehnjährige auf 3,23 Prozent", url: "https://aktiencheck.de/artikel/bundesanleihen-jobschock-drueckt-die-zehnjaehrige-auf-323-prozent-wie-viel-ezb" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.786–3.809 $", change: "≈ +1 bis +1,2 % ggü. Donnerstag (≈3.733–3.765 $)", dir: "up", asof: "Stand So 6.12.26 (unbestätigter Bereich)", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.786 bis 3.809 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Woche", text: "Gold baut seine Erholung von den Novemberverlusten weiter aus und nähert sich der Marke von 3.800 Dollar." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die anhaltende Flucht in sichere Häfen nach dem weiteren Bitcoin-Kursrückgang sowie der schwache US-Arbeitsmarktbericht stützten den Goldpreis zusätzlich (mehr in Meldung 3 und 4)."
        ]
      },
      important: [
        { area: "Krypto", text: "Mehr zum Bitcoin-Kurs ebenfalls in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "vietnam.vn (Kitco-Daten): Goldpreis heute, 06.12. – weiter gestiegen", url: "https://www.vietnam.vn/de/gia-vang-hom-nay-06-12-da-tang-thap-lai-hy-vong-tang-gia" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 91,6–92,1 $", change: "-1,32 $ / -1,41 % ggü. Donnerstag (≈92,94 $)", dir: "down", asof: "Schlussstand Fr 4.12.26", story: 9, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "Woche", text: "Brent verbuchte laut Berichten einen Wochenverlust von rund 5 %, trotz anhaltender Zwischenfälle in der Straße von Hormus und der Eskalation zwischen der saudisch geführten Koalition und den Huthi-Rebellen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Sorgen um die globale Öl-Nachfrage überwogen laut Berichten weiterhin die Risikoprämie aus der Golf-Region (mehr in Meldung 9)."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Eskalation zwischen der saudisch geführten Koalition und den Huthi-Rebellen in Meldung 9.", ref: "s:9" }
      ],
      source: { title: "tradingeconomics.com: Brent Crude Oil", url: "https://tradingeconomics.com/commodity/brent-crude-oil" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 40.700–44.000 $", change: "≈ -25 % binnen fünf Tagen, Tief bei rund 40.700–40.800 $ am Samstag – niedrigster Stand seit Januar 2024", dir: "down", asof: "Stand So 6.12.26 Vormittag (unbestätigter Bereich)", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 40.700 und 44.000 US-Dollar, je nach Quelle und Zeitpunkt. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Woche", text: "Bitcoin setzte seinen am Donnerstag nach der NSA-Warnung begonnenen Rückgang übers Wochenende fort und fiel auf das niedrigste Niveau seit Januar 2024, bevor sich der Kurs am Sonntagvormittag leicht erholte." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Angaben schwanken je nach Quelle und Zeitpunkt zwischen rund 40.700 und knapp 51.000 Dollar; mehrere Quellen bestätigen aber ein Tief am Samstag von rund 40.700 bis 40.800 Dollar und eine Erholung auf rund 44.000 Dollar am Sonntagvormittag."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zum Zusammenhang mit dem Tech-Ausverkauf nach dem OpenAI-Bericht in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "ariva.de: Bitcoin stoppt Talfahrt vorerst – Experte zur Gemengelage", url: "https://www.ariva.de/news/bitcoin-stoppt-talfahrt-vorerst-experte-gemengelage-12231833" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 FREITAG */
    {
      id: "markets-dax-eurostoxx-freitag-rheinmetall-12-06", cats: ["markets"], when: "Schlussstand Fr 4.12.2026",
      headline: "DAX schließt am Freitag im Plus, Euro Stoxx 50 gibt nach schwacher Wall-Street-Vorlage ab",
      sec30: "Der DAX schloss am Freitag bei 25.917,05 Punkten (+0,40 % ggü. Donnerstagsschluss 25.812,68 Punkte), gestützt von einem Kurssprung bei Rheinmetall nach einem neuen Bundeswehr-Auftrag. Der Euro Stoxx 50 gab dagegen um 0,31 % auf 6.201,54 Punkte nach, belastet von einem Ausverkauf bei Technologiewerten in den USA nach einem Bericht über angeblich verfehlte Umsatzziele von OpenAI.",
      blocks: [
        { h: "Wie entwickelten sich DAX und Euro Stoxx 50 am Freitag?", items: [
          { tag: "fakt", text: "Der DAX schloss am Freitag bei 25.917,05 Punkten (+104,37 Punkte bzw. +0,40 % ggü. Donnerstagsschluss 25.812,68 Punkte). Der Euro Stoxx 50 schloss bei 6.201,54 Punkten (-19,47 Punkte bzw. -0,31 %).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Welche Einzelwerte bewegten den DAX?", items: [
          { tag: "fakt", text: "Rheinmetall war mit einem Plus von 4,55 % auf 800,20 Euro stärkster DAX-Wert, nachdem ein neuer Bundeswehr-Auftrag für 30-mm-Übungsmunition im zweistelligen Millionen-Euro-Bereich bekannt wurde; die Wochenbilanz blieb mit +1,2 % nach vorherigen Verlusttagen dennoch verhalten.",
            ask: [{ label: "Mehr zu Rheinmetall, Hensoldt, RENK und TKMS", ref: "s:10" }] }
        ]},
        { h: "Warum gab der Euro Stoxx 50 nach?", items: [
          { tag: "fakt", text: "Der Index geriet unter Druck durch die schwache Vorgabe aus New York: Ein Bericht des Wall Street Journal, wonach OpenAI seine internen Umsatzziele um rund 20 % verfehle, löste einen globalen Ausverkauf bei Technologie- und KI-Werten aus; die Nasdaq Composite fiel um 2,37 %, Nvidia um 7,93 %.",
            ask: [{ label: "Mehr zum OpenAI-Bericht und Nvidia", ref: "s:14" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Rheinmetall von einem konkreten neuen Auftrag profitierte, während der breitere europäische Markt unter dem globalen Tech-Ausverkauf litt, zeigt laut Beobachtern, dass einzelne Rüstungsaufträge den DAX zuletzt stärker bewegen konnten als die Technologieschwäche. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, der OpenAI-Bericht und der Tech-Ausverkauf in Meldung 14, Rheinmetall/RENK/Hensoldt/TKMS in Meldung 10.",
      terms: ["rendite"],
      followups: ["e:index-move", "e:why-markets-move"],
      sources: [
        { title: "finanznachrichten.de: Rheinmetall-Aktie +4% – Ist der Boden jetzt gefunden?", url: "https://www.finanznachrichten.de/nachrichten-2026-12/70308817-rheinmetall-aktie-4-ist-der-boden-jetzt-gefunden-486.htm" },
        { title: "aktiencheck.de: Rheinmetall-Aktienanalyse der Woche KW49 – Hensoldt, RENK, Boxer/Arminius", url: "https://aktiencheck.de/artikel/rheinmetall-aktienanalyse-der-woche-kw49-hensoldt-renk-boxer-arminius-kursziele" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach KI-Sorgen 0,32 Prozent tiefer", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-ki-sorgen-0-32-prozent-tiefer/70642058" },
        { title: "finanzen.net: Aktien Europa Schluss – Eurostoxx unterbricht sechstägige Erholung", url: "https://www.finanzen.net/nachricht/aktien/aktien-europa-schluss-eurostoxx-unterbricht-sechstaegige-erholung-16103260" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES FREITAG */
    {
      id: "markets-us-indizes-freitag-openai-selloff-12-06", cats: ["markets"], when: "Schlussstand Fr 4.12.2026",
      headline: "Dow und S&P 500 geben nach Tech-Ausverkauf nach, US-Zehnjahresrendite fällt auf rund 5,01 Prozent",
      sec30: "Der Dow Jones schloss am Freitag bei 50.760,79 Punkten (-0,77 %), der S&P 500 bei 7.297,07 Punkten (-1,47 %) und die Nasdaq Composite bei 24.186,78 Punkten (-2,37 %) – belastet von einem Ausverkauf bei Technologiewerten nach einem Bericht über angeblich verfehlte Umsatzziele von OpenAI (mehr in Meldung 14). Die Rendite zehnjähriger US-Staatsanleihen fiel nach einem überraschend schwachen Arbeitsmarktbericht auf rund 5,01 %.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Freitag?", items: [
          { tag: "fakt", text: "Dow Jones: 50.760,79 Punkte (-396,08 Punkte bzw. -0,77 %). S&P 500: 7.297,07 Punkte (-108,90 Punkte bzw. -1,47 %). Nasdaq Composite: 24.186,78 Punkte (-586,24 Punkte bzw. -2,37 %).",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Warum fiel insbesondere die Nasdaq deutlich?", items: [
          { tag: "fakt", text: "Der IT-Sektor im S&P 500 verlor laut Berichten knapp 4 %; Nvidia fiel um 7,93 % auf 138,63 Dollar, zusätzlich belastet durch eine von der SEC gewährte Fristverlängerung für den Quartalsbericht wegen Schwächen in der internen Kontrolle.",
            ask: [{ label: "Mehr zum OpenAI-Bericht und Nvidia", ref: "s:14" }] }
        ]},
        { h: "Wie reagierte die US-Zehnjahresrendite auf den Arbeitsmarktbericht?", items: [
          { tag: "fakt", text: "Die Zehnjahresrendite fiel von rund 5,09 bis 5,11 % (Donnerstag) auf rund 5,01 % (Freitag), nachdem der offizielle US-Arbeitsmarktbericht für November überraschend schwach ausfiel.",
            ask: [{ label: "Mehr zum Arbeitsmarktbericht und zur Fed", ref: "s:4" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Zinsmärkte auf die schwachen Beschäftigungsdaten reagierten, während die Aktienmärkte vor allem vom Tech-Ausverkauf getrieben wurden, deutet laut Beobachtern darauf hin, dass Anleger die beiden Nachrichten derzeit getrennt bewerten. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/EUR-USD/Brent in Meldung 3, der US-Arbeitsmarktbericht und die Fed in Meldung 4, der OpenAI-Bericht und Nvidia in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:yield-meaning", "chain:nasdaq-why"],
      sources: [
        { title: "Kiplinger: Nasdaq Drops 586 Points as OpenAI Sinks Tech Stocks", url: "https://www.kiplinger.com/investing/stocks/nasdaq-drops-586-points-as-openai-sinks-tech-stocks-stock-market-today" },
        { title: "Yahoo Finance: Major US stock indexes fared – Friday 12/4/2026", url: "https://finance.yahoo.com/markets/stocks/articles/major-us-stock-indexes-fared-211829885.html" },
        { title: "CNBC: Treasury yields, bonds — Fed", url: "https://www.cnbc.com/amp/2026/12/04/treasury-yields-bonds-fed.html" },
        { title: "StockAnalysis: Nvidia Delays 10-Q Citing Material Weaknesses", url: "https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/" }
      ]
    },
    /* 3 MÄRKTE: BITCOIN/GOLD/EUR-USD/BRENT WOCHENENDE */
    {
      id: "markets-bitcoin-crash-gold-eurusd-brent-wochenende-12-06", cats: ["markets"], when: "Stand Fr 4./So 6.12.2026, unterschiedliche Zeitpunkte",
      headline: "Bitcoin fällt übers Wochenende auf tiefsten Stand seit Januar 2024, Gold nähert sich 3.800 Dollar",
      sec30: "Bitcoin setzte seinen Rückgang vom Donnerstag fort und fiel am Samstag auf rund 40.700 bis 40.800 Dollar, den niedrigsten Stand seit Januar 2024, bevor er sich am Sonntagvormittag auf rund 44.000 Dollar erholte – ein Rückgang von mehr als 25 % binnen fünf Tagen. Gold stieg im Gegenzug auf rund 3.786 bis 3.809 Dollar, der Euro erholte sich nach einem Wochentief von 1,0795 Dollar leicht auf rund 1,0820 bis 1,0827 Dollar. Brent-Rohöl schloss am Freitag bei rund 91,6 bis 92,1 Dollar und verbuchte laut Berichten einen Wochenverlust von rund 5 %.",
      blocks: [
        { h: "Wie entwickelte sich der Bitcoin-Kurs übers Wochenende?", items: [
          { tag: "unbestaetigt", text: "Angaben schwanken stark je nach Quelle und Zeitpunkt (zwischen rund 40.700 und knapp 51.000 Dollar); mehrere Quellen bestätigen aber ein Tief am Samstag, 5.12., von rund 40.700 bis 40.800 Dollar – den niedrigsten Stand seit Januar 2024 – und eine Erholung auf rund 44.000 Dollar am Sonntagvormittag. Der Rückgang seit Donnerstag beläuft sich damit auf mehr als 25 % binnen fünf Tagen.",
            ask: [{ label: "Wie hoch ist der Bitcoin-Kurs genau?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie reagierten Gold, Euro und Dollar?", items: [
          { tag: "fakt", text: "Gold stieg auf rund 3.786 bis 3.809 Dollar je Feinunze, ein weiteres Plus von rund 1 bis 1,2 % ggü. Donnerstag (rund 3.733 bis 3.765 Dollar). Der Euro fiel am Freitag zeitweise auf ein Tief von 1,0795 Dollar, erholte sich übers Wochenende aber wieder auf rund 1,0820 bis 1,0827 Dollar.",
            ask: [{ label: "Was bedeutet ein EUR/USD-Kurs?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Wie entwickelte sich Brent-Rohöl?", items: [
          { tag: "fakt", text: "Brent schloss am Freitag bei rund 91,6 bis 92,1 Dollar (-1,41 % ggü. Donnerstag), ein Wochenverlust von rund 5 % trotz anhaltender Spannungen in der Golfregion.",
            ask: [{ label: "Mehr zur Eskalation am Golf", ref: "s:9" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Bitcoin trotz einer zwischenzeitlichen Erholung weiterhin deutlich unter seinem Niveau von vor der NSA-Warnung liegt, während Gold von der anhaltenden Unsicherheit profitiert, deutet laut Beobachtern darauf hin, dass sich die unterschiedliche Risikobewertung von Krypto- und klassischen sicheren Anlagen fortsetzt. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, der OpenAI-Bericht und der Tech-Ausverkauf in Meldung 14, die Eskalation am Golf in Meldung 9.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning", "chain:nasdaq-why"],
      sources: [
        { title: "ariva.de: Bitcoin stoppt Talfahrt vorerst – Experte zur Gemengelage", url: "https://www.ariva.de/news/bitcoin-stoppt-talfahrt-vorerst-experte-gemengelage-12231833" },
        { title: "cryptoticker.io: Kryptomarkt am 5. Dezember 2026", url: "https://cryptoticker.io/de/kryptomarkt-5-dezember-2026/" },
        { title: "vietnam.vn (Kitco-Daten): Goldpreis heute, 06.12. – weiter gestiegen", url: "https://www.vietnam.vn/de/gia-vang-hom-nay-06-12-da-tang-thap-lai-hy-vong-tang-gia" },
        { title: "exchange-rates.org: EUR/USD Exchange Rate History 2026", url: "https://www.exchange-rates.org/exchange-rate-history/eur-usd-2026" },
        { title: "tradingeconomics.com: Brent Crude Oil", url: "https://tradingeconomics.com/commodity/brent-crude-oil" }
      ]
    },
    /* 4 WIRTSCHAFT: US-ARBEITSMARKT/FED/WARSH */
    {
      id: "wirtschaft-us-arbeitsmarkt-fed-warsh-12-06", cats: ["economy"], when: "Arbeitsmarktbericht veröffentlicht 4.12.2026 · Fed-Entscheidung 9.12.2026",
      headline: "US-Arbeitsmarkt schrumpft im November überraschend, Fed-Zinserhöhung gilt trotzdem als nahezu sicher",
      sec30: "Die US-Wirtschaft verlor im November laut dem am Freitag veröffentlichten offiziellen Arbeitsmarktbericht überraschend 6.000 Stellen, während Ökonomen ein Plus von rund 80.000 bis 90.000 erwartet hatten. Die Arbeitslosenquote fiel dennoch auf 4,0 %, weil die Erwerbsbevölkerung schrumpfte. Trotz der schwachen Daten preist der Markt laut CME FedWatch weiterhin mit rund 93 bis 95 % Wahrscheinlichkeit eine Fed-Zinserhöhung am 9.12. ein; US-Präsident Trump bekräftigte übers Wochenende seine Kritik an einer möglichen Erhöhung.",
      blocks: [
        { h: "Wie fiel der US-Arbeitsmarktbericht für November aus?", items: [
          { tag: "fakt", text: "Die Nonfarm Payrolls fielen im November um 6.000 Stellen (Konsens: +80.000 bis +90.000). Die Arbeitslosenquote sank auf 4,0 % – allerdings wegen einer schrumpfenden Erwerbsbevölkerung, nicht wegen Jobwachstums. Die Stundenlöhne stiegen nur 0,2 % m/m bzw. 3,0 % y/y (erwartet: 0,3 %). Der Oktoberwert wurde auf +144.000 nach unten revidiert, September und Oktober zusammen um 78.000 gesenkt. Zuwächse gab es im Gesundheitswesen (+17.000) und im verarbeitenden Gewerbe (+13.000), Rückgänge bei Transport/Logistik (-13.000), Einzelhandel (-6.000), Finanzdienstleistungen (-5.000) und beim Staat (-12.000).",
            ask: [{ label: "Was bedeutet eine Rendite von 5 %?", ref: "n:ust10" }] }
        ]},
        { h: "Wie reagierten die Fed-Erwartungen?", items: [
          { tag: "fakt", text: "Laut CME FedWatch blieb die Wahrscheinlichkeit einer Zinserhöhung um 25 Basispunkte am 9.12. trotz der schwachen Novemberdaten bei rund 93 bis 95 %, da die Fed laut Ökonomen stärker auf die Inflation als auf die schwachen Beschäftigungsdaten blickt. Die Fed befindet sich seit dem 28.11. in der Blackout-Periode vor der Sitzung am 8./9.12.; es gab daher keine neuen öffentlichen Aussagen von Fed-Chef Kevin Warsh oder anderen FOMC-Mitgliedern übers Wochenende. Beim Dezember-Dot-Plot erwarten Ökonomen einen Median von zwei bis drei weiteren Zinserhöhungen für 2027.",
            ask: [{ label: "Was ist der Dot-Plot?", ref: "t:dot-plot" }] }
        ]},
        { h: "Was sagte Trump zum Telefonat mit Fed-Chef Warsh?", items: [
          { tag: "fakt", text: "Trump wiederholte übers Wochenende, Warsh habe ihn vor der Zinssitzung angerufen und von einer besonders starken Wirtschaft gesprochen – mit Verweis auf Beschäftigung und schnelle Fabrikneugründungen (sinngemäße Übersetzung)." },
          { tag: "position", text: "Trump bekräftigte seine Forderung, die Zinsen zu senken statt zu erhöhen, und sagte sinngemäß, die USA sollten „den niedrigsten Zinssatz der Welt“ zahlen, weil das Land stark sei und über eine bessere Bonität verfüge. Die Fed äußerte sich nicht zu dem Telefonat.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Fed trotz eines überraschend schwachen Arbeitsmarktberichts weiterhin fast sicher als auf Erhöhungskurs gilt, deutet laut Beobachtern darauf hin, dass die Inflation für die Notenbank aktuell stärker wiegt als Beschäftigungsrisiken. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu den US-Indizes in Meldung 2, zur EZB in Meldung 5.",
      terms: ["leitzins", "basispunkt", "dot-plot"],
      followups: ["e:fed-hike", "e:central-banks-why", "chain:rates-to-credit"],
      sources: [
        { title: "CNBC: November 2026 jobs report", url: "https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html" },
        { title: "US Bureau of Labor Statistics: Employment Situation", url: "https://www.bls.gov/news.release/empsit.nr0.htm" },
        { title: "24/7 Wall St.: Trump Says Fed Chair Kevin Warsh Called Him Days Before an Expected Rate Hike", url: "https://247wallst.com/investing/2026/12/04/trump-says-fed-chair-kevin-warsh-called-him-days-before-an-expected-rate-hike/" },
        { title: "BigGo Finance: FedWatch – Zinserhöhungswahrscheinlichkeit", url: "https://finance.biggo.com/news/b8a5a6f8-00b4-4fa1-a297-40d773cc9b83" }
      ]
    },
    /* 5 WIRTSCHAFT: EZB/DE COS/BUND10 */
    {
      id: "wirtschaft-ezb-de-cos-anhoerung-12-06", cats: ["economy"], when: "Anhörung de Cos/Brunnermeier/Boone 7.12.2026 · EZB-Zinsentscheidung 17.12.2026",
      headline: "Künftiger EZB-Präsident de Cos nennt Inflation vor Anhörung am Montag größte Herausforderung",
      sec30: "Pablo Hernández de Cos, designierter Nachfolger von EZB-Präsidentin Christine Lagarde, stellt sich am Montag, 7.12., gemeinsam mit den künftigen Direktoriumsmitgliedern Markus Brunnermeier und Laurence Boone einer Anhörung im Europaparlament. In schriftlichen Antworten an die Abgeordneten nannte er die Inflation als größte Herausforderung, mit Risiken durch Energiepreisschocks aus dem Nahost-Konflikt. Vor der EZB-Zinsentscheidung am 17.12. erwarten laut einer Reuters-Umfrage weiterhin alle 71 befragten Ökonomen eine Anhebung des Einlagensatzes auf 2,75 %.",
      blocks: [
        { h: "Was steht bei der Anhörung am 7.12. an?", items: [
          { tag: "fakt", text: "Hernández de Cos stellt sich am Montag gemeinsam mit den designierten EZB-Direktoriumsmitgliedern Markus Brunnermeier und Laurence Boone einer Anhörung im Europaparlament. In schriftlichen Antworten nannte er die Inflation als größte Herausforderung und verwies auf Risiken durch Energiepreisschocks im Zusammenhang mit dem Nahost-Konflikt sowie mögliche Zweitrundeneffekte über Löhne und Preise. Die formelle Bestätigung soll beim EU-Gipfel am 17.12. erfolgen – am selben Tag wie die EZB-Zinsentscheidung.",
            ask: [{ label: "Mehr zu den deutschen Energiepreisen", ref: "s:15" }] }
        ]},
        { h: "Wie steht es um die EZB-Zinsentscheidung am 17.12.?", items: [
          { tag: "fakt", text: "Laut einer Reuters-Umfrage unter 71 Ökonomen erwarten weiterhin alle Befragten eine Anhebung des Einlagensatzes von 2,50 auf 2,75 %; die Geldmärkte preisen diesen Schritt mit rund 91 % Wahrscheinlichkeit ein. Die Bund-Rendite fiel zuletzt auf rund 3,22 %.",
            ask: [{ label: "Was bedeutet eine Bund-Rendite von rund 3,2 %?", ref: "n:bund10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass der künftige EZB-Präsident Energiepreisschocks ausdrücklich als Inflationsrisiko benennt, während der deutsche Strompreis zuletzt einen Mehrjahreshöchststand erreichte, verdeutlicht laut Beobachtern, wie eng Energie- und Geldpolitik derzeit zusammenhängen.",
            ask: [{ label: "Mehr zu den deutschen Energiepreisen", ref: "s:15" }] }
        ]}
      ],
      reaction: "Mehr zum US-Arbeitsmarktbericht und zur Fed in Meldung 4, zu den deutschen Energiepreisen in Meldung 15.",
      terms: ["leitzins", "basispunkt"],
      followups: ["e:ecb-hike", "e:central-banks-why"],
      sources: [
        { title: "AOL/Reuters Factbox: Key quotes from ECB nominees", url: "https://www.aol.com/articles/factbox-key-quotes-ecb-nominees-132411000.html" },
        { title: "piqmarkets: ECB nominees flag energy-driven inflation as top challenge", url: "https://piqmarkets.com/story/ecb-nominees-flag-energy-driven-inflation-as-top-challenge" },
        { title: "cash-online.de: EZB-Zinsentscheid im Dezember – welche Termine für den DAX zählen", url: "https://www.cash-online.de/a/ezb-zinsentscheid-im-dezember-welche-termine-fuer-den-dax-zaehlen-732338/" }
      ]
    },
    /* 6 DEUTSCHLAND: SACHSEN-ANHALT/CDU-KURSWECHSEL/UMFRAGEN */
    {
      id: "deutschland-sachsen-anhalt-cdu-kurswechsel-wahl-12-06", cats: ["germany"], when: "CDU-Landesvorstandsbeschluss 5.12.2026 · MP-Wahl 8.12.2026 · Umfragen Stand 1.–5.12.2026",
      headline: "CDU in Sachsen-Anhalt öffnet sich für eigenen Kandidaten, Gegenkandidatin Grimm-Benne stößt auf Widerstand",
      sec30: "Vor der Ministerpräsidentenwahl am Dienstag, 8.12., hat der CDU-Landesvorstand in Sachsen-Anhalt am Samstag seinen bisherigen Kurs geändert: Die CDU könnte nun doch mit einem eigenen Kandidaten antreten. Die von SPD und Grünen vorgeschlagene Gegenkandidatin, SPD-Arbeitsministerin Petra Grimm-Benne, lehnen mehrere CDU-Abgeordnete ab. Die Linksfraktion schickt mit Eva von Angern eine eigene Kandidatin ins Rennen, das BSW will sich im entscheidenden dritten Wahlgang enthalten. Aktuelle Umfragen sehen die AfD bundesweit weiterhin bei rund 26 bis 28 %.",
      blocks: [
        { h: "Was hat der CDU-Landesvorstand am Samstag beschlossen?", items: [
          { tag: "fakt", text: "Der CDU-Landesvorstand entschied am Samstagabend, 5.12., dass die CDU wegen „veränderter Wahlmodalitäten“ (sinngemäß) doch mit einem eigenen Kandidaten antreten könnte; über die Person soll die Fraktion entscheiden.",
            ask: [{ label: "Warum sind Landtagswahlen bundespolitisch wichtig?", ref: "e:landtagswahl-why" }] }
        ]},
        { h: "Was ändert sich damit konkret?", items: [
          { tag: "fakt", text: "Bislang hatte die CDU-Fraktion geplant, im ersten und zweiten Wahlgang den Plenarsaal zu verlassen, um auszuschließen, dass AfD-Kandidat Ulrich Siegmund mit CDU-Stimmen gewählt wird. Im ersten und zweiten Wahlgang ist weiterhin eine absolute Mehrheit von 42 der 83 Sitze nötig; im dritten Wahlgang reicht eine einfache Mehrheit, dieser könnte bis zum 15.12. nötig werden." }
        ]},
        { h: "Wer unterstützt welche Position und womit?", items: [
          { tag: "position", text: "CDU-Vize Tim Teßmann erklärte, Grimm-Benne sei „als Ministerpräsidentin nicht vorstellbar“ (sinngemäß); CDU-Abgeordneter Ulrich Thomas sagte, sie sei „für uns, glaube ich, nicht wählbar“ (sinngemäß). CDU-Fraktionschef Sven Schulze erklärte, die Fraktion sei in die Nominierung nicht eingebunden gewesen und gebe bislang keine Wahlempfehlung." },
          { tag: "position", text: "BSW-Vize-Fraktionschefin Claudia Wittig erklärte, man wolle „Ulrich Siegmund nicht wählen“, der Amtsinhaber sei aber „klar abgewählt“ (sinngemäß); BSW-Chef Thomas Schulze sucht nach eigenen Angaben weiter einen überparteilichen Kandidaten." }
        ]},
        { h: "Was zeigen aktuelle Umfragen zur Bundestagswahl?", items: [
          { tag: "fakt", text: "INSA/Bild (5.12.) sieht die AfD bei 28 %, die Union bei 20 %, SPD bei 15 %, Grüne bei 15 %, Linke bei 10 %, FDP bei 4 %, BSW bei 3 %. ARD-DeutschlandTrend/Infratest dimap (3.12.) sieht die AfD bei 27 %, die Union bei 20 %, Grüne bei 16 %, Linke bei 11 %, SPD bei 13 %, FDP bei 3 %. Forsa/RTL-ntv (1.12.) sieht die AfD bei 26 %, die Union bei 21 %, Grüne bei 16 %, SPD bei 13 %, Linke bei 11 %.",
            ask: [{ label: "Was bedeutet „keine Mehrheit“?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die CDU ihren ursprünglichen Plan, den Plenarsaal zu verlassen, kurz vor der Wahl revidiert, während die von SPD und Grünen vorgeschlagene Gegenkandidatin auf Widerstand in Teilen der eigenen CDU-Fraktion stößt, zeigt laut Beobachtern, wie offen die Ausgangslage für die Wahl am 8.12. weiterhin ist." }
        ]}
      ],
      reaction: "Mehr zum Rentenkompromiss, Haushalt 2027 und der EEG-Reform in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:landtagswahl-why", "e:coalition-majority"],
      sources: [
        { title: "Berliner Zeitung: CDU in Sachsen-Anhalt macht Weg frei für eigenen Kandidaten bei Ministerpräsidentenwahl", url: "https://www.berliner-zeitung.de/article/cdu-in-sachsen-anhalt-macht-weg-fuer-eigenen-kandidaten-bei-ministerpraesidentenwahl-frei-10672081" },
        { title: "ZDFheute: CDU Sachsen-Anhalt – Grimm-Benne als AfD-Gegenkandidatin", url: "https://www.zdfheute.de/politik/deutschland/cdu-sachsen-anhalt-grimm-benne-afd-gegenkandidatin-100.html" },
        { title: "Tagesspiegel: SPD schickt Grimm-Benne ins Rennen – mehrere CDU-Abgeordnete lehnen neue Siegmund-Gegenkandidatin ab", url: "https://www.tagesspiegel.de/politik/spd-schickt-grimm-benne-ins-rennenmehrere-cdu-abgeordnete-lehnen-neue-siegmund-gegenkandidatin-in-sachsen-anhalt-ab-16363757.html" },
        { title: "Berliner Zeitung: Sachsen-Anhalt – BSW, Ministerpräsident, AfD, Ulrich Siegmund", url: "https://www.berliner-zeitung.de/article/sachsen-anhalt-bsw-ministerpraesident-afd-ulrich-siegmund-10649635" }
      ]
    },
    /* 7 DEUTSCHLAND: RENTE/HAUSHALT/EEG */
    {
      id: "deutschland-rente-haushalt-eeg-kritik-12-06", cats: ["germany"], when: "Rentenkompromiss-Kabinett laut Berichten 16.12.2026 · Bundesrechnungshof-Kritik Stand Anfang Dez. · EEG-Reform erneut infrage gestellt 3.–4.12.2026",
      headline: "Junge Union bremst Zeitplan beim Rentenkompromiss, Bundesrechnungshof kritisiert Haushalt 2027, Uneinigkeit bei EEG-Reform hält an",
      sec30: "Der für den Rentenkompromiss zwischen Union und SPD geplante Kabinettsbeschluss soll laut Berichten nun am 16.12. erfolgen, nachdem die Junge Union den Zeitplan von Kanzler Merz ausgebremst hat. Der Bundesrechnungshof kritisierte den bereits am 27.11. beschlossenen Haushalt 2027 und wirft Finanzminister Klingbeil einen Buchungstrick bei einer Rücklagenentnahme vor. Die am 1.12. verkündete Einigung auf eine EEG-Reform wurde von Wirtschaftsministerin Katherina Reiche Anfang Dezember erneut infrage gestellt.",
      blocks: [
        { h: "Was ändert sich beim Zeitplan für den Rentenkompromiss?", items: [
          { tag: "unbestaetigt", text: "Der Kabinettstermin wurde laut Berichten auf den 16.12. konkretisiert, nachdem zuvor auch der 9.12. im Gespräch war; angesichts einer laut Berichten nicht gesicherten Unionsmehrheit bleibt der Termin unsicher.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Wer unterstützt den Rentenkompromiss und womit, wer kritisiert ihn und womit?", items: [
          { tag: "position", text: "Junge-Union-Chef Johannes Winkel bezeichnete den Kompromiss sinngemäß als „einen Witz“. DGB-Chefin Yasmin Fahimi nannte ihn eine „nicht überzeugende Reform“ und sinngemäß eine „Rentenkürzung für alle“. IG-Metall-Chefin Christiane Benner lehnt die geplanten Abschläge ab, bezeichnete den Erhalt der abschlagsfreien Rente aber als „Mini-Lichtblick“ (sinngemäß). BDA-Hauptgeschäftsführer Steffen Kampeter sprach von „organisierter Reformverschleppung“ (sinngemäß); das IW Köln (Ruth Maria Schüler) erklärte, der Vorschlag gehe „an der demografischen Realität vorbei“ (sinngemäß)." }
        ]},
        { h: "Was kritisiert der Bundesrechnungshof am Haushalt 2027?", items: [
          { tag: "fakt", text: "Der Kernhaushalt 2027 umfasst laut Berichten rund 556 bis 561 Mrd. Euro, die Nettokreditaufnahme rund 123 Mrd. Euro, die Gesamtneuverschuldung einschließlich Sondervermögen rund 210 Mrd. Euro.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }] },
          { tag: "position", text: "Der Bundesrechnungshof erklärte, eine durchgreifende Konsolidierung der Bundesfinanzen finde nicht statt, und wirft Finanzminister Klingbeil sinngemäß einen Buchungstrick bei einer Rücklagenentnahme vor. Die Grünen (Andreas Audretsch/Katharina Schäfer) sprachen von einer „Bretterbude ohne Fundament“ (sinngemäß), die Linke (Dietmar Bartsch) sinngemäß von „nach uns die Sintflut“." }
        ]},
        { h: "Wie steht es um die EEG-Reform?", items: [
          { tag: "unbestaetigt", text: "Die am 1.12. verkündete Einigung auf eine EEG-Reform wurde von Wirtschaftsministerin Katherina Reiche am 3./4.12. erneut infrage gestellt; ihr Ministerium nennt mögliche Mehrkosten von rund 20 Mrd. Euro. DGB-Vorstandsmitglied Stefan Körzell warf Reiche sinngemäß vor, den Wirtschaftsstandort zu „sabotieren“. Vorgesehen sind laut Berichten eine für fünf weitere Jahre feste Solar-Einspeisevergütung, eine Anhebung der Biomasse-Ausschreibung auf 7,5 Gigawatt und eine „Südquote“ für Windkraft; der Bundestag soll in der kommenden Woche entscheiden, der Bundesrat am 18.12.",
            ask: [{ label: "Mehr zu den deutschen Energiepreisen", ref: "s:15" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Rentenkompromiss, Haushaltskritik und EEG-Reform zeitgleich diskutiert werden, zeigt laut Beobachtern, wie viele fiskal- und energiepolitische Fragen die Koalition derzeit parallel bearbeitet.",
            ask: [{ label: "Mehr zur Ministerpräsidentenwahl in Sachsen-Anhalt", ref: "s:6" }] }
        ]}
      ],
      reaction: "Mehr zur Ministerpräsidentenwahl in Sachsen-Anhalt in Meldung 6, zu den deutschen Energiepreisen in Meldung 15.",
      terms: ["schuldenbremse", "koalition"],
      followups: ["e:rente-basics", "e:haushalt-basics", "e:debt-brake"],
      sources: [
        { title: "t-online: Rentenkompromiss – Junge Union bremst Zeitplan", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101563694" },
        { title: "t-online: Bundesrechnungshof kritisiert Haushalt 2027", url: "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101420390" },
        { title: "WirtschaftsWoche: Bundeshaushalt 2027 steht – Neuverschuldung steigt auf 210 Milliarden Euro", url: "https://www.wiwo.de/politik/deutschland/bundeshaushalt-2027-steht-neuverschuldung-steigt-auf-210-milliarden-euro/100269598.html" },
        { title: "t-online: EEG-Reform – Reiche stellt Einigung erneut infrage", url: "https://www.t-online.de/nachrichten/deutschland/id_101561178" },
        { title: "DGB: Pressemitteilung zum Rentenkompromiss", url: "https://www.dgb.de/presse/pressemitteilungen/agenturzitat" }
      ]
    },
    /* 8 INTERNATIONAL: UKRAINE/WITKOFF-KUSHNER/G20 */
    {
      id: "international-ukraine-grossangriff-witkoff-kushner-g20-12-06", cats: ["world", "geo"], when: "Großangriff auf Kyjiw Nacht 4./5.12.2026 · erweitertes Koordinationstreffen Washington 5.12.2026 · G20 Miami 14./15.12.2026",
      headline: "Russland greift Kyjiw mit mehr als 140 Flugkörpern an, USA und Europäer sprechen von voller Abstimmung für Friedensgespräche",
      sec30: "Russland griff in der Nacht zum 5.12. Kyjiw laut Präsident Selenskyj mit 123 Angriffsdrohnen und 25 Marschflugkörpern an; mindestens zwei Menschen starben, 17 wurden verletzt. Am selben Tag trafen sich in Washington die US-Sondergesandten Jared Kushner und Steve Witkoff mit Sicherheitsberatern aus Frankreich, Deutschland, Italien, Polen und Großbritannien sowie ukrainischen Vertretern; in einer gemeinsamen Erklärung bezeichneten sich die Teilnehmer als vollständig abgestimmt und bereit für Friedensgespräche mit Russland. Ein G20-Gipfel in Miami am 14./15.12. soll laut Berichten vor allem Wachstum, Energie und Handel behandeln.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Russland griff in der Nacht zum 5.12. Kyjiw laut Präsident Wolodymyr Selenskyj mit 123 Angriffsdrohnen und 25 Marschflugkörpern an; mindestens zwei Menschen starben, 17 wurden verletzt, eine Drohne schlug nahe dem Gebäude der Hilfsorganisation FRIDA in der Nähe der deutschen Botschaft ein. Der ukrainische Generalstab meldete am 3.12. 119 Gefechte binnen 24 Stunden in den Räumen Pokrowsk/Kostjantyniwka und Kupjansk." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Der Angriff erfolgte, während die US-Sondergesandten Jared Kushner und Steve Witkoff am 5.12. in Washington mit Sicherheitsberatern aus Frankreich, Deutschland, Italien, Polen und Großbritannien, ukrainischen Verhandlern sowie EU- und Nato-Vertretern über Friedenskonzepte berieten. In einer gemeinsamen Erklärung hieß es sinngemäß, man sei „vollständig abgestimmt und bereit für Friedensgespräche mit Russland, um den Krieg zu beenden“. Kushner erklärte, man habe die jüngsten Kontakte mit Russland besprochen und sich auf nächste Schritte zu Sicherheitsgarantien und einem Wiederaufbauplan verständigt (sinngemäß); Russland wurde aufgefordert, einem Verhandlungstermin zuzustimmen.",
            ask: [{ label: "Mehr zur Eskalation am Golf", ref: "s:9" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine (Präsident Selenskyj), die USA (Sondergesandte Kushner und Witkoff, General Alexus Grynkewich vom US-Europakommando) sowie Sicherheitsberater aus Frankreich, Deutschland, Italien, Polen und Großbritannien." },
          { tag: "position", text: "Selenskyj forderte in einem am 6.12. veröffentlichten Newsmax-Interview, Trump solle seinen Kurs gegenüber Putin ändern, und kritisierte dessen versöhnlichen Ton, den er sinngemäß mit dem Jalta-Abkommen von 1945 verglich; Russland verliere monatlich 50.000 bis 60.000 Soldaten, ein weicher Ton funktioniere nicht (sinngemäß)." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Russland führt seit der Vollinvasion am 24.2.2022 Krieg gegen die Ukraine. Das Institute for the Study of War bewertete die russischen Geländegewinne im November als operativ nicht bedeutsam, bei gleichzeitig laut dieser Quelle höchster monatlicher Verlustrate des Krieges auf russischer Seite." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Der G20-Gipfel in Miami am 14./15.12. findet im Trump National Doral statt – die erste US-Ausrichtung seit 2008; die Agenda konzentriert sich laut Berichten auf Wachstum, Energie, Handel und Technologie-Deregulierung. Südafrika wurde von den Ministertreffen ausgeschlossen und nicht zum Gipfel eingeladen. Das Thema eines möglichen Ukraine-Friedensabschlusses steht nicht explizit auf der offiziellen Agenda. Eine direkte Markt- oder Preisreaktion auf den jüngsten Angriff lässt sich aus den vorliegenden Quellen nicht belegen." }
        ]}
      ],
      reaction: "Mehr zur Eskalation zwischen der saudisch geführten Koalition und den Huthi-Rebellen sowie zum Ölpreis in Meldung 9.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Tagesspiegel: Liveblog – Mehrere Explosionswellen, Tote und Verletzte bei neuen russischen Angriffen auf Kyjiw", url: "https://www.tagesspiegel.de/internationales/liveblog/mehrere-explosionswellen-tote-und-verletzte-bei-neuen-russischen-angriffen-auf-kyjiw-16206302.html" },
        { title: "Ukrinform: War update – 119 clashes over past day, Pokrovsk, Kostiantynivka sectors hottest", url: "https://www.ukrinform.net/rubric-ato/4191597-war-update-119-clashes-over-past-day-pokrovsk-kostiantynivka-sectors-hottest.html" },
        { title: "Pravda: Joint position – fully aligned and prepared for peace talks", url: "https://pravda.com.ua/eng/news/2026/12/05/8066144" },
        { title: "Kyiv Post: Zelensky urges Trump to change course on Putin", url: "https://www.kyivpost.com/post/92187" },
        { title: "Global Affairs: G20 leaders are headed to Miami – what to expect from the 2026 summit", url: "https://globalaffairs.org/commentary/analysis/g20-leaders-are-headed-miami-what-expect-2026-summit" }
      ]
    },
    /* 9 GEOPOLITIK: HORMUZ/HUTHI-SAUDI-ESKALATION */
    {
      id: "geopolitik-hormuz-huthi-saudi-eskalation-oelpreis-12-06", cats: ["geo", "world"], when: "IRGC-Tankermeldung 5.12.2026 · CENTCOM-Mienendrohne 3.12.2026 · Huthi-Koalition-Angriffe 5./6.12.2026",
      headline: "Saudisch geführte Koalition und Huthi-Rebellen tauschen übers Wochenende weitere Angriffe aus, Iran meldet neue Tanker-Zwischenfälle in der Straße von Hormus",
      sec30: "Nach dem Treffer im Zentrum Riads am 3.12. eskalierte die Lage am Golf übers Wochenende weiter: Die saudisch geführte Koalition flog laut Huthi-Angaben binnen 24 Stunden 91 Luft- und Raketenangriffe auf mehrere jemenitische Provinzen, bei denen nach Huthi-Angaben mindestens acht Menschen starben. Die Koalition bezeichnete ihr Vorgehen als militärische Antwort auf die Huthi-Angriffe. Parallel meldete Irans Revolutionsgarde am 5.12. fünf weitere brennende Öltanker in der Straße von Hormus; das US-Zentralkommando bestätigte dagegen nur die Zerstörung einer weiteren iranischen Seemine vom 3.12. und wies eine frühere iranische Darstellung als unwahr zurück. Brent-Rohöl gab dennoch nach, auf rund 91,6 bis 92,1 Dollar.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "unbestaetigt", text: "Irans Revolutionsgarde meldete am 5.12., dass fünf Öltanker im östlichen Teil der Straße von Hormus in Brand geraten seien, nachdem sie angeblich bei Schiff-zu-Schiff-Transfers „nicht autorisierte“ Routen genutzt und ihre Ortungssysteme abgeschaltet hätten; eine unabhängige Bestätigung durch eine Seeschifffahrtsbehörde liegt nicht vor." },
          { tag: "fakt", text: "Huthi-Sprecher Yahya Saree meldete am 6.12., die saudisch geführte Koalition habe binnen 24 Stunden 91 Luft- und Raketenangriffe auf Sanaa und zehn weitere Provinzen geflogen; laut Huthi-Fernsehsender al-Masirah starben dabei mindestens acht Menschen (darunter vier Kinder, zwei Frauen) in Saada, zehn weitere wurden verletzt." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Straße von Hormus ist die wichtigste Öltransportroute der Welt; rund ein Fünftel der weltweiten Ölexporte läuft laut mehreren Quellen durch sie.",
            ask: [{ label: "Warum kann ein Konflikt den Ölpreis erhöhen?", ref: "e:why-oil-up-geo" }] },
          { tag: "position", text: "Die saudisch geführte Koalition bezeichnete ihr Vorgehen als „entscheidende militärische Antwort“ (sinngemäß) und erklärte, zwei Abschussrampen für Ballistik-Raketen in Sanaa und Dhamar sowie ein Treibstofflager in Sanaa getroffen zu haben; die Huthis drohten im Gegenzug mit Angriffen auf einen Hochhausturm in Riad und die Zentrale des Ölkonzerns Aramco (sinngemäß)." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Irans Revolutionsgarde, die Huthi-Rebellen, die von Saudi-Arabien geführte Militärkoalition sowie das US-Zentralkommando (CENTCOM). CENTCOM meldete am 3.12. die Zerstörung einer zweiten iranischen minenlegenden Seedrohne binnen einer Woche (nach einer ersten am 29.11.) und erklärte, die Hauptschifffahrtsrouten seien minenfrei; die USA hätten mehr als 4.000 Handelsschiffe eskortiert und 163 Schiffe zur Umkehr bewegt. Eine frühere iranische Darstellung eines Tankervorfalls vom 1.12. wies CENTCOM als unwahr zurück." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Die Huthi-Rebellen sind seit 2015 in einen von Saudi-Arabien unterstützten Bürgerkrieg im Jemen verwickelt. Seit dem 28.2.2026 befinden sich die USA und Israel in einem offenen militärischen Konflikt mit Iran.",
            ask: [{ label: "Was ist die Straße von Hormus?", ref: "e:hormuz" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent-Rohöl schloss am Freitag bei rund 91,6 bis 92,1 Dollar (-1,41 % ggü. Donnerstag), ein Wochenverlust von rund 5 % trotz der anhaltenden Zwischenfälle; Sorgen um die globale Öl-Nachfrage überwogen laut Berichten weiterhin die Risikoprämie aus der Golf-Region.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zu Gold/Bitcoin/EUR-USD in Meldung 3, zum Ukraine-Krieg und den Witkoff/Kushner-Gesprächen in Meldung 8.",
      terms: ["brent"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "chain:oil-to-markets"],
      sources: [
        { title: "Al Jazeera: Five oil tankers catch fire in Strait of Hormuz, IRGC navy says", url: "https://www.aljazeera.com/news/2026/12/5/five-oil-tankers-catch-fire-in-strait-of-hormuz-irgc-navy-says" },
        { title: "CENTCOM: CENTCOM forces destroy 2nd IRGC mine-laying sea drone", url: "https://www.centcom.mil/MEDIA/PUBLIC-RELEASES/Article/4669009/centcom-forces-destroy-2nd-irgc-mine-laying-sea-drone/" },
        { title: "Al Jazeera: Red Sea port targeted by Houthis as fighting continues with Saudi coalition", url: "https://www.aljazeera.com/news/2026/12/5/red-sea-port-targeted-by-houthis-as-fighting-continues-with-saudi-coalition" },
        { title: "CGTN: Saudi-led coalition, Houthis exchange strikes amid rising tensions", url: "https://news.cgtn.com/news/2026-12-06/Saudi-led-coalition-Houthis-exchange-strikes-amid-rising-tensions-1SEatNY4Dvy/p.html" },
        { title: "tradingeconomics.com: Brent Crude Oil", url: "https://tradingeconomics.com/commodity/brent-crude-oil" }
      ]
    },
    /* 10 DEFENCE: RHEINMETALL/HENSOLDT/RENK/TKMS */
    {
      id: "defence-rheinmetall-hensoldt-renk-tkms-bundeswehrauftrag-12-06", cats: ["defence"], when: "Schlussstände Fr 4.12.2026 · TKMS-Jahresbericht erwartet Mo 7.12.2026",
      headline: "Rheinmetall stärkster DAX-Wert nach neuem Bundeswehr-Auftrag, Hensoldt, RENK und TKMS legen ebenfalls zu",
      sec30: "Rheinmetall war am Freitag mit einem Plus von 4,55 % auf 800,20 Euro stärkster DAX-Wert, gestützt von einem neuen Bundeswehr-Auftrag für 30-mm-Übungsmunition; die Wochenbilanz blieb mit +1,2 % aber verhalten. Hensoldt stieg um 2,2 % auf 91,94 Euro (Wochenplus +10,5 %), RENK um 2,49 % auf 37,43 Euro (Wochenplus +6,9 %, aber weiterhin rund -30 % seit Jahresbeginn). TKMS legte auf 85,30 Euro zu (Wochenplus +9,08 %, stärkster MDAX-Wert der Woche) vor dem für Montag, 7.12., erwarteten Jahresbericht.",
      blocks: [
        { h: "Wie entwickelten sich Rheinmetall, Hensoldt, RENK und TKMS am Freitag und in der Woche?", items: [
          { tag: "fakt", text: "Rheinmetall: 800,20 Euro (+4,55 %, Wochenplus +1,2 %). Hensoldt: 91,94 Euro (+2,2 %, Wochenplus +10,5 %, laut Berichten rund +25 bis 28 % seit Jahresbeginn). RENK: 37,43 Euro (+2,49 %, Wochenplus +6,9 %, aber weiterhin rund -30 % seit Jahresbeginn). TKMS: 85,30 Euro (Wochenplus +9,08 %, stärkster MDAX-Wert der Woche, rund +28 bis 29 % seit Jahresbeginn).",
            ask: [{ label: "Warum reagieren Rüstungsaktien auf solche Nachrichten?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Was steckt hinter dem Kurssprung bei Rheinmetall?", items: [
          { tag: "fakt", text: "Als Treiber nennen Berichte einen neuen Bundeswehr-Auftrag für 30-mm-Übungsmunition im zweistelligen Millionen-Euro-Bereich; eine genauere Summe wurde in den vorliegenden Quellen nicht genannt." }
        ]},
        { h: "Was erwartet TKMS beim Jahresbericht am Montag?", items: [
          { tag: "fakt", text: "Der Jahresbericht (Geschäftsjahr 2025/26) ist für Montag, 7.12., 9:30 Uhr angesetzt. Das Unternehmen hatte seine Guidance bereits auf ein Umsatzwachstum von 10 bis 12 % und eine EBIT-Marge von bis zu 6,5 % angehoben; der Analystenkonsens erwartet einen Umsatz von 2,32 Mrd. Euro (+6,8 %) und ein EBIT von 149,8 Mio. Euro (+14,5 %), optimistischere Schätzungen gehen von bis zu 2,52 Mrd. Euro Umsatz aus. Der Auftragsbestand liegt laut Berichten bei einem Rekordwert von rund 30 Mrd. Euro." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Rheinmetall von einem relativ kleinen Einzelauftrag deutlich profitierte, während RENK trotz einer starken Wochenentwicklung seit Jahresbeginn weiterhin rund ein Drittel seines Werts verloren hat, zeigt laut Beobachtern, wie unterschiedlich Anleger einzelne Rüstungstitel aktuell bewerten. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur SAFE-Finanzierung und zu Pistorius' Beschaffungsprogrammen in Meldung 11.",
      terms: ["closing"],
      followups: ["e:defence-stocks", "e:defence-order"],
      sources: [
        { title: "finanznachrichten.de: Rheinmetall-Aktie +4% – Ist der Boden jetzt gefunden?", url: "https://www.finanznachrichten.de/nachrichten-2026-12/70308817-rheinmetall-aktie-4-ist-der-boden-jetzt-gefunden-486.htm" },
        { title: "aktiencheck.de: Rheinmetall-Aktienanalyse der Woche KW49 – Hensoldt, RENK, Boxer/Arminius", url: "https://aktiencheck.de/artikel/rheinmetall-aktienanalyse-der-woche-kw49-hensoldt-renk-boxer-arminius-kursziele" },
        { title: "aktiencheck.de: TKMS-Aktie – MDAX-Gewinner der Woche KW49 2026", url: "https://aktiencheck.de/artikel/tkms-aktie-mdax-gewinner-der-woche-kw49-2026" },
        { title: "finanzen.net: Tagesvorschau – Termine am 7. Dezember 2026", url: "https://www.finanzen.net/nachricht/aktien/tagesvorschau-termine-am-7-dezember-2026-16103194" }
      ]
    },
    /* 11 DEFENCE: SAFE/PISTORIUS/BOXER-ARMINIUS */
    {
      id: "defence-safe-pistorius-boxer-arminius-12-06", cats: ["defence"], when: "SAFE-Zusatzanträge Stand Anfang Dez. 2026 · Pistorius-Ankündigung 4.12.2026 · Boxer/Arminius-Termin umstritten",
      headline: "Neun EU-Länder beantragen weitere SAFE-Mittel, Pistorius kündigt IRIS-T-Lieferungen und Weltraumschutz-Paket an",
      sec30: "Neun EU-Staaten, darunter Zypern, Tschechien, Griechenland und Ungarn, haben zusätzliche 12,1 Mrd. Euro aus dem EU-Verteidigungskreditprogramm SAFE beantragt – mehr, als von den rund 9 Mrd. Euro noch unbeanspruchten Mitteln überhaupt zur Verfügung steht. Verteidigungsminister Boris Pistorius kündigte am 4.12. zusätzliche IRIS-T-SLM-Lenkflugkörper für die Ukraine sowie ein 6,7-Mrd.-Euro-Beschaffungspaket für Weltraum- und Satellitenschutz an. Beim milliardenschweren Boxer-Großauftrag „Arminius“ widersprechen sich Berichte zum Zeitplan.",
      blocks: [
        { h: "Wie steht es um die SAFE-Finanzierung?", items: [
          { tag: "fakt", text: "Neun EU-Länder beantragten zusätzliche 12,1 Mrd. Euro aus dem SAFE-Programm; das würde die Ausschöpfung auf rund 141 von 150 Mrd. Euro (94 %) treiben, während vor diesen neuen Anträgen rund 9 Mrd. Euro unbeansprucht waren.",
            ask: [{ label: "Was bedeutet das NATO-5-%-Ziel?", ref: "e:nato-target" }] }
        ]},
        { h: "Was kündigte Pistorius am 4.12. an?", items: [
          { tag: "fakt", text: "Pistorius kündigte zusätzliche IRIS-T-SLM-Lenkflugkörper für die Ukraine sowie ein 6,7 Mrd. Euro umfassendes Beschaffungspaket für Weltraum- und Satellitenschutz an; der Bundestag soll sich damit im Dezember befassen." }
        ]},
        { h: "Wie ist der Stand beim Boxer-Großauftrag Arminius?", items: [
          { tag: "unbestaetigt", text: "Berichte widersprechen sich zum Zeitplan: Ältere Meldungen von Anfang November nennen eine Verzögerung auf Februar 2027 wegen eines Preisstreits zwischen Rheinmetall und dem Bundesverteidigungsministerium; neuere Berichte vom 3.12. nennen dagegen eine für den 9.12. geplante Bundestagsabstimmung über das Arminius-Paket (rund 12,4 Mrd. Euro für Fahrzeuge plus 2 Mrd. Euro Service, mit Optionen bis zu 26 Mrd. Euro). Eine Information, die diesen Widerspruch auflöst, lag zum Redaktionsschluss nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass mehrere EU-Länder mehr SAFE-Mittel beantragen, als überhaupt noch zur Verfügung stehen, während beim deutschen Boxer-Großauftrag weiterhin Unklarheit über den Zeitplan besteht, deutet laut Beobachtern auf eine angespannte Finanzierungslage trotz insgesamt hoher Verteidigungsausgaben hin." }
        ]}
      ],
      reaction: "Mehr zu Rheinmetall, Hensoldt, RENK und TKMS in Meldung 10.",
      terms: [],
      followups: ["e:nato-target", "e:defence-order"],
      sources: [
        { title: "Euronews: Nine countries want another slice of the EU's €150bn defence loan programme", url: "https://www.euronews.com/2026/12/02/nine-countries-want-another-slice-of-the-eus-150bn-defence-loan-programme" },
        { title: "euperspectives.eu: 'Total success' – Most SAFE defence loans taken, but €9bn left without home", url: "https://euperspectives.eu/2026/12/safe-defence-loans-nine-countries-e9bn-unclaimed-funds/" },
        { title: "bundeswehr.de: IRIS-T-SLM-Lenkflugkörper für die Ukraine", url: "https://www.bundeswehr.de/de/meldungen/iris-t-slm-lenkflugkoerper-ukraine-6179972" },
        { title: "aktiencheck.de: Rheinmetall-Aktie – Boxer-Bundestag am 9. Dezember", url: "https://aktiencheck.de/artikel/rheinmetall-aktie-boxer-bundestag-9-dezember-prognose-2026-12-03" },
        { title: "wetterauer-zeitung.de: Rüstungsprojekte stocken – 14 Milliarden für Bundeswehr ungenutzt", url: "https://www.wetterauer-zeitung.de/politik/ruestungsprojekte-stocken-14-milliarden-fuer-bundeswehr-ungenutzt-zr-94608693.html" }
      ]
    },
    /* 12 DEALS: CAPITAL POWER/F5-ZENITY/MATHOLDING-NETAFIM/HERSHEY-BUILT */
    {
      id: "deals-capital-power-f5-zenity-matholding-hershey-12-06", cats: ["deals"], when: "Capital Power/Apollo-CPPIB 3.12.2026 · F5/Zenity 3./4.12.2026 · MatHolding/Netafim 4.12.2026 · Hershey/BUILT Brands 3.12.2026",
      headline: "Apollo und CPP Investments übernehmen Capital Power für rund 21 Milliarden kanadische Dollar Unternehmenswert, weitere Übernahmen bei F5, MatHolding und Hershey",
      sec30: "Apollo Funds und der kanadische Pensionsfonds CPP Investments übernehmen den Stromerzeuger Capital Power in einer All-Cash-Transaktion mit einem Unternehmenswert von rund 21 Mrd. kanadischen Dollar (rund 14 Mrd. kanadische Dollar Eigenkapitalwert) – als Treiber nennen Berichte den steigenden Strombedarf durch KI-Rechenzentren. Zudem kündigte F5 die Übernahme des israelischen KI-Sicherheitsstartups Zenity für rund 700 Mio. Dollar an, das spanische Unternehmen MatHolding kauft 70 % von Netafim von Orbia für 1,2 Mrd. Dollar, und Hershey übernimmt den Proteinriegel-Hersteller BUILT Brands für 2,8 Mrd. Dollar plus bis zu 400 Mio. Dollar mögliche Zusatzzahlungen.",
      blocks: [
        { h: "Was wurde bei Capital Power/Apollo-CPPIB angekündigt?", items: [
          { tag: "fakt", text: "Apollo Funds und CPP Investments gaben am 3.12. eine All-Cash-Übernahme des kanadischen Stromerzeugers Capital Power (Edmonton) bekannt: Eigenkapitalwert rund 14 Mrd. kanadische Dollar, Unternehmenswert (Enterprise Value) rund 21 Mrd. kanadische Dollar. Die Prämie liegt bei 23 % auf den Schlusskurs vom 2.12. bzw. 33 % auf den 30-Tage-Durchschnittskurs. CPP Investments investiert rund 5 Mrd. US-Dollar und hält damit rund 35 % an der Transaktion, weitere Co-Investoren sind OMERS und Temasek. Capital Power betreibt 34 Anlagen mit rund 12 Gigawatt Erzeugungskapazität; als Treiber nennen Berichte den steigenden Strombedarf durch KI-Rechenzentren.",
            ask: [{ label: "Was ist der Enterprise Value?", ref: "t:enterprise-value" }] },
          { tag: "unbestaetigt", text: "Angaben zu beteiligten Banken und einem genauen Closing-Zeitplan wurden in den vorliegenden Quellen nicht genannt." }
        ]},
        { h: "Was wurde bei den weiteren Deals bekannt?", items: [
          { tag: "fakt", text: "F5 kündigte die Übernahme des israelischen KI-Sicherheitsstartups Zenity für rund 700 Mio. Dollar an (3./4.12.). Das spanische Unternehmen MatHolding kauft 70 % des Bewässerungstechnik-Anbieters Netafim von Orbia für 1,2 Mrd. Dollar (4.12.), wobei sich Tikehau Capital an der Transaktion beteiligt. Hershey kündigte am 3.12. die Übernahme des Proteinriegel-Herstellers BUILT Brands für 2,8 Mrd. Dollar in bar an, mit bis zu 400 Mio. Dollar möglicher Zusatzzahlung; das Closing wird für das erste Quartal 2027 erwartet.",
            ask: [{ label: "Was ist EBITDA?", ref: "t:ebitda" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass gleich mehrere Übernahmen in unterschiedlichen Branchen – Energie, KI-Sicherheit, Agrartechnik und Konsumgüter – binnen weniger Tage angekündigt wurden, zeigt laut Beobachtern, dass Finanzinvestoren und strategische Käufer trotz hoher Zinsen weiterhin aktiv nach Zukäufen suchen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Mehr zu Private Equity und Private Credit", ref: "s:13" }] }
        ]}
      ],
      reaction: "Mehr zu Private Equity und Private Credit in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:ma-steps", "e:ev-ebitda", "e:deal-risks"],
      deal: { value: "≈21 Mrd. C$ Enterprise Value / ≈14 Mrd. C$ Eigenkapital (Capital Power) · 700 Mio. $ (F5/Zenity) · 1,2 Mrd. $ (MatHolding/Netafim) · 2,8 Mrd. $ plus bis 400 Mio. $ (Hershey/BUILT Brands)", buyer: "Apollo Funds/CPP Investments · F5 · MatHolding · Hershey", target: "Capital Power · Zenity · Netafim (70 %, von Orbia) · BUILT Brands", sector: "Energieerzeugung · KI-Sicherheit · Agrartechnik/Bewässerung · Konsumgüter/Lebensmittel", type: "Übernahme (All-Cash, angekündigt)" },
      sources: [
        { title: "GlobeNewswire: Capital Power Announces Agreement to be Acquired by Apollo Funds and CPP Investments", url: "https://www.globenewswire.com/news-release/2026/12/03/3414664/0/en/capital-power-announces-agreement-to-be-acquired-by-apollo-funds-and-cpp-investments-in-14-billion-all-cash-transaction.html" },
        { title: "BNN Bloomberg: CPP Investments and Apollo Funds Sign Deal to Buy Capital Power", url: "https://www.bnnbloomberg.ca/business/company-news/2026/12/03/cpp-investments-and-apollo-funds-sign-deal-to-buy-capital-power/" },
        { title: "SiliconANGLE: F5 to Acquire AI Agent Security Specialist Zenity for $700M", url: "https://siliconangle.com/2026/12/04/f5-to-acquire-ai-agent-security-specialist-zenity-for-700m/" },
        { title: "Investing.com: MatHolding to Buy 70% of Netafim from Orbia for $1.2B", url: "https://www.investing.com/news/company-news/matholding-to-buy-70-of-netafim-from-orbia-for-12b-93CH-5067792" },
        { title: "CNBC: Hershey to buy protein-bar maker Built for $2.8 billion", url: "https://www.cnbc.com/2026/12/03/hershey-to-buy-protein-bar-maker-built-for-2point8-billion.html" }
      ]
    },
    /* 13 PRIVATE EQUITY/CREDIT: GTCR/T.ROWE/BLACKSTONE BCRED/SOFR */
    {
      id: "privatequity-credit-gtcr-trowe-blackstone-bcred-sofr-12-06", cats: ["pe", "credit"], when: "Fonds-Closings 1.–3.12.2026 · SOFR-Stand 1.–3.12.2026 · Blackstone-BCRED-Meldung Stand Anfang Dez. · KBRA-Bericht 3.12.2026",
      headline: "GTCR und T. Rowe Price schließen neue Fonds, Blackstones Privatkredit-Fonds BCRED verzeichnet sinkende Mittelabflüsse",
      sec30: "Die Private-Equity-Gesellschaft GTCR schloss ihren 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar, T. Rowe Price seinen ersten Late-Stage-Venture-Fonds bei 880 Mio. Dollar und die Schweizer Gesellschaft Cubera einen Dachfonds bei 335 Mio. Euro. Bei Blackstones milliardenschwerem Privatkredit-Fonds BCRED sank die Rückgabequote laut Berichten zum zweiten Mal in Folge auf rund 9 % (2,0 Mrd. Dollar). Der SOFR-Referenzzins lag zuletzt bei rund 3,93 %, und laut einem UBS-Bericht will ein Drittel der befragten sehr vermögenden Kunden ihr Private-Credit-Engagement reduzieren.",
      blocks: [
        { h: "Welche Fonds wurden zuletzt geschlossen?", items: [
          { tag: "fakt", text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds (Fund XV) bei 15,7 Mrd. Dollar, deutlich über dem Zielvolumen von 13,5 Mrd. Dollar. T. Rowe Price schloss seinen ersten dedizierten Late-Stage-Fonds, „Private Opportunities Fund“, bei rund 880 Mio. Dollar (3.12.). Die Schweizer Gesellschaft Cubera schloss ihren Dachfonds „International PE 26“ bei 335 Mio. Euro (3.12.).",
            ask: [{ label: "Wie verdient Private Equity Geld?", ref: "e:pe-money" }] }
        ]},
        { h: "Wie entwickelte sich der SOFR-Referenzzins?", items: [
          { tag: "unbestaetigt", text: "Der SOFR-Tagessatz lag laut einer Sekundärquelle am 3.12. bei rund 3,93 %, nach rund 4,02 % am 1.12.; separate Werte für das Wochenende wurden nicht veröffentlicht.",
            ask: [{ label: "Was ist SOFR?", ref: "t:sofr" }] }
        ]},
        { h: "Was zeigt der aktuelle Private-Credit-Markt?", items: [
          { tag: "fakt", text: "Bei Blackstones Privatkredit-Fonds BCRED (74,5 Mrd. Dollar Fondsvolumen) sank die Rückgabequote laut Berichten zum zweiten Mal in Folge auf rund 9 % (2,0 Mrd. Dollar). Der KBRA BDC Compendium (3.12.) zeigte einen vorsichtigen Ausblick für 2027; Goldman Sachs BDC wurde darin mit „Negativ“ eingestuft. Laut einem UBS-Bericht will rund ein Drittel der befragten sehr vermögenden Kunden ihr Private-Credit-Engagement reduzieren. Der Proskauer Private Credit Default Index hatte für das dritte Quartal 2026 zuletzt eine Ausfallrate von 2,41 % gezeigt; aktuellere Daten liegen noch nicht vor.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass institutionelle Anleger weiterhin neue Milliarden in klassische Buyout- und Venture-Fonds stecken, während sich bei einem der größten Privatkredit-Fonds die Mittelabflüsse verlangsamen und zugleich ein Teil der sehr vermögenden Privatanleger laut UBS-Bericht Private Credit reduzieren will, deutet laut Beobachtern auf ein uneinheitliches Bild bei privaten Kapitalmärkten hin.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den M&A-Deals in Meldung 12, zum US-Arbeitsmarktbericht und der Fed in Meldung 4.",
      widget: "sofr",
      terms: ["sofr", "credit-spread", "default-rate", "bdc", "direct-lending", "private-equity"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:pe-money", "chain:rates-to-credit"],
      sources: [
        { title: "PR Newswire: GTCR Announces $15.7 Billion Fund XV", url: "https://www.prnewswire.com/news-releases/gtcr-announces-15-7-billion-fund-xv-302952170.html" },
        { title: "TechCrunch: T. Rowe Price Raises $880M for Late-Stage Startups", url: "https://techcrunch.com/2026/12/03/t-rowe-price-raises-880m-for-late-stage-startups/" },
        { title: "Business Standard: Blackstone's $75bn Private Credit Fund Sees Redemptions Dip, New Sales Lag", url: "https://business-standard.com/amp/world-news/blackstone-s-75-bn-private-credit-fund-sees-redemptions-dip-new-sales-lag-126120600082_1.html" },
        { title: "Bloomberg: Billionaire UBS Clients Are Planning to Cut Private Credit Bets", url: "https://www.bloomberg.com/news/articles/2026-12-03/billionaire-ubs-clients-are-planning-to-cut-private-credit-bets" },
        { title: "sofrrate.com: SOFR – aktueller Stand", url: "https://www.sofrrate.com/" }
      ]
    },
    /* 14 TECHNOLOGIE: OPENAI-UMSATZZIELE/NVIDIA-SELLOFF */
    {
      id: "tech-openai-umsatzziele-nvidia-selloff-12-06", cats: ["tech"], when: "WSJ-Bericht 4.12.2026 · Marktreaktion Fr 4.12.2026",
      headline: "Bericht über angeblich verfehlte OpenAI-Umsatzziele löst globalen Ausverkauf bei KI-Aktien aus, Nvidia verzögert Quartalsbericht",
      sec30: "Laut einem Bericht des Wall Street Journal verfehlt OpenAI seine internen Umsatzziele für das laufende Quartal um rund 20 Prozent; der auf das Jahr hochgerechnete Umsatz lag Ende November bei rund 50 Mrd. Dollar. Der Bericht löste am Freitag einen globalen Ausverkauf bei Technologie- und KI-Werten aus: Die Nasdaq Composite fiel um 2,37 %, Nvidia um 7,93 % – zusätzlich belastet durch eine von der US-Börsenaufsicht SEC gewährte Fristverlängerung für den Quartalsbericht wegen Schwächen in der internen Kontrolle. OpenAI-Chef Sam Altman und Finanzchefin Sarah Friar wiesen den Bericht zurück.",
      blocks: [
        { h: "Was wurde über OpenAIs Umsatzziele berichtet?", items: [
          { tag: "fakt", text: "Laut einem WSJ-Bericht vom 4.12. verfehlte OpenAI sein internes Umsatzziel für das laufende Quartal um rund 20 %; der auf das Jahr hochgerechnete Umsatz lag Ende November bei rund 50 Mrd. Dollar. Als Grund nennen Berichte unter anderem eine schwache Aufnahme des Modells GPT-6.2. Das Zielvolumen der laufenden Finanzierungsrunde sei laut Berichten von 30 auf 20 Mrd. Dollar reduziert worden.",
            ask: [{ label: "Mehr zur Marktreaktion bei den US-Indizes", ref: "s:2" }] }
        ]},
        { h: "Wie reagierten Altman und Friar?", items: [
          { tag: "position", text: "OpenAI-Chef Sam Altman und Finanzchefin Sarah Friar bezeichneten den Bericht in einer gemeinsamen Stellungnahme gegenüber Reuters sinngemäß als „lächerlich“ und erklärten, man sei „vollständig abgestimmt“ bei maximalen Investitionen in Rechenleistung. Friar verwies zudem auf eine – nur auf einen Tag hochgerechnete – Werbeumsatzrate von 3 Mrd. Dollar aus dem Cyber-Monday-Geschäft." }
        ]},
        { h: "Wie reagierten die Märkte am Freitag?", items: [
          { tag: "fakt", text: "Die Nasdaq Composite fiel um 2,37 % auf 24.186,78 Punkte, der S&P 500 um 1,47 %, der Dow um 0,77 %; der IT-Sektor im S&P 500 verlor laut Berichten knapp 4 %. Nvidia fiel um 7,93 % auf 138,63 Dollar, Microsoft um 3,66 % auf rund 450 Dollar; CoreWeave verlor 12,2 %, Nebius 11,5 %, Oracle 9,5 %. International gaben Nasdaq-100-Futures rund 2,2 % nach, Südkoreas Kospi rund 5 % und Japans Nikkei rund 2,7 % – SoftBank drehte dabei von zuvor rund +15 % auf -7 %.",
            ask: [{ label: "Wie schlossen DAX und Euro Stoxx 50?", ref: "n:dax" }] }
        ]},
        { h: "Warum musste Nvidia zusätzlich den Quartalsbericht verzögern?", items: [
          { tag: "fakt", text: "Nvidia erhielt von der SEC eine Fristverlängerung (Formular NT 10-Q) wegen „Schwächen“ in der internen Kontrolle im Zusammenhang mit der laufenden Prüfung nach der Senatsaussage von CEO Jensen Huang; der Quartalsbericht ist nun bis zum 9.12. fällig. Der Senatsausschuss erwägt weiterhin Vorladungen für Nvidia-Vorstandsmitglieder." },
          { tag: "position", text: "Trump äußerte sich gegenüber der New York Times uneinheitlich zu Huang und sagte sinngemäß, er könne „sehr leicht seine Meinung ändern“, verteidigte ihn aber am Freitag öffentlich mit den sinngemäßen Worten, es sei „sicher nichts Kriminelles“." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass ein einzelner Bericht über interne Umsatzziele eines nicht börsennotierten Unternehmens wie OpenAI einen derart breiten globalen Ausverkauf bei börsennotierten KI- und Technologiewerten auslösen konnte, zeigt laut Beobachtern, wie stark die Bewertungen vieler Technologiewerte inzwischen von der Erwartung hoher KI-Umsätze abhängen. Die fünf größten Hyperscaler planen laut S&P Global Market Intelligence von 2026 bis 2030 zusammen rund 5,8 Billionen Dollar an KI-Infrastruktur-Investitionen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion bei DAX/Euro Stoxx 50 in Meldung 1, bei den US-Indizes in Meldung 2, bei Gold/Bitcoin in Meldung 3.",
      terms: ["hyperscaler"],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "CNBC: OpenAI revenue target, WSJ report", url: "https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html" },
        { title: "Yahoo Finance (CA): OpenAI is falling behind internal revenue target", url: "https://ca.finance.yahoo.com/news/openai-falling-behind-internal-revenue-041201719.html" },
        { title: "Axios: OpenAI CFO Sarah Friar", url: "https://www.axios.com/2026/12/04/openai-cfo-sarah-friar" },
        { title: "Kiplinger: Nasdaq Drops 586 Points as OpenAI Sinks Tech Stocks", url: "https://www.kiplinger.com/investing/stocks/nasdaq-drops-586-points-as-openai-sinks-tech-stocks-stock-market-today" },
        { title: "StockAnalysis: Nvidia Delays 10-Q Citing Material Weaknesses", url: "https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/" }
      ]
    },
    /* 15 ENERGIE: STROMPREIS-NACHWIRKUNG/GASSPEICHER/UNIPER/ULTRANET */
    {
      id: "energie-dunkelflaute-nachwirkung-gasspeicher-uniper-ultranet-12-06", cats: ["energy"], when: "Strompreis-Stand Sa./So. 5./6.12.2026 · Gasspeicher-Stand BNetzA 4.12.2026 · Uniper-Bieterrunde Stand Anfang Dez. · Ultranet-Start 4.12.2026",
      headline: "Deutscher Strompreis entspannt sich nach Rekordtag leicht, Gasspeicher auf niedrigstem Stand seit 2011, Stromautobahn Ultranet in Betrieb",
      sec30: "Nach dem Rekordtag vom 3.12. (Spitzenwert 994,19 Euro pro Megawattstunde) entspannte sich der deutsche Börsenstrompreis übers Wochenende: Der Tagesdurchschnitt lag am Samstag bei 272,44 Euro, am Sonntag bei rund 259 Euro pro Megawattstunde – Wind und Sonne deckten dabei zeitweise nur rund 4 bis 8 % des Bedarfs. Die deutschen Gasspeicher fielen laut Bundesnetzagentur auf 50,4 % (4.12.), den niedrigsten Stand für dieses Kalenderdatum seit 2011. Im Uniper-Verkaufsprozess bleiben Brookfield/CPPIB, Equinor und Centrica im Rennen; am 4.12. ging zudem die Stromautobahn Ultranet offiziell in Betrieb.",
      blocks: [
        { h: "Wie entwickelte sich der Strompreis übers Wochenende?", items: [
          { tag: "fakt", text: "Nach dem Rekordtag vom 3.12. mit einem Spitzenwert von 994,19 Euro pro Megawattstunde lag der Tagesdurchschnitt am Samstag, 5.12., bei 272,44 Euro (teuerste Viertelstunde 17:30 bis 17:45 Uhr: 347,95 Euro), am Sonntag, 6.12., bei rund 259 Euro pro Megawattstunde; Wind und Sonne deckten laut Berichten zeitweise nur rund 4 bis 8 % des Bedarfs.",
            ask: [{ label: "Was bedeuten hohe Energiepreise für Deutschland?", ref: "e:energy-germany" }] }
        ]},
        { h: "Wie steht es um TTF-Gaspreis und Gasspeicher?", items: [
          { tag: "unbestaetigt", text: "Angaben zum TTF-Gaspreis schwanken je nach Quelle; eine Quelle nennt rund 85,4 Euro pro Megawattstunde (3.12.).",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] },
          { tag: "fakt", text: "Die deutschen Gasspeicher fielen laut Bundesnetzagentur auf 50,4 % (124,5 Terawattstunden) am 4.12. – 16 Prozentpunkte unter dem Vorjahreswert und der niedrigste Stand für dieses Kalenderdatum seit 2011." },
          { tag: "position", text: "Die Bundesnetzagentur bewertete das Risiko einer Versorgungskrise trotz des niedrigen Füllstands zuletzt als gering (sinngemäß)." }
        ]},
        { h: "Was gibt es Neues beim Uniper-Verkauf?", items: [
          { tag: "fakt", text: "Nach dem Ausschluss von RWE und der EP Group (Křetínský) bleiben das Konsortium Brookfield/CPP Investments, Equinor und Centrica im Bieterverfahren um den Bundesanteil an Uniper; die Gebote implizieren laut Berichten eine Bewertung von über 16 Mrd. Euro. Ein zuvor geplanter Börsengang im Volumen von rund 12 Mrd. Euro wurde laut Berichten auf April 2027 verschoben, um den Bietern mehr Zeit zu geben; verbindliche Angebote für 75 % werden bis Februar 2027 erwartet, der Bund will 25 % behalten." }
        ]},
        { h: "Was ging mit Ultranet in Betrieb?", items: [
          { tag: "fakt", text: "Die Stromautobahn Ultranet von Amprion und TransnetBW – eine 340 Kilometer lange Gleichstromtrasse zwischen Meerbusch-Osterath (NRW) und Philippsburg (Baden-Württemberg) mit bis zu 2 Gigawatt Kapazität und Kosten von rund 2,4 Mrd. Euro – wurde am 4.12. in Meerbusch symbolisch in Betrieb genommen; der reguläre Betrieb soll laut Berichten erst im Sommer 2027 beginnen." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sich der Strompreis nach dem Rekordtag zwar deutlich abschwächte, aber weiterhin über dem langjährigen Durchschnitt liegt, während die Gasspeicher gleichzeitig einen Mehrjahrestiefstand erreichten, verstärkt laut Beobachtern den Eindruck mehrerer gleichzeitig wirkender Belastungsfaktoren für die deutschen Energiekosten vor dem Winter.",
            ask: [{ label: "Mehr zur Eskalation am Golf und dem Ölpreis", ref: "s:9" }] }
        ]}
      ],
      reaction: "Mehr zur EEG-Reform in Meldung 7, zur Eskalation am Golf und dem Ölpreis in Meldung 9.",
      terms: ["ttf"],
      followups: ["e:gas-ttf", "e:energy-germany", "chain:oil-to-markets"],
      sources: [
        { title: "EIKE: Dramatische Dunkelflaute – der teuerste Stromtag des Jahres", url: "https://eike-klima-energie.eu/2026/12/05/dramatische-dunkelflaute-der-teuerste-stromtag-des-jahres/" },
        { title: "junge Welt: Dunkelflaute", url: "https://www.jungewelt.de/artikel/534608.dunkelflaute.html" },
        { title: "netz-trends.de: Gasspeicher-Stand Dezember 2026", url: "https://www.netz-trends.de/gasspeicher-stand-dezember-2026/" },
        { title: "WirtschaftsWoche: Uniper-Verkauf – mehrere Bieter ziehen in nächste Runde", url: "https://www.wiwo.de/unternehmen/energie/uniper-verkauf-mehrere-bieter-ziehen-in-naechste-runde/100269873.html" },
        { title: "ARIVA.DE: Erste Nord-Süd-Stromautobahn Ultranet geht in Betrieb", url: "https://www.ariva.de/news/erste-nord-sued-stromautobahn-ultranet-geht-in-betrieb-12230203" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "DAX und Euro Stoxx 50 entwickelten sich am Freitag gegensätzlich: Der DAX stieg um 0,40 % auf 25.917,05 Punkte, der Euro Stoxx 50 fiel um 0,31 % auf 6.201,54 Punkte." },
    "why-markets-move": { tag: "einordnung", story: 14, text: "Ein Bericht über angeblich verfehlte interne Umsatzziele bei OpenAI löste am Freitag einen globalen Ausverkauf bei Technologie- und KI-Werten aus." },
    "yield-meaning": { tag: "fakt", story: 4, text: "Die US-Zehnjahresrendite fiel nach dem überraschend schwachen US-Arbeitsmarktbericht auf rund 5,01 %, die Bund-Rendite auf rund 3,22 %." },
    "gold-why": { tag: "fakt", story: 3, text: "Der Goldpreis stieg weiter auf rund 3.786 bis 3.809 Dollar, gestützt von der anhaltenden Unsicherheit rund um den Bitcoin-Kursrückgang." },
    "bitcoin-what": { tag: "unbestaetigt", story: 3, text: "Bitcoin fiel am Samstag auf rund 40.700 bis 40.800 Dollar, den niedrigsten Stand seit Januar 2024, bevor er sich am Sonntag leicht auf rund 44.000 Dollar erholte." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro fiel am Freitag zeitweise auf 1,0795 Dollar, erholte sich übers Wochenende aber wieder auf rund 1,0820 bis 1,0827 Dollar." },
    "central-banks-why": { tag: "einordnung", story: 4, text: "Die Fed gilt trotz eines überraschend schwachen US-Arbeitsmarktberichts weiterhin als nahezu sicher auf Erhöhungskurs für den 9.12., während die EZB vor dem 17.12. ähnliche Signale sendet." },
    "fed-hike": { tag: "fakt", story: 4, text: "Laut CME FedWatch blieb die Wahrscheinlichkeit einer Fed-Zinserhöhung um 25 Basispunkte am 9.12. trotz der schwachen Novemberdaten bei rund 93 bis 95 %." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Der künftige EZB-Präsident Pablo Hernández de Cos nannte die Inflation vor seiner Anhörung am 7.12. als größte Herausforderung; alle 71 von Reuters befragten Ökonomen erwarten am 17.12. eine Zinserhöhung auf 2,75 %." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundesrechnungshof kritisierte den bereits beschlossenen Haushalt 2027 und wirft Finanzminister Klingbeil einen Buchungstrick bei einer Rücklagenentnahme vor." },
    "rente-basics": { tag: "unbestaetigt", story: 7, text: "Der Kabinettsbeschluss zum Rentenkompromiss soll laut Berichten nun am 16.12. erfolgen, nachdem die Junge Union den ursprünglichen Zeitplan ausgebremst hat." },
    "landtagswahl-why": { tag: "fakt", story: 6, text: "Der CDU-Landesvorstand in Sachsen-Anhalt öffnete sich am Samstag für einen eigenen Kandidaten bei der Ministerpräsidentenwahl am 8.12.; zuvor war geplant, den Plenarsaal zu verlassen." },
    "coalition-majority": { tag: "fakt", story: 6, text: "Aktuelle Umfragen (Stand 1.–5.12.) sehen die AfD bundesweit weiterhin bei rund 26 bis 28 %, klar vor der Union." },
    "why-oil-up-geo": { tag: "fakt", story: 9, text: "Trotz der Eskalation zwischen der saudisch geführten Koalition und den Huthi-Rebellen sowie neuer Tanker-Zwischenfälle gab Brent-Rohöl zuletzt nach, auf rund 91,6 bis 92,1 Dollar." },
    "hormuz": { tag: "unbestaetigt", story: 9, text: "Irans Revolutionsgarde meldete am 5.12. fünf weitere brennende Öltanker in der Straße von Hormus; das US-Zentralkommando bestätigte dies nicht." },
    "defence-stocks": { tag: "fakt", story: 10, text: "Rheinmetall war am Freitag mit +4,55 % stärkster DAX-Wert nach einem neuen Bundeswehr-Auftrag; Hensoldt, RENK und TKMS legten ebenfalls zu." },
    "nato-target": { tag: "fakt", story: 11, text: "Neun EU-Länder beantragten zusätzliche 12,1 Mrd. Euro aus dem SAFE-Verteidigungskreditprogramm – mehr, als an ungenutzten Mitteln überhaupt noch zur Verfügung steht." },
    "ma-steps": { tag: "fakt", story: 12, text: "Apollo Funds und CPP Investments kündigten die Übernahme des kanadischen Stromerzeugers Capital Power mit einem Unternehmenswert von rund 21 Mrd. kanadischen Dollar an." },
    "pe-money": { tag: "fakt", story: 13, text: "GTCR schloss seinen 15. Flaggschiff-Buyout-Fonds bei 15,7 Mrd. Dollar." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Bei Blackstones Privatkredit-Fonds BCRED sank die Rückgabequote laut Berichten zum zweiten Mal in Folge auf rund 9 %." },
    "ai-capex": { tag: "fakt", story: 14, text: "Ein Bericht über angeblich verfehlte interne Umsatzziele bei OpenAI löste einen globalen Ausverkauf bei Technologie- und KI-Werten aus; die fünf größten Hyperscaler planen bis 2030 zusammen rund 5,8 Billionen Dollar an KI-Infrastruktur-Investitionen." },
    "gas-ttf": { tag: "unbestaetigt", story: 15, text: "Der TTF-Gaspreis lag zuletzt laut einer Quelle bei rund 85,4 Euro pro Megawattstunde; genaue Wochenend-Werte liegen nicht vor." },
    "energy-germany": { tag: "fakt", story: 15, text: "Nach dem Rekordtag vom 3.12. entspannte sich der deutsche Strompreis übers Wochenende leicht auf einen Tagesdurchschnitt von rund 259 bis 272 Euro pro Megawattstunde, während die Gasspeicher auf den niedrigsten Stand für dieses Datum seit 2011 fielen." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Technologie", type: "Fakt", story: 14,
      q: "Um wie viel Prozent soll OpenAI laut einem Bericht des Wall Street Journal vom 4.12.2026 sein internes Umsatzziel für das laufende Quartal verfehlt haben?",
      options: ["Etwa 20 %", "Etwa 50 %", "Etwa 80 %", "Etwa 5 %"],
      answer: 0,
      explain: "Laut dem WSJ-Bericht verfehlte OpenAI sein internes Umsatzziel um rund 20 %; der auf das Jahr hochgerechnete Umsatz lag Ende November bei rund 50 Mrd. Dollar."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 3,
      q: "Angenommen, Bitcoin würde sich in den kommenden Tagen weiter von seinem Wochenend-Tief erholen. Was würde das laut der Logik der Berichte vom 4.–6.12.2026 am ehesten für den Goldpreis bedeuten?",
      options: ["Einen weiteren kräftigen Anstieg, unabhängig von Bitcoin", "Eine automatische Verdopplung des Goldpreises", "Tendenziell einen etwas geringeren Zufluss durch Sichere-Hafen-Nachfrage, da ein Teil der Unsicherheit abnehmen würde", "Keinen erkennbaren Zusammenhang zwischen beiden Werten"],
      answer: 2,
      explain: "Berichte führen den jüngsten Goldanstieg unter anderem auf die Flucht in sichere Häfen wegen des Bitcoin-Rückgangs zurück; eine Erholung von Bitcoin würde diesen Treiber der Logik nach eher abschwächen."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 6,
      q: "Wie viele Stimmen sind im ersten und zweiten Wahlgang der Ministerpräsidentenwahl in Sachsen-Anhalt am 8.12.2026 nötig?",
      options: ["39", "42", "44", "83"],
      answer: 1,
      explain: "Im ersten und zweiten Wahlgang ist eine absolute Mehrheit von 42 der 83 Sitze nötig; im dritten Wahlgang reicht eine einfache Mehrheit."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 4,
      q: "Wie veränderten sich die US-Beschäftigtenzahlen (Nonfarm Payrolls) laut dem am 4.12.2026 veröffentlichten offiziellen Arbeitsmarktbericht für November?",
      options: ["Sie stiegen um rund 90.000", "Sie stiegen um rund 6.000", "Sie fielen um rund 90.000", "Sie fielen um rund 6.000"],
      answer: 3,
      explain: "Die Nonfarm Payrolls fielen überraschend um 6.000 Stellen, während Ökonomen ein Plus von rund 80.000 bis 90.000 erwartet hatten."
    },
    {
      topic: "Energie", type: "Zusammenhang", story: 15,
      q: "Angenommen, Wind- und Sonnenenergie würden in den kommenden Tagen wieder einen deutlich höheren Anteil der deutschen Stromerzeugung liefern als am Wochenende. Was würde das laut der Logik der Berichte vom 3.–6.12.2026 am ehesten für den Börsenstrompreis bedeuten?",
      options: ["Einen weiteren Anstieg auf neue Rekordwerte", "Eine automatische Erhöhung der Gasspeicher-Füllstände", "Eine weitere Entlastung gegenüber den zuletzt noch erhöhten Preisen", "Keinen Zusammenhang, da der Preis nur vom Gaspreis abhängt"],
      answer: 2,
      explain: "Der Rekordpreis vom 3.12. wird in den Berichten auf einen Einbruch der Windstromerzeugung zurückgeführt; ein höherer Anteil erneuerbarer Energien würde die Preise der Logik nach tendenziell weiter entlasten."
    }
  ]
};
