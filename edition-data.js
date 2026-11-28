// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-11-28",
  dateLabel: "Samstag, 28. November 2026",
  updatedLabel: "Recherchestand 28.11.2026",
  marketNote: "Diese Ausgabe entsteht am Samstag, 28.11.2026. Da die Börsen am Wochenende geschlossen sind, zeigen DAX, Euro Stoxx 50, S&P 500, Nasdaq Composite, Dow Jones sowie die Renditen von US-Staatsanleihen und Bundesanleihen den Schlussstand vom Freitag, 27.11.2026 – einer durch Thanksgiving verkürzten US-Handelswoche mit einer breiten Erholungsrally nach dem Ausverkauf der Vorwoche. Gold und Brent-Öl zeigen ebenfalls den Freitagsstand; beim Brent-Preis weichen die Angaben zwischen Quellen wegen starker Schwankungen infolge der Huthi-Angriffe auf saudische Ölanlagen deutlich voneinander ab und sind unten als unbestätigt gekennzeichnet. Bitcoin handelt durchgehend (24/7) und zeigt den Stand von Samstagmittag, 28.11.2026.",

  top: [
    { text: "Nach dem Ausverkauf der Vorwoche erholten sich die Weltbörsen deutlich: Der S&P 500 verbuchte mit +5,6 % seine beste Woche seit April 2025, die Nasdaq Composite legte um 6,7 % zu, der Dow Jones um 5,5 % – den größten Wochengewinn seit Oktober 2022. Auslöser war laut Berichten die überraschende Wiedereinsetzung von Nvidia-Chef Jensen Huang am 23.11., elf Tage nach seiner Absetzung; die Aktie sprang zeitweise um mehr als 31 %. Der DAX gewann 2,6 %, der Euro Stoxx 50 2,5 % hinzu – beide bleiben aber unter dem Niveau von vor zwei Wochen.", ref: "s:2" },
    { text: "Am Golf eskalierte die Lage weiter: Jemenitische, vom Iran unterstützte Huthi-Rebellen griffen am 25./26.11. nach eigenen Angaben Saudi-Arabiens größte Ölraffinerie Ras Tanura sowie die Raffinerie Jazan an. Zuvor hatten die USA eine Raketenstellung auf der iranischen Insel Qeshm angegriffen, worauf Iran mit neuen Angriffen auf den US-Stützpunkt Ali Al-Salem in Kuwait und erneut auf Bahrain reagierte. UKMTO meldete am 25.11. einen weiteren Tanker-Zwischenfall nahe Oman; der Schiffsverkehr durch die Straße von Hormus lag laut einer Analyse zuletzt bei nur rund 9 % des Vorkriegsniveaus.", ref: "s:10" },
    { text: "Beim EU-Sondergipfel in Brüssel einigten sich die Staats- und Regierungschefs nicht auf den von der EU-Kommission vorgeschlagenen zusätzlichen 45-Mrd.-Euro-Kredit für die Ukraine: Ungarn, die Slowakei und Tschechien blockierten, Bundeskanzler Merz koppelte den künftigen EU-Finanzrahmen an eine vollständige Finanzierung durch alle 27 Staaten. Die Entscheidung wurde auf den 17.12. vertagt. Präsident Selenskyj kritisierte erneut, dass Präsident Trump Wladimir Putin als „Freund” bezeichnet hatte, und warnte vor aus seiner Sicht für die Ukraine nachteiligen Kompromissen.", ref: "s:9" },
    { text: "Der Bundestag beschloss den Bundeshaushalt 2027 am Freitag, 27.11., mit 316 zu 260 Stimmen; die Gesamtausgaben liegen in der finalen Fassung bei 555,94 Mrd. Euro. Die zuvor beschlossene Stromsteuersenkung für 2027 wird über eine Umschichtung beim EEG-Konto gegenfinanziert, ihre Fortführung über 2027 hinaus bleibt an Bedingungen geknüpft. Bei der Rentenreform verschärfte sich der Koalitionsstreit nach einem SPD-Referentenentwurf; aktuelle Umfragen sehen die AfD weiterhin bei 26 bis 29 %, die Union bei 19 bis 21 %.", ref: "s:7" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.441,24 Pkt.", change: "+0,90 % ggü. Donnerstag; +2,6 % Wochenplus – teilweise Erholung nach dem Einbruch der Vorwoche", dir: "up", asof: "Schluss Fr 27.11.26 (Börsen am Wochenende geschlossen)", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Plus heißt, die 40 Firmen wurden zusammen höher bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Nach dem Einbruch der Vorwoche (-7,28 %) erholte sich der DAX um 2,6 %, bleibt damit aber rund 4,9 % unter dem Stand von vor zwei Wochen." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Rückenwind kam von der Rheinmetall-Rally nach dem Capital Markets Day (mehr in Meldung 11) und von der weltweiten Erholung von Technologie- und KI-Werten nach der Wiedereinsetzung von Nvidia-Chef Jensen Huang (mehr in Meldung 14). 34 von 40 DAX-Werten schlossen am Freitag im Plus."
        ]
      },
      important: [
        { area: "Rüstung", text: "Mehr zu Rheinmetall und RENK in Meldung 11.", ref: "s:11" },
        { area: "Technologie", text: "Mehr zu Nvidia und Anthropic in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "aktiencheck.de: DAX Wochenbilanz – 25.441 Punkte, Plus 2,6 Prozent, Rente, Zölle, EU-Gipfel und Fed", url: "https://aktiencheck.de/artikel/dax-wochenbilanz-25441-punkte-plus-26-prozent-rente-zoelle-eu-gipfel-und-fed" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.089,20 Pkt.", change: "+1,24 % ggü. Donnerstag; +2,5 % Wochenplus", dir: "up", asof: "Schluss Fr 27.11.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der Wochengewinn von 2,5 % lag nahe am DAX-Wert und glich den Einbruch der Vorwoche nur teilweise aus." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Positive Vorgaben aus Asien und den USA stützten vor allem Rohstoff-, Banken- und Technologiewerte."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur EZB und zur Lagarde-Nachfolge in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach Asien-Impulsen 1,24 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-asien-impulsen-1-24-prozent-hoeher/70562911" }
    },
    "sp500": {
      label: "S&P 500", value: "7.297,49 Pkt.", change: "+1,60 % ggü. Donnerstag (verkürzter Black-Friday-Handel); +5,6 % Wochenplus – beste Woche seit April 2025", dir: "up", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser des US-Aktienmarkts.",
      compare: [
        { label: "Vorwoche", text: "In der Vorwoche war der Index erstmals seit März 2025 in die Korrekturzone gefallen; die Erholung dieser Woche machte den Verlust nur teilweise wett." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Die Wiedereinsetzung von Nvidia-Chef Jensen Huang am 23.11. löste eine breite Rally bei KI- und Chipwerten aus (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und Anthropic in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "24.129,50 Pkt.", change: "+2,31 % ggü. Donnerstag; +6,7 % Wochenplus", dir: "up", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Die Nasdaq Composite umfasst alle an der Nasdaq gehandelten Aktien und wird stark von Technologiefirmen geprägt.",
      compare: [
        { label: "Woche", text: "Mit +6,7 % verzeichnete die Nasdaq die stärkste Erholungswoche nach dem Einbruch der Vorwoche von rund -10 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "KI- und Chipwerte führten die Rally an, nachdem Nvidia-Chef Jensen Huang am 23.11. wieder als CEO eingesetzt worden war (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Technologie", text: "Mehr zu Nvidia und Anthropic in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "Kitco: Nasdaq futures surge as investors pile back into battered AI stocks", url: "https://www.kitco.com/news/off-the-wire/2026-11-27/nasdaq-futures-surge-investors-pile-back-battered-ai-stocks" }
    },
    "dow": {
      label: "Dow Jones", value: "50.774,94 Pkt.", change: "+1,18 % (+591,99 Pkt.) ggü. Donnerstag; +5,5 % Wochenplus – größter Wochengewinn seit Oktober 2022", dir: "up", asof: "Schluss Fr 27.11.26", story: 2,
      means: "Der Dow Jones Industrial Average bildet 30 große US-Industrieunternehmen ab und reagiert wegen seiner geringeren Technologiegewichtung oft anders auf Kursbewegungen als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Woche", text: "Auch der Dow erholte sich deutlich, blieb aber unter dem Niveau von vor zwei Wochen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die breite Risikofreude nach der Nvidia-Personalie erfasste auch nicht-technologienahe Werte, da Anleger allgemein in Risikoanlagen zurückkehrten."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Lage am Golf und zur Ukraine-Diplomatie in Meldung 9 und 10.", ref: "s:10" }
      ],
      source: { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" }
    },
    "eurusd": {
      label: "EUR/USD", value: "≈ 1,093–1,096", change: "weitgehend seitwärts, leicht schwächer ggü. Vorwoche (Angaben zwischen Quellen leicht abweichend)", dir: "flat", asof: "Stand Fr 27.11.26", story: 3, whyRef: "e:eurusd-meaning",
      means: "1 Euro kostet nach den hier vorliegenden Angaben etwa 1,09 bis 1,10 US-Dollar. Steigt der Kurs, wird der Euro im Verhältnis zum Dollar stärker.",
      compare: [
        { label: "Woche", text: "Der Kurs bewegte sich die Woche über weitgehend seitwärts, ohne die großen Ausschläge der Vorwoche." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Fokus der Anleger lag diese Woche auf der Aktienrally statt auf Währungsthemen; größere Zinssignale von Fed und EZB stehen erst im Dezember an (mehr in Meldung 4 und 5)."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur Fed-Zinsdebatte in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Investing.com: EUR/USD Historical Data", url: "https://www.investing.com/currencies/eur-usd-historical-data" }
    },
    "ust10": {
      label: "10Y US Treasury", value: "≈ 4,90–4,94 %", change: "leicht gestiegen ggü. Vorwoche (4,92 %) im Zuge der Risikofreude", dir: "up", asof: "Stand Fr 27.11.26", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen liegt bei rund 4,90 bis 4,94 %. Wer eine solche Anleihe zum aktuellen Kurs kauft und zehn Jahre hält, erhält im Schnitt rund diesen Zinssatz pro Jahr.",
      compare: [
        { label: "Woche", text: "Die Rendite stieg leicht, da Anleger im Zuge der Aktienrally wieder aus als sicher geltenden Anleihen in Risikoanlagen umschichteten." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Am Terminmarkt gilt eine Fed-Zinserhöhung im Dezember inzwischen mit rund 98 bis 99 % Wahrscheinlichkeit als eingepreist (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur Fed-Zinsdebatte in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "Trading Economics: United States Government Bond Yield", url: "https://tradingeconomics.com/united-states/government-bond-yield" }
    },
    "bund10": {
      label: "Bund Yield (10 J.)", value: "≈ 3,26–3,28 %", change: "-3 bis -5 Basispunkte ggü. Vorwoche (≈ 3,31 %)", dir: "down", asof: "Schluss Fr 27.11.26", story: 5, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "Woche", text: "Die Rendite gab leicht nach, trotz einer am Terminmarkt weiterhin mit hoher Wahrscheinlichkeit eingepreisten EZB-Zinserhöhung im Dezember." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Entscheidung über die EZB-Lagarde-Nachfolge (mehr in Meldung 5) und uneinheitliche Konjunkturdaten dürften zur leicht rückläufigen Rendite beigetragen haben."
        ]
      },
      important: [
        { area: "Zinsen", text: "Mehr zur EZB-Zinsdebatte und Lagardes Nachfolge in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "aktiencheck.de: Bundesanleihen – Zehnjährige bei 3,28 Prozent, 106 Milliarden Euro Emissionen", url: "https://aktiencheck.de/artikel/bundesanleihen-zehnjaehrige-bei-328-prozent-106-milliarden-euro-emissionen-gegen" }
    },
    "gold": {
      label: "Gold", value: "≈ 3.654 $", change: "+2,4 bis +3,1 % ggü. Donnerstag; +3,2 % Wochenplus", dir: "up", asof: "Schluss Fr 27.11.26", story: 3, whyRef: "e:gold-why",
      means: "Gold kostet rund 3.654 US-Dollar je Feinunze (rund 31 Gramm). Gold ist ein Wertspeicher ohne Zinsen und wird oft in unsicheren Zeiten gekauft.",
      compare: [
        { label: "Woche", text: "Nach dem Rückgang der Vorwoche erholte sich Gold deutlich und zog im Gleichschritt mit der breiten Risikofreude an den Aktienmärkten an." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Gold setzte seine Erholung von einem 14-Monats-Tief fort, getragen von der allgemeinen Risikofreude und den anhaltenden Zinsdebatten bei Fed und EZB."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zur Aktienrally in Meldung 1 und 2.", ref: "s:2" }
      ],
      source: { title: "AOL/Reuters: Gold price today – gold rises", url: "https://www.aol.com/articles/gold-price-today-gold-rises-110926000.html" }
    },
    "brent": {
      label: "Brent Oil", value: "≈ 91,8–96,5 $ (Angaben zwischen Quellen abweichend)", change: "deutlich schwankend; Wochentief 86,68 $ am Montag, danach Anstieg nach Huthi-Angriffen auf saudische Raffinerien", dir: "up", asof: "Schluss Fr 27.11.26 bzw. Stand Sa 28.11.26 – uneinheitlich", story: 15, whyRef: "e:why-oil-up-geo",
      means: "Brent ist die wichtigste internationale Ölsorte.",
      compare: [
        { label: "WTI", text: "Die US-Sorte WTI notierte zuletzt bei rund 83 Dollar je Barrel." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte:",
        items: [
          "Angriffe jemenitischer Huthi-Rebellen auf die saudischen Großraffinerien Ras Tanura und Jazan am 25./26.11. trieben den Ölpreis von seinem Wochentief wieder nach oben (mehr in Meldung 10); die genaue Freitagsschlussnotierung lässt sich aus den ausgewerteten Quellen nicht einheitlich bestimmen."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Mehr zur Eskalation am Golf in Meldung 10.", ref: "s:10" },
        { area: "Energie", text: "Mehr zu OPEC+ und deutschen Gasspeichern in Meldung 15.", ref: "s:15" }
      ],
      source: { title: "CNBC: Brent, WTI oil prices react to Hormuz and wider Middle East tensions", url: "https://www.cnbc.com/amp/2026/11/27/brent-oil-wti-hormuz-middle-east.html" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "≈ 61.480–61.700 $", change: "+1,63 % binnen 24 Stunden; +4,5 % Wochenplus – erste Erholungswoche nach sieben Verlustwochen laut Berichten", dir: "up", asof: "Stand Sa 28.11.26, Mittag", story: 3, whyRef: "e:bitcoin-what",
      means: "Ein Bitcoin kostet aktuell zwischen rund 61.480 und 61.700 US-Dollar. Bitcoin hat keinen Gewinn und keine Zinsen. Der Preis entsteht allein aus Angebot und Nachfrage.",
      compare: [
        { label: "Woche", text: "Bitcoin beendete damit laut Berichten eine Serie von sieben Verlustwochen in Folge." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die breite Risikofreude bei Aktien erfasste auch Bitcoin, nachdem die Wiedereinsetzung von Nvidia-Chef Jensen Huang die Stimmung an den Börsen aufhellte."
        ]
      },
      important: [
        { area: "Risikoanlage", text: "Bitcoin wird von vielen Anlegern wie eine riskante Anlage behandelt.", ref: "e:bitcoin-what" }
      ],
      source: { title: "Rio Times Online: Crypto markets – Bitcoin, majors Friday, November 27, 2026", url: "https://www.riotimesonline.com/crypto-markets-bitcoin-majors-friday-november-27-2026/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX/EUROSTOXX50 WOCHENERHOLUNG */
    {
      id: "markets-dax-eurostoxx-wochenerholung-11-27", cats: ["markets"], when: "Schluss Fr 27.11.2026",
      headline: "DAX und Euro Stoxx 50 verzeichnen deutliches Wochenplus nach Rheinmetall-Rally und Wall-Street-Erholung",
      sec30: "Der DAX schloss am Freitag bei 25.441,24 Punkten, ein Plus von 0,90 % gegenüber Donnerstag und 2,6 % auf Wochensicht – eine teilweise Erholung nach dem Einbruch der Vorwoche (-7,28 %). Der Euro Stoxx 50 gewann 1,24 % auf 6.089,20 Punkte, auf Wochensicht 2,5 %. Als Rückenwind nennen Berichte die Rheinmetall-Rally nach dessen Capital Markets Day und die weltweite Erholung von Technologie- und KI-Werten nach der Wiedereinsetzung von Nvidia-Chef Jensen Huang.",
      blocks: [
        { h: "Wie entwickelte sich der DAX diese Woche?", items: [
          { tag: "fakt", text: "Der DAX schloss am Freitag bei 25.441,24 Punkten, ein Plus von 0,90 % gegenüber Donnerstag. Auf die Woche gerechnet gewann der Index 2,6 % – 34 von 40 DAX-Werten schlossen im Plus.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] }
        ]},
        { h: "Wie entwickelte sich der Euro Stoxx 50?", items: [
          { tag: "fakt", text: "Der Euro Stoxx 50 stieg um 1,24 % auf 6.089,20 Punkte, auf Wochensicht ein Plus von 2,5 %. Berichte nennen positive Vorgaben aus Asien und den USA als Treiber.",
            ask: [{ label: "Mehr zu den US-Indizes", ref: "s:2" }] }
        ]},
        { h: "Was trieb die Erholung?", items: [
          { tag: "einordnung", text: "Rückenwind kam laut Berichten vor allem von zwei Seiten: der Rheinmetall-Rally (+rund 14 % auf Wochensicht) nach dessen Capital-Markets-Day in Hamburg (mehr in Meldung 11) und der weltweiten Erholung von Technologie- und KI-Werten, nachdem Nvidia-Chef Jensen Huang am 23.11. wieder als CEO eingesetzt worden war (mehr in Meldung 14). Beide Bewegungen zeigen laut Beobachtern erneut, wie eng deutsche und europäische Börsen inzwischen an einzelne US-Unternehmensnachrichten gekoppelt sind.",
            ask: [{ label: "Vom Zins zu den Märkten", ref: "chain:nasdaq-why" }] }
        ]},
        { h: "Was bedeutet das im Vergleich zur Vorwoche?", items: [
          { tag: "einordnung", text: "Trotz des Wochengewinns liegt der DAX weiterhin rund 4,9 % unter dem Stand von vor zwei Wochen (13.11.) – die Erholung glich den Einbruch der Vorwoche damit nur teilweise aus. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Gold/Bitcoin/Renditen in Meldung 3, Rheinmetall und RENK ausführlich in Meldung 11, Nvidia und Anthropic in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:index-move", "e:why-markets-move", "chain:nasdaq-why"],
      sources: [
        { title: "aktiencheck.de: DAX Wochenbilanz – 25.441 Punkte, Plus 2,6 Prozent, Rente, Zölle, EU-Gipfel und Fed", url: "https://aktiencheck.de/artikel/dax-wochenbilanz-25441-punkte-plus-26-prozent-rente-zoelle-eu-gipfel-und-fed" },
        { title: "ad-hoc-news.de: Euro Stoxx 50 schließt nach Asien-Impulsen 1,24 Prozent höher", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/euro-stoxx-50-schliesst-nach-asien-impulsen-1-24-prozent-hoeher/70562911" },
        { title: "finanzen.net: ROUNDUP/Aktien Europa Schluss – Erholung fortgesetzt, deutliches Wochenplus", url: "https://www.finanzen.net/nachricht/aktien/roundup-aktien-europa-schluss-erholung-fortgesetzt-deutliches-wochenplus-16090955" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES ERHOLUNG NACH HUANG-COMEBACK */
    {
      id: "markets-us-indizes-erholung-huang-comeback-11-27", cats: ["markets"], when: "Schluss Fr 27.11.2026 (verkürzter Black-Friday-Handel)",
      headline: "S&P 500 und Dow Jones verzeichnen beste Woche seit Jahren, Nasdaq legt nach Nvidia-CEO-Comeback um 6,7 % zu",
      sec30: "Der S&P 500 stieg am Freitag um 1,60 % auf 7.297,49 Punkte (verkürzter Black-Friday-Handel), ein Wochenplus von 5,6 % – die beste Woche seit April 2025. Die Nasdaq Composite legte um 2,31 % auf 24.129,50 Punkte zu, binnen der Woche 6,7 %. Der Dow Jones stieg um 1,18 % auf 50.774,94 Punkte, ein Wochenplus von 5,5 % – der größte Wochengewinn seit Oktober 2022. Als Auslöser nennen Berichte die überraschende Wiedereinsetzung von Nvidia-Chef Jensen Huang am 23.11., elf Tage nach seiner Absetzung; die Aktie sprang zeitweise um mehr als 31 %.",
      blocks: [
        { h: "Wie schlossen die US-Indizes am Freitag?", items: [
          { tag: "fakt", text: "Der S&P 500 stieg um 1,60 % auf 7.297,49 Punkte, die Nasdaq Composite um 2,31 % auf 24.129,50 Punkte, der Dow Jones um 1,18 % (+591,99 Punkte) auf 50.774,94 Punkte. Auf Wochensicht gewannen S&P 500 und Dow Jones jeweils rund 5,5 bis 5,6 %, die Nasdaq rund 6,7 %.",
            ask: [{ label: "Warum bewegen sich Börsen überhaupt?", ref: "e:why-markets-move" }] }
        ]},
        { h: "Was löste die Erholung aus?", items: [
          { tag: "fakt", text: "Der Nvidia-Verwaltungsrat hatte Jensen Huang am 12.11. als President, CEO und Vorstandsmitglied abgesetzt; CFO Colette Kress übernahm interimistisch. Am Montag, 23.11., setzte der Vorstand Huang einstimmig wieder ein – laut einer Pflichtmitteilung (8-K) an die US-Börsenaufsicht SEC. Die Nvidia-Aktie sprang daraufhin zeitweise um mehr als 31 % auf rund 165 Dollar und zog Chip- und KI-Werte branchenweit mit nach oben (mehr in Meldung 14).",
            ask: [{ label: "Mehr zu Nvidia und Anthropic", ref: "s:14" }] }
        ]},
        { h: "Wie groß war die Erholung im Vergleich zur Vorwoche?", items: [
          { tag: "einordnung", text: "Die Vorwoche hatte S&P 500 und Dow Jones in die Korrekturzone (mehr als 10 % unter dem jeweiligen Rekordhoch) gedrückt und die Nasdaq binnen einer Woche um rund 10 % fallen lassen. Die Erholung dieser Woche machte diesen Verlust laut Berichten nur teilweise wett – die Indizes bleiben unter dem Niveau von vor zwei Wochen.",
            ask: [{ label: "Vom Zins zu den Märkten", ref: "chain:nasdaq-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass eine einzelne Personalentscheidung bei einem Unternehmen eine derart breite Marktbewegung auslösen konnte, zeigt laut Beobachtern, wie stark die Stimmung an den US-Börsen 2026 von der Bewertung einzelner KI-naher Unternehmen abhängt. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX und Euro Stoxx 50 in Meldung 1, Gold/Bitcoin/Renditen in Meldung 3, Nvidia und Anthropic ausführlich in Meldung 14.",
      terms: ["rendite"],
      followups: ["e:yield-stocks", "e:why-markets-move", "chain:nasdaq-why"],
      sources: [
        { title: "Yahoo Finance: Stock market today – major indexes", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-major-indexes-140450439.html" },
        { title: "CNBC: The S&P 500 is in a correction. Bear markets and recessions don't always follow", url: "https://www.cnbc.com/2026/11/27/the-sp-500-is-in-a-correction-bear-markets-and-recessions-dont-always-follow.html" },
        { title: "Kitco: Nasdaq futures surge as investors pile back into battered AI stocks", url: "https://www.kitco.com/news/off-the-wire/2026-11-27/nasdaq-futures-surge-investors-pile-back-battered-ai-stocks" },
        { title: "CNBC: Nvidia reinstates Jensen Huang as CEO", url: "https://www.cnbc.com/2026/11/23/nvidia-jensen-huang-ceo.html" }
      ]
    },
    /* 3 MÄRKTE: GOLD/BITCOIN/EURUSD/RENDITEN */
    {
      id: "markets-gold-bitcoin-eurusd-renditen-11-27", cats: ["markets"], when: "Schluss Fr 27.11.2026 · Bitcoin Stand Sa 28.11.2026",
      headline: "Gold und Bitcoin erholen sich deutlich, US-Rendite steigt mit der Aktienrally, Euro bewegt sich seitwärts",
      sec30: "Gold stieg am Freitag um rund 2,4 bis 3,1 % auf etwa 3.654 Dollar je Feinunze, ein Wochenplus von rund 3,2 %. Bitcoin kletterte auf rund 61.500 bis 61.700 Dollar (+1,63 % binnen 24 Stunden, +4,5 % Woche) und beendete damit laut Berichten eine Serie von sieben Verlustwochen. Der Euro bewegte sich seitwärts bei rund 1,093 bis 1,096 Dollar – Quellen weichen leicht ab. Die Rendite zehnjähriger US-Staatsanleihen stieg im Zuge der Risikofreude wieder auf rund 4,90 bis 4,94 %, die Bund-Rendite gab leicht auf rund 3,26 bis 3,28 % nach.",
      blocks: [
        { h: "Wie entwickelte sich Gold?", items: [
          { tag: "fakt", text: "Gold stieg am Freitag um rund 2,4 bis 3,1 % auf etwa 3.654 Dollar je Feinunze – ein Wochenplus von rund 3,2 % und eine Fortsetzung der Erholung von einem 14-Monats-Tief.",
            ask: [{ label: "Was bestimmt den Goldpreis?", ref: "n:gold" }] }
        ]},
        { h: "Wie entwickelte sich Bitcoin?", items: [
          { tag: "fakt", text: "Bitcoin stieg binnen 24 Stunden um 1,63 % auf rund 61.500 bis 61.700 Dollar, auf Wochensicht ein Plus von rund 4,5 % – laut Berichten die erste Erholungswoche nach sieben Verlustwochen in Folge.",
            ask: [{ label: "Warum schwankt Bitcoin so stark?", ref: "n:bitcoin" }] }
        ]},
        { h: "Wie entwickelten sich Euro und US-Rendite?", items: [
          { tag: "unbestaetigt", text: "Der Euro notierte je nach Quelle und Erfassungszeitpunkt zwischen rund 1,093 und 1,096 Dollar – eine einheitliche Schlussnotierung lässt sich aus den ausgewerteten Quellen nicht bestimmen. Die Rendite zehnjähriger US-Staatsanleihen stieg auf rund 4,90 bis 4,94 % (Vorwoche: 4,92 %), die Bund-Rendite gab auf rund 3,26 bis 3,28 % nach.",
            ask: [{ label: "Was bedeutet eine Anleihe-Rendite?", ref: "n:ust10" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Gold, Bitcoin und Aktien in derselben Woche gemeinsam zulegten, während die Rendite als sicher geltender US-Anleihen stieg, passt laut Beobachtern zum Muster einer „Risk-on”-Woche, in der Anleger verstärkt in riskantere Anlagen umschichteten, statt gezielt Sicherheit zu suchen. Dies ist keine Anlageberatung.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "DAX/Euro Stoxx 50 in Meldung 1, US-Indizes in Meldung 2, die Fed-Zinsdebatte in Meldung 4, die EZB in Meldung 5.",
      terms: ["rendite"],
      followups: ["e:gold-why", "e:bitcoin-what", "e:eurusd-meaning", "e:yield-meaning"],
      sources: [
        { title: "AOL/Reuters: Gold price today – gold rises", url: "https://www.aol.com/articles/gold-price-today-gold-rises-110926000.html" },
        { title: "usagold.com: Daily Gold Price History", url: "https://www.usagold.com/daily-gold-price-history/" },
        { title: "Rio Times Online: Crypto markets – Bitcoin, majors Friday, November 27, 2026", url: "https://www.riotimesonline.com/crypto-markets-bitcoin-majors-friday-november-27-2026/" },
        { title: "Trading Economics: United States Government Bond Yield", url: "https://tradingeconomics.com/united-states/government-bond-yield" },
        { title: "aktiencheck.de: Bundesanleihen – Zehnjährige bei 3,28 Prozent", url: "https://aktiencheck.de/artikel/bundesanleihen-zehnjaehrige-bei-328-prozent-106-milliarden-euro-emissionen-gegen" }
      ]
    },
    /* 4 WIRTSCHAFT: FED-DEZEMBER-ZINSDEBATTE */
    {
      id: "fed-dezember-zinsdebatte-waller-pce-verbrauchervertrauen-11-28", cats: ["economy"], when: "Stand 27./28.11.2026 · Fed-Entscheidung 9./10.12.2026",
      headline: "Fed-Zinserhöhung im Dezember gilt am Terminmarkt fast als sicher, Waller bringt größeren Schritt ins Spiel",
      sec30: "Die von CME FedWatch berechnete Wahrscheinlichkeit für eine Fed-Zinserhöhung um 25 Basispunkte am 9./10.12. liegt laut Berichten bei rund 98 bis 99 %; für die Januar-Sitzung 2027 wird zusätzlich eine Wahrscheinlichkeit von rund 65,5 % für einen weiteren Schritt gehandelt. Fed-Gouverneur Christopher Waller bekräftigte seine Forderung, im Dezember notfalls gleich 50 statt 25 Basispunkte anzuheben, falls die Fed nicht klar auf Januar verweist. Das US-Verbrauchervertrauen stieg im November überraschend stark auf 103,3 Punkte, die Kern-PCE-Inflation für Oktober lag bei 3,3 % – über der Fed-Zielmarke.",
      blocks: [
        { h: "Wie hoch ist die am Terminmarkt eingepreiste Wahrscheinlichkeit für Dezember?", items: [
          { tag: "fakt", text: "Das CME-FedWatch-Tool zeigte zuletzt eine Wahrscheinlichkeit von rund 98 bis 99 % für eine Zinserhöhung um 25 Basispunkte auf 4,00 bis 4,25 % bei der Sitzung am 9./10.12. Für die Januar-Sitzung 2027 wird zusätzlich eine Wahrscheinlichkeit von rund 65,5 % für einen weiteren Schritt gehandelt.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Was fordert Fed-Gouverneur Waller?", items: [
          { tag: "position", text: "Christopher Waller bekräftigte am 18.11. seine Position, die Fed müsse im Dezember entweder gleich 50 Basispunkte anheben oder klar signalisieren, dass im Januar ein weiterer Schritt folgt – sinngemäß begründet mit einer zuletzt auf rund 3,5 % annualisiert geschätzten Inflation der vergangenen drei Monate, deutlich über dem 2-Prozent-Ziel der Fed.",
            ask: [{ label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] }
        ]},
        { h: "Was zeigen die neuesten US-Konjunkturdaten?", items: [
          { tag: "fakt", text: "Das vom Conference Board erhobene Verbrauchervertrauen sprang im November von 91,9 auf 103,3 Punkte – deutlich über den Erwartungen und der höchste Stand seit Januar 2025. Die Kern-PCE-Inflation (ohne Lebensmittel und Energie) für Oktober lag bei 3,3 % – über der Erwartung von 3,2 % und höher als im Vormonat (3,1 %); die Gesamt-PCE-Rate stieg auf 3,8 %.",
            ask: [{ label: "Was ist Kerninflation?", ref: "t:kerninflation" }] }
        ]},
        { h: "Was bedeutet das im Zusammenhang mit der Aktienrally?", items: [
          { tag: "einordnung", text: "Dass die Fed trotz einer deutlich über dem Ziel liegenden Kerninflation und starker Konjunkturdaten weiterhin auf eine Zinserhöhung im Dezember zusteuert, während die Aktienmärkte zugleich kräftig zulegten, zeigt laut Beobachtern, dass Anleger die nun fast vollständig eingepreiste Zinserhöhung als „Worst Case” bereits verarbeitet haben.",
            ask: [{ label: "Mehr zu den US-Indizes", ref: "s:2" }] }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 1 bis 3, zur EZB-Zinsdebatte in Meldung 5, zu deutschen Konjunkturdaten in Meldung 6.",
      terms: ["inflation", "kerninflation", "leitzins", "basispunkt"],
      followups: ["e:inflation-what", "e:fed-hike", "e:central-banks-why", "e:inflation-expectations"],
      sources: [
        { title: "FinScans: Dow Leads 5% Weekly Rebound as Fed Hike Bets Rise to 65.5% for January", url: "https://finscans.com/news/2026/11/28/dow-leads-5-weekly-rebound-as-fed-hike-bets-rise-to-655-for" },
        { title: "Yahoo Finance: Fed's Waller calls for 50-basis-point rate hike", url: "https://finance.yahoo.com/news/feds-waller-calls-50-basis-181602048.html" },
        { title: "CNBC: Warsh wants Fed officials to talk less. Instead, they're talking more", url: "https://www.cnbc.com/2026/11/20/warsh-fed-forward-guidance-rate-hikes.html" },
        { title: "StockAnalysis: US consumer confidence jumps from 91.9 to 103.3", url: "https://stockanalysis.com/news/consumer-confidence-jumps-november-2026/" },
        { title: "BYDFi: U.S. October 2026 PCE Inflation Results, Q3 GDP Revision, Fed Rate Outlook", url: "https://www.bydfi.com/market-intelligence/article/us-october-2026-pce-inflation-results-q3-gdp-revision-fed-rate-outlook-1/1936" }
      ]
    },
    /* 5 WIRTSCHAFT: EZB-LAGARDE-NACHFOLGE ENTSCHIEDEN */
    {
      id: "ezb-lagarde-nachfolge-de-cos-dezember-zinsentscheid-11-26", cats: ["economy"], when: "EU-Rat-Einigung 26.11.2026 · EZB-Zinsentscheid 17.12.2026",
      headline: "EU-Staats- und Regierungschefs einigen sich auf Pablo Hernández de Cos als Lagarde-Nachfolger, EZB-Zinserhöhung im Dezember gilt als nahezu sicher",
      sec30: "Beim Europäischen Rat am 26.11. einigten sich die Staats- und Regierungschefs der Eurozone laut Berichten auf den Spanier Pablo Hernández de Cos, aktuell Generaldirektor der Bank für Internationalen Zahlungsausgleich, als Nachfolger von EZB-Chefin Christine Lagarde; sein Amt soll zum 7.2.2027 beginnen. Der Niederländer Klaas Knot, der sich zuvor nicht zurückziehen wollte, erhielt die notwendige politische Unterstützung der Regierungschefs nicht. Am Terminmarkt wird eine EZB-Zinserhöhung von 2,50 auf 2,75 % am 17.12. mit rund 91 bis 95 % Wahrscheinlichkeit eingepreist.",
      blocks: [
        { h: "Wer wird neuer EZB-Chef?", items: [
          { tag: "fakt", text: "Die Staats- und Regierungschefs der Eurozone einigten sich am 26.11. auf Pablo Hernández de Cos (55), ehemaliger Gouverneur der Banco de España und seit 2024/25 Generaldirektor der Bank für Internationalen Zahlungsausgleich in Basel, als Nachfolger von Christine Lagarde. Die formale Ernennung steht laut Berichten noch aus, gilt aber als sicher; sein Amt soll zum 7.2.2027 beginnen, wenn Lagardes Amtszeit endet.",
            ask: [{ label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Warum setzte sich de Cos gegen Klaas Knot durch?", items: [
          { tag: "unbestaetigt", text: "Der Niederländer Klaas Knot hatte sich in den Wochen zuvor trotz Berichten über einen bevorstehenden Rückzug weiterhin nicht aus dem Rennen zurückgezogen. Laut Berichten erhielt er am Ende nicht die notwendige politische Unterstützung der Regierungschefs; eine detaillierte Begründung der Entscheidung liegt in den ausgewerteten Quellen nicht vor.",
            ask: [{ label: "Was bedeutet eine Anleihe-Rendite?", ref: "n:bund10" }] }
        ]},
        { h: "Wie steht es um die EZB-Zinserhöhung im Dezember?", items: [
          { tag: "fakt", text: "Der Terminmarkt preist eine Erhöhung des EZB-Einlagensatzes von 2,50 auf 2,75 % bei der Sitzung am 17.12. mit rund 91 bis 95 % Wahrscheinlichkeit ein; ein am 26.11. veröffentlichtes Protokoll der November-Ratssitzung bestätigte laut Berichten diese Erwartung, mit einer möglichen Pause danach.",
            ask: [{ label: "Warum erhöhen Notenbanken die Zinsen?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die EZB-Spitze personell neu besetzt wird, während die Notenbank gleichzeitig über eine weitere Zinserhöhung entscheidet, erhöht laut Beobachtern kurzfristig die Unsicherheit darüber, wie die Zinspolitik im Euroraum über den Dezember hinaus fortgesetzt wird – insbesondere angesichts der uneinheitlichen Konjunkturdaten aus Deutschland und der Eurozone (mehr in Meldung 6)." }
        ]}
      ],
      reaction: "Mehr zur Fed-Zinsdebatte in Meldung 4, zu deutschen und europäischen Konjunkturdaten in Meldung 6.",
      terms: ["leitzins", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:yield-meaning"],
      sources: [
        { title: "Bloomberg: ECB President Race Narrows to Knot and De Cos as Only Official Candidates", url: "https://www.bloomberg.com/news/articles/2026-11-06/knot-and-de-cos-are-the-only-two-candidates-for-ecb-president" },
        { title: "CNBC: Pablo Hernández de Cos set to succeed Lagarde as ECB president", url: "https://www.cnbc.com/2026/11/26/pablo-hernandez-de-cos-ecb-president.html" },
        { title: "France24: Spain's Pablo Hernandez de Cos to succeed Lagarde as ECB chief", url: "https://www.france24.com/en/live-news/20261126-spain-s-pablo-hernandez-de-cos-to-succeed-lagarde-as-ecb-chief" },
        { title: "MarketPulse: Hawkish ECB minutes reinforce expectations of a December rate hike", url: "https://www.marketpulse.com/markets/hawkish-ecb-minutes-reinforce-expectations-of-a-december-rate-hike/" }
      ]
    },
    /* 6 WIRTSCHAFT: IFO/PMI DEUTSCHLAND/EUROZONE */
    {
      id: "ifo-pmi-november-deutschland-eurozone-11-24", cats: ["economy", "germany"], when: "ifo-Index 24.11.2026 · Flash-PMI 23.11.2026",
      headline: "Ifo-Geschäftsklimaindex steigt siebten Monat in Folge, zum deutschen Industrie-PMI liegen widersprüchliche Angaben vor",
      sec30: "Der ifo-Geschäftsklimaindex stieg im November den siebten Monat in Folge auf 90,6 Punkte – den höchsten Stand seit Frühjahr 2023; Dienstleistungen und Einzelhandel trugen bei, während das verarbeitende Gewerbe laut ifo-Institut nach sechs Anstiegen in Folge einen Rückschlag erlitt. Für die Eurozone hielt der Composite-Einkaufsmanagerindex (PMI) bei 51,7 Punkten, die Kluft zwischen robustem Wachstum in Deutschland und anhaltender Schwäche in Frankreich erreichte laut Berichten den größten Abstand seit sechs Jahren. Zum deutschen Flash-Industrie-PMI für November liegen widersprüchliche Angaben vor.",
      blocks: [
        { h: "Wie entwickelte sich der ifo-Geschäftsklimaindex?", items: [
          { tag: "fakt", text: "Der ifo-Geschäftsklimaindex stieg im November den siebten Monat in Folge auf 90,6 Punkte (+0,5 gegenüber Oktober) – der höchste Stand seit Frühjahr 2023. Positive Impulse kamen laut ifo-Institut vor allem aus dem Dienstleistungssektor und dem Einzelhandel; im verarbeitenden Gewerbe endete dagegen eine Serie von sechs Anstiegen in Folge.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "e:index-move" }] }
        ]},
        { h: "Was zeigt der Industrie-Einkaufsmanagerindex, und warum widersprechen sich die Angaben?", items: [
          { tag: "unbestaetigt", text: "Zum deutschen Flash-Industrie-PMI für November liegen widersprüchliche Angaben vor: Eine am 21.11. veröffentlichte Pressemitteilung von S&P Global nannte 47,0 Punkte (ein Zehn-Monats-Tief); Berichte vom 23.11. nennen für denselben Index dagegen einen Sprung auf 55,0 Punkte – den höchsten Stand seit 56 Monaten. Die Diskrepanz lässt sich aus den ausgewerteten Quellen nicht auflösen." }
        ]},
        { h: "Wie entwickelte sich die Eurozone insgesamt?", items: [
          { tag: "fakt", text: "Der Composite-PMI für die Eurozone hielt bei 51,7 Punkten (fünfter Monat in Folge über der Wachstumsschwelle von 50, aber unter der Erwartung von 51,9). Die Kluft zwischen dem robusten deutschen Wachstum und der weiteren Kontraktion in Frankreich erreichte laut Berichten den größten Abstand seit sechs Jahren.",
            ask: [{ label: "Was ist Inflation?", ref: "t:inflation" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass sich ifo-Index und ein Teil der PMI-Berichte in eine positivere Richtung bewegen, während andere Berichte zum Industrie-PMI weiterhin Schwäche zeigen, verdeutlicht laut Beobachtern, wie uneinheitlich die Datenlage zur deutschen Konjunktur Ende November ausfällt. Das fällt zeitlich mit der EZB-Zinsdebatte zusammen (mehr in Meldung 5).",
            ask: [{ label: "Mehr zur EZB-Zinsdebatte", ref: "s:5" }] }
        ]}
      ],
      reaction: "Mehr zur EZB-Zinsdebatte in Meldung 5, zur Fed-Zinsdebatte in Meldung 4.",
      terms: ["inflation"],
      followups: ["e:inflation-what", "e:inflation-expectations"],
      sources: [
        { title: "Verkehrsrundschau: ifo-Geschäftsklima steigt zum siebten Mal in Folge", url: "https://www.verkehrsrundschau.de/nachrichten/vermischtes/ifo-geschaeftsklima-steigt-zum-siebten-mal-in-folge-3940827" },
        { title: "FXStreet: Germany's flash Manufacturing PMI unexpectedly expands at a faster pace to 55.0 in November", url: "https://www.fxstreet.com/news/germanys-flash-manufacturing-pmi-unexpectedly-expands-at-a-faster-pace-to-550-in-november-202611230831" },
        { title: "ActionForex: Eurozone PMI Holds Steady as German Growth Hits Four-Year High, France Slumps Further", url: "https://www.actionforex.com/live-comments/661769-eurozone-pmi-holds-steady-as-german-growth-hits-four-year-high-france-slumps-further/" },
        { title: "S&P Global PMI: Pressemitteilung Flash PMI Eurozone/Deutschland November 2026", url: "https://www.pmi.spglobal.com/Public/Home/PressRelease/bdf991dcb0d348468ee4d7aa7c5740d2" }
      ]
    },
    /* 7 DEUTSCHLAND: BUNDESHAUSHALT 2027 BESCHLOSSEN */
    {
      id: "bundeshaushalt-2027-beschlossen-stromsteuer-gegenfinanziert-11-27", cats: ["germany"], when: "Bundestagsabstimmung 27.11.2026",
      headline: "Bundestag beschließt Bundeshaushalt 2027 mit 316 zu 260 Stimmen, Stromsteuersenkung über EEG-Konto gegenfinanziert",
      sec30: "Der Bundestag hat den Bundeshaushalt 2027 am Freitag, 27.11., in namentlicher Abstimmung mit 316 Ja- zu 260 Nein-Stimmen beschlossen (54 Abgeordnete nicht abgestimmt); CDU/CSU und SPD stimmten mehrheitlich zu, AfD, Grüne und Linke geschlossen dagegen. Die Gesamtausgaben liegen in der finalen Fassung bei 555,94 Mrd. Euro (gegenüber 560,92 Mrd. Euro im Entwurf des Haushaltsausschusses), die Nettokreditaufnahme im Kernhaushalt bei 122,97 Mrd. Euro. Die zuvor beschlossene Stromsteuersenkung auf den EU-Mindestsatz wird für 2027 über eine Umschichtung beim EEG-Konto gegenfinanziert; ihre Fortführung über 2027 hinaus bleibt an Bedingungen geknüpft.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Der Bundestag beschloss den Bundeshaushalt 2027 am 27.11. mit 316 Ja- zu 260 Nein-Stimmen bei 54 nicht abgegebenen Stimmen. CDU/CSU (203 Ja) und SPD (112 Ja) stimmten mehrheitlich zu, AfD, Grüne und Linke stimmten geschlossen dagegen. Die Gesamtausgaben liegen in der finalen Fassung bei 555,94 Mrd. Euro, die Nettokreditaufnahme im Kernhaushalt bei 122,97 Mrd. Euro – 4,24 Mrd. Euro mehr als im ursprünglichen Regierungsentwurf. Die Verteidigungsausgaben liegen laut Berichten bei 109,75 Mrd. Euro im Kernhaushalt plus 30 Mrd. Euro aus dem Sondervermögen Bundeswehr.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "t:schuldenbremse" }] }
        ]},
        { h: "Was ändert sich konkret bei der Stromsteuer?", items: [
          { tag: "fakt", text: "Die Stromsteuer sinkt für alle Verbraucher von 20,50 Euro je Megawattstunde auf den EU-Mindestsatz von 1 Euro je Megawattstunde – zunächst befristet auf das Jahr 2027. Gegenfinanziert wird dies über eine Reduzierung des Ausgabetitels für die Strompreis-Entlastung aus dem EEG-Konto von 16,5 auf 11,52 Mrd. Euro. Die Fortführung ab 2028 ist an die Bedingung geknüpft, dass bei der Aufstellung des Haushalts 2028 eine „nachhaltige Gegenfinanzierung” sichergestellt wird – damit bleibt dies weiterhin offen.",
            ask: [{ label: "Was ist eine Umlage?", ref: "t:umlage" }] }
        ]},
        { h: "Wer unterstützt den Haushalt und womit?", items: [
          { tag: "position", text: "SPD-Haushaltspolitiker Thorsten Rudolph sagte in der Debatte, der Haushalt „verwaltet nicht die Gegenwart, er investiert in die Zukunft”. CDU/CSU betonte die Handlungsfähigkeit des Staates in einem wirtschaftlich unsicheren Umfeld als Leitlinie des Haushalts." }
        ]},
        { h: "Wer kritisiert den Haushalt und womit?", items: [
          { tag: "position", text: "Bündnis 90/Die Grünen bezeichneten den Haushalt als „unübersichtlich” und kritisierten Umschichtungen zwischen Sondervermögen. Die Linke verwies darauf, dass für viele Bürger angesichts von Mieten und Lebenshaltungskosten der „Ernstfall” längst Realität sei. Die AfD warnte vor „verschwendeten Mitteln” und forderte eine Rückkehr zur Kernenergie.",
            ask: [{ label: "Was bedeutet die Schuldenbremse konkret?", ref: "e:debt-brake" }] }
        ]},
        { h: "Welche weiteren Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Mit rund 140 Mrd. Euro insgesamt erreichen die Verteidigungsausgaben laut Berichten das höchste Niveau seit Ende des Kalten Kriegs. Der Bundesrat berät den Haushalt in seiner letzten Sitzung des Jahres im Dezember. Parallel bleibt die Rentenreform ungeklärt (mehr in Meldung 8).",
            ask: [{ label: "Mehr zur Rentenreform und den Umfragen", ref: "s:8" }] }
        ]}
      ],
      reaction: "Mehr zur Rentenreform und den aktuellen Umfragen in Meldung 8.",
      terms: ["schuldenbremse", "umlage", "koalition"],
      followups: ["e:haushalt-basics", "e:debt-brake"],
      sources: [
        { title: "Deutscher Bundestag: Bundestag beschließt Ausgaben von 555,94 Milliarden Euro für 2027", url: "https://www.bundestag.de/dokumente/textarchiv/2026/kw48-de-haushaltsgesetz-2027-dritte-lesung-1232350" },
        { title: "Deutscher Bundestag: Namentliche Abstimmungen", url: "https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=1048" },
        { title: "ZDFheute: Rekordhaushalt und Rekordschulden – Bundestag beschließt Etat 2027", url: "https://www.zdfheute.de/politik/deutschland/haushalt-2027-beschlossen-abstimmung-bundestag-100.html" },
        { title: "pv magazine Deutschland: Bundestagsausschüsse stimmen Senkung der Stromsteuer zu", url: "http://www.pv-magazine.de/2026/11/25/bundestagsausschuesse-stimmen-senkung-der-stromsteuer-zu/" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTENREFORM-STREIT/UMFRAGEN */
    {
      id: "rentenreform-streit-schweitzer-entwurf-respekt-rente-umfragen-11-27", cats: ["germany"], when: "Stand 24.–28.11.2026 · Kabinettsentscheidung weiterhin 9. oder 16.12.2026 geplant",
      headline: "Streit um Rentenreform verschärft sich nach SPD-Referentenentwurf, Umfragen sehen AfD weiterhin deutlich vor der Union",
      sec30: "Bundesarbeitsminister Alexander Schweitzer (SPD) legte einen rund 288-seitigen Referentenentwurf zur Rentenreform vor, der laut Berichten ohne vorherige Abstimmung mit der Union entstand und in der Koalition auf Kritik stieß. Die Union brachte als Kompromiss eine „Respekt-Rente” mit Einkommensgrenze ins Spiel: Nur wer unterhalb einer 70-Prozent-Grenze verdient, soll weiterhin abschlagsfrei mit 63 in Rente gehen können; die SPD lehnt den Vorschlag ab. Laut ZDF-Politbarometer zweifeln 61 % der Befragten an einer zeitnahen Einigung; aktuelle Sonntagsfragen sehen die AfD zwischen 26 und 29 %, die Union zwischen 19 und 21 %.",
      blocks: [
        { h: "Was sieht der SPD-Entwurf vor, und was bleibt offen?", items: [
          { tag: "fakt", text: "Bundesarbeitsminister Schweitzer legte einen rund 288 Seiten starken Referentenentwurf zur Rentenreform vor, der laut Berichten ohne vorherige Abstimmung mit der Union entstand. Die Kabinettsentscheidung bleibt für den 9. oder 16. Dezember vorgesehen; Details zur Anrechnung von Arbeitslosigkeits-, Pflege- und Kindererziehungszeiten auf die abschlagsfreie Rente nach 45 Beitragsjahren sind laut Berichten weiterhin umstritten.",
            ask: [{ label: "Mehr zur Rentenreform", ref: "e:rente-basics" }] }
        ]},
        { h: "Was schlägt die Union als Kompromiss vor?", items: [
          { tag: "position", text: "Die Unionspolitiker Johannes Winkel, Marc Biadacz und Pascal Reddig brachten eine „Respekt-Rente” mit Einkommensgrenze ins Spiel: Wer unterhalb einer 70-Prozent-Grenze verdient, soll weiterhin ohne Abschläge vorzeitig in Rente gehen können, wer darüber liegt, müsste mit Abschlägen rechnen. Die CSU-Forderung, den monatlichen Abschlag bei vorzeitigem Rentenbeginn von 0,3 auf 0,4 % zu erhöhen, bleibt laut Berichten ein weiterer ungelöster Streitpunkt.",
            ask: [{ label: "Was ist eine Koalition?", ref: "t:koalition" }] }
        ]},
        { h: "Wer unterstützt welche Position und womit?", items: [
          { tag: "position", text: "SPD-Rentenexpertin Annika Klose nannte den Unionsvorschlag „nicht hinnehmbar” und verwies auf eine Schätzung, nach der nur rund 10 % der Erwerbstätigen davon profitieren würden. Bundesarbeitsminister Schweitzer bezeichnete seinen eigenen Entwurf als „einen harten Kompromiss”. DGB und IG Metall begrüßen grundsätzlich den Erhalt der abschlagsfreien Frührente, lehnen aber eine Kopplung des Renteneintrittsalters an die Lebenserwartung sowie höhere Abschläge bei Frühverrentung ab." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Laut ZDF-Politbarometer (erhoben unter anderem am 27.11.) zweifeln 61 % der Befragten an einer zeitnahen Einigung der Koalition, 69 % lehnen eine Abschaffung der Rente mit 63 ab. Aktuelle Sonntagsfragen (Forsa 24.11., Forschungsgruppe Wahlen 27.11., INSA 24.11., YouGov 17.11.) sehen die AfD zwischen 26 und 29 %, die Union zwischen 19 und 21 % – die aktuelle Koalition hätte danach weiterhin keine Bundestagsmehrheit.",
            ask: [{ label: "Mehr zum Bundeshaushalt 2027", ref: "s:7" }] }
        ]}
      ],
      reaction: "Mehr zum Bundeshaushalt 2027 Meldung 7.",
      terms: ["koalition", "schuldenbremse"],
      followups: ["e:rente-basics", "e:coalition-majority"],
      sources: [
        { title: "ARIVA: ROUNDUP/Kein Reformkompromiss in Sicht – Ringen um Rente geht weiter", url: "https://www.ariva.de/news/roundup-kein-reformkompromiss-in-sicht-ringen-um-rente-geht-12223398" },
        { title: "ad-hoc-news.de: Rente mit 63 – Union schlägt 70-Prozent-Grenze vor", url: "https://www.ad-hoc-news.de/politik/rente-mit-63-union-schlaegt-70-prozent-grenze-vor/70554850" },
        { title: "finanznachrichten.de: ZDF-Politbarometer November II 2026", url: "https://www.finanznachrichten.de/nachrichten-2026-11/70243234-zdf-politbarometer-november-ii-2026-mehrheit-zweifelt-an-baldiger-einigung-der-bundesregierung-bei-rentenreform-knapp-zwei-drittel-von-russland-geh-007.htm" },
        { title: "dawum.de: Bundestagswahl – Wahlumfrage vom 27.11.2026 von Forschungsgruppe Wahlen", url: "https://dawum.de/Bundestag/Forschungsgruppe_Wahlen/2026-11-27" }
      ]
    },
    /* 9 GEOPOLITIK: EU-GIPFEL/UKRAINE-KREDIT BLOCKIERT */
    {
      id: "ukraine-eu-gipfel-45-mrd-kredit-blockiert-selenskyj-trump-11-27", cats: ["world", "geo"], when: "EU-Sondergipfel endete 27.11.2026 · nächster Termin 17.12.2026",
      headline: "EU-Gipfel einigt sich nicht auf zusätzlichen 45-Milliarden-Euro-Kredit für die Ukraine, Selenskyj kritisiert Trumps Haltung zu Putin",
      sec30: "Der EU-Sondergipfel in Brüssel endete in der Nacht zum 27.11. ohne Einigung über den von der EU-Kommission vorgeschlagenen zusätzlichen 45-Mrd.-Euro-Kredit für die Ukraine: 24 von 27 Staaten unterstützten den Vorschlag, Ungarn, die Slowakei und Tschechien blockierten. Bundeskanzler Merz koppelte den künftigen EU-Finanzrahmen an eine vollständige Finanzierung durch alle 27 Staaten; die Entscheidung wurde auf den 17.12. vertagt. Präsident Selenskyj kritisierte am 27.11. erneut, dass Präsident Trump Wladimir Putin als „Freund” bezeichnet hatte, und warnte vor aus seiner Sicht für die Ukraine nachteiligen Kompromissen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Der EU-Sondergipfel endete am 27.11. ohne Einigung über den zusätzlichen 45-Mrd.-Euro-Kredit für die Ukraine; Ungarn, die Slowakei und Tschechien blockierten den Vorschlag. Die Entscheidung wurde auf den 17.12. vertagt. Präsident Selenskyj äußerte sich parallel kritisch zu Präsident Trumps Umgang mit Wladimir Putin." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Ohne den zusätzlichen Kredit fehlen der Ukraine nach eigenen Angaben für 2027 weitere 25 Mrd. Euro; Präsident Selenskyj fordert insgesamt 115 Mrd. Euro für 2027. Dass drei von 27 EU-Staaten den Vorschlag blockierten, zeigt laut Beobachtern, wie schwierig eine einstimmige EU-Finanzierung der Ukraine-Hilfe geworden ist.",
            ask: [{ label: "Mehr zur Lage am Golf", ref: "s:10" }] }
        ]},
        { h: "Wer ist beteiligt und was wurde gesagt?", items: [
          { tag: "position", text: "Der slowakische Regierungschef Robert Fico bot statt Geld Sachleistungen an – Diesel aus der Slovnaft-Raffinerie und Baumaschinen – und warf Bundeskanzler Merz „blackmail” (Nötigung) vor. Merz sagte, man könne „das Kompromissergebnis des letzten Jahres nicht wiederholen”. Kommissionschefin von der Leyen bot den Blockierern an, sich nur am 20-Mrd.-Euro-Budgethilfe-Teil zu beteiligen und den 25-Mrd.-Euro-Verteidigungsteil auszulassen. Präsident Macron drohte, die Haushaltsgespräche ganz abzubrechen, falls im Dezember keine Einigung gelingt.",
            ask: [{ label: "Vom Konflikt zur Börse", ref: "chain:oil-to-markets" }] }
        ]},
        { h: "Wie äußerte sich Selenskyj zu Trump und Putin?", items: [
          { tag: "position", text: "Selenskyj sagte am 27.11., Trumps Bezeichnung Putins als „Freund” sei vergleichbar damit, dasselbe im historischen Kontext über Hitler zu sagen; er äußerte, er traue keinem Deal zwischen Trump und Putin, und warnte, die Verhandlungsrichtung bewege sich aus seiner Sicht in eine Richtung, die der Ukraine „unvorteilhafte Kompromisse” aufzwingen könnte." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Laut Berichten liegen den USA zwei Vorschlagsvarianten vor, darunter ein Gebietsabtausch im Donbass gegen volle Nato-Mitgliedschaft der Ukraine; die Ukraine lehnt einen Rückzug aus gut verteidigten Stellungen bislang ab. Wie belastbar und umsetzbar diese Vorschläge sind, lässt sich aus den Quellen nicht abschließend bewerten." }
        ]}
      ],
      reaction: "Mehr zur militärischen Eskalation am Golf in Meldung 10.",
      terms: [],
      followups: ["chain:oil-to-markets"],
      sources: [
        { title: "Euromaidan Press: EU leaders push Ukraine's €45 billion loan to December as three of 27 states hold out, Germany's Merz ties the bloc's budget to it", url: "https://euromaidanpress.com/2026/11/27/eu-leaders-push-ukraines-e45-billion-loan-to-december-as-three-of-27-states-hold-out-germanys-merz-ties-the-blocs-budget-to-it/" },
        { title: "Euronews: EU summit – leaders ready to spar over new budget and Ukraine aid", url: "https://www.euronews.com/2026/11/26/eu-summit-leaders-ready-to-spar-over-new-budget-and-ukraine-aid" },
        { title: "MPR News: Zelenskyy urges US to pressure Putin and questions Trump's reference to Putin as a friend", url: "https://www.mprnews.org/story/2026/11/27/zelenskyy-urges-us-to-pressure-putin-and-questions-trumps-reference-to-putin-as-a-friend" },
        { title: "Al Jazeera: Ukraine rejects 'unfavourable compromises' as it frees more territory", url: "https://www.aljazeera.com/news/2026/11/27/ukraine-rejects-unfavourable-compromises-as-it-frees-more-territory" }
      ]
    },
    /* 10 GEOPOLITIK: GOLF-ESKALATION/HOUTHI-ANGRIFFE */
    {
      id: "golf-iran-eskalation-houthi-angriffe-saudi-raffinerien-11-26", cats: ["geo", "world"], when: "Angriffe 18.–26.11.2026",
      headline: "Huthi-Rebellen greifen saudische Großraffinerien an, Öltransporte durch die Straße von Hormus bleiben stark eingeschränkt",
      sec30: "Die vom Iran unterstützten Huthi-Rebellen im Jemen griffen am 25./26.11. nach eigenen Angaben Saudi-Arabiens größte Ölraffinerie Ras Tanura sowie die Raffinerie Jazan an; Satellitenbilder zeigten dichte Rauchwolken. Zuvor hatten die USA am 18.11. eine Raketenstellung auf der iranischen Insel Qeshm angegriffen, worauf Iran mit neuen Angriffen auf den US-Stützpunkt Ali Al-Salem in Kuwait und erneut auf Bahrain reagierte. UKMTO meldete am 25.11. einen weiteren Tanker-Zwischenfall nahe Oman. Der Schiffsverkehr durch die Straße von Hormus lag laut einer Analyse am 24.11. bei nur rund 9 % des Vorkriegsniveaus.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Huthi-Rebellen griffen am 25./26.11. die saudischen Raffinerien Ras Tanura und Jazan an. Zuvor hatten die USA eine Raketenstellung auf Qeshm Island angegriffen, Iran reagierte mit neuen Angriffen auf Kuwait und Bahrain. UKMTO meldete am 25.11. einen weiteren Tanker-Zwischenfall nahe Oman." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Ras Tanura und die saudische Ölinfrastruktur gehören zu den wichtigsten Exportpunkten weltweit; ein Angriff dort gilt laut Beobachtern als deutliche Eskalationsstufe gegenüber den bisherigen Tanker- und Stützpunktangriffen.",
            ask: [{ label: "Mehr zu Öl und Gas", ref: "s:15" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind die USA, Iran, die jemenitischen Huthi-Rebellen sowie Saudi-Arabien, Kuwait, Bahrain und die Vereinigten Arabischen Emirate. Eine gemeinsame Erklärung mehrerer Golfstaaten und der USA verurteilte die „wahllosen” iranischen Raketen- und Drohnenangriffe als „gefährliche Eskalation”.",
            ask: [{ label: "Was sind Ölfutures?", ref: "t:oil-future" }] }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der seit Ende Februar 2026 laufende Krieg zwischen USA/Israel und Iran bildet den Hintergrund. US-Vizepräsident J.D. Vance erklärte nach den US-Schlägen auf Qeshm, es solle kein „forever war” werden. Katar und Oman vermitteln laut Berichten weiterhin zwischen den USA und Iran, bislang ohne Durchbruch.",
            ask: [{ label: "Mehr zur Ukraine-Diplomatie", ref: "s:9" }] }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Brent stieg von einem Wochentief bei 86,68 Dollar am Montag auf rund 92 Dollar am Freitag, mit Berichten über Tageshochs von knapp 98 Dollar nach den Angriffsmeldungen; die genaue Freitagsschlussnotierung variiert zwischen den ausgewerteten Quellen. Die IEA erwartet für das vierte Quartal 2026 weiterhin einen globalen Angebotsüberschuss.",
            ask: [{ label: "Wie entwickelte sich der Ölpreis?", ref: "n:brent" }] }
        ]}
      ],
      reaction: "Mehr zur Ukraine-Diplomatie und zum EU-Gipfel in Meldung 9, zu Öl und Gas in Meldung 15.",
      terms: ["brent", "oil-future"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "e:brent-wti", "chain:oil-to-markets"],
      sources: [
        { title: "Al Jazeera: Kuwait, Bahrain face new Iran attacks after US strike on Qeshm Island", url: "https://www.aljazeera.com/news/2026/11/18/kuwait-bahrain-face-new-iran-attacks-after-us-strike-on-qeshm-island" },
        { title: "Time: Qeshm Island strikes – US, Iran, 'end forever war', Vance says", url: "https://time.com/article/2026/11/18/qeshm-island-strikes-us-iran-end-forever-war-vance/" },
        { title: "U.S. News: Yemen's Houthis say they attacked Saudi oil refinery and Riyadh financial district", url: "https://www.usnews.com/news/world/articles/2026-11-25/yemens-houthis-say-they-attacked-saudi-oil-refinery-and-riyadh-financial-district" },
        { title: "CNN: Houthi Saudi oil refinery strike – satellite imagery", url: "https://www.cnn.com/2026/11/26/middleeast/houthi-saudi-oil-refinery-strike-satellite-imagery-intl" },
        { title: "CNBC: Brent, WTI oil prices react to Hormuz and wider Middle East tensions", url: "https://www.cnbc.com/amp/2026/11/27/brent-oil-wti-hormuz-middle-east.html" }
      ]
    },
    /* 11 DEFENCE: RHEINMETALL CAPITAL MARKETS DAY/KNDS/SAFE */
    {
      id: "rheinmetall-capital-markets-day-mittelfristziele-gesenkt-11-27", cats: ["defence"], when: "Capital Markets Day 25.–27.11.2026 · SAFE-Antragsfrist 30.11.2026",
      headline: "Rheinmetall senkt 2030-Umsatzziel beim Capital Markets Day, Aktie legt trotzdem deutlich zu",
      sec30: "Rheinmetall senkte beim Capital Markets Day in Hamburg (25.–27.11.) sein 2030-Umsatzziel von rund 45 bis 50 auf 33 bis 37 Mrd. Euro, unter anderem wegen des verlorenen F126-Fregattenauftrags; die operative Margen-Zielmarke liegt künftig bei rund 20 % statt „über 20 %”. Die Aktie stieg trotzdem von 693,40 Euro (Vorwochentief) auf 791,10 Euro – ein Wochenplus von rund 14 %, da der Markt die Zielsenkung als realistischere Planung wertete. RENK erholte sich ähnlich deutlich. Der für 6,6 Mrd. Euro geplante Bund-Einstieg bei KNDS soll laut Berichten noch im November unterzeichnet werden; eine finale Bestätigung lag bis zum 28.11. nicht vor.",
      blocks: [
        { h: "Was wurde beim Capital Markets Day angekündigt?", items: [
          { tag: "fakt", text: "Rheinmetall senkte sein 2030-Umsatzziel von rund 45 bis 50 auf 33 bis 37 Mrd. Euro und die operative Margen-Zielmarke von „über 20 %” auf rund 20 %. Als Gründe nennen Berichte unter anderem den verlorenen F126-Fregattenauftrag (Marine-Segment 2030 nun mit 3,5 bis 4 statt rund 5 Mrd. Euro einkalkuliert) und eine um rund 2 Mrd. Euro niedrigere Planung im Fahrzeugsystem-Segment. Die Jahresguidance für 2026 (rund 13,2 Mrd. Euro Umsatz, rund 18,5 % operative Marge) wurde bestätigt.",
            ask: [{ label: "Mehr zu Rheinmetalls Geschäftsentwicklung", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie reagierte die Aktie, und was sagte Konzernchef Papperger?", items: [
          { tag: "position", text: "Konzernchef Armin Papperger sagte sinngemäß, die Gelegenheit habe sich nicht verändert, wohl aber die Art, wie der Konzern dafür plane – er verfolge bewusst einen vorsichtigen Ansatz mit Puffer gegen Verzögerungen. Die Aktie stieg trotz der gesenkten Ziele von 693,40 Euro (Vorwochentief) auf 791,10 Euro (+rund 14 % auf Wochensicht); mehrere Analysten senkten dennoch ihre Kursziele (u. a. RBC von 1.600 auf 1.300 Euro, Berenberg von 1.020 auf 900 Euro), 17 von 22 Analysten blieben bei „Kaufen”. RENK erholte sich im gleichen Zeitraum von 30,47 auf 35,35 Euro.",
            ask: [{ label: "Mehr zur Ukraine-Diplomatie", ref: "s:9" }] }
        ]},
        { h: "Wie steht es um den KNDS-Bund-Einstieg und SAFE?", items: [
          { tag: "unbestaetigt", text: "Der für rund 6,6 Mrd. Euro geplante 50-Prozent-Einstieg des Bundes bei KNDS soll laut Berichten noch im November unterzeichnet werden, der Vollzug wird für Dezember erwartet; eine finale Bestätigung der Unterschrift lag bis zum 28.11. nicht vor. Beim EU-Verteidigungsprogramm SAFE läuft die Antragsfrist für die zweite Runde über 21,3 Mrd. Euro unverändert bis zum 30.11.; ob Deutschland dafür einen Antrag einreicht, ist aus den Quellen nicht eindeutig ersichtlich." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass die Aktie trotz gesenkter Mittelfristziele deutlich zulegte, zeigt laut Beobachtern, dass der Markt die Zielsenkung eher als realistischere Planung denn als Warnsignal interpretierte – auch im Zusammenhang mit der breiten Markterholung dieser Woche (mehr in Meldung 1). Rheinmetall erhielt zudem am 27.11. einen Auftrag über 66 weitere Lynx-Schützenpanzer aus Rumänien im Wert von rund 738 Mio. Euro." }
        ]}
      ],
      reaction: "Mehr zur Ukraine-Diplomatie Meldung 9, zur Lage am Golf Meldung 10, zur Markterholung Meldung 1.",
      terms: [],
      followups: ["e:nato-target", "e:defence-order", "e:defence-stocks", "e:ma-steps"],
      sources: [
        { title: "CNBC: Rheinmetall stock, Capital Markets Day guidance and sales targets", url: "https://www.cnbc.com/2026/11/27/rheinmetall-stock-cmd-guidance-sales.html" },
        { title: "ad-hoc-news.de: Rheinmetall-Aktie – Konzern senkt Mittelfristziele für 2030", url: "https://www.ad-hoc-news.de/boerse/news/corporate-news/rheinmetall-aktie-konzern-senkt-mittelfristziele-fuer-2030/70564487" },
        { title: "Kyiv Independent: Rheinmetall may drop plans to build ammunition plant in Ukraine, CEO says", url: "https://kyivindependent.com/rheinmetall-may-drop-plans-to-build-ammunition-plant-in-ukraine-ceo-says/" },
        { title: "Handelsblatt: Rüstung – Bund zahlt 6,6 Milliarden Euro für KNDS-Einstieg", url: "https://www.handelsblatt.com/politik/deutschland/ruestung-bund-zahlt-66-milliarden-euro-fuer-knds-einstieg/100268563.html" }
      ]
    },
    /* 12 DEALS: CROWDSTRIKE/ZSCALER/SANOFI/INSMED/MARVELL-LUMENTUM */
    {
      id: "deals-crowdstrike-zscaler-sanofi-insmed-marvell-lumentum-11-24", cats: ["deals"], when: "CrowdStrike/Zscaler angekündigt 23.11.2026 · Sanofi/Insmed 24.11.2026",
      headline: "CrowdStrike übernimmt Zscaler für rund 44 Milliarden Dollar, Sanofi kauft Insmed für 41 Milliarden Dollar, Marvell-Lumentum-Spread weitet sich aus",
      sec30: "Der Cybersecurity-Anbieter CrowdStrike übernimmt Zscaler in einer reinen Aktientransaktion im Wert von rund 43,9 Mrd. Dollar (1,135 CrowdStrike-Aktien je Zscaler-Aktie) – laut Berichten der größte Deal in der Geschichte der Cybersecurity-Branche. Der Pharmakonzern Sanofi übernimmt das US-Biotech-Unternehmen Insmed für 41 Mrd. Dollar in bar (175 Dollar je Aktie, 46 % Prämie), um den erwarteten Patentverlust beim Mittel Dupixent zu kompensieren. Bei der bereits angekündigten Marvell-Lumentum-Fusion (ursprünglich 115 Mrd. Dollar) weitete sich der Kurs-Spread laut Berichten aus, nachdem beide Aktien seit Ankündigung deutlich gefallen waren.",
      blocks: [
        { h: "Was wurde bei CrowdStrike/Zscaler vereinbart?", items: [
          { tag: "fakt", text: "CrowdStrike übernimmt Zscaler in einer reinen Aktientransaktion: Zscaler-Aktionäre erhalten 1,135 CrowdStrike-Aktien je Zscaler-Aktie, Gesamtwert rund 43,9 Mrd. Dollar. Laut Berichten ist dies der größte Zusammenschluss in der Geschichte der Cybersecurity-Branche.",
            ask: [{ label: "Was ist ein Unternehmenswert (Enterprise Value)?", ref: "t:enterprise-value" }] }
        ]},
        { h: "Was wurde bei Sanofi/Insmed vereinbart?", items: [
          { tag: "fakt", text: "Sanofi übernimmt das US-Biotech-Unternehmen Insmed für 41 Mrd. Dollar in bar (175 Dollar je Aktie, eine Prämie von 46 % gegenüber dem vorherigen Kurs). Berichte nennen als Hintergrund, dass Sanofi damit einen erwarteten Patentverlust beim Mittel Dupixent im Bereich Immunologie kompensieren will." }
        ]},
        { h: "Wie steht es um die Marvell-Lumentum-Fusion?", items: [
          { tag: "unbestaetigt", text: "Marvell-Aktie und Lumentum-Aktie sind seit Ankündigung der 115-Mrd.-Dollar-Fusion laut Berichten jeweils rund 40 % bzw. 35 % gefallen, der Kurs-Spread zwischen dem rechnerischen Angebotswert und dem tatsächlichen Lumentum-Kurs hat sich dadurch weiter ausgeweitet. Als Hauptrisiko gilt laut Berichten eine laufende chinesische Kartellprüfung (SAMR), die 12 bis 18 Monate statt der üblichen 5 bis 9 Monate dauern könnte. Nächster Termin sind die Marvell-Quartalszahlen am 1.12.",
            ask: [{ label: "Mehr zum Merger-Arbitrage-Spread", ref: "e:deal-risks" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass trotz der volatilen Marktwoche weiterhin große Übernahmen angekündigt werden, zeigt laut Beobachtern, dass Unternehmen und Finanzinvestoren strategische Transaktionen unabhängig von kurzfristigen Kursschwankungen vorantreiben. Beim Marvell-Lumentum-Deal verdeutlicht der anhaltend hohe Spread, dass der Markt dem Abschluss zu den ursprünglichen Konditionen weiterhin mit Skepsis begegnet. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zu Private-Credit-Nachrichten in Meldung 13.",
      terms: ["enterprise-value", "ebitda", "closing"],
      followups: ["e:deal-risks", "e:ev-ebitda", "e:take-private-why"],
      deal: { value: "43,9 Mrd. $ (CrowdStrike/Zscaler) · 41 Mrd. $ (Sanofi/Insmed) · 115 Mrd. $ Enterprise Value, ursprünglich (Marvell/Lumentum)", buyer: "CrowdStrike · Sanofi · Marvell Technology", target: "Zscaler · Insmed · Lumentum Holdings", sector: "Cybersecurity · Pharma/Biotech · Halbleiter/optische Komponenten", type: "Aktien-für-Aktien-Fusion · Unternehmensübernahme (Cash) · Aktien-für-Aktien-Fusion" },
      sources: [
        { title: "TechCrunch: CrowdStrike to acquire Zscaler for $44 billion", url: "https://techcrunch.com/2026/11/23/crowdstrike-to-acquire-zscaler-for-44-billion/" },
        { title: "Bloomberg: Sanofi seals $41 billion Insmed deal to expand in immunology", url: "https://www.bloomberg.com/news/articles/2026-11-24/sanofi-seals-41-billion-insmed-deal-to-expand-in-immunology" },
        { title: "Bloomberg: GTCR said to weigh possible $50 billion Global Payments buyout", url: "https://www.bloomberg.com/news/articles/2026-11-20/gtcr-said-to-weigh-possible-50-billion-global-payments-buyout" }
      ]
    },
    /* 13 PRIVATE CREDIT: BDC-BEWERTUNGSDRUCK/FITCH-AUSFALLRATE */
    {
      id: "private-credit-bdc-ausfallraten-fitch-pik-11-24", cats: ["credit"], when: "Stand bis 24.11.2026",
      headline: "Anteil notleidender BDC-Kredite steigt weiter, Fitch meldet Rekord-Ausfallrate bei Direct Lending",
      sec30: "Der Anteil der Kredite in Portfolios von Business Development Companies (BDCs), die unter 90 Cent je Dollar gehandelt werden, stieg im dritten Quartal 2026 auf 7,40 % (von 7,23 % im Vorquartal); der Anteil unbarer PIK-Zinszahlungen sank leicht auf 11,30 %. Fitch meldete für Direct-Lending-Kredite eine rollierende Zwölf-Monats-Ausfallrate von 6,3 % – laut Berichten ein Rekordwert, wobei neun von zehn Fällen als „leise Restrukturierungen” statt klassische Insolvenzen eingeordnet wurden. Der Proskauer Private Credit Default Index blieb für das dritte Quartal bei 2,41 % unverändert, da neue Quartalsdaten erst im Januar 2027 erscheinen.",
      blocks: [
        { h: "Wie entwickelten sich Bewertungsabschläge und PIK-Anteil bei BDCs?", items: [
          { tag: "fakt", text: "Der Anteil der BDC-Kredite, die unter 90 Cent je Dollar gehandelt werden, stieg im dritten Quartal 2026 auf 7,40 % (Vorquartal: 7,23 %); der Anteil unbarer PIK-Zinszahlungen sank leicht auf 11,30 %.",
            ask: [{ label: "Was ist ein BDC?", ref: "t:bdc" }] }
        ]},
        { h: "Was zeigt der Fitch-Ausfallindex?", items: [
          { tag: "unbestaetigt", text: "Fitch meldete für Direct-Lending-Kredite eine rollierende Zwölf-Monats-Ausfallrate von 6,3 % – laut Berichten ein Rekordwert. Dabei wurden neun von zehn Fällen als „leise Restrukturierungen” eingeordnet, bei denen Kreditbedingungen angepasst werden, ohne dass eine formelle Insolvenz eintritt. Ob dies die tatsächliche Risikolage beschönigt oder eine sinnvolle Marktpraxis widerspiegelt, wird unterschiedlich bewertet und lässt sich aus den Quellen nicht abschließend klären.",
            ask: [{ label: "Was ist eine Ausfallrate?", ref: "t:default-rate" }] }
        ]},
        { h: "Gibt es Neuigkeiten bei BDC-Übernahmen?", items: [
          { tag: "fakt", text: "Zur bereits bekannten Übernahme der Investcorp Credit Management BDC (ICMB) durch BC Partners sowie zu den laufenden Prüfungen strategischer Optionen bei BlackRock TCP Capital und WhiteHorse Finance gab es in dieser Woche laut den ausgewerteten Quellen keine neue Entwicklung." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Bewertungsabschläge und Ausfallraten bei Direct-Lending-Krediten weiter steigen, während gleichzeitig keine neuen großen BDC-Übernahmen angekündigt wurden, deutet laut Beobachtern auf eine Konsolidierungspause nach der vorangegangenen Übernahmewelle hin – bei weiterhin erhöhtem Stress im Kreditbestand.",
            ask: [{ label: "Vom Zins zum Kreditausfall", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Mehr zu den CrowdStrike/Sanofi-Deals Meldung 12, zur Fed-Zinsdebatte Meldung 4.",
      terms: ["sofr", "credit-spread", "basispunkt", "direct-lending", "non-accrual", "default-rate", "bdc"],
      followups: ["e:private-credit-what", "e:sofr-spread", "e:credit-spread-why", "e:pc-rates", "e:nonaccrual-default", "chain:rates-to-credit"],
      widget: "sofr",
      sources: [
        { title: "Alternative Credit Investor: PIK falls for BDC debt as more loans slip below 90c", url: "https://alternativecreditinvestor.com/2026/11/24/pik-falls-for-bdc-debt-as-more-loans-slip-below-90c/" },
        { title: "Forbes/Fitch: US private credit defaults hit record 6.3% as quiet distress grows", url: "https://www.forbes.com/sites/mayrarodriguezvalladares/2026/10/29/us-private-credit-defaults-hit-record-63-as-quiet-distress-grows/" },
        { title: "Legal500/Proskauer: Proskauer's Private Credit Default Index reveals rate of 2.41% for Q3 2026", url: "https://www.legal500.com/intelligence/united-states/finance-and-banking/proskauers-private-credit-default-index-reveals-rate-of-241-for-q3-2026" },
        { title: "Bloomberg: BC Partners to Buy Investcorp BDC Amid Private Credit Shakeout", url: "https://www.bloomberg.com/news/articles/2026-11-11/bc-partners-to-buy-investcorp-bdc-amid-private-credit-shakeout" }
      ]
    },
    /* 14 TECHNOLOGIE: NVIDIA/JENSEN HUANG COMEBACK/ANTHROPIC */
    {
      id: "nvidia-jensen-huang-comeback-sec-ermittlung-anthropic-11-27", cats: ["tech"], when: "Huang-Wiedereinsetzung 23.11.2026 · Wochenschluss 27.11.2026",
      headline: "Nvidia-Vorstand setzt Jensen Huang nach elf Tagen wieder als CEO ein, Anthropic stabilisiert sich knapp über Ausgabepreis",
      sec30: "Nvidias Verwaltungsrat hatte Jensen Huang am 12.11. als President, CEO und Vorstandsmitglied abgesetzt; CFO Colette Kress übernahm interimistisch. Am 23.11. setzte der Vorstand Huang einstimmig wieder ein, die Aktie sprang zeitweise um mehr als 31 % auf rund 165 Dollar, fiel aber bis zum 27.11. wieder auf rund 138 bis 150 Dollar. Eine im Vorwoche gemeldete SEC-Ermittlung zu Nvidias Bilanzierungspraktiken bei der geografischen Umsatzzuordnung blieb laut Berichten ohne neue Entwicklung in dieser Woche. Die Anthropic-Aktie (Ticker ANT) schwankte zwischen rund 77 und 93 Dollar und schloss die Woche bei 91,88 Dollar – wieder über dem Ausgabepreis von 83 Dollar.",
      blocks: [
        { h: "Was geschah bei Nvidia mit CEO Jensen Huang?", items: [
          { tag: "fakt", text: "Nvidias Verwaltungsrat setzte Jensen Huang am 12.11. mit sofortiger Wirkung als President, CEO und Vorstandsmitglied ab; CFO Colette Kress übernahm interimistisch, laut einer Pflichtmitteilung (8-K) an die SEC. Am Montag, 23.11., setzte der Vorstand Huang nach nur elf Tagen einstimmig wieder als CEO ein.",
            ask: [{ label: "Mehr zu den US-Indizes", ref: "s:2" }] }
        ]},
        { h: "Was wurde als Grund für die ursprüngliche Absetzung berichtet?", items: [
          { tag: "unbestaetigt", text: "Mehrere Medien brachten die ursprüngliche Absetzung mit Berichten über private Verfehlungen Huangs in Verbindung; eine offizielle, detaillierte Bestätigung der genauen Gründe durch Nvidia selbst liegt in den ausgewerteten Quellen nicht vor." }
        ]},
        { h: "Wie reagierte die Aktie, und was ist bei der SEC-Ermittlung neu?", items: [
          { tag: "fakt", text: "Die Nvidia-Aktie sprang am 23.11. zeitweise um mehr als 31 % auf rund 165 Dollar, fiel aber bis zum Ende der Woche wieder auf rund 138 bis 150 Dollar – der Jahresverlust 2026 liegt laut Berichten weiterhin bei rund 20 %. Zur im Vorwoche gemeldeten SEC-Ermittlung (Fokus auf die geografische Umsatzzuordnung, unter anderem Umsätze über Singapur) gab es laut den ausgewerteten Quellen in dieser Woche keine neue Entwicklung; der nächste Pflicht-Bilanzbericht an die SEC ist bis zum 4.12. fällig.",
            ask: [{ label: "Was sind kundenspezifische Chips?", ref: "e:custom-chips" }] }
        ]},
        { h: "Wie entwickelte sich Anthropic, und was planen die Hyperscaler bei den KI-Investitionen?", items: [
          { tag: "fakt", text: "Die Anthropic-Aktie (Ticker ANT) schwankte im Wochenverlauf zwischen rund 77 und 93 Dollar und schloss am Freitag bei 91,88 Dollar – ein Wochenplus von rund 3,3 % und wieder über dem Ausgabepreis von 83 Dollar. Laut einer Schätzung dürften die fünf großen Hyperscaler 2026 zusammen rund 805 Mrd. Dollar für KI-Infrastruktur ausgeben, für 2027 werden rund 1,1 Billionen Dollar erwartet; Microsoft senkte sein Jahresziel leicht auf 170 Mrd. Dollar, Meta hob seine Spanne auf 135 bis 145 Mrd. Dollar an.",
            ask: [{ label: "Mehr zu den KI-Investitionen der Tech-Konzerne", ref: "e:ai-capex" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass eine Personalentscheidung bei einem einzelnen Unternehmen binnen eines Tages eine derart breite Marktbewegung auslösen konnte, unterstreicht laut Beobachtern, wie sensibel die Bewertung von KI-nahen Aktien 2026 auf Nachrichten rund um einzelne Schlüsselpersonen reagiert. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Mehr zur Marktreaktion in Meldung 1 und 2.",
      terms: ["ipo"],
      followups: ["e:ai-capex", "e:circular-financing", "e:custom-chips"],
      sources: [
        { title: "TechCrunch: Nvidia's Jensen Huang resigns, chipmaker names CFO Colette Kress as interim CEO", url: "https://techcrunch.com/2026/11/12/nvidias-jensen-huang-resigns-chipmaker-names-cfo-colette-kress-as-interim-ceo/" },
        { title: "CNBC: Nvidia reinstates Jensen Huang as CEO", url: "https://www.cnbc.com/2026/11/23/nvidia-jensen-huang-ceo.html" },
        { title: "NBC News: Nvidia reinstates Jensen Huang as CEO", url: "https://www.nbcnews.com/tech/tech-news/nvidia-reinstates-jensen-huang-rcna610864" },
        { title: "aktiencheck.de: Anthropic-Aktie Prognose – unter dem Ausgabepreis, Insider-Verkäufe", url: "https://aktiencheck.de/artikel/anthropic-aktie-prognose-unter-dem-ausgabepreis-insider-verkaeufe-und-15" },
        { title: "briefs.co: Microsoft trims AI capex outlook, Alphabet holds steady", url: "https://www.briefs.co/news/microsoft-trims-ai-capex-outlook-alphabet-holds-steady-neocl/" }
      ]
    },
    /* 15 ENERGIE: GASSPEICHER/TTF/OEL/OPEC+ */
    {
      id: "gasspeicher-ttf-oelpreis-houthi-opec-plus-vorbereitung-11-27", cats: ["energy"], when: "Stand 24.–27.11.2026 · OPEC+-Treffen 29.11.2026",
      headline: "Deutsche Gasspeicher fallen weiter, TTF-Preis bleibt wegen Troll-Ausfall volatil, OPEC+ bereitet Entscheidung über 2027-Förderquoten vor",
      sec30: "Die deutschen Gasspeicher fielen weiter von rund 56,5 % (21.11.) auf rund 53,8 bis 55,3 % zum Wochenende – deutlich unter dem Vorjahreswert von 72,47 % am selben Tag. Der TTF-Gaspreis für Dezember-Lieferung schwankte wegen eines erneuten Ausfalls am norwegischen Troll-Feld zwischen rund 82 und 88 Euro pro Megawattstunde. Brent-Öl stieg von einem Wochentief bei 86,68 Dollar am Montag auf rund 92 Dollar am Freitag, nachdem jemenitische Huthi-Rebellen am 25./26.11. saudische Großraffinerien angegriffen hatten (mehr in Meldung 10). Alle 21 OPEC+-Mitglieder treffen sich am 29.11. online, um über die Förderquoten für 2027 zu entscheiden.",
      blocks: [
        { h: "Wie ist der Füllstand der deutschen Gasspeicher?", items: [
          { tag: "fakt", text: "Die deutschen Gasspeicher fielen von rund 56,5 % am 21.11. auf rund 55,3 % am 24.11. und weiter auf rund 53,8 bis 54,45 % zum Wochenende – deutlich unter dem Vorjahreswert von 72,47 % am selben Tag 2025. Die gesetzlichen Zielvorgaben zum 1.11. wurden laut Berichten mit nur rund 61 % deutlich verfehlt.",
            ask: [{ label: "Was ist LNG?", ref: "t:lng" }] }
        ]},
        { h: "Wie entwickelte sich der Gaspreis?", items: [
          { tag: "fakt", text: "Der TTF-Gaspreis (Dezember-Kontrakt) schwankte im Wochenverlauf zwischen rund 82 und 88 Euro pro Megawattstunde. Berichte nennen einen erneuten Ausfall am norwegischen Troll-Feld – Norwegens größtem Gasfeld – als Treiber für zwischenzeitliche Preisspitzen, bevor sich der Preis zum Wochenende hin wieder etwas entspannte.",
            ask: [{ label: "Was ist der TTF-Preis?", ref: "t:ttf" }] }
        ]},
        { h: "Wie entwickelte sich der Ölpreis, und was steht bei OPEC+ an?", items: [
          { tag: "fakt", text: "Brent stieg von einem Wochentief bei 86,68 Dollar am Montag auf rund 92 Dollar am Freitag, nachdem Huthi-Rebellen am 25./26.11. die saudischen Raffinerien Ras Tanura und Jazan angegriffen hatten; WTI notierte zuletzt bei rund 83 Dollar. Alle 21 OPEC+-Mitglieder treffen sich am Sonntag, 29.11., online, um über die Förderquoten für 2027 zu entscheiden; die aktuellen Quoten laufen zum Jahresende aus. Analysten erwarten für Januar 2027 zunächst unveränderte Fördermengen; Irak und Kasachstan drängen laut Berichten auf höhere Kapazitätsschätzungen.",
            ask: [{ label: "Was ist OPEC+?", ref: "t:opec-plus" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass der Ölpreis nach den Huthi-Angriffen auf saudische Raffinerien deutlicher reagierte als zuvor auf die Tanker- und Stützpunktangriffe am Golf, zeigt laut Beobachtern, dass Angriffe auf Förder- und Raffinerieinfrastruktur direkter als Risiko für das tatsächliche Angebot wahrgenommen werden. Bei Gas überwiegt dagegen weiterhin die Sorge vor einem knappen Winter in Europa angesichts der niedrigen Speicherstände.",
            ask: [{ label: "Vom Konflikt zur Börse", ref: "chain:oil-to-markets" }] }
        ]}
      ],
      reaction: "Mehr zur Eskalation am Golf in Meldung 10.",
      terms: ["brent", "wti", "opec-plus", "ttf", "lng"],
      followups: ["e:gas-ttf", "e:energy-germany", "e:opec-plus-why", "e:oil-future"],
      sources: [
        { title: "ms-aktuell.de: Gasspeicher-Füllstand, 22.11.2026", url: "https://ms-aktuell.de/welt/gasspeicher-fuellstand-22-11-2026/" },
        { title: "netz-trends.de: Gasspeicher-Füllstand November 2026", url: "https://www.netz-trends.de/gasspeicher-fuellstand-november-2026/" },
        { title: "serbia-energy.eu: Troll outage and cold forecasts lift TTF 7% as Norway's flows wobble", url: "https://serbia-energy.eu/troll-outage-and-cold-forecasts-lift-ttf-7-as-norways-flows-wobble-2/" },
        { title: "esyoil.com: Huthis greifen größte saudische Raffinerie an, Ölpreis steigt", url: "https://www.esyoil.com/news/huthis-greifen-groesste-saudische-raffinerie-an-oelpreis-steigt?id=109318" },
        { title: "ICIS: Oil falls on supply glut concerns, eyes on 29 Nov OPEC+ meeting", url: "https://www.icis.com/explore/resources/news/2026/11/25/11243387/oil-falls-on-supply-glut-concerns-eyes-on-29-nov-opec-meeting&gsessionid=vUWZX55lButqK1QxL90sxVaC-NYQweIB4niYCMOSU-cMphHHTfj6sg/" }
      ]
    }
  ],

  /* ─────────────────────────── AKTUELLER ZUSAMMENHANG ─────────────────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "Der DAX stieg am Freitag um 0,90 % auf 25.441,24 Punkte, der Wochengewinn lag bei 2,6 % – nach dem Einbruch der Vorwoche. Der Euro Stoxx 50 gewann 1,24 % am Tag bzw. 2,5 % auf Wochensicht." },
    "why-markets-move": { tag: "einordnung", story: 2, text: "Die Wiedereinsetzung von Nvidia-Chef Jensen Huang am 23.11. löste eine breite Rally bei Aktien aus: S&P 500 +5,6 %, Nasdaq +6,7 %, Dow +5,5 % auf Wochensicht." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die US-10-Jahres-Rendite stieg im Zuge der Risikofreude auf rund 4,90 bis 4,94 %; die Bund-Rendite gab leicht auf rund 3,26 bis 3,28 % nach." },
    "yield-stocks": { tag: "einordnung", story: 4, text: "Am Terminmarkt gilt eine Fed-Zinserhöhung im Dezember inzwischen mit rund 98 bis 99 % Wahrscheinlichkeit als eingepreist – parallel zur Aktienrally dieser Woche." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold stieg am Freitag um rund 2,4 bis 3,1 % auf etwa 3.654 Dollar, Wochenplus rund 3,2 % – im Gleichschritt mit der breiten Risikofreude an den Aktienmärkten." },
    "eurusd-meaning": { tag: "unbestaetigt", story: 3, text: "Der Euro bewegte sich die Woche über weitgehend seitwärts bei rund 1,093 bis 1,096 Dollar; eine einheitliche Schlussnotierung lässt sich aus den Quellen nicht bestimmen." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin stieg binnen 24 Stunden um 1,63 % auf rund 61.500 bis 61.700 Dollar, Wochenplus rund 4,5 % – die erste Erholungswoche nach sieben Verlustwochen laut Berichten." },
    "inflation-what": { tag: "unbestaetigt", story: 6, text: "Der ifo-Geschäftsklimaindex stieg im November den siebten Monat in Folge auf 90,6 Punkte; zum deutschen Flash-Industrie-PMI liegen für November widersprüchliche Angaben zwischen 47,0 und 55,0 Punkten vor." },
    "inflation-expectations": { tag: "fakt", story: 4, text: "Die Kern-PCE-Inflation in den USA lag im Oktober bei 3,3 % – über der Fed-Zielmarke; das Verbrauchervertrauen stieg im November überraschend stark auf 103,3 Punkte." },
    "central-banks-why": { tag: "fakt", story: 5, text: "Die Staats- und Regierungschefs der Eurozone einigten sich am 26.11. auf Pablo Hernández de Cos als Nachfolger von EZB-Chefin Christine Lagarde." },
    "fed-hike": { tag: "position", story: 4, text: "Fed-Gouverneur Waller bekräftigte seine Forderung, im Dezember notfalls 50 statt 25 Basispunkte anzuheben, falls die Fed nicht klar auf Januar verweist." },
    "ecb-hike": { tag: "fakt", story: 5, text: "Der Terminmarkt preist eine EZB-Zinserhöhung von 2,50 auf 2,75 % am 17.12. mit rund 91 bis 95 % Wahrscheinlichkeit ein." },
    "debt-brake": { tag: "fakt", story: 7, text: "Die Nettokreditaufnahme im Kernhaushalt 2027 liegt bei 122,97 Mrd. Euro; der Bundeshaushalt wurde am 27.11. mit 316 zu 260 Stimmen beschlossen." },
    "why-oil-up-geo": { tag: "fakt", story: 10, text: "Jemenitische Huthi-Rebellen griffen am 25./26.11. die saudischen Raffinerien Ras Tanura und Jazan an; zuvor hatten die USA eine Raketenstellung auf der iranischen Insel Qeshm angegriffen." },
    "hormuz": { tag: "unbestaetigt", story: 10, text: "Der Schiffsverkehr durch die Straße von Hormus lag laut einer Analyse am 24.11. bei nur rund 9 % des Vorkriegsniveaus; UKMTO meldete am 25.11. einen weiteren Tanker-Zwischenfall nahe Oman." },
    "brent-wti": { tag: "unbestaetigt", story: 15, text: "Zu Brent kursieren für Ende November unterschiedliche Angaben zwischen rund 91,8 und 96,5 Dollar je Barrel; WTI notierte zuletzt bei rund 83 Dollar." },
    "opec-plus-why": { tag: "fakt", story: 15, text: "Alle 21 OPEC+-Mitglieder treffen sich am 29.11. online, um über die Förderquoten für 2027 zu entscheiden; Analysten erwarten für Januar 2027 zunächst unveränderte Fördermengen." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher fielen weiter auf rund 53,8 bis 55,3 %; der TTF-Gaspreis schwankte wegen eines erneuten Ausfalls am norwegischen Troll-Feld zwischen rund 82 und 88 Euro pro Megawattstunde." },
    "energy-germany": { tag: "fakt", story: 15, text: "Mit rund 54 % liegen die deutschen Gasspeicher deutlich unter dem Vorjahreswert von 72,47 % am selben Tag." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundeshaushalt 2027 (555,94 Mrd. Euro Ausgaben, Nettokreditaufnahme im Kernhaushalt 122,97 Mrd. Euro) wurde am 27.11. vom Bundestag beschlossen." },
    "rente-basics": { tag: "unbestaetigt", story: 8, text: "Die Kabinettsentscheidung zur Rentenreform bleibt für den 9. oder 16. Dezember vorgesehen; ein SPD-Referentenentwurf und ein Unions-Kompromissvorschlag („Respekt-Rente”) stehen sich weiterhin gegenüber." },
    "coalition-majority": { tag: "fakt", story: 8, text: "Aktuelle Sonntagsfragen sehen die AfD zwischen 26 und 29 %, die Union zwischen 19 und 21 % - die aktuelle Koalition hätte danach weiterhin keine Bundestagsmehrheit." },
    "nato-target": { tag: "fakt", story: 11, text: "Beim EU-Verteidigungsprogramm SAFE läuft die Antragsfrist für die zweite Runde über 21,3 Mrd. Euro unverändert bis zum 30.11." },
    "defence-order": { tag: "fakt", story: 11, text: "Rheinmetall erhielt am 27.11. einen Auftrag über 66 weitere Lynx-Schützenpanzer aus Rumänien im Wert von rund 738 Mio. Euro." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Die Rheinmetall-Aktie stieg von 693,40 Euro (Vorwochentief) auf 791,10 Euro am 27.11. - ein Wochenplus von rund 14 %, nachdem der Konzern beim Capital Markets Day sein 2030-Umsatzziel gesenkt hatte." },
    "ma-steps": { tag: "unbestaetigt", story: 11, text: "Der für 6,6 Mrd. Euro geplante Bund-Einstieg bei KNDS soll laut Berichten noch im November unterzeichnet werden; eine finale Bestätigung lag bis zum 28.11. nicht vor." },
    "ev-ebitda": { tag: "fakt", story: 12, text: "CrowdStrike übernimmt Zscaler in einer Aktientransaktion im Wert von rund 43,9 Mrd. Dollar; Sanofi kauft Insmed für 41 Mrd. Dollar in bar." },
    "deal-risks": { tag: "unbestaetigt", story: 12, text: "Beim Marvell-Lumentum-Deal weitete sich der Kurs-Spread laut Berichten weiter aus, nachdem beide Aktien seit Ankündigung deutlich gefallen waren; als Hauptrisiko gilt eine laufende chinesische Kartellprüfung." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Der Anteil der BDC-Kredite unter 90 Cent je Dollar stieg im dritten Quartal 2026 auf 7,40 %; Fitch meldete für Direct-Lending-Kredite eine Rekord-Ausfallrate von 6,3 %." },
    "nonaccrual-default": { tag: "unbestaetigt", story: 13, text: "Laut Fitch wurden neun von zehn Ausfällen im Private-Credit-Markt zuletzt als „leise Restrukturierungen” eingeordnet statt als klassische Insolvenzen." },
    "ai-capex": { tag: "fakt", story: 14, text: "Die fünf großen Hyperscaler dürften 2026 zusammen rund 805 Mrd. Dollar für KI-Infrastruktur ausgeben, für 2027 werden rund 1,1 Billionen Dollar erwartet." },
    "circular-financing": { tag: "fakt", story: 14, text: "Die im Vorwoche gemeldete SEC-Ermittlung zu Nvidias Bilanzierungspraktiken bei der geografischen Umsatzzuordnung blieb dieser Woche laut den ausgewerteten Quellen ohne neue Entwicklung." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 2,
      q: "Was löste die Erholungsrally an den US-Börsen in der Woche vom 23. bis 27.11.2026 vor allem aus?",
      options: [
        "Eine Zinssenkung der US-Notenbank Fed",
        "Ein neues Handelsabkommen zwischen den USA und China",
        "Die Wiedereinsetzung von Nvidia-Chef Jensen Huang als CEO nach elftägiger Abwesenheit",
        "Die offizielle Einstellung der SEC-Ermittlung gegen Nvidia"
      ],
      answer: 2,
      explain: "Nvidias Verwaltungsrat setzte Jensen Huang am 23.11. einstimmig wieder als CEO ein; die Aktie sprang zeitweise um mehr als 31 % und löste eine breite Rally bei KI- und Technologiewerten aus, die S&P 500, Nasdaq und Dow auf Wochensicht deutlich zulegen ließ."
    },
    {
      topic: "Deutschland", type: "Fakt", story: 7,
      q: "Mit welchem Ergebnis beschloss der Bundestag am 27.11.2026 den Bundeshaushalt 2027?",
      options: [
        "260 Ja- zu 316 Nein-Stimmen – der Haushalt wurde abgelehnt",
        "Einstimmig, ohne Gegenstimmen",
        "Der Haushalt wurde zur weiteren Beratung auf Dezember vertagt",
        "316 Ja- zu 260 Nein-Stimmen bei 54 nicht abgegebenen Stimmen"
      ],
      answer: 3,
      explain: "Der Bundestag beschloss den Bundeshaushalt 2027 am 27.11. in namentlicher Abstimmung mit 316 Ja- zu 260 Nein-Stimmen; CDU/CSU und SPD stimmten mehrheitlich zu, AfD, Grüne und Linke stimmten geschlossen dagegen."
    },
    {
      topic: "Energie", type: "Zusammenhang", story: 10,
      q: "Angenommen, Angriffe auf saudische Ölraffinerien wie die vom 25./26.11.2026 auf Ras Tanura und Jazan würden sich in den kommenden Wochen fortsetzen. Was wird laut der Logik dieser Woche für den Ölpreis am ehesten wahrscheinlicher?",
      options: [
        "Zusätzlicher Aufwärtsdruck auf den Ölpreis, wie schon bei den Angriffen auf Ras Tanura und Jazan zu beobachten war, auch wenn die IEA weiterhin einen globalen Angebotsüberschuss erwartet",
        "Der Ölpreis würde unabhängig davon garantiert fallen",
        "Nur der Goldpreis würde reagieren, der Ölpreis nicht",
        "Der Ölpreis würde automatisch auf null fallen"
      ],
      answer: 0,
      explain: "Nach den Huthi-Angriffen auf die Raffinerien Ras Tanura und Jazan stieg Brent von seinem Wochentief bei 86,68 Dollar auf rund 92 Dollar – Angriffe auf Förder- und Raffinerieinfrastruktur werden laut Beobachtern direkter als Risiko für das tatsächliche Angebot wahrgenommen als reine Tankerzwischenfälle."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 5,
      q: "Wen wählten die Staats- und Regierungschefs der Eurozone am 26.11.2026 als Nachfolger von EZB-Chefin Christine Lagarde?",
      options: [
        "Pablo Hernández de Cos",
        "Christopher Waller",
        "Kevin Warsh",
        "Klaas Knot"
      ],
      answer: 0,
      explain: "Die Staats- und Regierungschefs einigten sich auf den Spanier Pablo Hernández de Cos, aktuell Generaldirektor der Bank für Internationalen Zahlungsausgleich; der Niederländer Klaas Knot erhielt die notwendige politische Unterstützung nicht."
    },
    {
      topic: "Technologie", type: "Zusammenhang", story: 14,
      q: "Angenommen, der Nvidia-Vorstand hätte Jensen Huang am 23.11.2026 nicht wieder als CEO eingesetzt. Was wäre laut der Logik dieser Woche für die breite Markterholung bei Aktien am ehesten wahrscheinlicher gewesen?",
      options: [
        "Die Markterholung wäre exakt gleich stark ausgefallen, da Personalentscheidungen laut den Quellen keinen Einfluss auf Indizes haben",
        "Eine schwächere oder ausbleibende Erholung wäre wahrscheinlicher gewesen, da die Wiedereinsetzung Huangs laut Berichten der unmittelbare Auslöser für den Kurssprung bei Nvidia und die anschließende branchenweite Rally war",
        "Der DAX wäre davon völlig unberührt geblieben",
        "Bitcoin hätte garantiert einen neuen Rekordstand erreicht"
      ],
      answer: 1,
      explain: "Die Nvidia-Aktie sprang unmittelbar nach der Wiedereinsetzung Huangs am 23.11. um mehr als 31 % und zog laut Berichten KI- und Chipwerte branchenweit mit nach oben, was maßgeblich zur Wochenerholung von S&P 500, Nasdaq, Dow sowie DAX und Euro Stoxx 50 beitrug."
    }
  ]
};
