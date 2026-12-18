// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-18",
  dateLabel: "Freitag, 18. Dezember 2026",
  updatedLabel: "Recherchestand 18.12.2026",
  marketNote: "Diese Ausgabe entsteht am Freitagmorgen, 18.12.2026, vor Handelsbeginn in Europa. Indexstände sind die Schlussstände vom Donnerstag, 17.12.2026 (DAX/Xetra, S&P 500, Nasdaq Composite, Dow; US-Werte laut AP). Für den Euro Stoxx 50 liegt kein belastbarer Schlusswert vor. Brent und die US-Rendite sind Schlusswerte laut AP; Gold, Bitcoin, EUR/USD und die Bundrendite stammen aus Marktberichten vom Donnerstagabend und Freitagmorgen und sind Momentaufnahmen, die sich je nach Quelle um einige Zehntel Prozent unterscheiden.",

  top: [
    { text: "Der DAX schloss am Donnerstag 1,42 % höher bei 25.175,51 Punkten und damit wieder über seiner 200-Tage-Linie; in den USA stieg der S&P 500 um 3,2 %, der Nasdaq Composite um 4,1 %. Nvidia legte laut AP um 11,9 % zu.", ref: "s:1" },
    { text: "Die EZB hob den Einlagensatz wie erwartet von 2,50 % auf 2,75 % an. Die Bank of England ließ ihren Leitzins dagegen bei 4,00 % (5 : 4 Stimmen), obwohl Märkte eine Erhöhung erwartet hatten.", ref: "s:4" },
    { text: "Der Bundestag hat das Mietrecht geändert: Indexmieten in angespannten Lagen sollen oberhalb von 3 % pro Jahr nur noch zur Hälfte angerechnet werden. Union und SPD stimmten dafür, AfD und Grüne dagegen, die Linke enthielt sich.", ref: "s:7" },
    { text: "Micron meldete für sein erstes Geschäftsquartal einen Rekordumsatz von 63,6 Milliarden Dollar; die Aktie gab nachbörslich dennoch nach.", ref: "s:14" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.175,51 Pkt.", change: "+352,14 Pkt. / +1,42 % ggü. Mittwochsschluss (24.823,37 Pkt.)", dir: "up", asof: "Schlussstand Do 17.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch, 16.12., hatte der DAX bei 24.823,37 Punkten geschlossen (-1,27 %)." },
        { label: "200-Tage-Linie", text: "Laut aktiencheck.de liegt der Index wieder über seiner 200-Tage-Linie, die er am Mittwoch unterschritten hatte." },
        { label: "Rekord", text: "Das Rekordhoch Mitte November lag laut der Vorausgabe knapp über 27.000 Punkten." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Erholung der US-Technologiewerte, besonders bei KI-Aktien (aktiencheck.de).",
          "Die EZB-Zinserhöhung war erwartet und belastete den Markt laut Berichten nicht.",
          "Infineon und Siemens Energy gewannen am Nachmittag je rund 6 %, Deutsche Börse verlor bis zu 2,9 %."
        ]
      },
      important: [
        { area: "Märkte", text: "Den Handelstag in Frankfurt fasst Meldung 1 zusammen.", ref: "s:1" },
        { area: "Wirtschaft", text: "Die EZB-Entscheidung steht in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "Schlusswert nicht belegt", change: "Veränderung nicht belegt (Tagesverlauf: rund +1,2 %)", dir: "up", asof: "kein Schlusswert", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Intraday", text: "TheStreet nannte am Donnerstagmorgen (US-Zeit 8:35 Uhr) ein Plus von rund 1,2 % für den Index; das ist kein Schlusswert." },
        { label: "Andere Märkte", text: "Laut AP stieg der französische Leitindex am Donnerstag um 0,8 %, der FTSE in London um 0,9 % und der deutsche um 1,4 %." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Weder Punktestand noch Schlussveränderung des Euro Stoxx 50 waren in den Recherche-Ergebnissen belegt.",
          "Die großen Märkte in Europa schlossen laut AP durchweg im Plus."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "TheStreet Pro: Stock Market Today, December 17, 2026", url: "https://pro.thestreet.com/stock-market-today/2026-12-17#update-wp:40263" }
    },
    "sp500": {
      label: "S&P 500", value: "7.196,60 Pkt.", change: "+222,52 Pkt. / +3,2 % ggü. Mittwochsschluss (6.974,08 Pkt.)", dir: "up", asof: "Schlussstand Do 17.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser für den US-Aktienmarkt. Die Veränderung zeigt, ob diese Firmen zusammen höher oder niedriger bewertet wurden als zuvor.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch hatte der Index bei 6.974,08 Punkten geschlossen (+1,17 %)." },
        { label: "Rekord", text: "Laut AP liegt der S&P 500 nach dem Anstieg noch rund 8 % unter seinem Rekordhoch; es war einer der besten Tage des Jahres." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia gewann laut AP 11,9 % und trug am meisten zum Anstieg bei.",
          "Oracle +6,8 % nach starken Zahlen, Jabil +7,2 %, Micron +7,2 % vor der Zahlenvorlage.",
          "Laut AP sorgten zuvor Sorgen vor hohen Zinsen und strengerer KI-Regulierung für Verluste bei KI-Werten."
        ]
      },
      important: [
        { area: "Märkte", text: "Den US-Handelstag fasst Meldung 2 zusammen.", ref: "s:2" },
        { area: "Technologie", text: "Micron-Zahlen und Nvidia stehen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.420,18 Pkt.", change: "+971,68 Pkt. / +4,1 % ggü. Mittwochsschluss (23.448,50 Pkt.)", dir: "up", asof: "Schlussstand Do 17.12.26", story: 2,
      means: "Der Nasdaq Composite enthält sehr viele an der US-Technologiebörse gehandelte Unternehmen, darunter viele Technologie- und KI-Firmen. Er schwankt oft stärker als der S&P 500.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch hatte der Index bei 23.448,50 Punkten geschlossen (+1,48 %)." },
        { label: "Dienstag", text: "Am Dienstag, 15.12., hatte er bei 23.106,43 Punkten geschlossen (-0,87 %)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Breite Kursgewinne bei KI-nahen Werten, angeführt von Nvidia (+11,9 %, AP).",
          "Die Quelle verweist darauf, dass starke Unternehmensgewinne durch KI-Nachfrage die Kurse stützen."
        ]
      },
      important: [
        { area: "Märkte", text: "Siehe Meldung 2.", ref: "s:2" }
      ],
      whyRef: "chain:nasdaq-why",
      source: { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
    },
    "dow": {
      label: "Dow Jones", value: "48.973,79 Pkt.", change: "+1.057,37 Pkt. / +2,21 % ggü. Mittwochsschluss (47.916,42 Pkt.)", dir: "up", asof: "Schlussstand Do 17.12.26", story: 2,
      means: "Der Dow Jones umfasst 30 große US-Konzerne und ist nach Punkten gewichtet. Er ist einer der ältesten Börsenindizes der Welt.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch hatte der Dow bei 47.916,42 Punkten geschlossen (+0,43 %)." },
        { label: "Dienstag", text: "Am Dienstag hatte er bei 47.713,51 Punkten geschlossen (-1,62 %)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia ist im Dow enthalten; CNBC nannte den Konzern den größten Gewinner im Index.",
          "AP nennt zudem CarMax (+13,9 %) und Moderna (+9,6 %) als Gewinner, Lennar (-5,5 %) als Verlierer im Gesamtmarkt."
        ]
      },
      important: [
        { area: "Märkte", text: "Siehe Meldung 2.", ref: "s:2" }
      ],
      source: { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
    },
    "eurusd": {
      label: "EUR/USD", value: "rund 1,072 $", change: "etwa +0,5 % laut einer Kurstabelle (Quellen uneinheitlich)", dir: "up", asof: "Momentaufnahme Fr 18.12.26 morgens", story: 3,
      means: "EUR/USD zeigt, wie viele US-Dollar ein Euro kostet. Ein steigender Wert bedeutet: Der Euro ist im Vergleich zum Dollar teurer geworden.",
      compare: [
        { label: "Donnerstagmorgen", text: "Am Donnerstagmorgen lag der Kurs laut der Vorausgabe bei rund 1,068 Dollar." },
        { label: "Referenzkurs", text: "Die Referenzkurse der EZB ergeben laut Marketalleys etwa 1,0711; eine Kurstabelle nennt 1,0731." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Die Quellen nennen Werte zwischen 1,07 und 1,073; sie stammen von verschiedenen Tickern und Zeitpunkten.",
          "Ursachen der Bewegung nennen die Quellen nicht."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" },
        { area: "Wirtschaft", text: "Die EZB-Entscheidung steht in Meldung 4.", ref: "s:4" }
      ],
      whyRef: "e:eurusd-meaning",
      source: { title: "Marketalleys: Daily Brief 18.12.2026", url: "https://www.marketalleys.com/post/marketalleys-daily-brief-2026-12-18" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "4,99 %", change: "+0,09 Prozentpunkte ggü. 4,90 % am Mittwoch", dir: "up", asof: "Schluss Do 17.12.26", story: 3,
      means: "Die Rendite zehnjähriger US-Staatsanleihen zeigt, welchen jährlichen Zins Anleger für zehn Jahre Leihe an den US-Staat bekommen. Steigt sie, sinken die Kurse bereits ausgegebener Anleihen.",
      compare: [
        { label: "Mittwoch", text: "Am Mittwoch lag die Rendite laut AP bei 4,90 %." },
        { label: "Donnerstagmorgen", text: "Die Vorausgabe nannte für Donnerstagmorgen etwa 4,9 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Laut AP fielen die wöchentlichen Erstanträge auf Arbeitslosenhilfe; das könne den Inflationsdruck und weitere Fed-Erhöhungen 2027 wahrscheinlicher halten.",
          "Zwischenstände während des Tages lagen laut anderen Berichten bei rund 4,95 bis 4,97 %."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Zur Fed siehe Meldung 5.", ref: "s:5" },
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "rund 3,14 %", change: "Veränderung nicht belegt (Donnerstagmorgen: 3,135 % nach +3 Basispunkten)", dir: "up", asof: "Momentaufnahme Do/Fr 17./18.12.26", story: 3,
      means: "Die Bundrendite zeigt den jährlichen Zins zehnjähriger deutscher Staatsanleihen. Sie dient als Maßstab für Zinsen in Deutschland und im Euroraum.",
      compare: [
        { label: "Donnerstagmorgen früher", text: "Die Vorausgabe nannte für den Donnerstagmorgen 3,11 %." },
        { label: "Freitag", text: "Eine Datenseite nennt für den 18.12. rund 3,18 %; das ist nicht bestätigt." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Europäische Anleiherenditen stiegen laut Berichten nach der EZB-Zinserhöhung; auch britische Staatsanleihen rentierten nach der BoE-Entscheidung höher.",
          "Ein belastbarer Schlusswert lag nicht vor."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung in Meldung 4.", ref: "s:4" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "newsminimalist: European bond yields rise as ECB hikes rates and UK gilt yields climb", url: "https://www.newsminimalist.com/articles/european-bond-yields-rise-as-ecb-hikes-rates-and-uk-gilt-yields-climb-fb8303cc" }
    },
    "gold": {
      label: "Gold", value: "rund 3.693 $ je Unze", change: "rund +1 % (Quellen uneinheitlich)", dir: "up", asof: "Momentaufnahme Do/Fr 17./18.12.26", story: 3,
      means: "Gold ist ein klassischer Wertspeicher. Der Preis wird in Dollar je Feinunze angegeben (rund 31 Gramm).",
      compare: [
        { label: "Donnerstagmorgen", text: "Die Vorausgabe nannte rund 3.680 Dollar je Unze." },
        { label: "Euro", text: "In Euro wird Gold mit rund 3.441 € je Unze angegeben." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Ein Bericht nennt einen Spot-Schluss von rund 3.693 Dollar (knapp +1 %), ein anderer 3.714 Dollar (+2,7 %).",
          "Mitrade verknüpft die Erholung mit der EZB-Zinserhöhung; eine eindeutige Ursache belegt das nicht."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:gold-why",
      source: { title: "Mitrade: Gold rebounds above 3,700 as ECB hikes", url: "https://www.mitrade.com/insights/commodity-analysis/gold/gold-rebounds-above-3700-ecb-hikes" }
    },
    "brent": {
      label: "Brent", value: "89,66 $ je Barrel", change: "+4 % ggü. Mittwoch", dir: "up", asof: "Settlement Do 17.12.26", story: 3,
      means: "Brent ist die wichtigste Rohölsorte für Europa. Der Preis in Dollar je Barrel (159 Liter) beeinflusst Benzin, Transport und Inflationserwartungen.",
      compare: [
        { label: "Donnerstagmorgen", text: "Am Donnerstagmorgen lag Brent laut der Vorausgabe bei rund 88,10 Dollar." },
        { label: "Anderer Wert", text: "Eine Analyse nennt für Freitagmorgen 88,02 Dollar; Quellen unterscheiden sich im Zeitpunkt." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "AP meldet einen Anstieg um 4 % auf 89,66 Dollar; eine Ursache nennt AP nicht.",
          "Zur Lage an der Straße von Hormus siehe Meldung 9."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Die Lage um Iran und Hormus steht in Meldung 9.", ref: "s:9" },
        { area: "Energie", text: "Zur Gasversorgung siehe Meldung 15.", ref: "s:15" }
      ],
      whyRef: "chain:oil-to-markets",
      source: { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "rund 44.700 $", change: "Tageshoch rund 46.300 $, Tief rund 42.600 $", dir: "flat", asof: "Momentaufnahme Fr 18.12.26 morgens", story: 3,
      means: "Bitcoin ist die größte Kryptowährung. Der Kurs schwankt oft stark und rund um die Uhr, weil rund um die Uhr gehandelt wird.",
      compare: [
        { label: "Donnerstagmorgen", text: "Die Vorausgabe nannte rund 45.000 Dollar." },
        { label: "Spanne", text: "Laut KuCoin-Bericht erholte sich der Kurs von rund 42.600 auf ein Hoch von rund 46.300 Dollar und fiel dann zurück." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Die Quellen nennen Werte zwischen rund 44.400 und 44.900 Dollar.",
          "Eine bestätigte Ursache für die Schwankungen liegt nicht vor."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:bitcoin-what",
      source: { title: "Cryptoticker: Crypto market December 18, 2026", url: "https://cryptoticker.io/en/crypto-market-december-18-2026/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX */
    {
      id: "markets-dax-do-12-17", cats: ["markets"], when: "Schlussstand Do 17.12.2026",
      headline: "DAX schließt am Donnerstag 1,42 Prozent höher bei 25.175,51 Punkten",
      sec30: "Der DAX schloss am Donnerstag laut aktiencheck.de bei 25.175,51 Punkten (+1,42 %) und liegt wieder über seiner 200-Tage-Linie. Der MDax stieg um 0,52 % auf 29.932,34 Punkte. Als Hintergrund nennen Berichte die Erholung der US-Technologiewerte; die erwartete EZB-Zinserhöhung belastete den Markt laut Berichten nicht.",
      blocks: [
        { h: "Wie entwickelte sich der DAX?", items: [
          { tag: "fakt", text: "Der DAX ging bei 25.175,51 Punkten aus dem Handel, 352,14 Punkte über dem Mittwochsschluss (24.823,37). Der MDax schloss bei 29.932,34 Punkten (+0,52 %).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }, { label: "Euro Stoxx 50", ref: "n:eurostoxx50" }] },
          { tag: "fakt", text: "Laut aktiencheck.de schloss der Index nahe dem Tageshoch und liegt wieder über der 200-Tage-Linie. Nach AP stiegen der französische Index um 0,8 % und der britische FTSE um 0,9 %.",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }] },
          { tag: "unbestaetigt", text: "Ein Schlusswert für den Euro Stoxx 50 lag bei der Recherche nicht vor." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "position", text: "Laut aktiencheck.de war die Erholung der US-Technologiewerte der Treiber des Tages; der DAX machte den Mittwochsverlust mehr als wett. Eine alleinige Ursache nennt die Quelle nicht.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }, { label: "Wall Street", ref: "s:2" }, { label: "EZB-Entscheidung", ref: "s:4" }] }
        ]},
        { h: "Welche Werte bewegten sich besonders?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de gewannen am Nachmittag Infineon und Siemens Energy jeweils rund 6 %, Deutsche Bank 2,0 %; Siemens und Hochtief zählten ebenfalls zu den stärksten Werten. Deutsche Börse verlor bis zu 2,9 %, Bayer lag ebenfalls im Minus." }
        ]},
        { h: "Welche Daten kamen am Tag?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de lag das ifo-Geschäftsklima im Dezember bei 90,7 Punkten (November laut LBBW: 90,6). In den USA fielen die Erstanträge auf Arbeitslosenhilfe auf 181.000, der Philly-Fed-Index lag bei 2,3 Punkten, die Baubeginne sanken um 7,1 %.",
            ask: [{ label: "Konjunkturdaten", ref: "s:6" }] },
          { tag: "unbestaetigt", text: "Der ifo-Wert 90,7 stammt aus einer Quelle; eine zweite Bestätigung lag bei der Recherche nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der DAX liegt wieder über einer Marke, die Marktbeobachter häufig beachten. Heute, am Freitag, steht der große Verfallstag an; ob die Erholung anhält, ist offen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Wozu ein Verfallstag?", ref: "e:verfallstag-why" }] }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Rohstoffe und Renditen in Meldung 3, EZB in Meldung 4.",
      terms: ["rendite", "leitzins", "verfallstag"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" },
        { title: "finanzen.ch (dpa-AFX): Aktien Frankfurt Schluss – Dax weiter erholt nach EZB-Zinserhöhung", url: "https://www.finanzen.ch/nachrichten/aktien/aktien-frankfurt-schluss-dax-weiter-erholt-nach-ezb-zinserhoehung-1036846256" },
        { title: "Handelsblatt: Dax schließt über 25.000 Punkte", url: "https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-dax-schliesst-ueber-25.000-punkte-ezb-hebt-leitzins/100278491.html" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-wall-street-do-12-17", cats: ["markets"], when: "Schlussstände Do 17.12.2026",
      headline: "Wall Street: S&P 500 steigt um 3,2 Prozent, Nasdaq um 4,1 Prozent – Nvidia führt KI-Werte an",
      sec30: "Laut AP schlossen die US-Indizes am Donnerstag deutlich höher: S&P 500 +3,2 % auf 7.196,60 Punkte (zweitbester Tag des Jahres), Nasdaq Composite +4,1 % auf 24.420,18 Punkte, Dow Jones +2,21 % auf 48.973,79 Punkte. Nvidia gewann 11,9 %.",
      blocks: [
        { h: "Wie schlossen die US-Indizes?", items: [
          { tag: "fakt", text: "Laut AP: S&P 500 7.196,60 Punkte (+222,52 Punkte, +3,2 %), Nasdaq Composite 24.420,18 Punkte (+971,68 Punkte, +4,1 %), Dow Jones 48.973,79 Punkte (+1.057,37 Punkte, +2,2 %). Der S&P 500 liegt noch rund 8 % unter seinem Rekordhoch.",
            ask: [{ label: "S&P 500 erklärt", ref: "n:sp500" }, { label: "Nasdaq erklärt", ref: "n:nasdaq" }, { label: "Dow erklärt", ref: "n:dow" }] },
          { tag: "unbestaetigt", text: "Während des Handels meldeten einzelne Berichte kleinere Zwischenstände (S&P 500 zeitweise +2,2 %). Die Schlusswerte oben stimmen in mehreren Quellen überein." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Nvidia stieg laut AP um 11,9 % und trug am meisten zum Anstieg des S&P 500 bei. Oracle gewann 6,8 % nach besser als erwarteten Zahlen, Jabil 7,2 %, Micron 7,2 % vor der Zahlenvorlage.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }, { label: "Tech heute", ref: "s:14" }] },
          { tag: "position", text: "AP schreibt, KI-Werte hätten zuvor wegen Sorgen verloren, hohe Zinsen könnten den Bau von KI-Rechenzentren bremsen und nach den Wahlerfolgen der Demokraten könnte eine strengere Regulierung folgen. Zugleich prüfe der Kongress, ob Nvidia-Chips trotz Exportkontrollen nach China gelangten; Handelsminister Lutnick sagte vor dem Senatsausschuss aus.",
            ask: [{ label: "Warum Nasdaq so reagiert", ref: "chain:nasdaq-why" }, { label: "KI-Investitionen", ref: "e:ai-capex" }] }
        ]},
        { h: "Wie war der Konjunkturhintergrund?", items: [
          { tag: "fakt", text: "Laut AP begannen Bauunternehmen weniger Häuser als erwartet, das Wachstum der Industrie im Mittelatlantik-Raum verlangsamte sich, die Erstanträge auf Arbeitslosenhilfe sanken. AP verweist darauf, dass niedrige Entlassungen den Inflationsdruck und weitere Fed-Erhöhungen 2027 wahrscheinlich halten könnten.",
            ask: [{ label: "Fed erklärt", ref: "e:fed-hike" }, { label: "Konjunktur", ref: "s:6" }] }
        ]},
        { h: "Weitere Unternehmensmeldungen", items: [
          { tag: "fakt", text: "Laut AP gewannen CarMax 13,9 % und Moderna 9,6 % (Studienergebnisse zu einem Krebsimpfstoff mit Merck), Merck 2,7 %. Lennar verlor 5,5 % nach schwächerem Gewinn." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Nach zwei Tagen mit Kursgewinnen ist die Richtung offen; die Micron-Zahlen am Abend und die Bank-of-Japan-Entscheidung am Freitag gelten als nächste Impulse. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX in Meldung 1, Rohstoffe und Renditen in Meldung 3, Technologie in Meldung 14.",
      terms: ["rendite", "leitzins", "hyperscaler"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" },
        { title: "AP (Korea Times): S&P 500 nears one of year's best days as Nvidia, other AI stocks rally", url: "https://www.koreatimes.co.kr/world/20261218/sp-500-nears-one-of-years-best-days-as-nvidia-other-ai-stocks-rally" },
        { title: "AP (nvdaily): S&P 500 soars 3.2%, and the Dow jumps more than 1,000 points", url: "https://www.nvdaily.com/associated_press_national/s-p-500-leaps-3-toward-one-of-wall-street-s-best-days-of-the/article_c4bc8a8c-0379-5388-87f3-6ef700a3b596.html" }
      ]
    },
    /* 3 MÄRKTE: ÖL, GOLD, RENDITEN, BITCOIN */
    {
      id: "markets-brent-gold-renditen-do-12-17", cats: ["markets"], when: "Do 17.12.2026 (Schluss) · Fr 18.12.2026 morgens (Momentaufnahmen)",
      headline: "Brent steigt um 4 Prozent auf 89,66 Dollar – US-Rendite bei 4,99 Prozent, Gold bei rund 3.700 Dollar",
      sec30: "Brent schloss am Donnerstag laut AP 4 % höher bei 89,66 Dollar je Barrel. Die zehnjährige US-Rendite stieg von 4,90 % auf 4,99 %. Gold notiert laut Marktberichten bei rund 3.690 bis 3.714 Dollar, der Euro bei rund 1,07 Dollar, Bitcoin bei rund 44.700 Dollar; diese Werte sind Momentaufnahmen mit Abweichungen zwischen Quellen.",
      blocks: [
        { h: "Was geschah am Ölmarkt?", items: [
          { tag: "fakt", text: "Brent gewann laut AP 4 % und schloss bei 89,66 Dollar je Barrel; am Mittwochabend waren es laut Vorausgabe rund 88 Dollar.",
            ask: [{ label: "Brent und WTI", ref: "e:brent-wti" }, { label: "Preisdetails", ref: "n:brent" }, { label: "Öl und Aktien", ref: "chain:oil-to-markets" }] },
          { tag: "fakt", text: "AP nennt keine Ursache für den Anstieg. Zur Lage an der Straße von Hormus siehe Meldung 9.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }, { label: "Hormus-Meldung", ref: "s:9" }] }
        ]},
        { h: "Was geschah bei Renditen und Devisen?", items: [
          { tag: "fakt", text: "Die zehnjährige US-Rendite stieg laut AP von 4,90 % auf 4,99 %. Die zehnjährige Bundrendite lag am Donnerstagmorgen bei rund 3,135 % und nach der EZB-Entscheidung im oberen 3,1-%-Bereich.",
            ask: [{ label: "Was ist die Rendite?", ref: "e:yield-meaning" }, { label: "Bund im Detail", ref: "n:bund10" }] },
          { tag: "unbestaetigt", text: "Der Euro kostet laut Quellen zwischen 1,071 und 1,073 Dollar; die Angaben stammen von verschiedenen Tickern. Ein belastbarer Bund-Schlusswert lag nicht vor.",
            ask: [{ label: "EUR/USD erklärt", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Was geschah bei Gold und Bitcoin?", items: [
          { tag: "fakt", text: "Gold schloss laut einem Bericht nahe 3.693 Dollar je Unze (knapp +1 %); in Euro rund 3.441 € je Unze. Bitcoin lag am Freitagmorgen bei rund 44.700 Dollar, nach einem Tageshoch von rund 46.300 und einem Tief von rund 42.600 Dollar.",
            ask: [{ label: "Warum Gold?", ref: "e:gold-why" }, { label: "Was ist Bitcoin?", ref: "e:bitcoin-what" }] },
          { tag: "unbestaetigt", text: "Ein anderer Börsenbericht nennt für Gold 3.714 Dollar (+2,7 %). Die Abweichung zwischen Spot- und Future-Kursen ist in den Quellen nicht aufgelöst." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Steigende Renditen und ein höherer Ölpreis sind für Zentralbanken relevante Signale; die EZB nennt den Energiepreisschock selbst als wichtigen Faktor (Meldung 4). Dies ist keine Anlageberatung.",
            ask: [{ label: "EZB-Entscheidung", ref: "s:4" }] }
        ]}
      ],
      reaction: "Aktien in Meldung 1 und 2, EZB in Meldung 4, Hormus in Meldung 9, Gas in Meldung 15.",
      terms: ["brent", "wti", "rendite"],
      followups: ["e:brent-wti", "e:yield-meaning", "e:gold-why"],
      sources: [
        { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" },
        { title: "Mitrade: Gold rebounds above 3,700 as ECB hikes", url: "https://www.mitrade.com/insights/commodity-analysis/gold/gold-rebounds-above-3700-ecb-hikes" },
        { title: "Cryptoticker: Crypto market December 18, 2026", url: "https://cryptoticker.io/en/crypto-market-december-18-2026/" },
        { title: "Marketalleys: Daily Brief 18.12.2026", url: "https://www.marketalleys.com/post/marketalleys-daily-brief-2026-12-18" }
      ]
    },
    /* 4 WIRTSCHAFT: EZB */
    {
      id: "economy-ezb-zinserhoehung-12-17", cats: ["economy"], when: "EZB-Entscheidung Do 17.12.2026",
      headline: "EZB erhöht den Einlagensatz um 0,25 Punkte auf 2,75 Prozent – dritte Erhöhung 2026",
      sec30: "Die Europäische Zentralbank hob am Donnerstag die drei Leitzinsen um 0,25 Prozentpunkte an; der Einlagensatz liegt ab 23.12. bei 2,75 %. Es ist laut CNBC die dritte Erhöhung dieses Jahres. Die Stabsprojektion sieht eine Inflation von 3,1 % für 2027. EZB-Präsidentin Lagarde nannte den Ausblick höchst unsicher.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Die EZB erhöhte den Einlagensatz von 2,50 % auf 2,75 %; die Erhöhung gilt ab 23. Dezember. Alle drei Leitzinsen stiegen um 0,25 Punkte. Es war laut CNBC die dritte Erhöhung im Jahr 2026.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }, { label: "Warum erhöhen Zentralbanken?", ref: "e:central-banks-why" }, { label: "EZB erklärt", ref: "e:ecb-hike" }] },
          { tag: "fakt", text: "Die Entscheidung war erwartet: Zuvor rechneten alle 73 von Reuters befragten Ökonomen mit diesem Schritt; Swap-Märkte sahen laut Berichten eine Wahrscheinlichkeit von rund 99 %." }
        ]},
        { h: "Was nennt die EZB als Gründe und Prognosen?", items: [
          { tag: "position", text: "Laut CNBC schreibt die EZB, der Energiepreisschock seit März habe sich als hartnäckiger erwiesen. Die Stabsprojektionen sehen eine Inflation von 3,1 % (2027) und eine Kerninflation von 2,8 %; zum Ziel von 2 % soll sie laut CNBC erst 2029 zurückkehren.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }, { label: "Öl und Inflation", ref: "e:oil-inflation" }] },
          { tag: "position", text: "Lagarde sagte laut Berichten, die Wachstumsrisiken seien abwärts gerichtet, die Aufwärtsrisiken für die Inflation seien ausgeglichener geworden. Das Zinsniveau beschrieb sie als Grenzfall zwischen restriktiv und nicht restriktiv (sinngemäß). Wachstumsprognose: 1,1 % für 2026, danach 1,4 % jährlich (CNBC)." }
        ]},
        { h: "Wie geht es weiter?", items: [
          { tag: "fakt", text: "Die nächste Sitzung ist laut aktiencheck.de am 4. Februar 2027. Lagarde scheidet laut CNBC am 7. Februar aus; Nachfolger wird Pablo Hernández de Cos." },
          { tag: "unbestaetigt", text: "Ob dies die letzte Erhöhung des laufenden Zyklus ist, beurteilen Quellen unterschiedlich: CNBC schreibt, sie werde als letzte erwartet; andere Berichte nennen Analysten gespalten. Lagarde legte sich laut Berichten nicht fest und will von Sitzung zu Sitzung entscheiden." }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "Der DAX schloss 1,42 % höher; europäische Anleiherenditen stiegen laut Berichten nach der Entscheidung.",
            ask: [{ label: "DAX heute", ref: "s:1" }, { label: "Renditen", ref: "s:3" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Höhere Zinsen verteuern Kredite und sollen die Inflation dämpfen, können aber das Wachstum bremsen. Dass die EZB den Wachstumsausblick selbst als abwärts gerichtet beschreibt, zeigt diesen Zielkonflikt.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }] }
        ]}
      ],
      reaction: "Bank of England und Fed in Meldung 5, Märkte in Meldung 1 bis 3.",
      terms: ["leitzins", "inflation", "kerninflation", "basispunkt"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:inflation-what"],
      sources: [
        { title: "CNBC: European Central Bank follows Fed with rate hike after surprise UK hold", url: "https://www.cnbc.com/2026/12/17/boe-ecb-fed-interest-rates.html" },
        { title: "RTÉ: ECB raises interest rates under cloud of uncertainty", url: "https://www.rte.ie/news/business/2026/1217/1603160-ecb-interest-rates/" },
        { title: "U.S. News (AP): European Central Bank raises rates by a quarter point to contain inflation from Iran war", url: "https://www.usnews.com/news/business/articles/2026-12-17/european-central-bank-raises-rates-by-a-quarter-point-to-contain-inflation-from-iran-war" },
        { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" }
      ]
    },
    /* 5 WIRTSCHAFT: BOE / FED / NORGES */
    {
      id: "economy-boe-halt-fed-12-17", cats: ["economy"], when: "BoE und Norges Bank Do 17.12.2026 · Fed-Erhöhung Mi 9.12.2026",
      headline: "Bank of England lässt den Leitzins bei 4,00 Prozent – 5 : 4 Stimmen, Märkte hatten eine Erhöhung erwartet",
      sec30: "Die Bank of England beließ Bank Rate am Donnerstag bei 4,00 %, mit 5 zu 4 Stimmen; vier Mitglieder wollten auf 4,25 % erhöhen. Märkte hatten laut CNBC zu über 80 % eine Erhöhung eingepreist. Die Norges Bank hielt 4,50 % und signalisierte laut aktiencheck.de eine künftige Erhöhung. Die Fed hatte am 9.12. zum zweiten Mal in diesem Jahr erhöht.",
      blocks: [
        { h: "Was hat die Bank of England entschieden?", items: [
          { tag: "fakt", text: "Bank Rate blieb bei 4,00 %. Fünf Mitglieder stimmten für Halten, vier für eine Erhöhung um 0,25 Punkte. Die BoE hatte im November erstmals seit 2023 erhöht.",
            ask: [{ label: "Warum entscheiden Zentralbanken so?", ref: "e:central-banks-why" }, { label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] },
          { tag: "fakt", text: "Die britische Inflation lag im November laut CNBC unverändert bei 3,6 %. Die BoE erwartet nun einen Höhepunkt um 4 % Mitte 2027, zuvor waren rund 5 % prognostiziert." }
        ]},
        { h: "Was sagen die Beteiligten?", items: [
          { tag: "position", text: "Gouverneur Andrew Bailey, der für Halten stimmte, sagte laut CNBC, das aktuelle Niveau sei vorerst angemessen; weitere Straffung sei weiter möglich. Catherine Mann, die für eine Erhöhung stimmte, nannte einen weiteren Schritt um 0,25 Punkte die nächstbeste Option (sinngemäß)." }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "Laut CNBC stiegen die Renditen längerlaufender britischer Staatsanleihen leicht, das Pfund verlor 0,4 % zum Euro und gab zum Dollar leicht nach.",
            ask: [{ label: "Renditen erklärt", ref: "e:yield-meaning" }] }
        ]},
        { h: "Was ist mit Fed und Norges Bank?", items: [
          { tag: "fakt", text: "Die Fed hob am 9.12. den Leitzins um 25 Basispunkte an, ihre zweite Erhöhung in diesem Jahr; sie signalisierte laut CNBC die Möglichkeit von zwei weiteren Erhöhungen 2027. Die Norges Bank ließ den Zins bei 4,50 % und signalisierte laut aktiencheck.de eine spätere Erhöhung.",
            ask: [{ label: "Fed erklärt", ref: "e:fed-hike" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die großen Zentralbanken handeln unterschiedlich: Die EZB erhöhte, die BoE pausierte knapp. Der enge Stimmenstand zeigt, dass auch innerhalb der Gremien die Einschätzungen auseinandergehen." }
        ]}
      ],
      reaction: "EZB in Meldung 4, Konjunkturdaten in Meldung 6.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:central-banks-why", "e:fed-hike", "e:inflation-what"],
      sources: [
        { title: "CNBC: European Central Bank follows Fed with rate hike after surprise UK hold", url: "https://www.cnbc.com/2026/12/17/boe-ecb-fed-interest-rates.html" },
        { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" },
        { title: "FXStreet: Euro – limited scope for sustained gains against Sterling (OCBC)", url: "https://fxstreet.com/news/euro-limited-scope-for-sustained-gains-against-sterling-ocbc-202612180957" }
      ]
    },
    /* 6 WIRTSCHAFT: KONJUNKTURDATEN / BOJ */
    {
      id: "economy-konjunkturdaten-boj-12-18", cats: ["economy"], when: "Daten Do 17.12.2026 · Bank of Japan Fr 18.12.2026",
      headline: "Konjunkturdaten: ifo-Index bei 90,7, US-Baubeginne sinken – Bank of Japan entscheidet heute",
      sec30: "Laut aktiencheck.de lag das ifo-Geschäftsklima im Dezember bei 90,7 Punkten (November: 90,6). In den USA fielen die Baubeginne um 7,1 %, die Erstanträge auf Arbeitslosenhilfe sanken auf 181.000, der Philly-Fed-Index lag bei 2,3 Punkten. Heute entscheidet die Bank of Japan; erwartet wird eine Erhöhung auf 1,5 %.",
      blocks: [
        { h: "Was zeigten die Daten aus Deutschland?", items: [
          { tag: "fakt", text: "Das ifo-Geschäftsklima für Dezember lag laut aktiencheck.de bei 90,7 Punkten. Im November waren es laut LBBW 90,6 Punkte; die Prognose für Dezember lag bei 90,5.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }] },
          { tag: "unbestaetigt", text: "Den Dezemberwert nennt in den Recherche-Ergebnissen nur eine Quelle; eine ifo-Pressemitteilung lag nicht vor." }
        ]},
        { h: "Was zeigten die Daten aus den USA?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de fielen die Baubeginne um 7,1 %, die Erstanträge auf Arbeitslosenhilfe sanken auf 181.000, der Philly-Fed-Index lag bei schwachen 2,3 Punkten. AP berichtet, die Baubeginne seien schwächer als erwartet gewesen.",
            ask: [{ label: "Fed erklärt", ref: "e:fed-hike" }, { label: "Zinsen und Aktien", ref: "e:rates-stocks" }] },
          { tag: "position", text: "AP verweist darauf, niedrige Entlassungen könnten den Inflationsdruck und weitere Fed-Erhöhungen 2027 wahrscheinlich halten." }
        ]},
        { h: "Was entscheidet heute die Bank of Japan?", items: [
          { tag: "fakt", text: "Die Sitzung endet am Freitag, 18.12. Eine Vorschau nennt eine erwartete Erhöhung um 0,25 Punkte auf 1,5 %; alle 70 von Reuters befragten Ökonomen hätten damit gerechnet. Zuvor lag der Satz laut dieser Vorschau bei rund 1,25 %.",
            ask: [{ label: "Warum erhöhen Zentralbanken?", ref: "e:central-banks-why" }] },
          { tag: "unbestaetigt", text: "Das Ergebnis der Sitzung lag bei der Recherche nicht vor; die Angaben zum bisherigen Zinsstand stammen aus einer Vorschau und sind nicht bestätigt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Daten ergeben ein gemischtes Bild: stabile Stimmung bei deutschen Unternehmen, schwächere Bauzahlen und weiter niedrige Entlassungen in den USA. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "EZB in Meldung 4, Bank of England und Fed in Meldung 5.",
      terms: ["inflation", "leitzins"],
      followups: ["e:inflation-what", "e:central-banks-why", "e:fed-hike"],
      sources: [
        { title: "aktiencheck.de: DAX schließt am EZB-Tag 1,4 % fester", url: "https://aktiencheck.de/artikel/dax-schluss-ezb-tag-bilanz-17-dezember-2026" },
        { title: "LBBW: ifo Geschäftsklima im November 2026", url: "https://www.lbbw.de/artikel/news-und-einschaetzungen/ifo-geschaeftsklima-im-november-2026_anscqxb582_d.html" },
        { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" },
        { title: "Forex Fundamentals: Bank of Japan Rate Decision 18.12.2026", url: "https://forexfundamentals.com/economic-calendar/boj/2026-12-18" }
      ]
    },
    /* 7 DEUTSCHLAND: MIETRECHT */
    {
      id: "germany-mietrecht-bundestag-12-17", cats: ["germany"], when: "Bundestag Do 17.12.2026",
      headline: "Bundestag beschließt Änderungen im Wohn- und Geschäftsraummietrecht",
      sec30: "Der Bundestag hat am 17.12. den Regierungsentwurf zur Änderung des Mietrechts in der vom Rechtsausschuss geänderten Fassung beschlossen. CDU/CSU und SPD stimmten dafür, AfD und Grüne dagegen, die Linke enthielt sich. Geregelt werden unter anderem Indexmieten, der Möblierungszuschlag und die Schonfrist bei Zahlungsverzug. Der Bundesrat muss sich noch damit befassen.",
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
          { tag: "einordnung", text: "Die Änderungen betreffen vor allem angespannte Wohnlagen, in denen die Kappungsgrenze abgesenkt ist; für andere Gebiete gelten teilweise andere Regeln." }
        ]}
      ],
      reaction: "Weitere Bundestagsentscheidung in Meldung 8.",
      terms: ["koalition"],
      followups: ["e:coalition-majority"],
      sources: [
        { title: "Deutscher Bundestag: Bundestag stimmt für Änderungen im Mietrecht", url: "https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-mietrecht-1245302" },
        { title: "Radio Osnabrück: Bundestag stimmt für Änderungen im Mietrecht", url: "https://radioosnabrueck.de/bundestag-stimmt-fuer-aenderungen-im-mietrecht/" },
        { title: "ms-aktuell: Bundestag entscheidet heute über neue Regeln für Millionen Mieter", url: "https://ms-aktuell.de/welt/mieterschutz-bundestag-17-12-2026/" }
      ]
    },
    /* 8 DEUTSCHLAND: TKG */
    {
      id: "germany-tkg-glasfaser-12-17", cats: ["germany"], when: "Bundestag Do 17.12.2026",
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
    /* 9 GEOPOLITIK: IRAN / HORMUS */
    {
      id: "geo-iran-hormus-12-11", cats: ["geo", "world"], when: "Meldungen vom 11.12.2026 · Brent Do 17.12.2026",
      headline: "Iran kündigt zweijähriges Hormus-Verbot für Schiffe an, die israelische Häfen anlaufen – USA melden 170 umgeleitete Schiffe",
      sec30: "Iran kündigte am 11.12. laut Al Jazeera an, dass Schiffe, die ab 1.1.2027 israelische Häfen anlaufen, bis zu 24 Monate nicht durch die Straße von Hormus fahren dürfen. Die US-Zentralkommandantur CENTCOM meldete 170 umgeleitete Handelsschiffe seit der Wiederaufnahme der Blockade am 14.7. Brent schloss am Donnerstag 4 % höher bei 89,66 Dollar; eine Ursache nennt AP nicht. Aktuelle Quellen zum 17.12. fehlen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Irans „Gulf Strait Authority“ erklärte laut Al Jazeera auf X, Schiffe, die ab 1.1.2027 Häfen im „besetzten Palästina“ anlaufen, würden bis zu 24 Monate von der Straße von Hormus ausgeschlossen. Schiffe mit Israel-Bezug waren bereits ausgeschlossen.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }] },
          { tag: "fakt", text: "CENTCOM schrieb am 11.12. auf X, man setze die Blockade gegen Iran „strikt“ durch und habe 170 Handelsschiffe umgeleitet. Laut CENTCOM passierten zuletzt rund 4.500 Handelsschiffe die Meerenge unter US-Schutz." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Die Meerenge transportierte laut Al Jazeera vor dem Krieg rund ein Fünftel des weltweiten Öl- und Gashandels (EIA: rund 20 % des Verbrauchs an Erdölprodukten). Die Zahl der Durchfahrten lag in der Woche bis 6.12. bei 118, 20,8 % unter dem revidierten Vorwochenwert.",
            ask: [{ label: "Öl und Märkte", ref: "chain:oil-to-markets" }, { label: "Brent im Detail", ref: "n:brent" }] },
          { tag: "fakt", text: "Brent schloss am Donnerstag 4 % höher bei 89,66 Dollar je Barrel (AP). AP nennt keine Ursache.",
            ask: [{ label: "Warum steigt Öl bei Konflikten?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Iran, die USA und Israel. Großbritannien und europäische Staaten verurteilten laut Al Jazeera Irans Blockade der Handelsschifffahrt, beteiligen sich aber nicht an der US-Seeblockade und fordern einen Waffenstillstand. Auch Golfstaaten fordern laut Bericht eine Waffenruhe; Indien, China und andere asiatische Länder verhandeln über sicheren Durchlass." },
          { tag: "position", text: "Iran will die Meerenge laut Al Jazeera nur öffnen, wenn die USA sieben Forderungen erfüllen, darunter ein Ende der US-Blockade und der Sanktionen. Ali Vaez von der International Crisis Group sagte, die 24-Monats-Frist sei die Botschaft (sinngemäß)." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Laut Al Jazeera begannen die USA und Israel am 28.2. Angriffe auf Iran; Iran schloss die Meerenge im März, im April verhängten die USA eine Seeblockade. Ein US-iranisches Memorandum vom Juni scheiterte binnen Wochen; der Krieg ist im zehnten Monat." },
          { tag: "unbestaetigt", text: "Der Beginn der Blockade wird in Quellen unterschiedlich angegeben (13./17.4. beziehungsweise Wiederaufnahme am 14.7.)." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "position", text: "Die EZB nennt laut CNBC den seit März wirkenden Energiepreisschock als hartnäckiger als gedacht (Meldung 4). Ein direkter Zusammenhang zwischen der Hormus-Ankündigung und dem Ölpreisanstieg vom Donnerstag ist in den Quellen nicht belegt.",
            ask: [{ label: "EZB-Entscheidung", ref: "s:4" }, { label: "Öl und Inflation", ref: "e:oil-inflation" }] }
        ]}
      ],
      reaction: "Öl und Märkte in Meldung 3, EZB in Meldung 4, Gas in Meldung 15.",
      terms: ["brent"],
      followups: ["e:hormuz", "e:why-oil-up-geo", "chain:oil-to-markets"],
      sources: [
        { title: "Al Jazeera: Iran's 24-month Hormuz ban on ships visiting Israeli ports", url: "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know" },
        { title: "Shafaq News: CENTCOM – US diverted 170 ships under Iran blockade", url: "https://www.shafaq.com/en/World/CENTCOM-US-diverted-170-ships-under-Iran-blockade%20" },
        { title: "Al Jazeera: Why are attacks intensifying in the Strait of Hormuz", url: "https://www.aljazeera.com/news/2026/12/4/why-are-attacks-intensifying-in-the-strait-of-hormuz-and-whats-next" },
        { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
      ]
    },
    /* 10 INTERNATIONAL: UKRAINE */
    {
      id: "world-ukraine-feuerpausen-12", cats: ["world", "geo"], when: "Berichte der Woche bis 18.12.2026",
      headline: "Ukraine: Feuerpausen zu den Feiertagen und Austausch von 3.404 Gefangenen geplant",
      sec30: "Nach Telefonaten mit US-Präsident Trump haben Russland und die Ukraine laut Berichten kurze Feuerpausen über die Feiertage vereinbart; die genauen Termine sind in den Quellen uneinheitlich (31.12. bis 2.1. und 6. bis 8.1. laut Trump). Zudem sollen 3.404 Gefangene ausgetauscht werden. Frühere kurze Waffenruhen wurden laut Berichten häufig verletzt.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Laut Trump stimmte Putin zwei zeitlich begrenzten Waffenruhen zu: vom 31.12. bis 2.1. und über das orthodoxe Weihnachtsfest vom 6. bis 8.1. Selenskyj unterstützt den Vorschlag. Russland bestätigte die genannten Termine, erklärte aber, die Initiative sei von Putin ausgegangen." },
          { tag: "unbestaetigt", text: "Die Termine sind uneinheitlich: Das russische Verteidigungsministerium kündigte laut dpa über Telegram eine Waffenruhe am 24. und 25.12. an, die nur gelte, wenn sich die Ukraine daran halte; andere Berichte sprechen von insgesamt neun Tagen. Eine abschließende gemeinsame Vereinbarung ist nicht belegt." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Es sollen insgesamt 3.404 Gefangene ausgetauscht werden, 1.702 je Seite. Trumps Gesandter Witkoff sprach vom bisher größten Austausch des Krieges; die US-Regierung betonte laut Bericht, keine Gegenleistung erbracht zu haben. Der Austausch war bereits bei Gesprächen im November vereinbart worden." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland, die Ukraine und die USA als Vermittler (Trump, Witkoff)." },
          { tag: "position", text: "Selenskyj sagte laut Bericht in seiner Videobotschaft, die Ukraine wolle nach der Feuerpause nicht in den Krieg zurückkehren (sinngemäß). Moskau lehnt laut dpa eine längere Waffenruhe ab." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der Kreml hatte laut dpa im Dezember 2025 eine Weihnachtswaffenruhe noch abgelehnt. Seit 2022 gab es laut Berichten häufig Verstöße gegen kurze Waffenruhen, bei denen beide Seiten sich gegenseitig Verstöße vorwarfen." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "einordnung", text: "Kurze Feuerpausen ändern die wirtschaftliche Lage kaum; Energiepreise und Rüstungsaufträge hängen eher von längerfristigen Entwicklungen ab. Konkrete Marktreaktionen nennen die Quellen nicht.",
            ask: [{ label: "Rüstung", ref: "s:11" }] }
        ]}
      ],
      reaction: "Rüstung in Meldung 11, Nahost in Meldung 9.",
      terms: [],
      followups: ["e:defence-stocks", "e:defence-order"],
      sources: [
        { title: "SN.at: Weihnachtliche Feuerpause im Ukraine-Krieg vereinbart", url: "https://www.sn.at/politik/weltpolitik/weihnachtliche-feuerpause-im-ukraine-krieg-vereinbart-art-688926" },
        { title: "Epoch Times: Feuerpausen zum Jahreswechsel – Selenskyj hofft auf Schritt Richtung Frieden", url: "https://www.epochtimes.de/politik/ausland/feuerpausen-zum-jahreswechsel-selenskyj-hofft-auf-schritt-richtung-frieden-a5688217.html" },
        { title: "Tagesspiegel (dpa): Russland kündigt Waffenruhe über Weihnachten an", url: "https://www.tagesspiegel.de/internationales/dpa-im-ukraine-krieg-russland-kundigt-waffenruhe-uber-weihnachten-an-16406249.html" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-rheinmetall-artilleriemunition-12-17", cats: ["defence"], when: "Meldungen vom 17.12.2026",
      headline: "Bundeswehr bestellt bei Rheinmetall Artilleriemunition mit einem Volumen von über einer Milliarde Euro",
      sec30: "Laut Defence Network (17.12.) hat die Bundeswehr bei Rheinmetall Artilleriemunition (DM141, DM151 und MTLS DM92) abgerufen; der Wert liegt über einer Milliarde Euro, die Lieferung soll bis Ende 2029 abgeschlossen sein. Es ist ein Abruf aus einem Rahmenvertrag vom 20.6.2024. Dazu kamen Abrufe von Übungsmunition (4.12.) und Sanitätssystemen (7.12.).",
      blocks: [
        { h: "Was wurde bestellt?", items: [
          { tag: "fakt", text: "Die Bundeswehr rief Artilleriemunition bei Rheinmetall ab: DM141- und DM151-Geschosse sowie MTLS DM92-Treibladungssysteme. Der Abruf erfolgt aus einem Rahmenvertrag vom 20. Juni 2024; der Wert liegt laut Defence Network über einer Milliarde Euro.",
            ask: [{ label: "Wie läuft ein Rüstungsauftrag ab?", ref: "e:defence-order" }] },
          { tag: "fakt", text: "Die Lieferung soll bis Ende 2029 abgeschlossen sein. Die Munition soll vor allem Bestände der Bundeswehr und von Verbündeten auffüllen. Stückzahlen nennt die Quelle nicht." }
        ]},
        { h: "Was sagt Rheinmetall?", items: [
          { tag: "position", text: "Laut Bericht lastet der Auftrag die Werke Unterlüß und Aschau voll aus. Rheinmetall will die jährliche Produktion von Artilleriemunition bis 2030 auf bis zu 1,1 Millionen Geschosse steigern." }
        ]},
        { h: "Welche weiteren Abrufe gab es?", items: [
          { tag: "fakt", text: "Laut Rheinmetall rief die Bundeswehr am 4.12. 30-mm-Übungsmunition (Auftragseingang im höheren zweistelligen Millionen-Euro-Bereich, Lieferung 2026 bis 2028) und am 7.12. 16 mobile Sanitätssysteme ab (Wert im höheren dreistelligen Millionen-Euro-Bereich, Lieferung 2029 bis 2034)." },
          { tag: "unbestaetigt", text: "Zum Wert der Sanitätssysteme nennen Quellen leicht unterschiedliche Formulierungen („höherer“ beziehungsweise „oberer“ dreistelliger Millionenbetrag)." }
        ]},
        { h: "Wie reagierte die Börse?", items: [
          { tag: "fakt", text: "Rheinmetall war am Mittwoch mit einem Minus von 5,21 % auf 790,80 Euro größter Verlierer im DAX. Für Donnerstag liegen in den Quellen keine Kursangaben vor.",
            ask: [{ label: "Rüstungsaktien", ref: "e:defence-stocks" }, { label: "DAX", ref: "s:1" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Abrufe aus Rahmenverträgen zeigen, dass bereits vereinbarte Mengen konkret bestellt werden; sie sind kein neuer Rahmenvertrag. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Märkte in Meldung 1, Ukraine in Meldung 10.",
      terms: [],
      followups: ["e:defence-order", "e:defence-stocks"],
      sources: [
        { title: "Defence Network: Rheinmetall – Großauftrag für 155-mm-Artilleriemunition", url: "https://defence-network.com/rheinmetall-grossauftrag-artilleriemunition/" },
        { title: "Rheinmetall: Bundeswehr beauftragt 30-mm-Übungsmunition (4.12.2026)", url: "https://www.rheinmetall.com/Rheinmetall%20Group/Presse/News/Documents/2026/12/2026-12-04-bundeswehr-beauftragt-30-mm-uebungsmunition-bei-rheinmetall.pdf" },
        { title: "Rheinmetall: Bundeswehr beauftragt mobile Sanitätseinrichtungen (7.12.2026)", url: "https://www.rheinmetall.com/Rheinmetall%20Group/Presse/News/Documents/2026/12/2026-12-07-bundeswehr-beauftragt-mobile-sanitaetseinrichtungen-bei-rheinmetall.pdf" },
        { title: "ms-aktuell: DAX fällt vor dem EZB-Zinsentscheid deutlich unter 25.000 Punkte", url: "https://ms-aktuell.de/welt/dax-25000-punkte-16-12-2026/" }
      ]
    },
    /* 12 DEALS / PE: CAPITAL POWER */
    {
      id: "deals-capital-power-apollo-cpp-12-03", cats: ["deals", "pe"], when: "Ankündigung 3.12.2026",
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
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Private-Equity- und Infrastrukturinvestoren kaufen zunehmend Stromerzeuger, weil sie von langfristigen Erträgen ausgehen; ob die Prognose zur Stromnachfrage zutrifft, ist offen.",
            ask: [{ label: "Was ist Private Equity?", ref: "t:private-equity" }] }
        ]}
      ],
      deal: { value: "rund 14 Mrd. C$ Eigenkapital (85 C$ je Aktie in bar), rund 21 Mrd. C$ inkl. Schulden", buyer: "Apollo-Fonds und CPP Investments (mit OMERS und Temasek)", target: "Capital Power (Edmonton, Kanada)", sector: "Stromerzeugung / Energie", type: "Take-Private (Übernahme und Börsenrückzug) durch Finanzinvestoren, rein bar" },
      reaction: "Weiterer Kreditbezug in Meldung 13.",
      terms: ["take-private", "closing", "private-equity"],
      followups: ["e:take-private-why", "e:deal-risks", "e:pe-money"],
      sources: [
        { title: "Power Technology: Apollo and CPP Investments to take Capital Power private", url: "https://www.power-technology.com/news/apollo-cpp-investments-capital-power/" },
        { title: "Benefits and Pensions Monitor: CPP Investments plugs $5 billion into Capital Power's takeover", url: "https://www.benefitsandpensionsmonitor.com/news/industry-news/cpp-investments-plugs-5-billion-into-capital-powers-14-billion-takeover/394530" },
        { title: "HedgeCo: Apollo Funds and CPP Investments Agree to Take Capital Power Private", url: "https://hedgeco.net/news/12/2026/apollo-funds-and-cpp-investments-agree-to-take-capital-power-private-in-c14-billion-all-cash-deal.html" }
      ]
    },
    /* 13 PRIVATE CREDIT: CHIPFINANZIERUNG */
    {
      id: "credit-chipfinanzierung-12-17", cats: ["credit", "tech"], when: "Berichte vom 16./17.12.2026",
      headline: "Berichte: Anthropic führt Gespräche über einen Kredit von rund 17 Milliarden Dollar für Nvidia-Chips",
      sec30: "Laut Bloomberg (über mehrere Medien) führt Anthropic erste Gespräche über einen Kredit von rund 17 Mrd. Dollar zum Kauf von Nvidia-Chips; Goldman Sachs, Apollo und Blackstone sollen die Finanzierung arrangieren. Bestätigt ist nichts; Größe und Struktur könnten sich ändern.",
      blocks: [
        { h: "Was wird berichtet?", items: [
          { tag: "position", text: "Bloomberg berichtet unter Berufung auf Personen aus dem Umfeld, Anthropic verhandle über einen Kredit von rund 17 Mrd. Dollar für Nvidia-Chips; Goldman Sachs, Apollo und Blackstone arrangierten die Schulden. Größe und Struktur könnten sich laut den Quellen noch ändern.",
            ask: [{ label: "Was ist Private Credit?", ref: "e:private-credit-what" }, { label: "Was ist Direct Lending?", ref: "t:direct-lending" }] },
          { tag: "unbestaetigt", text: "Eine offizielle Bestätigung der beteiligten Unternehmen lag bei der Recherche nicht vor." }
        ]},
        { h: "Was ist über die Struktur bekannt?", items: [
          { tag: "unbestaetigt", text: "Ein Aggregator nennt, die Kredite seien durch die Chips selbst besichert und Nvidia könne bis zu 25 % des Restwerts der Chips garantieren; das stammt aus einer Quelle und ist nicht bestätigt." },
          { tag: "fakt", text: "Würde der Kredit zustande kommen, wäre es laut Berichten die erste Chipfinanzierung im Rahmen eines 500-Mrd.-Dollar-Programms, das Nvidia im August vorgestellt habe. Der Zeitplan wird unterschiedlich angegeben (neues Jahr beziehungsweise Anfang 2027)." }
        ]},
        { h: "Welche Vorgeschichte nennen die Berichte?", items: [
          { tag: "fakt", text: "Apollo und Blackstone sollen laut Wall Street Journal bereits eine Schuldenfinanzierung über 35 Mrd. Dollar für TPUs, die Google entwirft und an Anthropic vermietet, arrangiert haben; Broadcom habe rund 85 % dieser Schulden gestützt." }
        ]},
        { h: "Was nennen Berichte als Bezug zu Märkten?", items: [
          { tag: "position", text: "Ein Kommentar sieht den Kredit als Zeichen, dass KI-Ausbau zunehmend über Schulden finanziert wird; Nvidia würde laut Yahoo Finance profitieren, weil die Chips bezahlt würden. Nvidia-Aktie und KI-Werte stiegen am Donnerstag deutlich (Meldung 2); ein Zusammenhang ist nicht belegt.",
            ask: [{ label: "KI-Investitionen", ref: "e:ai-capex" }, { label: "Zinsen und Kredit", ref: "chain:rates-to-credit" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Wenn Investoren Chips mit Krediten finanzieren, hängen Rückzahlung und Kreditrisiko von der Nachfrage nach KI-Rechenleistung ab. Die genaue Konstruktion ist hier nicht bestätigt." }
        ]}
      ],
      reaction: "Technologie in Meldung 14, Märkte in Meldung 2.",
      terms: ["direct-lending", "hyperscaler"],
      followups: ["e:private-credit-what", "e:ai-capex", "chain:rates-to-credit"],
      sources: [
        { title: "The Next Web: Anthropic in talks to borrow $17B to buy Nvidia chips, Bloomberg says", url: "https://thenextweb.com/news/anthropic-17b-debt-nvidia-chips-goldman-apollo-blackstone" },
        { title: "Yahoo Finance: Anthropic is in talks to borrow $17 billion for Nvidia chips", url: "https://finance.yahoo.com/markets/stocks/articles/anthropic-talks-borrow-17-billion-204530743.html" },
        { title: "Startup Fortune: Anthropic is in talks to borrow $17 billion from Goldman, Apollo and Blackstone", url: "https://startupfortune.com/anthropic-is-in-talks-to-borrow-17-billion-from-goldman-apollo-and-blackstone-for-nvidia-chips/" }
      ]
    },
    /* 14 TECHNOLOGIE: NVIDIA / MICRON */
    {
      id: "tech-nvidia-micron-12-17", cats: ["tech"], when: "Do 17.12.2026 · Micron-Zahlen nach US-Börsenschluss",
      headline: "Micron meldet Rekordumsatz von 63,6 Milliarden Dollar – Nvidia steigt am Donnerstag um 11,9 Prozent",
      sec30: "Micron berichtete nach US-Börsenschluss für das Quartal bis 3.12. einen Rekordumsatz von 63,61 Mrd. Dollar und einen bereinigten Gewinn von 39,93 Dollar je Aktie (Analysten: 38,44 Dollar). Für das nächste Quartal peilt Micron 68 Mrd. Dollar Umsatz an. Die Aktie gab nachbörslich nach. Nvidia gewann am Donnerstag laut AP 11,9 %.",
      blocks: [
        { h: "Was meldete Micron?", items: [
          { tag: "fakt", text: "Micron meldete für das erste Geschäftsquartal 2027 (bis 3.12.2026) einen Umsatz von 63,61 Mrd. Dollar nach 54,23 Mrd. im Vorquartal und 13,64 Mrd. vor einem Jahr; das übertraf die obere Grenze der Prognose. Der Gewinn nach US-GAAP betrug 47,21 Mrd. Dollar (41,19 Dollar je Aktie), bereinigt 39,93 Dollar je Aktie.",
            ask: [{ label: "KI-Investitionen", ref: "e:ai-capex" }, { label: "Hyperscaler", ref: "t:hyperscaler" }] },
          { tag: "fakt", text: "Für das zweite Quartal peilt Micron 68 Mrd. Dollar Umsatz (±1,5 Mrd.) und eine Bruttomarge von rund 87 % an. Der Verwaltungsrat erhöhte die Aktienrückkaufermächtigung um 36 Mrd. Dollar." }
        ]},
        { h: "Wie reagierte die Aktie?", items: [
          { tag: "fakt", text: "Die Aktie hatte im regulären Handel 7,2 % gewonnen und gab nachbörslich laut Berichten um bis zu 9 % nach." },
          { tag: "position", text: "Ein Bericht nennt als möglichen Grund steigende Anlaufkosten, die Gewinnlücke bei Speicherchips mit hoher Bandbreite und das Tempo der Margenausweitung. Eine bestätigte Ursache liegt nicht vor." }
        ]},
        { h: "Was geschah bei Nvidia und KI-Werten?", items: [
          { tag: "fakt", text: "Nvidia stieg am Donnerstag laut AP um 11,9 % und trug am stärksten zum Anstieg des S&P 500 bei. Oracle legte 6,8 % zu nach stärkeren Zahlen, Jabil 7,2 %; Jabil erwartet laut AP 92 % mehr KI-Umsatz in diesem Geschäftsjahr.",
            ask: [{ label: "Warum Nasdaq so reagiert", ref: "chain:nasdaq-why" }, { label: "Wall Street", ref: "s:2" }] },
          { tag: "position", text: "Nvidia steht laut AP unter Prüfung des Kongresses, ob fortgeschrittene Chips trotz Exportkontrollen nach China gelangten; Handelsminister Lutnick sagte vor dem Bankenausschuss des Senats aus." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Speicherchips gelten als Engpass der KI-Lieferkette; Micron-Zahlen werden daher als Gradmesser für die KI-Nachfrage beobachtet. Dass die Aktie trotz Rekordzahlen nachgab, zeigt, dass Anleger auch Kosten und Margen betrachten. Dies ist keine Anlageberatung.",
            ask: [{ label: "Eigene KI-Chips", ref: "e:custom-chips" }] }
        ]}
      ],
      reaction: "US-Märkte in Meldung 2, Chipfinanzierung in Meldung 13.",
      terms: ["hyperscaler"],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "Micron: Reports Record Results for the First Quarter of Fiscal 2027", url: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx" },
        { title: "Investing.com: Micron FQ1 2027 slides – record $63.6B revenue, shares swing on costs", url: "https://in.investing.com/news/stock-market-news/micron-fq1-2027-slides-record-636b-revenue-shares-swing-on-costs-93CH-5764189" },
        { title: "AP (Anchorage Daily News): S&P 500 rallies as Nvidia and other AI stocks lead Wall Street higher again", url: "https://www.adn.com/business-economy/2026/12/17/sp-500-rallies-2-as-nvidia-and-other-ai-stocks-lead-wall-street-higher-again/" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energy-gas-speicher-12-15", cats: ["energy"], when: "TTF Mo 14.12.2026 · Speicher Stand 9./10.12.2026",
      headline: "Gaspreis TTF unter 70 Euro je Megawattstunde – deutsche Gasspeicher zu 45,6 Prozent gefüllt",
      sec30: "Der europäische Gaspreis TTF fiel laut dpa-AFX (über cash-online) am 14.12. erstmals seit Ende September unter 70 Euro je Megawattstunde (Januar-Kontrakt: 69,83 Euro). Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, dem niedrigsten Dezemberwert seit 2011; die Versorgung gilt als gewährleistet. Neuere Daten zum 17.12. lagen nicht vor.",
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
    "index-move": { tag: "fakt", story: 1, text: "Der DAX stieg am Donnerstag um 1,42 % auf 25.175,51 Punkte; in den USA legten S&P 500 um 3,2 %, Nasdaq um 4,1 % und Dow um 2,21 % zu." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Berichte nennen die Erholung von KI-Werten, angeführt von Nvidia (+11,9 %), als Treiber der Kursgewinne; die erwartete EZB-Erhöhung belastete den DAX laut Berichten nicht." },
    "rates-stocks": { tag: "einordnung", story: 2, text: "AP verweist darauf, dass Sorgen vor hohen Zinsen den KI-Rechenzentrumsbau bremsen könnten; die US-Rendite stieg am Donnerstag zugleich von 4,90 % auf 4,99 %." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die zehnjährige US-Rendite schloss am Donnerstag bei 4,99 % (Mittwoch: 4,90 %); die Bundrendite lag bei rund 3,14 % (Momentaufnahme)." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold notiert laut Marktberichten bei rund 3.693 bis 3.714 Dollar je Unze; eine bestätigte Ursache der Bewegung nennen die Quellen nicht." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro kostet am Freitagmorgen rund 1,07 Dollar (Quellen: 1,0711 bis 1,0731)." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin lag am Freitagmorgen bei rund 44.700 Dollar, nach einem Tageshoch von rund 46.300 Dollar (Momentaufnahme)." },
    "inflation-what": { tag: "fakt", story: 4, text: "Die EZB-Projektionen sehen eine Inflation von 3,1 % für 2027 und eine Kerninflation von 2,8 %; das Ziel von 2 % soll laut CNBC erst 2029 erreicht werden." },
    "central-banks-why": { tag: "fakt", story: 5, text: "Die EZB erhöhte am 17.12. auf 2,75 %, die Bank of England ließ den Satz bei 4,00 % (5 : 4 Stimmen), die Norges Bank blieb bei 4,50 %." },
    "fed-hike": { tag: "fakt", story: 5, text: "Die Fed hob am 9.12. den Leitzins um 25 Basispunkte an, ihre zweite Erhöhung 2026; sie signalisierte laut CNBC möglicherweise zwei weitere Erhöhungen 2027." },
    "ecb-hike": { tag: "fakt", story: 4, text: "Die EZB erhob den Einlagensatz von 2,50 % auf 2,75 % (gültig ab 23.12.); die nächste Sitzung ist am 4.2.2027." },
    "oil-inflation": { tag: "position", story: 4, text: "Laut CNBC nennt die EZB den seit März wirkenden Energiepreisschock als hartnäckiger als gedacht; Brent schloss am Donnerstag bei 89,66 Dollar." },
    "hormuz": { tag: "fakt", story: 9, text: "Iran kündigte ein bis zu 24-monatiges Verbot für Schiffe an, die israelische Häfen anlaufen; CENTCOM meldete 170 umgeleitete Schiffe seit Wiederaufnahme der US-Blockade am 14.7." },
    "why-oil-up-geo": { tag: "einordnung", story: 9, text: "Brent stieg am Donnerstag um 4 % auf 89,66 Dollar; AP nennt keine Ursache, ein Zusammenhang mit der Hormus-Lage ist in den Quellen nicht belegt." },
    "coalition-majority": { tag: "fakt", story: 7, text: "Das Mietrecht wurde am 17.12. mit den Stimmen von CDU/CSU und SPD beschlossen; AfD und Grüne stimmten dagegen, die Linke enthielt sich." },
    "defence-order": { tag: "fakt", story: 11, text: "Die Bundeswehr rief laut Defence Network Artilleriemunition bei Rheinmetall im Wert von über einer Milliarde Euro ab (Rahmenvertrag vom 20.6.2024, Lieferung bis Ende 2029)." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Rheinmetall verlor am Mittwoch 5,21 % auf 790,80 Euro; für Donnerstag liegen keine Kursangaben vor." },
    "take-private-why": { tag: "fakt", story: 12, text: "Apollo und CPP Investments wollen Capital Power für 85 C$ je Aktie in bar übernehmen und von der Börse nehmen; Abstimmung im Februar 2027." },
    "deal-risks": { tag: "fakt", story: 12, text: "Der Capital-Power-Deal braucht 66⅔ % der abgegebenen Aktionärsstimmen; bei behördlicher Ablehnung zahlen die Käufer 576 Mio. C$." },
    "private-credit-what": { tag: "unbestaetigt", story: 13, text: "Laut Bloomberg-Berichten verhandelt Anthropic über einen Kredit von rund 17 Mrd. Dollar, den Goldman Sachs, Apollo und Blackstone arrangieren sollen; bestätigt ist das nicht." },
    "ai-capex": { tag: "fakt", story: 14, text: "Micron meldete einen Rekordumsatz von 63,61 Mrd. Dollar und peilt 68 Mrd. für das nächste Quartal an; die Aktie gab nachbörslich nach." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Januar-Kontrakt schloss am 14.12. bei 69,83 Euro je Megawattstunde, erstmals seit Ende September unter 70 Euro." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, der niedrigste Dezemberwert seit 2011; die Versorgung gilt als gewährleistet." },
    "verfallstag-why": { tag: "fakt", story: 1, text: "Heute, am Freitag 18.12., ist der große Verfallstag; am selben Tag entscheidet die Bank of Japan (erwartet: Erhöhung auf 1,5 %)." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Bei welchem Stand schloss der DAX am Donnerstag, 17.12.2026?",
      options: ["24.823,37 Punkte", "25.175,51 Punkte", "25.141,77 Punkte", "27.000 Punkte"],
      answer: 1,
      explain: "Der DAX schloss 1,42 % höher bei 25.175,51 Punkten; 24.823,37 war der Mittwochsschluss, 25.141,77 der Dienstagsschluss."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 5,
      q: "Wie stimmte der geldpolitische Ausschuss der Bank of England über die Zinsentscheidung ab?",
      options: ["Einstimmig für eine Erhöhung", "5 : 4 für eine Senkung", "9 : 0 für Halten", "5 : 4 für Halten"],
      answer: 3,
      explain: "Fünf Mitglieder stimmten für Halten bei 4,00 %, vier für eine Erhöhung auf 4,25 %; Märkte hatten eine Erhöhung erwartet."
    },
    {
      topic: "Wirtschaft", type: "Zusammenhang", story: 4,
      q: "Angenommen, die Inflation im Euroraum bleibt deutlich über dem EZB-Ziel von 2 %. Was wird unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Die EZB senkt den Einlagensatz sofort", "Der Euro verliert zwingend an Wert", "Weitere EZB-Zinserhöhungen werden wahrscheinlicher", "Die Bundrendite fällt zwingend unter 1 %"],
      answer: 2,
      explain: "Hohe Inflation spricht eher für weitere Straffung; die EZB legte sich laut Berichten aber nicht fest und entscheidet von Sitzung zu Sitzung."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 7,
      q: "Was gilt laut dem beschlossenen Mietrecht für Indexmieten in Gebieten mit abgesenkter Kappungsgrenze?",
      options: ["Jede Erhöhung ist verboten", "Ein Anstieg über 3 % pro Jahr wird nur zur Hälfte angerechnet", "Die Miete steigt automatisch um 3 %", "Der Möblierungszuschlag entfällt komplett"],
      answer: 1,
      explain: "Ein jährlicher Anstieg über 3 % wird in diesen Gebieten nur zur Hälfte auf die Miete angerechnet; der Bundesrat muss sich noch damit befassen."
    },
    {
      topic: "Technologie", type: "Fakt", story: 14,
      q: "Welchen Umsatz meldete Micron für sein erstes Geschäftsquartal 2027?",
      options: ["13,64 Mrd. Dollar", "54,23 Mrd. Dollar", "68 Mrd. Dollar", "63,61 Mrd. Dollar"],
      answer: 3,
      explain: "Micron meldete 63,61 Mrd. Dollar; 54,23 Mrd. war das Vorquartal, 13,64 Mrd. das Vorjahr, 68 Mrd. die Prognose fürs nächste Quartal."
    }
  ]
};
