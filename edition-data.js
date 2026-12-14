// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-14",
  dateLabel: "Montag, 14. Dezember 2026",
  updatedLabel: "Recherchestand 14.12.2026",
  marketNote: "Diese Ausgabe entsteht am Montagmorgen, 14.12.2026, vor Handelsbeginn in Europa. Zu Montagskursen lag bei der Recherche kein belastbarer Bericht vor; alle Indexstände sind daher Schlussstände vom Freitag, 11.12.2026 (DAX/Xetra, Euro Stoxx 50, Dow, S&P 500, Nasdaq). Der Bitcoin-Wert vom Samstag stammt aus einer Quelle (Kalshi-Bericht, 08:00 UTC) und ist nicht unabhängig bestätigt. Bei Rendite zehnjähriger US-Staatsanleihen, Bund-Rendite, Gold, EUR/USD, Brent und Bitcoin weichen die Quellen je nach Anbieter und Zeitpunkt leicht voneinander ab; angegeben sind jeweils die am besten belegten Werte, Abweichungen sind vermerkt. Bitcoin handelt durchgehend.",

  top: [
    { text: "Zum Wochenstart steht der DAX nach dem Freitagsschluss bei 25.315,60 Punkten (-1,13 %, Wochenminus rund 2,3 %); ms-aktuell nennt eine Woche mit mehreren Notenbankentscheidungen, darunter die der EZB am Donnerstag, 17.12. Berichte nennen Zinssorgen und Zweifel an der Finanzierung von KI-Projekten als Hintergründe der Verluste.", ref: "s:1" },
    { text: "Im Ukraine-Krieg sagte US-Präsident Trump am Freitag, Russland habe Feiertags-Waffenruhen vom 31.12. bis 2.1. und vom 6. bis 8.1. zugestimmt; Selenskyj unterstützt den Vorschlag, eine Ausweitung auf den 24. bis 26.12. wird laut Axios noch geprüft. Eine Bestätigung aus Moskau ist in den geprüften Quellen nicht belegt.", ref: "s:10" },
    { text: "An der Wall Street erholten sich Nasdaq (+1,09 %) und S&P 500 (+0,28 %) am Freitag teilweise vom Ausverkauf des Vortags, der Dow Jones gab um 0,31 % nach; für die Woche stehen bei Dow und S&P 500 Verluste von mehr als 3 %. Brent fiel am Freitag um rund 5 % auf etwa 85 Dollar.", ref: "s:2" },
    { text: "Die EZB entscheidet am Donnerstag, 17.12.; alle 71 von Reuters befragten Ökonomen erwarten eine Erhöhung des Einlagensatzes von 2,50 % auf 2,75 %. Bei der Bank of England am selben Tag erwarteten in einer Reuters-Umfrage 30 von 56 Ökonomen unveränderte 4,00 %, 26 eine Erhöhung.", ref: "s:6" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.315,60 Pkt.", change: "-289,45 Pkt. / -1,13 % ggü. Donnerstagsschluss (25.605,05 Pkt.)", dir: "down", asof: "Schlussstand Fr 11.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Minus heißt, die 40 Firmen wurden zusammen niedriger bewertet als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Laut Handelsblatt liegt der DAX seit Wochenbeginn rund 2,3 % im Minus (finanzen.at nennt rund 2,5 %). Das Tagestief bei Xetra lag laut finanzen.ch bei 24.890,77 Punkten, das Jahreshoch bei 27.001,67 Punkten." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte (Handelsblatt, dpa-AFX, ad-hoc-news):",
        items: [
          "Zinssorgen nach der Fed-Zinserhöhung vom Mittwoch und dem Ausblick auf weitere Schritte 2027 (mehr in Meldung 4).",
          "Zweifel an der Finanzierung von KI-Projekten, besonders bei kleineren Betreibern von Rechenzentren (mehr in Meldung 14).",
          "Die Verluste an der Wall Street vom Vortag (mehr in Meldung 2)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zum Handelstag in Europa in Meldung 1.", ref: "s:1" },
        { area: "Wirtschaft", text: "Die EZB-Entscheidung am 17.12. steht in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "ad-hoc-news: Dax fällt 1,1 Prozent und schließt bei 25.315,6 Punkten", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-faellt-1-1-prozent-und-schliesst-bei-25-315-6-punkten/70666281" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "6.075,43 Pkt.", change: "-45,53 Pkt. / -0,74 % ggü. Donnerstagsschluss (6.120,96 Pkt.)", dir: "down", asof: "Schlussstand Fr 11.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Woche", text: "Der Index verlor laut dpa-AFX im Wochenverlauf 2,0 %. Zeitweise lag er am Freitag mehr als 2 % im Minus, bevor die Erholung in den USA die Verluste verringerte." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Zinssorgen und Ängste vor Problemen bei der KI-Finanzierung, vor allem bei kleineren, weniger finanzstarken Betreibern von KI-Rechenzentren.",
          "Der Sektor Öl und Gas war wegen des fallenden Ölpreises Schlusslicht; Reise- und Freizeitwerte stiegen (Air France-KLM +7,0 %, Ryanair gut +7 %)."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel am Freitag siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "ARIVA/dpa-AFX: ROUNDUP Aktien Europa Schluss – Verluste verringert dank Erholung in den USA", url: "https://www.ariva.de/news/roundup-aktien-europa-schluss-verluste-verringert-dank-12239026" }
    },
    "sp500": {
      label: "S&P 500", value: "7.066,17 Pkt.", change: "+19,60 Pkt. / +0,28 % ggü. Donnerstagsschluss (7.046,57 Pkt.)", dir: "up", asof: "Schlussstand Fr 11.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser für den US-Aktienmarkt. Die Veränderung zeigt, ob diese Firmen zusammen höher oder niedriger bewertet wurden als zuvor.",
      compare: [
        { label: "Woche", text: "Für die Woche verlor der S&P 500 laut Yahoo Finance 3,2 %. Am Donnerstag war er um 2,91 % gefallen und lag damit 9,88 % unter seinem Rekord von 7.818,93 Punkten vom 6.10.2026." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund der Erholung und der Wochenverluste:",
        items: [
          "Die Erholung am Freitag machte laut Berichten einen Teil des Donnerstags-Ausverkaufs wett; Technologiewerte stiegen.",
          "Anleger fürchten laut Yahoo Finance, dass die Fed 2027 weiter die Zinsen anhebt, nachdem die Inflation im November bei 3,7 % lag.",
          "Der Baustopp bei einem von Nscale geplanten Rechenzentrum belastete die Stimmung für KI-Werte (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Details zu den US-Indizes in Meldung 2.", ref: "s:2" },
        { area: "Tech", text: "Der Nscale-Baustopp und die Nvidia-Meldung stehen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "CNBC: Nasdaq jumps 1% Friday as tech stocks rally, but index notches losing week", url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "23.587,96 Pkt.", change: "+253,62 Pkt. / +1,09 % ggü. Donnerstagsschluss (23.334,34 Pkt.)", dir: "up", asof: "Schlussstand Fr 11.12.26", story: 2,
      means: "Der Nasdaq Composite enthält viele Technologie- und Wachstumsunternehmen. Er schwankt oft stärker als breitere Indizes, weil Wachstumswerte empfindlich auf Zinsen und Erwartungen reagieren.",
      compare: [
        { label: "Woche", text: "Laut Yahoo Finance verlor die Nasdaq im Wochenverlauf 2,5 %; CNBC schreibt, sie liege weniger als einen Prozentpunkt davon entfernt, ihr Jahresplus 2026 zu verlieren." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Technologiewerte erholten sich teilweise vom Donnerstag, als die Nasdaq 3,03 % verloren hatte.",
          "Nvidia stieg am Freitag, liegt aber laut Berichten weiterhin fast die Hälfte unter dem Rekordhoch vom 6. Oktober."
        ]
      },
      important: [
        { area: "Technologie", text: "Zu Nvidia und Nscale siehe Meldung 14.", ref: "s:14" }
      ],
      whyRef: "chain:nasdaq-why",
      source: { title: "CNBC: Nasdaq jumps 1% Friday as tech stocks rally, but index notches losing week", url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html" }
    },
    "dow": {
      label: "Dow Jones", value: "48.993,88 Pkt.", change: "-154,71 Pkt. / -0,31 % ggü. Donnerstagsschluss (49.148,59 Pkt.)", dir: "down", asof: "Schlussstand Fr 11.12.26", story: 2,
      means: "Der Dow Jones enthält 30 große US-Konzerne. Er ist kursgewichtet und bewegt sich daher anders als S&P 500 oder Nasdaq.",
      compare: [
        { label: "Woche", text: "Der Dow verlor laut Yahoo Finance im Wochenverlauf 3,5 %. Am Donnerstag war er um 3,13 % (1.586,58 Punkte) gefallen, das war laut Berichten der größte Tagesverlust seit dem 5. November." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Öl- und Energiewerte gaben mit dem Ölpreis nach: Chevron und ExxonMobil verloren laut CNBC jeweils mehr als 5 %.",
          "Fluggesellschaften stiegen laut Yahoo Finance mit dem fallenden Ölpreis um etwa 8 bis 11 %."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu den US-Indizes in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "CNBC: Nasdaq jumps 1% Friday as tech stocks rally, but index notches losing week", url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html" }
    },
    "eurusd": {
      label: "EUR/USD", value: "ca. 1,079 bis 1,082 $", change: "Quellen uneinheitlich: ca. +0,5 % auf 1,082 $ (aktiencheck) bzw. 1,0791 $ am Freitagabend (severint)", dir: "up", asof: "Fr 11.12.26, unterschiedliche Zeitpunkte", story: 3,
      means: "Der Kurs sagt, wie viele US-Dollar ein Euro kostet. Steigt er, wird der Euro im Verhältnis zum Dollar mehr wert.",
      compare: [
        { label: "Quellenlage", text: "Eine Quelle nennt 1,0822 Dollar, eine andere 1,0777 Dollar; die Abweichung dürfte vom Zeitpunkt abhängen (unbestätigt)." }
      ],
      moved: {
        intro: "Berichte nennen:",
        items: [
          "Der Euro hatte am Donnerstag nach den US-Inflationsdaten unter 1,08 Dollar nachgegeben und erholte sich am Freitag."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr zu Devisen, Gold und Öl in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:eurusd-meaning",
      source: { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (11. Dezember 2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-11-dezember-2026" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "ca. 4,88 %", change: "ca. 4 Basispunkte niedriger als am Vortag (ca. 4,92 %); Swingfolio nennt 4,883 % und im Wochenverlauf -13,9 Basispunkte (von 5,022 %)", dir: "down", asof: "Fr 11.12.26 (kein amtlich bestätigter Schlusswert)", story: 3,
      means: "Die Rendite zehnjähriger US-Staatsanleihen ist der Zins, den der Markt für zehn Jahre Leihe an den Staat verlangt. Sinkt sie, steigen die Kurse der Anleihen.",
      compare: [
        { label: "Quellenlage", text: "Yahoo Finance zeigt 4,883 %; CNBC schreibt von rund 4 Basispunkten Rückgang im frühen Handel. Ein bestätigter offizieller Schlusswert für den 11.12. lag nicht vor (unbestätigt). Am 9.12. lag die Rendite laut Treasury-Daten bei 4,92 %." }
      ],
      moved: {
        intro: "CNBC nennt als Hintergrund:",
        items: [
          "Die Renditen von Staatsanleihen gaben weltweit nach, als Anleger Sicherheit suchten."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Zum Fed-Ausblick siehe Meldung 4.", ref: "s:4" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "Yahoo Finance: Stock market today – Dow, S&P 500, Nasdaq post weekly losses", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "ca. 3,12 %", change: "ca. 2 Basispunkte niedriger als am Donnerstag (3,14 %)", dir: "down", asof: "Fr 11.12.26 (Anleihemarkt Europa)", story: 3,
      means: "Die Bund-Rendite ist der Zins zehnjähriger Bundesanleihen. Sie dient als Maßstab für Zinsen im Euroraum.",
      compare: [
        { label: "Quellenlage", text: "dpa-AFX (ARIVA) nennt 3,12 %, aktiencheck 3,13 %, boerse.de/dpa-AFX 3,19 % bei einem Bund-Future von 124,54 Punkten; der Wert 3,19 % ist nicht eindeutig datiert (unbestätigt)." }
      ],
      moved: {
        intro: "dpa-AFX nennt als Hintergrund der Kursgewinne bei Bundesanleihen:",
        items: [
          "Die Schwäche der Aktienmärkte und gestiegene Risikoaversion.",
          "Der sinkende Ölpreis: Anhaltend sinkende Ölpreise würden die Inflationsgefahren senken. Eine EZB-Erhöhung im Dezember gilt als eingepreist, eine weitere im März noch als wahrscheinlich."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung am 17.12. in Meldung 6.", ref: "s:6" }
      ],
      whyRef: "e:yield-meaning",
      source: { title: "ARIVA/dpa-AFX: Deutsche Anleihen – Kursgewinne, Aktienmarktschwäche stützt", url: "https://www.ariva.de/news/deutsche-anleihen-kursgewinne-aktienmarktschwaeche-stuetzt-12238371" }
    },
    "gold": {
      label: "Gold", value: "ca. 3.720 bis 3.745 $/Unze", change: "Berichte uneinheitlich: ca. +1 % (aktiencheck), kaum verändert (Yahoo-Ticker) bzw. -1,05 % beim Februar-Future (3.743,70 $, Swingfolio)", dir: "flat", asof: "Fr 11.12.26, unterschiedliche Zeitpunkte", story: 3,
      means: "Gold gilt vielen Anlegern als Wertspeicher. Der Preis in Dollar je Feinunze reagiert oft auf Zinsen, Dollar und Risikostimmung.",
      compare: [
        { label: "Quellenlage", text: "aktiencheck nennt rund 3.722 Dollar (+ rund 1 %), ein anderer Bericht 3.716 Dollar (+0,89 %), der Yahoo-Ticker 3.744,50 Dollar (-0,03 %), Eurasia Business News 3.726 Dollar. Die Angaben unterscheiden sich nach Zeitpunkt und Anbieter (unbestätigt)." }
      ],
      moved: {
        intro: "Berichte nennen:",
        items: [
          "Einzelne Berichte sehen den Goldpreis am Freitag nach dem Rückgang vom Vortag leicht erholt; als Ursache sind keine belastbaren Angaben in den Quellen genannt."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:gold-why",
      source: { title: "wallstreet-online: Rohstoffpreise im Überblick – Goldpreis, Silberpreis, Ölpreis (11.12.2026)", url: "https://www.wallstreet-online.de/nachricht/21827594-rohstoffpreise-ueberblick-goldpreis-silberpreis-oelpreis-aktuell-rohstoffe-11-12-2026" }
    },
    "brent": {
      label: "Brent", value: "ca. 84,77 $/Barrel", change: "ca. -5 bis -6 % ggü. Donnerstagsschluss (90,18 $); Woche laut Swingfolio -7,49 %", dir: "down", asof: "Fr 11.12.26, Handelsende (Februar-Kontrakt)", story: 3,
      means: "Brent ist die wichtigste europäische Rohöl-Sorte. Ihr Preis beeinflusst Benzin, Heizöl, Transportkosten und damit Inflation und Unternehmensgewinne.",
      compare: [
        { label: "Niveau", text: "Zeitweise fiel Brent laut dpa-AFX erstmals seit August unter 85 Dollar; seit Montag beträgt das Minus mehr als 6 %. Das Vorkriegsniveau lag laut einem Bericht bei etwa 72 Dollar." },
        { label: "Quellenlage", text: "85,46 Dollar (Börsen-Zeitung/dpa-AFX, Nachmittag), 85,11 Dollar (-5,6 %, ein Bericht), rund 83 Dollar (Yahoo, später) und 88,32 Dollar (CNBC, spätere Handelsphase, nach Erholung) weichen voneinander ab (unbestätigt)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Hoffnung auf Entspannung im Iran-Krieg nach dem Regierungswechsel in Israel und der Resolution des US-Repräsentantenhauses (mehr in Meldung 9).",
          "Risikoaversion nach den Aktienverlusten sowie ein Überschuss-Ausblick (Bloomberg); Goldman Sachs erwartet höhere Lieferungen aus dem Persischen Golf im Dezember.",
          "Die Internationale Energieagentur (IEA) spricht von anhaltender Schwäche der Nachfrage in wichtigen Märkten."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Der Hintergrund zu Iran und Israel steht in Meldung 9.", ref: "s:9" },
        { area: "Energie", text: "Zu Gas und Strom siehe Meldung 15.", ref: "s:15" }
      ],
      whyRef: "e:why-oil-up-geo",
      source: { title: "Börsen-Zeitung: Ölpreis fällt erstmals seit August unter 85 Dollar", url: "https://www.boersen-zeitung.de/kapitalmaerkte/oelpreis-faellt-erstmals-seit-august-unter-85-dollar" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "ca. 46.700 bis 48.100 $", change: "Fr: ca. -1 bis -3 % in 24 Stunden (ca. 46.700 $); Sa 12.12.: laut severint rund 48.086 $, laut Kalshi-Bericht (08:00 UTC) rund 47.474 $ (beides unbestätigt); Pandaforecast: 47.765 $", dir: "flat", asof: "Fr 11.12.26 / Sa 12.12.26, unterschiedliche Zeitpunkte", story: 3,
      means: "Bitcoin ist die größte Kryptowährung und handelt rund um die Uhr. Der Kurs schwankt stark und reagiert oft auf die allgemeine Risikostimmung.",
      compare: [
        { label: "Samstag", text: "Eine Börsenvorschau (severint.net) nennt für Samstag, 12.12., rund 48.086 Dollar; ein zweiter Beleg liegt nicht vor, der Wert gilt als unbestätigt." },
        { label: "Quellenlage Freitag", text: "Fortune nennt 46.684,83 Dollar (8 Uhr US-Ostküste), Coinbase-Daten 46.635 Dollar (-3,1 %), CoinGecko 46.521 Dollar (-3,45 %), Binance 47.101 Dollar, der Yahoo-Ticker 46.712,54 Dollar (-1,3 %). Einen verlässlichen Schlusswert gibt es bei Bitcoin nicht." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Mehrere Quellen nennen den Ausverkauf bei KI-Aktien sowie die Fed-Zinserhöhung und die Inflationszahlen als Belastung; einer meldet den Fear-and-Greed-Index bei 5 („Extreme Fear“)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr in Meldung 3.", ref: "s:3" }
      ],
      whyRef: "e:bitcoin-what",
      source: { title: "Fortune: Current price of Bitcoin for December 11, 2026", url: "https://fortune.com/article/price-of-bitcoin-12-11-2026/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX FREITAG */
    {
      id: "markets-dax-wochenschluss-12-11", cats: ["markets"], when: "Schlussstand Fr 11.12.2026",
      headline: "DAX schließt am Freitag 1,13 Prozent tiefer bei 25.315,60 Punkten – zeitweise unter 25.000",
      sec30: "Der DAX schloss am Freitag laut Xetra bei 25.315,60 Punkten, ein Minus von 1,13 % gegenüber dem Donnerstag (25.605,05 Punkte). Im Handelsverlauf lag er zeitweise unter der 25.000-Punkte-Marke (Tagestief 24.890,77 Punkte). Der Euro Stoxx 50 verlor 0,74 % auf 6.075,43 Punkte. Berichte nennen Zinssorgen und Zweifel an der Finanzierung von KI-Projekten als Hintergründe.",
      blocks: [
        { h: "Wie entwickelten sich die europäischen Börsen am Freitag?", items: [
          { tag: "fakt", text: "Der DAX ging laut ad-hoc-news bei 25.315,60 Punkten aus dem Handel (-1,13 %); das Tagestief lag laut finanzen.ch bei 24.890,77 Punkten. Das Jahreshoch liegt laut Handelsblatt/finanzen.at bei 27.001,67 Punkten. Auf Wochensicht liegt der Index rund 2,3 % (Handelsblatt) bzw. rund 2,5 % (finanzen.at) im Minus.",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] },
          { tag: "fakt", text: "Der Euro Stoxx 50 schloss laut dpa-AFX 0,74 % tiefer bei 6.075,43 Punkten (Wochenminus 2,0 %), zeitweise lag er mehr als 2 % im Minus. Der FTSE 100 fiel um 0,79 % auf 10.790,92 Punkte, der Schweizer SMI verlor 0,33 % auf 14.868,78 Punkte.",
            ask: [{ label: "Euro Stoxx 50 im Detail", ref: "n:eurostoxx50" }] },
          { tag: "unbestaetigt", text: "Ein finanzen.net-Roundup meldet, der DAX habe die 25.000-Punkte-Marke am Ende zurückerobert, während die Schlusszahlen das ebenfalls zeigen (25.315,60); die Quellen weichen in der Formulierung zum Tagesverlauf leicht ab." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Laut Handelsblatt belasteten steigende Zinsen und Zweifel an der Finanzierung von KI-Projekten, nachdem die US-Börsen am Vortag um etwa drei Prozent nachgegeben hatten. dpa-AFX nennt Sorgen vor allem bei kleineren, weniger finanzstarken Betreibern von KI-Rechenzentren; die Fed hatte am Mittwoch die Zinsen erhöht.",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }, { label: "Fed im Detail", ref: "s:4" }, { label: "KI-Finanzierung", ref: "s:14" }] },
          { tag: "position", text: "Marktbeobachter Timo Emden (CapTrader) beschrieb die Lage laut dpa-AFX als „Unsicherheitscocktail“, der die Hoffnung auf einen versöhnlichen Jahresendspurt zunichtemache." }
        ]},
        { h: "Welche Branchen und Werte bewegten sich anders?", items: [
          { tag: "fakt", text: "Der Sektor Öl und Gas war im Euro Stoxx 50 laut dpa-AFX Schlusslicht, da der Ölpreis deutlich nachgab. Reise- und Freizeitwerte setzten ihren Lauf fort (Air France-KLM +7,0 %, Ryanair gut +7 %, IAG gut +3 %). Banken und Versicherungen gaben deutlich nach; Siemens Energy, Schneider Electric und ABB verloren je rund 2 %.",
            ask: [{ label: "Wie wirken Ölpreise auf Aktien?", ref: "e:oil-stocks" }] },
          { tag: "fakt", text: "Aktiencheck nennt Symrise als defensiven Wert, der sich gut hielt; BMW und MTU zählten am Donnerstag zu den Gewinnern. Eine belastbare Gesamtliste der Gewinner und Verlierer für Freitag lag in den Quellen nicht vor." }
        ]},
        { h: "Was steht zum Wochenstart an?", items: [
          { tag: "fakt", text: "Laut ms-aktuell (Wochenausblick vom 12.12.) folgt auf die Kursverluste eine ereignisreiche Woche mit mehreren Notenbankentscheidungen; der wichtigste Termin für den DAX ist die EZB-Entscheidung am Donnerstag, 17.12., um 14:15 Uhr. Auch die Bank of England entscheidet in dieser Woche, für Montag nennt die Terminliste Quartalszahlen von Micron.",
            ask: [{ label: "EZB und Bank of England", ref: "s:6" }] },
          { tag: "unbestaetigt", text: "Zu den Terminen der KI-Quartalszahlen widersprechen sich die Quellen: ms-aktuell nennt Micron am Montag, ein Forex.com-Ausblick nennt Micron am 17.12. Ein Montagsstand des DAX lag bei der Recherche nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Verluste fielen am Freitag geringer aus als zwischenzeitlich, weil sich die US-Börsen erholten. Ob sich daraus eine Tendenz ergibt, ist offen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Öl/Gold/Renditen in Meldung 3, Fed in Meldung 4, EZB in Meldung 6, KI-Finanzierung in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "ad-hoc-news: Dax fällt 1,1 Prozent und schließt bei 25.315,6 Punkten", url: "https://www.ad-hoc-news.de/boerse/news/marktberichte/dax-faellt-1-1-prozent-und-schliesst-bei-25-315-6-punkten/70666281" },
        { title: "Handelsblatt: Dax aktuell – Dax schließt im Minus", url: "https://www.handelsblatt.com/finanzen/maerkte/marktberichte/dax-aktuell-dax-schliesst-im-minus-autowerte-legen-zu/100277000.html" },
        { title: "ARIVA/dpa-AFX: ROUNDUP Aktien Europa Schluss – Verluste verringert dank Erholung in den USA", url: "https://www.ariva.de/news/roundup-aktien-europa-schluss-verluste-verringert-dank-12239026" },
        { title: "aktiencheck.de: DAX-Analyse am Mittag – Erst unter 25.000 Punkte, dann die Gegenwehr", url: "https://aktiencheck.de/artikel/dax-analyse-am-mittag-deutsche-bank-siemens-volkswagen-symrise-2026-12-11" },
        { title: "ms-aktuell: DAX vor wichtiger Börsenwoche mit drei Zinsentscheidungen (12.12.2026)", url: "https://ms-aktuell.de/welt/dax-ausblick-12-12-2026/" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-wall-street-erholung-wochenverlust-12-11", cats: ["markets"], when: "Schlussstände Fr 11.12.2026",
      headline: "Wall Street: Nasdaq und S&P 500 erholen sich am Freitag, Dow leicht im Minus – Wochenverluste bleiben",
      sec30: "Zum Handelsschluss am Freitag lag die Nasdaq 1,09 % höher bei 23.587,96 Punkten, der S&P 500 gewann 0,28 % auf 7.066,17 Punkte, der Dow Jones verlor 154,71 Punkte (-0,31 %) auf 48.993,88 Punkte. Für die Woche liegen Dow und S&P 500 laut CNBC mehr als 3 % im Minus. Am Donnerstag waren die Indizes um rund 3 % gefallen.",
      blocks: [
        { h: "Wie schlossen die US-Indizes?", items: [
          { tag: "fakt", text: "Laut CNBC: Nasdaq Composite +1,09 % auf 23.587,96 Punkte, S&P 500 +0,28 % auf 7.066,17 Punkte, Dow Jones -154,71 Punkte (-0,31 %) auf 48.993,88 Punkte. Yahoo Finance nennt für die Woche ein Minus von 3,5 % (Dow), 3,2 % (S&P 500) und 2,5 % (Nasdaq).",
            ask: [{ label: "S&P 500 erklärt", ref: "n:sp500" }, { label: "Nasdaq erklärt", ref: "n:nasdaq" }, { label: "Dow erklärt", ref: "n:dow" }] },
          { tag: "unbestaetigt", text: "Im Tagesverlauf widersprachen sich die Berichte: Ein Bericht nannte den S&P 500 zeitweise bei -0,1 %, andere bei +0,6 %. Die genannten Schlusswerte stammen von CNBC/Yahoo Finance." }
        ]},
        { h: "Was war am Donnerstag passiert?", items: [
          { tag: "fakt", text: "Am Donnerstag schlossen der S&P 500 bei 7.046,57 Punkten (-2,91 %), der Dow bei 49.148,59 Punkten (-3,13 %, größter Tagesverlust seit 5.11.) und die Nasdaq bei 23.334,34 Punkten (-3,03 %). Laut AP gaben rund 95 % der S&P-500-Werte nach; der S&P 500 lag 9,88 % unter seinem Rekord vom 6.10.2026 (7.818,93 Punkte).",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }] },
          { tag: "unbestaetigt", text: "Quellen beschreiben den Inflationsbericht vom Donnerstag unterschiedlich: Eine Auswertung spricht von einem leichter als erwarteten Gesamtwert, BNN Bloomberg von einer hohen Inflationszahl; die Zahl selbst (3,7 %) ist übereinstimmend belegt." }
        ]},
        { h: "Was nennen Berichte als Gründe für den Freitag?", items: [
          { tag: "fakt", text: "Laut CNBC sorgte der Baustopp eines von Nscale geplanten, mit Anthropic verbundenen Rechenzentrums in West Virginia für Sorgen um die KI-Finanzierung; die Erholung machte einen Teil des Donnerstags-Ausverkaufs wett. Neocloud-Werte wie CoreWeave und Nebius fielen den zweiten Tag in Folge, Cybersecurity-Werte standen im Fokus.",
            ask: [{ label: "Nscale und Nvidia", ref: "s:14" }, { label: "Warum fällt die Nasdaq oft stärker?", ref: "chain:nasdaq-why" }] },
          { tag: "fakt", text: "Laut Yahoo Finance fielen Öl- und Energiewerte mit dem Ölpreis (Chevron und ExxonMobil je mehr als 5 %), Fluggesellschaften wie Delta, United und American stiegen um etwa 8 bis 11 %. Costco übertraf laut Yahoo die Gewinnerwartungen.",
            ask: [{ label: "Ölpreis im Detail", ref: "n:brent" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag:"einordnung", text: "Nach dem breiten Rückgang vom Donnerstag zeigte der Freitag eine teilweise Gegenbewegung bei Technologiewerten, aber keine einheitliche Richtung. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX und Euro Stoxx in Meldung 1, Öl/Gold/Renditen in Meldung 3, Fed in Meldung 4, Nscale/Nvidia in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "CNBC: Nasdaq jumps 1% Friday as tech stocks rally, but index notches losing week", url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html" },
        { title: "Yahoo Finance: Stock market today – Dow, S&P 500, Nasdaq post weekly losses after volatile sell-off", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html" },
        { title: "ceoeconomy: S&P 500 sinks 2.91% as Dow slides 3.13% and Nasdaq falls 3.03%", url: "https://ceoeconomy.com/article/nyse-market-close-2026-12-10" },
        { title: "Yahoo Finance: How major US stock indexes fared Thursday 12/10/2026", url: "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-214633896.html" }
      ]
    },
    /* 3 MÄRKTE: ÖL, GOLD, DEVISEN, ANLEIHEN, BITCOIN */
    {
      id: "markets-brent-gold-eurusd-renditen-bitcoin-12-11", cats: ["markets"], when: "Fr 11.12.2026, unterschiedliche Zeitpunkte",
      headline: "Brent fällt erstmals seit August unter 85 Dollar – Renditen geben nach, Euro und Gold etwas höher, Bitcoin bei rund 46.700 Dollar",
      sec30: "Der Ölpreis Brent lag am Freitagnachmittag bei rund 85 Dollar (etwa -5 %) und fiel zeitweise unter 85 Dollar, den tiefsten Stand seit August. Die Rendite zehnjähriger Bundesanleihen sank auf rund 3,12 %, die zehnjähriger US-Staatsanleihen auf rund 4,88 %. Der Euro kostete rund 1,08 Dollar, Gold rund 3.720 bis 3.745 Dollar, Bitcoin rund 46.700 Dollar. Die Quellen weichen je nach Zeitpunkt leicht ab.",
      blocks: [
        { h: "Was geschah am Ölmarkt?", items: [
          { tag: "fakt", text: "Laut dpa-AFX (Börsen-Zeitung) kostete Brent am Freitagnachmittag rund 85,46 Dollar je Barrel, etwa 5 % weniger als am Vortag; WTI lag bei 78,13 Dollar (-4,5 %). Seit Montag beträgt das Minus bei Brent mehr als 6 %. Ein anderer Bericht nennt als Donnerstagsschluss 90,18 Dollar.",
            ask: [{ label: "Brent und WTI", ref: "e:brent-wti" }, { label: "Preisdetails", ref: "n:brent" }] },
          { tag: "fakt", text: "Laut Swingfolio schloss WTI (Januar) am Freitag bei 77,20 Dollar (-5,75 %, Woche -7,16 %), Brent (Februar) bei 84,77 Dollar (Woche -7,49 %). severint nennt als Gründe Hoffnungen auf Entspannung im Iran-Konflikt sowie Sorgen um Lager und Nachfrage. Laut Goldesel wurde zudem ein Tanker beim Verlassen der Straße von Hormus laut UKMTO von einem unbekannten Geschoss getroffen, die Besatzung ist wohlauf." },
          { tag: "unbestaetigt", text: "Die Angaben zum Freitagskurs reichen von rund 83 Dollar (Yahoo) über 85,11 und 85,46 Dollar bis 88,32 Dollar (CNBC, spätere Phase); die Unterschiede dürften auf Zeitpunkt und Kontrakt zurückgehen." },
          { tag: "position", text: "Als Auslöser nennen Berichte die Hoffnung auf Entspannung im Iran-Krieg nach dem Regierungswechsel in Israel und der Resolution des US-Repräsentantenhauses (Meldung 9), Risikoaversion nach den Aktienverlusten und einen Überschuss-Ausblick (Bloomberg). Goldman Sachs erwartet laut dpa-AFX, dass die Golf-Rohölexporte im Dezember rund 98 % des Durchschnitts von 2025 erreichen.",
            ask: [{ label: "Warum bewegt Geopolitik den Ölpreis?", ref: "e:why-oil-up-geo" }, { label: "Hintergrund Iran/Israel", ref: "s:9" }] }
        ]},
        { h: "Wie entwickelten sich Anleihen und Devisen?", items: [
          { tag: "fakt", text: "Die Rendite zehnjähriger Bundesanleihen fiel laut dpa-AFX (ARIVA) auf 3,12 %; der Bund-Future stieg um 0,18 % auf 124,54 Punkte. Als Gründe nennt dpa-AFX Aktienschwäche, Risikoaversion und den sinkenden Ölpreis; eine EZB-Erhöhung im Dezember gelte als eingepreist, eine weitere im März als wahrscheinlich.",
            ask: [{ label: "Was ist eine Rendite?", ref: "e:yield-meaning" }, { label: "EZB im Detail", ref: "s:6" }] },
          { tag: "fakt", text: "Die Rendite zehnjähriger US-Staatsanleihen lag laut Yahoo-Ticker bei rund 4,88 %; CNBC nennt rund 4 Basispunkte Rückgang im frühen Handel.",
            ask: [{ label: "Details", ref: "n:ust10" }] },
          { tag: "fakt", text: "Der Euro stieg laut aktiencheck um rund 0,5 % auf etwa 1,0822 Dollar, nachdem er am Donnerstag nach den US-Inflationsdaten unter 1,08 Dollar gefallen war; ein anderer Kurs liegt bei 1,0777 Dollar.",
            ask: [{ label: "Was bedeutet EUR/USD?", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Gold und Bitcoin", items: [
          { tag: "fakt", text: "Gold kostete laut aktiencheck rund 3.722 Dollar je Feinunze (etwa +1 %), laut Yahoo-Ticker 3.744,50 Dollar (kaum verändert). Bitcoin lag laut Fortune bei 46.684,83 Dollar, laut Coinbase-Daten bei rund 46.635 Dollar (-3,1 % in 24 Stunden).",
            ask: [{ label: "Warum bewegt sich Gold?", ref: "e:gold-why" }, { label: "Was ist Bitcoin?", ref: "e:bitcoin-what" }] },
          { tag: "unbestaetigt", text: "Für Samstag, 12.12., nennt eine Börsenvorschau (severint.net) Bitcoin bei rund 48.086 Dollar; der Euro lag laut derselben Quelle am Freitagabend bei etwa 1,0791 Dollar (andere Quellen: 1,082). Beides ist nicht unabhängig bestätigt." },
          { tag: "unbestaetigt", text: "Ein Bericht nennt Bitcoin bei 49.940 Dollar nach einem Minus von 6,8 %; dieser Artikel bezieht sich aber auf den Vortag. Ein verlässlicher Schlusskurs für den 11.12. liegt nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Dass Ölpreis und Renditen gleichzeitig sanken, passt laut Marktbeobachtern zu schwächerer Risikostimmung und geringerem Inflationsdruck. Dies ist keine Anlageberatung.",
            ask: [{ label: "Kette: Öl und Märkte", ref: "chain:oil-to-markets" }] }
        ]}
      ],
      reaction: "Aktienmärkte in Meldung 1 und 2, Fed in Meldung 4, EZB in Meldung 6, Iran/Israel in Meldung 9, Energie in Meldung 15.",
      terms: ["brent", "rendite", "basispunkt"],
      followups: ["e:why-oil-up-geo", "e:yield-meaning", "chain:oil-to-markets"],
      sources: [
        { title: "Börsen-Zeitung: Ölpreis fällt erstmals seit August unter 85 Dollar", url: "https://www.boersen-zeitung.de/kapitalmaerkte/oelpreis-faellt-erstmals-seit-august-unter-85-dollar" },
        { title: "Bloomberg: Brent Oil Dives Below $85 as Surplus Outlook Compounds Tech Rout", url: "https://www.bloomberg.com/news/articles/2026-12-11/brent-oil-dives-below-85-as-surplus-outlook-compounds-tech-rout" },
        { title: "ARIVA/dpa-AFX: Deutsche Anleihen – Kursgewinne, Aktienmarktschwäche stützt", url: "https://www.ariva.de/news/deutsche-anleihen-kursgewinne-aktienmarktschwaeche-stuetzt-12238371" },
        { title: "aktiencheck.de: Wallstreet-Briefing – US-Dollar, Öl, Gold (11. Dezember 2026)", url: "https://aktiencheck.de/artikel/wallstreet-briefing-us-dollar-oel-gold-11-dezember-2026" },
        { title: "Fortune: Current price of Bitcoin for December 11, 2026", url: "https://fortune.com/article/price-of-bitcoin-12-11-2026/" },
        { title: "Swingfolio: US Weekend Wrap 12 Dec 2026", url: "https://swingfolio.com/daily/us/2026-12-12/weekend" },
        { title: "severint.net: Börsenmorgen, 12. Dezember 2026", url: "https://www.severint.net/2026/12/12/boersenmorgen-12-dezember-2026-ipos-ascend-smartnews-ausblick/" }
      ]
    },
    /* 4 WIRTSCHAFT: FED */
    {
      id: "wirtschaft-fed-nach-zinserhoehung-goolsbee-12-11", cats: ["economy"], when: "Fed-Entscheidung Mi 9.12.2026 · Aussagen von Fed-Vertretern 10./11.12.2026",
      headline: "Nach Fed-Zinserhöhung: Goolsbee hält schnellere Erhöhungen für möglich, falls die Inflation steigt",
      sec30: "Die US-Notenbank Fed hatte am Mittwoch den Leitzins einstimmig um 0,25 Prozentpunkte auf 4,00 bis 4,25 % angehoben; die Projektionen sehen zwei weitere Erhöhungen 2027 vor. Der Chef der Chicagoer Fed, Austan Goolsbee, sagte am Freitag laut CNBC und Reuters, die Fed müsse bei steigender Inflation möglicherweise aggressiver vorgehen. Notenbankchef Kevin Warsh betonte laut Berichten, die Inflation sei weiterhin zu hoch.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Die Fed erhöhte den Leitzins am 9.12.2026 einstimmig um 0,25 Prozentpunkte auf eine Spanne von 4,00 bis 4,25 %. Laut CNBC projizieren die Mitglieder zwei weitere Erhöhungen im Jahr 2027. Fed-Chef Kevin Warsh sagte laut Berichten, die Inflation sei weiterhin zu hoch.",
            ask: [{ label: "Wie funktioniert eine Zinserhöhung?", ref: "e:fed-hike" }, { label: "Was ist der Leitzins?", ref: "t:leitzins" }] }
        ]},
        { h: "Was sagten Fed-Vertreter am Freitag?", items: [
          { tag: "position", text: "Austan Goolsbee (Chicago Fed) sagte laut CNBC und Reuters sinngemäß, die Inflation könne mehr Aggressivität erfordern und die Fed riskiere, hinter der Entwicklung zurückzubleiben; es sei möglich, dass sie bereits zu spät gewesen sei. Er stützte die Erhöhung, gab aber keine eigene Zinsprognose ab und wird 2027 stimmberechtigtes Mitglied.",
            ask: [{ label: "Warum erhöhen Zentralbanken Zinsen?", ref: "e:central-banks-why" }] },
          { tag: "position", text: "Laut Goolsbee sei die Nachfrage nach KI-Chips inzwischen ein größerer Inflationstreiber als Öl (Bloomingbit/Reuters, sinngemäß)." },
          { tag: "position", text: "Lisa Cook hält laut einem FirstSquawk-Bericht (über Goldesel, 12.12.) mindestens zwei bis drei weitere Zinserhöhungen für nötig. Christopher Waller hält weitere Erhöhungen für möglich; eine Anhebung um 0,25 Punkte im Januar wäre für ihn gleichbedeutend mit einem größeren Schritt im Dezember. Eine KI-Korrektur sei „Teil des Kapitalismus“ (sinngemäß); seine größte Sorge seien die Engagements regulierter US-Banken in der KI-Finanzierung.",
            ask: [{ label: "KI-Finanzierung", ref: "s:14" }, { label: "Zinsen und Aktien", ref: "e:rates-stocks" }] },
          { tag: "unbestaetigt", text: "Zu Christopher Wallers Haltung sind die Berichte widersprüchlich: Eine Quelle sagt, er habe vor dem Treffen eine mögliche Erhöhung um 0,5 Punkte erwogen und werbe für weitere Erhöhungen, eine andere, er habe die Viertelpunkt-Erhöhung als ausreichend verteidigt und zwei bis drei weitere Schritte 2027 erwähnt. Letzteres Detail steht nur in einer Quelle." }
        ]},
        { h: "Was sagen die Märkte dazu?", items: [
          { tag:"fakt", text: "Anleger fürchten laut Yahoo Finance, dass die Fed 2027 weiter die Zinsen anhebt. Laut Berichten bleiben Hypothekenzinsen in den USA voraussichtlich über 7 %.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }, { label: "Aktien am Freitag", ref: "s:2" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Weitere Zinserhöhungen verteuern Kredite und können Aktien, besonders Wachstumswerte, belasten. Ob die Fed die Projektionen umsetzt, hängt von den kommenden Inflationsdaten ab (Meldung 5)." }
        ]}
      ],
      reaction: "US-Inflation in Meldung 5, EZB in Meldung 6, Märkte in Meldung 1 bis 3.",
      terms: ["leitzins", "inflation", "dot-plot"],
      followups: ["e:fed-hike", "e:central-banks-why", "e:rates-stocks"],
      sources: [
        { title: "CNBC: Chicago Fed President Goolsbee worries that inflation is 'getting worse'", url: "https://www.cnbc.com/2026/12/11/chicago-fed-president-goolsbee-worries-that-inflation-is-getting-worse.html" },
        { title: "Investing.com/Reuters: Fed may need to get more aggressive if inflation worsens, Goolsbee says", url: "https://investing.com/news/economy-news/fed-may-need-to-get-more-aggressive-if-inflation-worsens-goolsbeesays-5082447" },
        { title: "Goldesel: Mittagsupdate 12.12. – Fed-Vertreter Cook und Waller bleiben hart, Shutdown abgewendet", url: "https://goldesel.de/artikel/mittagsupdate-12-12-fed-vertreter-cook-und-waller-bleiben-hart-shutdown-abgewendet-anthropic-kommt-in-den-nasdaq-100" },
        { title: "TLDR Daily News: Fed officials warn inflation worsens in services and AI sectors after rate hike", url: "https://tldrdailynews.com/news/business/economy/fed-officials-warn-inflation-worsens-in-services-and-ai-sectors-after-rate-hike-kgtlujde1c" },
        { title: "Yahoo Finance: Stock market today – Dow, S&P 500, Nasdaq post weekly losses", url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html" }
      ]
    },
    /* 5 WIRTSCHAFT: US-INFLATION */
    {
      id: "wirtschaft-us-inflation-november-12-11", cats: ["economy"], when: "Veröffentlicht Do 10.12.2026 · Reaktionen 10./11.12.2026",
      headline: "US-Verbraucherpreise im November 3,7 Prozent über Vorjahr – Anleger rechnen weiter mit Zinserhöhungen",
      sec30: "Die US-Verbraucherpreise lagen im November laut Berichten 3,7 % über dem Vorjahreswert; es war der 69. Monat in Folge über dem Fed-Ziel von 2 %. Die Inflationszahl blieb unverändert zur Vorperiode, Anleger preisten laut Berichten dennoch weitere Zinserhöhungen ein. Die Börsen fielen am Donnerstag deutlich.",
      blocks: [
        { h: "Was zeigen die Zahlen?", items: [
          { tag: "fakt", text: "Der US-Verbraucherpreisindex lag im November 3,7 % über dem Vorjahr (laut Berichten unverändert zum Vormonat). Es war laut Marktbericht der 69. Monat in Folge, in dem die Inflation über dem Fed-Ziel von 2 % lag.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }, { label: "Inflationsrate erklärt", ref: "t:inflation" }] },
          { tag: "unbestaetigt", text: "Quellen bewerten die Zahl unterschiedlich: Eine Auswertung nennt den Gesamtwert leichter als erwartet, BNN Bloomberg spricht von einer hohen Zahl. Weitere Einzelposten (Kernrate, Energie) wurden in den heutigen Quellen nicht belegt." }
        ]},
        { h: "Wie reagierten Märkte und Fed-Vertreter?", items: [
          { tag: "fakt", text: "Laut Berichten verhinderte die etwas weichere Gesamtzahl nicht, dass Händler weitere Zinserhöhungen einpreisten. S&P 500 (-2,91 %), Dow (-3,13 %) und Nasdaq (-3,03 %) schlossen am Donnerstag deutlich tiefer.",
            ask: [{ label: "Wie hängen Inflation und Zinsen zusammen?", ref: "e:central-banks-why" }, { label: "US-Börsen", ref: "s:2" }] },
          { tag: "position", text: "Austan Goolsbee sagte laut CNBC, er mache sich Sorgen, dass die Inflation „schlimmer“ werde, und nannte Chip-Nachfrage durch KI als wichtigen Treiber (sinngemäß).",
            ask: [{ label: "Fed im Detail", ref: "s:4" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Eine Inflation deutlich über dem Ziel stützt die Erwartung weiterer Zinserhöhungen. Fällt der Ölpreis weiter (Meldung 3), könnte dies den Preisdruck laut dpa-AFX-Einschätzung senken; das ist keine Prognose." }
        ]}
      ],
      reaction: "Fed in Meldung 4, Märkte in Meldung 2 und 3.",
      terms: ["inflation", "kerninflation", "leitzins"],
      followups: ["e:inflation-what", "e:inflation-expectations", "e:central-banks-why"],
      sources: [
        { title: "ceoeconomy: S&P 500 sinks 2.91% as Dow slides 3.13% and Nasdaq falls 3.03%", url: "https://ceoeconomy.com/article/nyse-market-close-2026-12-10" },
        { title: "CNBC: Chicago Fed President Goolsbee worries that inflation is 'getting worse'", url: "https://www.cnbc.com/2026/12/11/chicago-fed-president-goolsbee-worries-that-inflation-is-getting-worse.html" },
        { title: "deanfi: S&P 500 down 2.91% – All 11 sectors fall as volatility jumps (10.12.2026)", url: "https://deanfi.com/insights/marketpulse/2026-12-10/" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB */
    {
      id: "wirtschaft-ezb-sitzung-17-dezember-12-11", cats: ["economy"], when: "EZB-Zinsentscheidung Do 17.12.2026, 14:15 Uhr · Stand Erwartungen 11.12.2026",
      headline: "EZB-Sitzung am 17. Dezember: Alle 71 befragten Ökonomen erwarten Anhebung auf 2,75 Prozent – Bank of England am selben Tag mit offener Erwartung",
      sec30: "Die EZB gibt ihre Zinsentscheidung am Donnerstag, 17.12.2026, um 14:15 Uhr bekannt. Alle 71 von Reuters befragten Ökonomen erwarten eine Erhöhung des Einlagensatzes um 0,25 Punkte von 2,50 % auf 2,75 %; die Geldmärkte preisen laut LSEG rund 91 % Wahrscheinlichkeit ein. Lagarde scheidet laut Berichten zum 7.2.2027 aus.",
      blocks: [
        { h: "Was wird erwartet?", items: [
          { tag: "fakt", text: "Laut Reuters-Umfrage erwarten alle 71 Ökonomen eine Anhebung des Einlagensatzes von 2,50 % auf 2,75 %. Nach LSEG-Daten preisen die Geldmärkte eine Erhöhung um 25 Basispunkte mit rund 91 % Wahrscheinlichkeit ein. Die Entscheidung wird um 14:15 Uhr veröffentlicht, die Pressekonferenz folgt um 14:45 Uhr.",
            ask: [{ label: "Was ist eine EZB-Erhöhung?", ref: "e:ecb-hike" }, { label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] }
        ]},
        { h: "Was sagen EZB-Vertreter?", items: [
          { tag: "position", text: "EZB-Chefin Christine Lagarde sagte laut Aktien.news im Europaparlament, es bräuchte erhebliche Veränderungen, um von der erwarteten Richtung abzuweichen; laut dpa ist das keine feste Zusage." },
          { tag: "position", text: "Bundesbankpräsident Joachim Nagel sagte laut WirtschaftsWoche: „Möglicherweise müssen wir im Dezember noch einmal nachlegen.“" }
        ]},
        { h: "Was ändert sich an der Spitze der EZB?", items: [
          { tag: "fakt", text: "Lagarde scheidet laut cash-online zum 7. Februar 2027 vorzeitig aus. Die Botschafter der Euro-Staaten haben sich auf Pablo Hernández de Cos als Nachfolger verständigt; die endgültige Ernennung steht beim EU-Gipfel im Dezember an." },
          { tag: "unbestaetigt", text: "Quellen nennen teils den 16.12. als Sitzungstag des EZB-Rats, teils den 17.12. als Entscheidungstag; die Zinsentscheidung wird am 17.12. veröffentlicht." }
        ]},
        { h: "Was wird bei der Bank of England erwartet?", items: [
          { tag: "fakt", text: "In einer Reuters-Umfrage vom 8. bis 10.12. (über FXStreet) erwarteten 30 von 56 Ökonomen, dass die Bank of England den Leitzins am 17.12. bei 4,00 % belässt; 26 erwarteten eine Erhöhung um 0,25 Punkte. Die Inflation in Großbritannien lag laut derselben Quelle im Oktober bei 3,6 %.",
            ask: [{ label: "Warum erhöhen Zentralbanken Zinsen?", ref: "e:central-banks-why" }] },
          { tag: "position", text: "Capital Economics, Standard Chartered und UBS erwarten laut Berichten eine Erhöhung auf 4,25 % am 17.12. (Capital Economics: andernfalls im Februar)." },
          { tag: "unbestaetigt", text: "Ein weiterer Bericht nennt, 64 von 65 Reuters-befragten Ökonomen erwarteten unveränderte Zinsen im Dezember; Datum und Zusammenhang dieser Umfrage sind nicht eindeutig, sie widerspricht der Umfrage vom 8. bis 10.12." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Ein sinkender Ölpreis könnte laut dpa-AFX die Inflationsgefahren verringern und weitere Erhöhungen 2027 weniger wahrscheinlich machen; eine weitere im März gilt noch als wahrscheinlich. Die Bund-Rendite sank am Freitag auf rund 3,12 %.",
            ask: [{ label: "Bund-Rendite", ref: "n:bund10" }, { label: "Ölpreis", ref: "s:3" }] }
        ]}
      ],
      reaction: "Fed in Meldung 4, Renditen in Meldung 3, Märkte in Meldung 1.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:yield-meaning"],
      sources: [
        { title: "aktiencheck.de: EZB-Sitzung am 17. Dezember – Alle 71 befragten Ökonomen erwarten 2,75 Prozent", url: "https://aktiencheck.de/artikel/ezb-sitzung-am-17-dezember-alle-71-befragten-oekonomen-erwarten-275-prozent" },
        { title: "aktiencheck.de: EZB-Zinsentscheid im Dezember – 91 Prozent eingepreist, Lagarde-Nachfolge steht", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-im-dezember-91-prozent-eingepreist-lagarde-nachfolge-steht-wie" },
        { title: "cash-online: Lagardes vorzeitiger Rückzug – Wer die EZB künftig führen soll", url: "https://www.cash-online.de/a/lagardes-vorzeitiger-rueckzug-wer-die-ezb-kuenftig-fuehren-soll-731983/" },
        { title: "Aktien.news: EZB-Chefin Lagarde – Inflation bleibt hoch, wenig Anlass zur Änderung des Zinspfads", url: "https://www.aktien.news/ezb-chefin-lagarde-inflation-bleibt-hoch-wenig-anlass-zur-anderung-des-zinspfads" },
        { title: "FXStreet/Reuters: Poll – BoE rates on hold at 4% favored by economists", url: "https://www.fxstreet.com/news//poll-boe-rates-hold-at-4-favored-by-economists-reuters-202612101604" }
      ]
    },
    /* 7 DEUTSCHLAND: HAUSHALT 2027 */
    {
      id: "deutschland-haushalt-2027-bundesrat-12-11", cats: ["germany"], when: "Bundestagsbeschluss 27.11.2026 · Bundesrat Fr 18.12.2026",
      headline: "Bundeshaushalt 2027: Bundestag beschloss rund 556 Milliarden Euro – Bundesrat berät am 18. Dezember",
      sec30: "Der Bundestag hat am 27.11.2026 den Bundeshaushalt 2027 mit Ausgaben von rund 556 Milliarden Euro beschlossen. Die Nettokreditaufnahme im Kernhaushalt steigt von 98 auf 123 Milliarden Euro, die Verteidigungsausgaben liegen bei rund 140 Milliarden Euro. Der Bundesrat soll Haushalt und Begleitgesetz laut Tagesordnung am 18.12.2026 behandeln.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Laut ZDF heute stimmten 317 Abgeordnete für den Haushalt, 260 dagegen, bei keiner Enthaltung. Die Ausgaben liegen bei rund 556 Milliarden Euro, etwa 6 % (rund 32 Milliarden Euro) mehr als im laufenden Jahr.",
            ask: [{ label: "Wie entsteht ein Haushalt?", ref: "e:haushalt-basics" }] },
          { tag: "unbestaetigt", text: "Die Zahl der Ja-Stimmen wird unterschiedlich angegeben: 317 (ZDF heute, Handelsblatt) bzw. 316 in einer Zusammenfassung." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Die Nettokreditaufnahme im Kernhaushalt steigt von 98 auf 123 Milliarden Euro; einschließlich der Sondervermögen für Infrastruktur und Bundeswehr liegt die neue Verschuldung laut ZDF über 210 Milliarden Euro. Die Verteidigungsausgaben liegen bei rund 140 Milliarden Euro, für die Ukraine sind 12 Milliarden Euro vorgesehen.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "e:debt-brake" }] },
          { tag: "fakt", text: "Das Haushaltsbegleitgesetz senkt die Stromsteuer ab Anfang 2027 auf das EU-Minimum (bislang nur für Industrie sowie Land- und Forstwirtschaft, 5 Milliarden Euro, nur für 2027 finanziert), führt ab 2028 eine Abgabe auf Getränke mit mindestens 5 g Zucker je 100 ml ein (25, 30 oder 35 Cent je Liter), erhöht die Branntweinsteuer um 20 % und kürzt den Bundeszuschuss zur Rentenversicherung um 3 statt ursprünglich 1 Milliarde Euro. Kürzungen bei Wohngeld und anderen Sozialleistungen wurden gestrichen."}
        ]},
        { h: "Warum wurde es so beschlossen?", items: [
          { tag: "position", text: "Finanzminister Lars Klingbeil (SPD) verteidigt die Kreditaufnahme laut ZDF heute damit, dass sie vor allem in Verteidigung, Schiene und Kitas fließe; 2027 müsse ein Jahr der privaten Investitionen werden. Die Koalition musste laut ZDF eine anfängliche Lücke von 34 Milliarden Euro schließen." }
        ]},
        { h: "Wer kritisiert den Haushalt und womit?", items: [
          { tag: "position", text: "Ines Schwerdtner (Die Linke) sagte laut ZDF heute, die Regierung rede ständig über Notlagen und Krieg, während Menschen jeden Monat mit knappem Geld kämpften. Der Ökonom Gabriel Felbermayr (Wirtschaftsweiser) nannte den Haushalt laut ZDF ein kurzfristiges Flickwerk ohne langfristige Perspektive und warnte vor Vertrauensverlust (sinngemäß)." },
          { tag: "position", text: "Anja Piel, Vorsitzende des Bundesvorstands der Deutschen Rentenversicherung Bund, kritisierte laut buerger-geld.org am 3.12., der Bund entlaste mit der Kürzung des Rentenzuschusses seinen Haushalt zulasten der Beitragszahler (sinngemäß). Laut derselben Quelle bleibt der Beitragssatz 2027 bei 18,6 %; die Prognose von 19,8 % für 2028 ist eine Rechengröße und keine beschlossene Erhöhung, bestehende Renten sinken wegen der Kürzung nicht.",
            ask: [{ label: "Rentensystem Grundlagen", ref: "e:rente-basics" }] }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag:"position", text: "Klingbeil warnte laut ZDF, der Haushalt 2028 werde noch schwieriger; die SPD-Fraktion schlug Subventionskürzungen von 10 Milliarden Euro vor. Eine Einkommensteuerreform ist wegen Differenzen zwischen Union und SPD noch nicht vereinbart.",
            ask: [{ label: "Verteidigungsaufträge", ref: "s:11" }] },
          { tag: "fakt", text: "Das Bundesrat-Plenum am 18.12.2026 hat laut Bundesrat 66 Tagesordnungspunkte und 35 vom Bundestag beschlossene Gesetze; Haushalt und Begleitgesetz sollen dort behandelt werden." }
        ]}
      ],
      reaction: "Defence in Meldung 11, Rente in Meldung 8.",
      terms: ["schuldenbremse", "koalition"],
      followups: ["e:haushalt-basics", "e:debt-brake", "e:nato-target"],
      sources: [
        { title: "ZDFheute: 556 Milliarden Euro – Bundestag beschließt Haushalt 2027", url: "https://www.zdfheute.de/politik/deutschland/haushalt-2027-beschlossen-abstimmung-bundestag-100.html" },
        { title: "Handelsblatt: Neuverschuldung – Bundestag beschließt Haushalt für 2027", url: "https://www.handelsblatt.com/politik/deutschland/neuverschuldung-bundestag-beschliesst-haushalt-fuer-2027/100273330.html" },
        { title: "Bundesrat: Ausblick auf die Plenarsitzung am 18. Dezember 2026", url: "https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/1071-node.html" },
        { title: "buerger-geld.org: Rentenzuschuss 2027 – Bundestag beschließt Kürzung um drei Milliarden", url: "https://www.buerger-geld.org/news/rente/rentenzuschuss-2027-bundestag-beschliesst-kuerzung-um-drei-milliarden-beitragsprognose-fuer-2028-steigt-auf-198-prozent/" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTE */
    {
      id: "deutschland-rentenreform-kapitalrente-zeitplan-12-11", cats: ["germany"], when: "Stand 8.12.2026 · Kabinettsbeschluss laut Berichten 2027",
      headline: "Rentenreform: Kabinettsbeschluss laut Berichten erst 2027 als Gesamtpaket mit Kapitalrente",
      sec30: "Laut Berichten vom 8.12.2026 soll das Kabinett die Rentenreform nicht mehr vor Weihnachten, sondern 2027 als Gesamtpaket einschließlich der neuen Kapitalrente beschließen. Der Start der Kapitalrente ist weiterhin für den 1.1.2028 geplant. Ein anderer Bericht nennt dagegen einen Kabinettsbeschluss noch 2026 und die Bundestagsbefassung im ersten Quartal 2027.",
      blocks: [
        { h: "Was wurde vorgeschlagen?", items: [
          { tag: "fakt", text: "Die Alterssicherungskommission legte am 23.6.2026 33 Vorschläge vor. Ein Referentenentwurf von Arbeitsminister Alexander Schweitzer (SPD) liegt vor, ist aber laut beck-aktuell noch nicht in der Regierung abgestimmt und enthält die Kapitalrente nicht; sie soll in einem zweiten Entwurf folgen.",
            ask: [{ label: "Rentensystem Grundlagen", ref: "e:rente-basics" }] },
          { tag: "unbestaetigt", text: "Der Zeitplan ist uneinheitlich berichtet: beck-aktuell meldet kein Kabinettsbeschluss mehr vor Weihnachten; ad-hoc-news schreibt von einem Beschluss vor Weihnachten und Kapitalrente 2027, ein Gesetzentwurf soll laut anderer Quelle noch 2026 ins Kabinett." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Die Kapitalrente soll ab 1.1.2028 starten: Zunächst 0,5 %, später 2 % des Bruttoeinkommens sollen zusätzlich eingezahlt und am Kapitalmarkt angelegt werden, finanziert von Arbeitgebern und Arbeitnehmern. Für die abschlagsfreie Rente nach 45 Versicherungsjahren sieht ein Kompromiss vor, dass sie nur noch ein Jahr vor dem regulären Rentenalter möglich ist, nach einer Übergangszeit bis 2047." }
        ]},
        { h: "Warum wird es so vorgeschlagen?", items: [
          { tag: "position", text: "Laut beck-aktuell soll die Kapitalrente die gesetzliche Rente für jüngere Menschen deutlich aufbessern; Regierungskreise betonen, sie solle „wesentlicher Bestandteil“ der Reform sein." }
        ]},
        { h: "Wer unterstützt das Vorgehen und womit?", items: [
          { tag: "position", text: "SPD-Rentenexpertin Annika Klose verteidigt laut beck-aktuell das zweistufige Verfahren. Bundeskanzler Friedrich Merz (CDU) hatte einen Beschluss vor Weihnachten angestrebt." }
        ]},
        { h: "Wer kritisiert es und womit?", items: [
          { tag: "position", text: "Johannes Winkel (Junge Union) warnte laut beck-aktuell vor „kurzfristigem Murks“ und nannte das zweistufige Vorgehen „einen Witz“; Pascal Reddig (Junge Gruppe) warf der SPD Verweigerung bei der Umsetzung vor. Teile der Unionsfraktion zeigten sich unzufrieden, weil die Kapitalrente nicht im ersten Paket enthalten ist." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "fakt", text: "Laut ZDF-Politbarometer (zitiert von beck-aktuell) lehnen 69 % der Befragten die Abschaffung der abschlagsfreien Rente ab. Der Bundeszuschuss zur Rentenversicherung wird im Haushalt 2027 um 3 Milliarden Euro gekürzt.",
            ask: [{ label: "Haushalt 2027", ref: "s:7" }] }
        ]}
      ],
      reaction: "Haushalt in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:rente-basics", "e:haushalt-basics"],
      sources: [
        { title: "beck-aktuell: Rentenreform – Kein Kabinettsbeschluss mehr vor Weihnachten", url: "https://www.beck-aktuell.de/heute-im-recht/rechtspolitik-gesetzgebung/rentenreform-kapitalrente-2026-kabinettsbeschluss-weihnachten-2026-12-08" },
        { title: "ad-hoc-news: Rentenreform – Kabinett plant Beschluss vor Weihnachten, Kapitalrente folgt 2027", url: "https://www.ad-hoc-news.de/wissenschaft/rentenreform-kabinett-plant-beschluss-vor-weihnachten-kapitalrente-folgt-2027/70460882" }
      ]
    },
    /* 9 INTERNATIONAL/GEO: ISRAEL, IRAN, US-KONGRESS */
    {
      id: "international-israel-eisenkot-us-house-iran-12-11", cats: ["world", "geo"], when: "Knesset-Abstimmung Do 10.12.2026 · US-Repräsentantenhaus Do 10.12.2026 · Stand 11.12.2026",
      headline: "Israel: Eisenkot löst Netanjahu als Ministerpräsident ab – US-Repräsentantenhaus nimmt nicht bindende Iran-Resolution an",
      sec30: "Die Knesset wählte am 10.12. Gadi Eisenkot mit 58 zu 50 Stimmen bei 11 Enthaltungen zum Ministerpräsidenten. Am selben Tag nahm das US-Repräsentantenhaus mit 213 zu 208 Stimmen eine nicht bindende Resolution an, die den Abzug von US-Streitkräften aus Feindseligkeiten gegen den Iran ohne Zustimmung des Kongresses fordert. Berichte nennen beide Ereignisse als Grund für den Rückgang des Ölpreises am Freitag.",
      blocks: [
        { h: "Warum ist das wichtig?", items: [
          { tag: "fakt", text: "Beide Entwicklungen betreffen den Iran-Krieg, in den die USA und Israel laut Berichten involviert sind. Brent fiel am Freitag um rund 5 % auf etwa 85 Dollar; Berichte führen dies auf Hoffnungen auf Entspannung und höhere Rohölflüsse zurück.",
            ask: [{ label: "Ölpreis im Detail", ref: "s:3" }, { label: "Wie wirkt Geopolitik auf Öl?", ref: "e:why-oil-up-geo" }] }
        ]},
        { h: "Was wurde in Israel entschieden?", items: [
          { tag: "fakt", text: "Laut Bloomberg, CBC und Haaretz wurde Gadi Eisenkot am 10.12. mit 58 zu 50 Stimmen bei 11 Enthaltungen in der 120-köpfigen Knesset zum Ministerpräsidenten gewählt und noch im Plenum vereidigt; Haaretz zählt ihn als 15. Ministerpräsidenten. Er führt eine Minderheitskoalition; die 11 Abgeordneten der Gemeinsamen Liste enthielten sich, Ra'am unterstützte die Regierung.",
            ask: [{ label: "Wie funktionieren Koalitionen?", ref: "t:koalition" }] },
          { tag: "position", text: "Eisenkot sagte laut Berichten, seine Regierung stehe für ein neues Kapitel nach vier Jahren der am weitesten rechts stehenden Regierung in der Geschichte Israels. Netanjahu sagte laut Times of Israel, er werde Operationen gegen den Iran auch aus der Opposition unterstützen." }
        ]},
        { h: "Was beschloss das US-Repräsentantenhaus?", items: [
          { tag: "fakt", text: "Das Haus nahm die Resolution von Thomas Massie mit 213 zu 208 Stimmen an (209 Demokraten und vier Republikaner: Massie, Davidson, Fitzpatrick, Mace). Es ist laut CNBC eine concurrent resolution ohne Gesetzeskraft. Die Demokraten übernehmen laut CNBC am 3. Januar die Kontrolle im Kongress und wollen ein Ende des Krieges priorisieren." },
          { tag: "position", text: "Das Weiße Haus lehnt die Resolution ab und spricht von „immediate, material risks to U.S. forces and missions“. Präsident Trump sagte laut CNBC, die USA befänden sich im Prozess, den Krieg mit dem Iran zu gewinnen." },
          { tag: "fakt", text: "Im Senat stand laut Berichten ein Übergangshaushalt bis 19.3.2027 zur Abstimmung; die Finanzierung läuft am 11.12. um 23:59 Uhr (US-Ostküste) aus, ein teilweiser Shutdown droht ab Samstag. Drei demokratische Senatoren (Duckworth, Kaine, Merkley) wollen per Änderungsantrag Mittel für Gewalt gegen den Iran ohne Genehmigung des Kongresses sperren." },
          { tag: "unbestaetigt", text: "Ob der Senat noch vor Fristablauf abstimmt oder es zu einer kurzen Unterbrechung der Finanzierung kommt, ist in den Quellen widersprüchlich." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "unbestaetigt", text: "Ynet berichtete, Netanjahu habe Eisenkot vor dem Regierungswechsel um Unterstützung für einen sofortigen Schlag gegen den Iran gebeten, Eisenkot habe abgelehnt; Netanjahus Büro nannte diese Darstellung laut Bericht „völlig falsch“. Laut Channel 13 sah die Armeeführung keinen akuten Bedarf für einen Angriff. Trump sagte laut Berichten, er habe keine neuen Angriffe genehmigt. Die Darstellungen widersprechen sich und sind nicht unabhängig bestätigt." },
          { tag: "fakt", text: "Laut Berichten hatten beide Kammern bereits im Juni eine Kriegsbefugnis-Resolution zum Iran verabschiedet (Senat 50 zu 48 am 23.6.); die Regierung hält das War Powers Resolution von 1973 laut Berichten für verfassungswidrig. Der Senat lehnte im November eine vom Haus beschlossene Resolution ab." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent liegt laut Berichten trotz des Rückgangs über dem Vorkriegsniveau von rund 72 Dollar. Fluggesellschaften und Reisewerte stiegen, Öl- und Energiewerte fielen.",
            ask: [{ label: "Brent im Detail", ref: "n:brent" }, { label: "Kette: Öl und Märkte", ref: "chain:oil-to-markets" }] },
          { tag: "einordnung", text: "Ob die politischen Signale zu einer tatsächlichen Entspannung führen, ist offen; die Resolution bindet die Regierung nicht, und der Iran äußerte laut Fars weiterhin kein Vertrauen in Washington." }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Hormus/Energie in Meldung 15, Märkte in Meldung 2.",
      terms: ["brent", "koalition"],
      followups: ["e:why-oil-up-geo", "e:hormuz", "chain:oil-to-markets"],
      sources: [
        { title: "Bloomberg: Israel's Eisenkot unseats Netanyahu after hard-fought vote", url: "https://www.bloomberg.com/news/articles/2026-12-10/israel-s-eisenkot-unseats-netanyahu-after-hard-fought-vote" },
        { title: "Haaretz: Eisenkot becomes Israel's 15th Prime Minister", url: "https://www.haaretz.com/israel-news/israel-politics/2026-12-10/ty-article-live/knesset-to-convene-thursday-for-confidence-vote-in-new-govt-headed-by-eisenkot/000001a2-5d87-d619-adb3-7d9f7dd60000" },
        { title: "CNBC: U.S. House advances resolution to halt Iran war as government shutdown looms", url: "https://www.cnbc.com/2026/12/11/trump-iran-war-hormuz-oil.html" },
        { title: "Ynet: Netanyahu sought Eisenkot's backing for immediate Iran strike, but was rebuffed", url: "https://www.ynetnews.com/article/bjorn09y7g" },
        { title: "Times of Israel: Netanyahu says he will back operations against Iran even from the opposition", url: "https://www.timesofisrael.com/liveblog_entry/netanyahu-says-he-will-back-operations-against-iran-even-from-the-opposition/" }
      ]
    },
    /* 10 INTERNATIONAL: UKRAINE */
    {
      id: "international-ukraine-eu-gipfel-energie-waffenstillstand-12-11", cats: ["world", "geo"], when: "Stand 10. bis 12.12.2026 · EU-Gipfel 17./18.12.2026",
      headline: "Ukraine-Krieg: Trump nennt Zusage Russlands zu Feiertags-Waffenruhen – EU-Entwurf für Gipfel schlägt Energie-Waffenstillstand vor",
      sec30: "Trump sagte am Freitag, Putin habe zwei befristeten Waffenruhen (31.12. bis 2.1. und 6. bis 8.1.) und einem Gefangenenaustausch zugestimmt; Selenskyj unterstützt den Vorschlag, eine dritte Phase vom 24. bis 26.12. wird laut Axios noch geprüft. Der Entwurf der EU-Gipfelschlussfolgerungen (17./18.12.) nennt einen Energie-Waffenstillstand als ersten Schritt. Eine eigene Bestätigung Moskaus lag in den geprüften Quellen nicht vor; die Angriffe gingen zuletzt weiter.",
      blocks: [
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Angriffe auf Energieinfrastruktur treffen im Winter die Versorgung der Zivilbevölkerung und beeinflussen Gas- und Strompreise in Europa. Ein Energie-Waffenstillstand wäre ein begrenzter erster Schritt, kein Friedensabkommen." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind laut Berichten die Ukraine, Russland, die EU und die USA. Laut einem Bericht verhandelten Unterhändler der Ukraine und Russlands am Montag erneut per Videoschalte; es gibt Berichte über erste Gespräche zur Wiederaufnahme von Verhandlungen über einen Stopp von Angriffen auf Energieinfrastruktur. Ein Termin für multilaterale Gespräche steht nicht fest." },
          { tag: "fakt", text: "Die EU-Kommission hat laut einer Meldung angegeben, dass die Russland-Sanktionen unverändert bleiben. Die EU will laut Berichten über Sicherheitsabkommen sprechen, ohne vorher einen Waffenstillstand zu verlangen.",
            ask: [{ label: "Was bedeutet das für Verteidigung?", ref: "s:11" }] }
        ]},
        { h: "Aktuelle Lage", items: [
          { tag: "fakt", text: "Laut einem Liveblog (L'essentiel) startete Russland am 10.12. ballistische Raketen auf Kiew und Dnipro, eine Brücke in Kiew wurde getroffen; zudem wird von einem russischen Angriff auf einen Stadtbus mit 20 Toten berichtet. Umgekehrt stieg die Zahl der Toten bei einem ukrainischen Angriff in Südrussland laut dem Liveblog auf 14." },
          { tag: "position", text: "Laut Euronews sagte Trump am Freitag, Wladimir Putin habe zwei befristeten Feiertags-Waffenruhen (31.12. bis 2.1. und 6. bis 8.1.) und einem umfassenden Gefangenenaustausch zugestimmt. Laut Axios (über Euronews) prüft Putin eine Ausweitung auf den 24. bis 26.12. noch und will dazu das Militärkommando konsultieren. Ratspräsident António Costa begrüßte die Aussicht und lud Selenskyj für Donnerstag zu einem Treffen mit Ursula von der Leyen nach Brüssel ein.",
            ask: [{ label: "Energie und Gas", ref: "s:15" }] },
          { tag: "fakt", text: "Laut Euronews wurden bei russischen Angriffen auf Busse in Saporischschja am Freitag 27 Menschen getötet und mehr als 70 verletzt; die Ukraine griff ihrerseits russische Rüstungsbetriebe an, darunter in Weliki Nowgorod und im Gebiet Orjol. Laut dem Bericht fehlen der ukrainischen Luftabwehr Patriot-Abfangraketen." },
          { tag: "unbestaetigt", text: "Euronews verweist auf einen Beitrag vom 14.12., wonach das russische Verteidigungsministerium die Waffenruhe bestätigt habe; der Inhalt konnte nicht geprüft werden, eine eigene Suche fand keine solche Meldung. Ob und in welchem Umfang Russland zugestimmt hat, ist daher offen." },
          { tag: "position", text: "Nach einem Telefonat mit US-Präsident Trump unterstützt Selenskyj laut Goldesel (12.12.) die vorgeschlagene Feiertags-Waffenruhe; das Gespräch sei laut Axios schwierig verlaufen (Primärquelle nicht geprüft)." },
          { tag: "position", text: "Selenskyj unterstützt laut Liveblog eine Waffenruhe über die Weihnachtsfeiertage und wolle danach möglichst nicht zum Krieg zurückkehren. EU-Außenbeauftragte Kallas warnt laut Berichten davor, auf russische Forderungen nach Gesprächen über eine neue Sicherheitsarchitektur einzugehen, bevor ein Waffenstillstand steht." },
          { tag: "unbestaetigt", text: "Russland hat die Forderung nach einem Teil-Waffenstillstand für den Energiesektor laut einem älteren Bericht (Stand etwa Ende November) abgelehnt; eine aktuelle russische Antwort auf den EU-Entwurf liegt nicht vor. Der Entwurf kann bis zum Gipfel noch geändert werden." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der Krieg dauert laut Berichten im fünften Jahr an; Verhandlungsformate in Abu Dhabi und zuletzt per Videoschalte brachten bisher keinen Waffenstillstand." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Der Ukraine-Krieg bremst laut IEA-Monatsbericht (über Börsen-Zeitung) weiterhin die Ölproduktion. Die europäischen Gasspeicher sind für die Jahreszeit so wenig gefüllt wie seit 2011 nicht (Meldung 15).",
            ask: [{ label: "Gas und Strom", ref: "s:15" }] }
        ]}
      ],
      reaction: "Energie in Meldung 15, Defence in Meldung 11, Haushalt (Ukraine-Hilfe) in Meldung 7.",
      terms: ["ttf"],
      followups: ["e:gas-ttf", "e:energy-germany", "e:nato-target"],
      sources: [
        { title: "Euronews: EU unterstützt Weihnachts-Waffenruhe in der Ukraine (12.12.2026)", url: "https://de.euronews.com/2026/12/12/eu-unterstutzt-weihnachts-waffenruhe-ukraine-russland" },
        { title: "Evropeiska Pravda/Eurointegration: EU leaders to propose energy ceasefire as first step towards ending Russia's war against Ukraine", url: "https://www.eurointegration.com.ua/eng/news/2026/12/8/7251642/" },
        { title: "aktiencheck.de: Energie-Waffenstillstand – Was die EU vor dem Gipfel Russland anbieten will", url: "https://aktiencheck.de/artikel/energie-waffenstillstand-eu-gipfel-russland-ukraine-rheinmetall-aktie" },
        { title: "aktiencheck.de: Ukraine-Gespräche – Brüssel lässt die Waffenstillstands-Bedingung fallen", url: "https://aktiencheck.de/artikel/ukraine-gespraeche-bruessel-laesst-die-waffenstillstands-bedingung-fallen-was" },
        { title: "L'essentiel: Ukraine-Krieg – Selenskyj unterstützt Waffenruhe über die Weihnachtsfeiertage", url: "https://www.lessentiel.lu/de/story/ukraine-krieg-selenskyj-unterstuetzt-waffenruhe-ueber-die-weihnachtsfeiertage-240655635662" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-haushaltsausschuss-patriot-rheinmetall-12-11", cats: ["defence"], when: "Haushaltsausschuss 9.12.2026 · weitere Vorlagen 16./17.12.2026 · Kurse 10./11.12.2026",
      headline: "Haushaltsausschuss gibt Bundeswehr-Beschaffungen über rund 3 Milliarden Euro frei – weitere Vorlagen im Dezember",
      sec30: "Laut einem Bericht gab der Haushaltsausschuss des Bundestags am 9.12.2026 sieben 25-Millionen-Vorlagen mit zusammen rund 3 Milliarden Euro frei, davon rund 2,4 Milliarden Euro für Patriot-Lenkflugkörper GEM-T. Weitere 14 Vorlagen stehen vor Jahresende an, der nächste reguläre Termin ist der 16.12. Rheinmetall schloss am Donnerstag 3,1 % höher bei 814 Euro.",
      blocks: [
        { h: "Was wurde freigegeben?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de billigte der Haushaltsausschuss am 9.12.2026 sieben Beschaffungsvorlagen über jeweils mehr als 25 Millionen Euro mit zusammen rund 3 Milliarden Euro, darunter rund 2,4 Milliarden Euro für Patriot GEM-T; das Verteidigungsministerium bestätigte dies am 10.12. Ein direkter Rheinmetall-Auftrag ist daraus laut den Quellen nicht belegt.",
            ask: [{ label: "Wie läuft ein Rüstungsauftrag?", ref: "e:defence-order" }] },
          { tag: "unbestaetigt", text: "Weitere 14 Vorlagen (u. a. Munition, Patriot, Taurus Neo) sollen vor Jahresende behandelt werden; die Termine (10., 16. und 17.12.) sind in den Berichten nicht einheitlich, ein direkter Zusammenhang mit Rheinmetall-Aufträgen ist nicht bestätigt." }
        ]},
        { h: "Welche Aufträge gab es zuletzt?", items: [
          { tag: "fakt", text: "Rheinmetall meldete am 4.12. einen Rahmenvertrag für 30-mm-Übungsmunition (Lieferungen 2026 bis 2028) und am 7.12. einen Auftrag über mobile Sanitätseinrichtungen (laut einem Bericht 16 Systeme, Lieferbeginn 2029, Wert mehrere hundert Millionen Euro). Ein großer Boxer-Auftrag wird laut einem Bericht für 2027 erwartet." }
        ]},
        { h: "Wie reagierte die Börse?", items: [
          { tag: "fakt", text: "Rheinmetall schloss am Donnerstag laut aktiencheck 3,1 % höher bei 814 Euro, als stärkster Euro-Stoxx-50-Wert des Tages; am Freitag lag die Aktie im frühen Xetra-Handel bei rund 809 Euro (-0,6 %). Seit dem Rekordhoch von 2.008 Euro liegt der Kurs laut Bericht rund 60 % darunter, Analysten sind uneinig (Berenberg: Halten, Ziel 900 Euro).",
            ask: [{ label: "Wie reagieren Rüstungsaktien?", ref: "e:defence-stocks" }] },
          { tag: "position", text: "Als Erklärung wird in einem Bericht genannt, Anleger schichteten von zins- und KI-sensiblen Werten in Rüstungsaktien um, deren Aufträge aus Staatshaushalten stammen." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der Haushalt 2027 sieht rund 140 Milliarden Euro für Verteidigung vor (Meldung 7); Freigaben des Haushaltsausschusses sind ein Schritt vor Vertragsabschlüssen mit der Industrie.",
            ask: [{ label: "NATO-Ziel", ref: "e:nato-target" }, { label: "Haushalt 2027", ref: "s:7" }] }
        ]}
      ],
      reaction: "Haushalt in Meldung 7, Ukraine in Meldung 10.",
      terms: ["closing"],
      followups: ["e:defence-order", "e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "aktiencheck.de: Bundeswehr-Beschaffung – Haushaltsausschuss gibt rund 3 Milliarden Euro frei", url: "https://aktiencheck.de/artikel/bundeswehr-beschaffung-haushaltsausschuss-gibt-rund-3-milliarden-euro-frei-wer" },
        { title: "aktiencheck.de: Bundeswehr-Beschaffung – 14 Vorlagen für Munition, Patriot und Taurus Neo", url: "https://aktiencheck.de/artikel/bundeswehr-beschaffung-14-vorlagen-fuer-munition-patriot-und-taurus-neo-worauf" },
        { title: "aktiencheck.de: Rheinmetall-Aktie unter den DAX-Gewinnern am Morgen (11.12.2026)", url: "https://aktiencheck.de/artikel/rheinmetall-aktie-dax-gewinner-am-morgen-2026-12-11" },
        { title: "aktiencheck.de: Rheinmetall Aktie springt über 800 Euro", url: "https://aktiencheck.de/artikel/rheinmetall-aktie-eurostoxx50-gewinner-des-tages-2026-12-10" }
      ]
    },
    /* 12 DEALS */
    {
      id: "deals-nexans-viakable-clariant-ashland-12-11", cats: ["deals"], when: "Nexans/Viakable 10./11.12.2026 · Clariant/Ashland: Meldung zur Generalversammlung 11.12.2026",
      headline: "Nexans will Viakable für rund 4,4 Milliarden Dollar übernehmen – Nexans-Aktie fällt in Paris um mehr als 14 Prozent",
      sec30: "Der französische Kabelhersteller Nexans hat sich laut Berichten auf die Übernahme von Viakable, einer nordamerikanischen Elektrifizierungsplattform der mexikanischen Xignux-Gruppe, für rund 4,4 Milliarden Dollar geeinigt. Die Nexans-Aktie fiel in Paris um mehr als 14 %. Finanzierung, Multiple und Zeitplan sind in den Quellen nicht genannt.",
      blocks: [
        { h: "Was wurde vereinbart?", items: [
          { tag: "fakt", text: "Nexans will laut MENAFN Viakable übernehmen, eine nordamerikanische Elektrifizierungsplattform im Besitz der mexikanischen Industriegruppe Xignux, in einer Transaktion im Wert von rund 4,4 Milliarden Dollar. Nexans aktualisierte laut dem Artikel auch seine EBITDA-Prognose für 2026; konkrete Zahlen sind dort nicht genannt.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }, { label: "Was ist EBITDA?", ref: "t:ebitda" }] },
          { tag: "unbestaetigt", text: "Finanzierung, Bewertungsmultiple, beratende Banken, Genehmigungen und Zeitplan des Abschlusses sind in den Quellen nicht genannt." }
        ]},
        { h: "Wie reagierte der Markt?", items: [
          { tag: "fakt", text: "Die Nexans-Aktie fiel laut MENAFN in Paris nach der Ankündigung um mehr als 14 %.",
            ask: [{ label: "Welche Risiken bergen Übernahmen?", ref: "e:deal-risks" }] },
          { tag: "unbestaetigt", text: "Ein Zusammenhang zwischen Kursrückgang und einzelnen Dealdetails ist in den Quellen nicht belegt; Analystenzitate lagen nicht vor." }
        ]},
        { h: "Weiterer Deal: Clariant/Ashland und CD&R", items: [
          { tag: "fakt", text: "Clariant übernimmt laut finanzen.net Ashland für 74 Dollar je Aktie in bar (Unternehmenswert rund 4,7 Milliarden Dollar); der Abschluss ist gegen Ende 2027 geplant. Zur Finanzierung will Clariant laut cash.ch 142,26 Millionen neue Aktien an den Finanzinvestor CD&R ausgeben (über Pflichtwandelanleihen, danach 30 % des Kapitals); die außerordentliche Generalversammlung findet am 4.1.2027 in Zürich-Oerlikon statt. Clariant-Aktien verloren am Freitag 1,8 %.",
            ask: [{ label: "Was ist Private Equity?", ref: "t:private-equity" }, { label: "Wie verdienen PE-Firmen?", ref: "e:pe-money" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Beide Deals zeigen Übernahmen im Industrie- und Elektrifizierungsumfeld; ob sie zustande kommen, hängt von Genehmigungen und Aktionärsentscheidungen ab." }
        ]}
      ],
      reaction: "Private Credit in Meldung 13, Märkte in Meldung 1.",
      terms: ["closing", "ebitda", "enterprise-value"],
      followups: ["e:ma-steps", "e:deal-risks", "e:ev-ebitda"],
      deal: { value: "ca. 4,4 Mrd. $ (laut MENAFN; Finanzierung nicht genannt)", buyer: "Nexans (Frankreich)", target: "Viakable (Elektrifizierungsplattform in Nordamerika, Eigentümer: Xignux, Mexiko)", sector: "Kabel / Elektrifizierung", type: "Übernahme durch Industrieunternehmen" },
      sources: [
        { title: "MENAFN: Nexans agrees to acquire Viakable in $4.4 billion electrification deal", url: "https://menafn.com/1112093799/Nexans-Agrees-To-Acquire-Viakable-In-44-Billion-Electrification-Deal" },
        { title: "cash.ch: Ashland-Übernahme – Clariant will 142 Millionen neue Aktien an Finanzinvestor ausgeben", url: "https://www.cash.ch/news/top-news/ashland-ubernahme-clariant-will-142-millionen-neue-aktien-an-finanzinvestor-ausgeben-992190" },
        { title: "finanzen.net: Clariant übernimmt Ashland für 4,7 Milliarden Dollar – CD&R wird Ankeraktionär", url: "https://www.finanzen.net/nachricht/aktien/clariant-uebernimmt-ashland-fuer-4-7-milliarden-dollar-cd-r-wird-ankeraktionaer-16092564" }
      ]
    },
    /* 13 PRIVATE CREDIT / PE */
    {
      id: "privatecredit-bdc-rueckgaben-gtcr-12-11", cats: ["credit", "pe"], when: "J.P. Morgan-Auswertung 7.12.2026 · Q4-Rückgabefenster bis 31.12.2026 · GTCR-Bericht 24.11.2026",
      headline: "Private Credit: Rückgabeanträge bei nicht börsennotierten Kreditfonds sinken, bleiben aber über der 5-Prozent-Grenze",
      sec30: "Laut einer Auswertung von AltsWire (7.12.) lagen die Rückgabeanträge bei den großen nicht börsennotierten Kreditfonds (BDCs) im dritten Quartal bei marktweit 11,5 % des Nettoinventarwerts, nach 12,5 % im zweiten Quartal; die Sponsoren erfüllten rund 40 %. Mehrere Fonds begrenzen Rückgaben auf 5 % je Quartal. Die Rückgabefenster für das vierte Quartal laufen bis 31.12.",
      blocks: [
        { h: "Was zeigen die Zahlen?", items: [
          { tag: "fakt", text: "Marktweit (Stanger, vorläufig) lagen die Anträge im Q3 bei 11,5 % des NAV (Q2: 12,5 %); rund 8,2 Milliarden Dollar blieben unerfüllt, das Neugeld lag bei 1,5 Milliarden Dollar (niedrigster Wert seit Q4 2020), die Nettoabflüsse bei 4,1 Milliarden Dollar. Sechs Fonds kürzten (Q2: acht).",
            ask: [{ label: "Was ist Private Credit?", ref: "e:private-credit-what" }, { label: "Warum Rückgabegrenzen?", ref: "e:redemption-limits" }, { label: "Was ist ein BDC?", ref: "t:bdc" }] },
          { tag: "fakt", text: "Beispiele Q3: Blackstone BCRED rund 10 % Anträge (rund 50 % erfüllt), Apollo Debt Solutions 14,7 % (rund 34 %), Ares Strategic Income 13,1 % (38,2 %), Blue Owl Credit Income 16,8 % (29,8 %); Blue Owl Technology Income 39 % (12,8 % erfüllt). Goldman Sachs Private Credit und Oaktree erfüllten alle Anträge." }
        ]},
        { h: "Was nennen die Quellen als Gründe?", items: [
          { tag:"position", text: "J.P. Morgan Asset Management führt die erhöhten Rückgabeanträge 2026 auf Sorgen über den Einfluss von KI auf Kredite an Technologie- und Softwareunternehmen zurück und schreibt, der Stress habe „Anzeichen der Entspannung“ gezeigt (sinngemäß). Beim Blue Owl Technology Income fiel der NAV im ersten Halbjahr wegen Abschreibungen auf Softwarekredite.",
            ask: [{ label: "KI und Softwarekredite", ref: "e:software-ai-loans" }, { label: "Kette: Zinsen und Kredite", ref: "chain:rates-to-credit" }] }
        ]},
        { h: "Was steht als Nächstes an?", items: [
          { tag: "fakt", text: "Die Q4-Angebote von je etwa 5 % der Anteile enden bei HLEND am 9.12., Oaktree am 11.12., Apollo am 14.12., Ares am 18.12., Goldman Sachs am 22.12. und den beiden Blue-Owl-Fonds am 31.12. BCRED meldete für Q4 rund 9 % Anträge (rund 55 % Erfüllung). Ab 2027/2028 laufen laut J.P. Morgan mehr BDC-Kredite aus („Maturity Wall“): bis Ende 2028 etwa 22 % (AltsWire-Berechnung).",
            ask: [{ label: "Was ist NAV?", ref: "t:nav" }] },
          { tag: "fakt", text: "Laut Gulf Times (Bericht zu Blackstone BCRED) sanken die Rückgabeanträge im Q4-Angebot; ein Teil davon waren Wiedereinreichungen von Anlegern, deren frühere Anträge nur teilweise erfüllt wurden. Evercore-Analysten sehen laut Bericht die schwachen Neuzuflüsse als größeres Problem als die Abflüsse. Laut Robert A. Stanger fiel das Fundraising privater Kreditfonds für Privatanleger bis Oktober um 49 % auf 46,5 Milliarden Dollar." },
          { tag: "unbestaetigt", text: "Die Ergebnisse der Q4-Fenster (HLEND, Oaktree, Apollo, Ares, Goldman Sachs, Blue Owl) lagen bis zum Redaktionsschluss nicht vor; das Apollo-Fenster endet laut Zeitplan am 14.12. Blue Owl wies laut einem Bericht Meldungen zurück, Rückgaben gestoppt zu haben." }
        ]},
        { h: "Private Equity: GTCR und Global Payments", items: [
          { tag: "fakt", text: "Laut Reuters (24.11., über PYMNTS) führen Blackstone, Warburg Pincus und Apollo Gespräche, GTCR bei der Finanzierung einer möglichen Übernahme (Take-Private) von Global Payments im Wert von rund 50 Milliarden Dollar (laut Bloomberg inkl. Schulden) zu unterstützen. GTCR hält rund 16 % an Global Payments.",
            ask: [{ label: "Warum Take-Privates?", ref: "e:take-private-why" }] },
          { tag: "unbestaetigt", text: "Eine Einigung liegt laut Reuters nicht vor; Preis je Aktie, Finanzierungsstruktur und Zeitplan sind nicht genannt." }
        ]}
      ],
      reaction: "Deals in Meldung 12, Zinsen in Meldung 4 und 6.",
      terms: ["bdc", "nav", "direct-lending", "take-private"],
      followups: ["e:private-credit-what", "e:redemption-limits", "e:software-ai-loans"],
      sources: [
        { title: "AltsWire: J.P. Morgan says BDC retail stress is easing as Q3 requests still top caps", url: "https://altswire.com/nontraded-bdc-redemptions-jp-morgan-outlook/" },
        { title: "Gulf Times: Blackstone's $75bn private credit fund sees redemption requests dip, new sales lag", url: "https://www.gulf-times.com/article/739551/business/blackstones-75bn-private-credit-fund-sees-redemption-requests-dip-new-sales-lag" },
        { title: "PYMNTS: Blackstone leads talks to back GTCR's $50 billion Global Payments deal", url: "https://www.pymnts.com/news/acquiring/2026/blackstone-warburg-pincus-and-apollo-weigh-backing-50-billion-global-payments-acquisition/" }
      ]
    },
    /* 14 TECH */
    {
      id: "tech-nscale-nvidia-anthropic-12-11", cats: ["tech"], when: "Nscale-Pause 9./10.12.2026 · Nvidia-Bericht 9.12.2026 · Kurse 10./11.12.2026",
      headline: "Nscale pausiert Rechenzentrum für Anthropic in West Virginia – Nvidia weist in Quartalsbericht auf Finanzierungsrisiken bei Partnern hin",
      sec30: "Der KI-Rechenzentrumsentwickler Nscale hat laut Bloomberg und TechCrunch den Bau seines Monarch-Campus in West Virginia pausiert, bis die Finanzierung steht; Nscale erwartet sie im ersten Quartal 2027. Nvidia warnte in einem verspäteten Quartalsbericht, dass Partner Verzögerungen bei der Kapitalbeschaffung erleben könnten. Die Aktien von KI-Unternehmen gaben am Donnerstag deutlich nach, am Freitag erholten sie sich teilweise.",
      blocks: [
        { h: "Was ist passiert?", items: [
          { tag: "fakt", text: "Nscale fährt laut TechCrunch die Arbeiten am 8 Gigawatt großen Monarch Compute Campus in Mason County, West Virginia, zurück, bis die Projektfinanzierung steht; sie soll im ersten Quartal 2027 abgeschlossen werden. Der Campus sollte Rechenleistung für Anthropic liefern; Nscales Börsengang-Unterlagen nennen die erste Anthropic-Vereinbarung mit 44,6 Milliarden Dollar, für die laut Filing noch keine Finanzierung gesichert war.",
            ask: [{ label: "KI-Investitionen erklärt", ref: "e:ai-capex" }, { label: "Was ist ein Gigawatt?", ref: "t:gigawatt" }] },
          { tag: "fakt", text: "Nscale verschob laut Bloomberg zudem den geplanten Börsengang und verzichtete auf die geplante Übernahme des KI-Softwarestartups Anyscale für 1,65 Milliarden Dollar.",
            ask: [{ label: "Was ist ein IPO?", ref: "t:ipo" }] }
        ]},
        { h: "Was meldete Nvidia?", items: [
          { tag: "fakt", text: "Im verspäteten Quartalsbericht warnte Nvidia laut TechCrunch, dass sogenannte Neocloud-Partner Verzögerungen oder Änderungen bei der Kapitalbeschaffung sowie Probleme bei Grundstücken, Strom oder Bauzeit erleben könnten. Laut Benzinga nennt der Bericht zudem eine wesentliche Schwäche der internen Kontrollen und warnt, mögliche Strafen im Zusammenhang mit einer Exportkontroll-Angelegenheit seien „reasonably possible“ und könnten wesentlich sein.",
            ask: [{ label: "Zirkuläre Finanzierung", ref: "e:circular-financing" }, { label: "Hyperscaler erklärt", ref: "t:hyperscaler" }] },
          { tag: "position", text: "Kritiker fürchten laut TechCrunch, dass zirkuläre Finanzierung eine KI-Blase dramatisch platzen lassen könnte; Nvidia überdenke seine Rolle als finanzieller Rückhalt (sinngemäß)." }
        ]},
        { h: "Neues vom Wochenende", items: [
          { tag: "fakt", text: "Anthropic wird laut Goldesel (12.12.) zum 21. Dezember 2026 in den Nasdaq-100 aufgenommen, CoreWeave scheidet aus. Ein Bericht nennt J.P. Morgans Schätzung für den Kaufbedarf von Indexfonds mit rund 12,7 Milliarden Dollar; ein deutscher Bericht nennt dagegen den 18.12. als Wirksamkeitsdatum. Eine offizielle Nasdaq-Mitteilung lag nicht vor.",
            ask: [{ label: "KI-Investitionen erklärt", ref: "e:ai-capex" }] },
          { tag: "unbestaetigt", text: "OpenAI verfehlte laut WSJ im November in fast allen Bereichen die Umsatzziele für das vierte Quartal und peilt laut Business Insider einen Börsengang im ersten Halbjahr 2027 an (beides über Goldesel; Originalquellen nicht geprüft)." },
          { tag: "fakt", text: "Laut Nvidias 10-Q betragen die maximalen Brutto-Garantien 118 Milliarden Dollar, davon 105 Milliarden Dollar für Kredite von SB Energy für ein Rechenzentrum in Ohio (über Goldesel)." }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "Nvidia fiel am Donnerstag auf ein Tief, stieg am Freitag aber laut Benzinga im Vorhandel; die Aktie liegt laut Berichten rund die Hälfte unter dem Rekord vom 6.10. Neocloud-Werte wie CoreWeave und Nebius fielen laut CNBC den zweiten Tag in Folge. Oracle stieg laut Investing.com am Freitag um 3,1 %; die Quartalszahlen folgen am 14.12.",
            ask: [{ label: "Warum fällt die Nasdaq oft stärker?", ref: "chain:nasdaq-why" }, { label: "Aktien am Freitag", ref: "s:2" }] },
          { tag: "unbestaetigt", text: "Yahoo Finance berichtet, Texas habe Rechenzentrumsprojekte verschoben; in den übrigen Quellen ist das nicht belegt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Meldungen zeigen, dass KI-Infrastruktur stark von Fremdkapital abhängt. Steigende Zinsen (Meldung 4) können Finanzierungen verteuern; ein belegter Kausalzusammenhang im Einzelfall ist in den Quellen nicht genannt." }
        ]}
      ],
      reaction: "Märkte in Meldung 1 und 2, Fed in Meldung 4, Private Credit und Software-Kredite in Meldung 13.",
      terms: ["hyperscaler", "gigawatt", "ipo"],
      followups: ["e:ai-capex", "e:circular-financing", "e:custom-chips"],
      sources: [
        { title: "TechCrunch: Nscale's Anthropic data center on hold as Nvidia's austerity bites", url: "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/" },
        { title: "Bloomberg: Nscale pauses work on data center for Anthropic amid cash crunch", url: "https://www.bloomberg.com/news/articles/2026-12-09/nscale-pauses-construction-of-a-major-data-center-for-anthropic" },
        { title: "StockAnalysis: Nscale pauses Anthropic data center in West Virginia, expects financing in Q1 2027", url: "https://stockanalysis.com/news/nscale-pauses-anthropic-data-center-west-virginia/" },
        { title: "Benzinga: What's going on with Nvidia stock Friday?", url: "https://benzinga.com/trading-ideas/movers/26/12/64069216/whats-going-on-with-nvidia-stock-friday-9" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energie-gasspeicher-ttf-strom-12-11", cats: ["energy"], when: "Gasspeicher 9.12.2026 · TTF 10.12.2026 · Strom Day-ahead 3./4.12.2026",
      headline: "Gasspeicher in Deutschland zu 45,6 Prozent gefüllt – niedrigster Stand für diesen Tag seit 2011",
      sec30: "Die deutschen Gasspeicher waren laut GIE AGSI+ am 9.12.2026 zu 45,57 % gefüllt, im Vorjahr waren es 64,30 %; die europäischen Speicher lagen bei rund 59 %. Der Frontmonat TTF kostete am 10.12. laut einer Quelle 76,70 Euro je Megawattstunde. Beim Strom lag der Day-ahead-Tagesmittelwert am 3.12. bei 558 Euro je Megawattstunde.",
      blocks: [
        { h: "Wie ist der Stand bei Gas?", items: [
          { tag: "fakt", text: "Laut GIE AGSI+ (über Energie-Dashboards) waren die deutschen Speicher am Gastag 9.12. zu 45,57 % gefüllt (Vorjahr 64,30 %), der niedrigste Stand für diesen Tag seit 2011. Die EU-Speicher lagen laut aktiencheck bei 59 %; für den 6.12. wird ein Wert von 61,33 % genannt.",
            ask: [{ label: "Wie funktioniert der Gaspreis TTF?", ref: "e:gas-ttf" }, { label: "Was ist TTF?", ref: "t:ttf" }] },
          { tag: "unbestaetigt", text: "Die Stuttgarter Zeitung nennt für den 9.12. einen Füllstand von 47,4 % (Bundesnetzagentur: 51,4 % am 2.12.; AGSI+ vorläufig 49,2 % am 3.12.); der Wert von 45,57 % stammt aus AGSI+-Daten über ein Dashboard. Die Abweichung dürfte auf Quelle und Stichtag zurückgehen, ist aber nicht geklärt." },
          { tag: "fakt", text: "Der TTF-Frontmonat kostete am Vormittag des 10.12. laut aktiencheck 76,70 Euro je Megawattstunde (7.12.: rund 77 Euro laut Trading Economics)." },
          { tag: "unbestaetigt", text: "Zu den Füllstandsvorgaben melden Quellen, die Anlagen hätten bis November zu 80 % gefüllt sein müssen, einige Speicher mit eingeschränkter Leistung nur zu 45 %; ob und wo die Vorgaben eingehalten wurden, ist in den Quellen nicht belegt." }
        ]},
        { h: "Wie entwickelten sich die Strompreise?", items: [
          { tag: "fakt", text: "Laut Admiral Markets lag der Day-ahead-Tagesmittelwert für den 3.12. bei 558 Euro je Megawattstunde; in einer Viertelstunde wurden laut EPEX Spot etwas über 994 Euro erreicht. Für den 4.12. nennt eine Quelle 491 Euro. Telepolis berichtet vom höchsten Strompreis seit 2022 bei Windflaute und Kälte. Für den 12.12. fand sich kein konkreter Wert.",
            ask: [{ label: "Wie entstehen Strompreise?", ref: "e:energy-germany" }] }
        ]},
        { h: "Was sagen die Quellen zu Öl und Lieferungen?", items: [
          { tag: "fakt", text: "Goldman Sachs erwartet laut dpa-AFX höhere Lieferungen aus dem Persischen Golf im Dezember; die IEA spricht von anhaltend schwacher Nachfrage in wichtigen Märkten. Brent fiel am Freitag um rund 5 % auf etwa 85 Dollar.",
            ask: [{ label: "Ölpreis im Detail", ref: "s:3" }, { label: "Straße von Hormus", ref: "e:hormuz" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Niedrigere Füllstände machen Gas im Winter stärker abhängig von Wetter und Importen; Kälte und Windflaute können Strompreise kurzfristig stark treiben. Eine Prognose ist daraus nicht abzuleiten." }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Ukraine (Energie-Waffenstillstand) in Meldung 10.",
      terms: ["ttf", "lng"],
      followups: ["e:gas-ttf", "e:energy-germany", "e:hormuz"],
      sources: [
        { title: "aktiencheck.de: Erdgaspreis – TTF bei 76,70 Euro, EU-Speicher nur zu 59 Prozent gefüllt", url: "https://aktiencheck.de/artikel/erdgaspreis-ttf-76-euro-eu-gasspeicher-59-prozent-10-dezember-2026" },
        { title: "gasspeicher-live.de: Gasspeicher Füllstand aktuell", url: "https://gasspeicher-live.de/" },
        { title: "ms-aktuell: Deutschlands Gasspeicher sind zu Winterbeginn nur noch halb gefüllt (5.12.2026)", url: "https://ms-aktuell.de/welt/gasspeicher-fuellstand-05-12-2026/" },
        { title: "Admiral Markets: Strompreise auf Rekordhoch – 994 €/MWh in der Dunkelflaute", url: "https://admiralmarkets.com/de/analysen/traders-blog/strompreise-rekord-994-dunkelflaute" },
        { title: "Börsen-Zeitung: Ölpreis fällt erstmals seit August unter 85 Dollar", url: "https://www.boersen-zeitung.de/kapitalmaerkte/oelpreis-faellt-erstmals-seit-august-unter-85-dollar" }
      ]
    }
  ],

  /* ─────────────── AKTUELLER ZUSAMMENHANG ─────────────── */
  context: {    "index-move": { tag: "fakt", story: 1, text: "Der DAX verlor am Freitag 1,13 % auf 25.315,60 Punkte, der Euro Stoxx 50 0,74 % auf 6.075,43 Punkte; in den USA stiegen Nasdaq (+1,09 %) und S&P 500 (+0,28 %), der Dow fiel um 0,31 %." },
    "why-markets-move": { tag: "einordnung", story: 1, text: "Zinssorgen nach der Fed-Erhöhung und Zweifel an der Finanzierung von KI-Projekten belasteten laut Berichten die Börsen; ein fallender Ölpreis stützte laut dpa-AFX, trieb aber keine neuen Gewinne." },
    "rates-stocks": { tag: "einordnung", story: 4, text: "Anleger fürchten laut Yahoo Finance weitere Fed-Erhöhungen 2027; Marktbeobachter nennen höhere Zinsen als Belastung vor allem für Wachstums- und KI-Werte." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die Rendite zehnjähriger Bundesanleihen sank am Freitag auf rund 3,12 %, die zehnjähriger US-Staatsanleihen auf rund 4,88 %; dpa-AFX nennt Risikoaversion und sinkende Ölpreise als Hintergrund." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold kostete am Freitag je nach Quelle rund 3.720 bis 3.745 Dollar je Unze; die Berichte zur Tagesveränderung (kaum verändert bis etwa +1 %) weichen ab." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro stieg am Freitag um rund 0,5 % auf etwa 1,082 Dollar, nachdem er am Donnerstag unter 1,08 Dollar gefallen war." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin lag am Freitag je nach Quelle bei rund 46.500 bis 47.100 Dollar, nach einem Rückgang von rund 1 bis 3 % in 24 Stunden; für Samstag nennen eine Börsenvorschau rund 48.086 Dollar und ein Kalshi-Bericht rund 47.474 Dollar (beides unbestätigt)." },
    "inflation-what": { tag: "fakt", story: 5, text: "Die US-Verbraucherpreise lagen im November 3,7 % über dem Vorjahr; es war der 69. Monat in Folge über dem Fed-Ziel von 2 %." },
    "central-banks-why": { tag: "einordnung", story: 4, text: "Die Fed erhöhte am 9.12. die Zinsen auf 4,00 bis 4,25 %; Goolsbee sagte am Freitag, bei steigender Inflation könne mehr Aggressivität nötig sein. Cook hält laut einem Bericht zwei bis drei weitere Erhöhungen für nötig." },
    "fed-hike": { tag: "fakt", story: 4, text: "Die Fed hob den Leitzins am 9.12. einstimmig um 0,25 Prozentpunkte auf 4,00 bis 4,25 % an; die Projektionen sehen zwei weitere Erhöhungen 2027 vor." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Alle 71 von Reuters befragten Ökonomen erwarten am 17.12. eine EZB-Erhöhung des Einlagensatzes von 2,50 % auf 2,75 %; die Geldmärkte preisen rund 91 % Wahrscheinlichkeit ein. Bei der Bank of England erwarteten 30 von 56 Ökonomen unveränderte 4,00 %, 26 eine Erhöhung." },    "why-oil-up-geo": { tag: "fakt", story: 9, text: "Brent fiel am Freitag um rund 5 % auf etwa 85 Dollar, den tiefsten Stand seit August; Berichte nennen den Regierungswechsel in Israel, die Iran-Resolution des US-Repräsentantenhauses und Risikoaversion." },
    "hormuz": { tag: "fakt", story: 15, text: "Goldman Sachs erwartet laut dpa-AFX trotz Berichten über Explosionen an Tankern in der Straße von Hormus höhere Golf-Lieferungen im Dezember (rund 98 % des Durchschnitts von 2025)." },
    "oil-stocks": { tag: "fakt", story: 2, text: "Chevron und ExxonMobil fielen am Freitag laut CNBC jeweils mehr als 5 %, Fluggesellschaften stiegen laut Yahoo Finance um etwa 8 bis 11 %; im Euro Stoxx 50 war der Sektor Öl und Gas Schlusslicht." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Bundestag beschloss am 27.11. den Haushalt 2027 mit rund 556 Milliarden Euro Ausgaben; der Bundesrat berät am 18.12." },
    "debt-brake": { tag: "fakt", story: 7, text: "Die Nettokreditaufnahme im Kernhaushalt 2027 steigt von 98 auf 123 Milliarden Euro; mit den Sondervermögen liegt die neue Verschuldung laut ZDF über 210 Milliarden Euro." },
    "rente-basics": { tag: "unbestaetigt", story: 8, text: "Der Zeitplan der Rentenreform ist uneinheitlich berichtet: beck-aktuell meldet Kabinettsbeschluss 2027 als Gesamtpaket mit Kapitalrente, eine andere Quelle noch 2026; der Start der Kapitalrente ist für 1.1.2028 geplant." },
    "defence-order": { tag: "fakt", story: 11, text: "Der Haushaltsausschuss gab laut aktiencheck am 9.12. sieben Vorlagen über rund 3 Milliarden Euro frei (davon rund 2,4 Milliarden Euro Patriot GEM-T); weitere 14 Vorlagen stehen vor Jahresende an." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Rheinmetall schloss am Donnerstag 3,1 % höher bei 814 Euro und lag am Freitag früh bei rund 809 Euro; der Kurs liegt laut Bericht rund 60 % unter dem Rekordhoch." },
    "nato-target": { tag: "fakt", story: 7, text: "Der Haushalt 2027 sieht rund 140 Milliarden Euro für Verteidigung vor, den höchsten Stand seit Ende des Kalten Krieges." },
    "ma-steps": { tag: "fakt", story: 12, text: "Nexans will Viakable für rund 4,4 Milliarden Dollar übernehmen; Finanzierung, Genehmigungen und Zeitplan sind in den Quellen nicht genannt." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Bei nicht börsennotierten Kreditfonds lagen die Rückgabeanträge im dritten Quartal marktweit bei 11,5 % des NAV; rund 40 % wurden erfüllt." },
    "redemption-limits": { tag: "fakt", story: 13, text: "Mehrere Fonds begrenzen Rückgaben auf 5 % je Quartal; bei Apollo Debt Solutions wurden bei 14,7 % Anträgen rund 34 % der Anträge erfüllt." },
    "software-ai-loans": { tag: "position", story: 13, text: "J.P. Morgan führt erhöhte Rückgabeanträge 2026 auf KI-Sorgen bei Krediten an Software- und Technologieunternehmen zurück." },
    "ai-capex": { tag: "fakt", story: 14, text: "Nscale pausierte den Bau seines Monarch-Campus für Anthropic in West Virginia bis zur Finanzierung, die im ersten Quartal 2027 erwartet wird." },
    "circular-financing": { tag: "position", story: 14, text: "Nvidia warnte in einem Quartalsbericht vor Finanzierungsverzögerungen bei Neocloud-Partnern; Kritiker fürchten laut TechCrunch Risiken durch zirkuläre Finanzierung." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Frontmonat kostete am 10.12. laut einer Quelle 76,70 Euro je Megawattstunde; die EU-Gasspeicher waren zu rund 59 % gefüllt." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher waren am 9.12. zu 45,57 % gefüllt (Vorjahr 64,30 %); der Day-ahead-Strompreis lag am 3.12. im Tagesmittel bei 558 Euro je Megawattstunde." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Bei welchem Stand schloss der DAX laut Xetra am Freitag, 11.12.2026?",
      options: ["25.605,05 Punkte", "24.890,77 Punkte", "25.315,60 Punkte", "26.001,00 Punkte"],
      answer: 2,
      explain: "Der DAX schloss 1,13 % tiefer bei 25.315,60 Punkten; 25.605,05 war der Donnerstagsschluss, 24.890,77 das Tagestief."
    },
    {
      topic: "Märkte", type: "Zusammenhang", story: 6,
      q: "Angenommen, der Ölpreis sinkt anhaltend weiter. Was wird laut dpa-AFX-Einschätzung unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Die Inflationsgefahren steigen und weitere EZB-Erhöhungen werden wahrscheinlicher", "Die Inflationsgefahren sinken und weitere EZB-Erhöhungen werden weniger wahrscheinlich", "Die Bund-Rendite steigt zwingend über 4 %", "Die Gasspeicher füllen sich dadurch von selbst"],
      answer: 1,
      explain: "dpa-AFX schreibt, anhaltend sinkende Ölpreise würden die Inflationsgefahren senken; damit wären weitere EZB-Erhöhungen im neuen Jahr weniger wahrscheinlich."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 6,
      q: "Was erwarteten in der Reuters-Umfrage vom 8. bis 10.12. die meisten befragten Ökonomen (30 von 56) für die Bank of England am 17.12.?",
      options: ["Eine Erhöhung auf 4,25 %", "Eine Senkung auf 3,75 %", "Einen unveränderten Leitzins von 4,00 %", "Eine Erhöhung auf 4,50 %"],
      answer: 2,
      explain: "30 von 56 Ökonomen erwarteten unveränderte 4,00 %, 26 eine Erhöhung um 0,25 Punkte; die EZB soll dagegen laut allen 71 Befragten auf 2,75 % erhöhen."
    },
    {
      topic: "Geopolitik", type: "Fakt", story: 10,
      q: "Welche Zeiträume nannte Trump am Freitag für Feiertags-Waffenruhen, denen Russland laut ihm zugestimmt habe?",
      options: ["24. bis 26.12. und 31.12. bis 2.1.", "20. bis 22.12. und 6. bis 8.1.", "24. bis 26.12. und 6. bis 8.1.", "31.12. bis 2.1. und 6. bis 8.1."],
      answer: 3,
      explain: "Laut Euronews nannte Trump 31.12. bis 2.1. und 6. bis 8.1.; der Zeitraum 24. bis 26.12. wird laut Axios noch geprüft."
    },
    {
      topic: "Private Credit", type: "Zusammenhang", story: 13,
      q: "Angenommen, ein Kreditfonds erhält Rückgabeanträge über 15 % der Anteile, begrenzt Rückgaben aber auf 5 % je Quartal. Was folgt daraus rechnerisch?",
      options: ["Alle Anträge werden voll erfüllt", "Der Fonds muss sofort schließen", "Es wird nur rund ein Drittel der Anträge erfüllt", "Die Anträge verfallen ersatzlos"],
      answer: 2,
      explain: "5 von 15 Prozent entsprechen einem Drittel; ähnlich erfüllte Apollo Debt Solutions bei 14,7 % Anträgen rund 34 %."
    }
  ]
};
