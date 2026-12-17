// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-17",
  dateLabel: "Donnerstag, 17. Dezember 2026",
  updatedLabel: "Recherchestand 17.12.2026",
  marketNote: "Diese Ausgabe entsteht am Donnerstagmorgen, 17.12.2026, vor Handelsbeginn in Europa. Indexstände sind die Schlussstände vom Mittwoch, 16.12.2026 (DAX/Xetra, S&P 500, Nasdaq Composite, Dow). Für den Euro Stoxx 50 liegt kein belastbarer Mittwochswert vor. Brent, Gold, Bitcoin, EUR/USD und die Renditen stammen aus einer Marktvorschau vom Donnerstagmorgen (aktiencheck.de) und sind Momentaufnahmen, keine Schlusskurse; sie sind nicht unabhängig bestätigt. Die Mittwochswerte der US-Indizes und der Vorbörsenstand stammen im Kern aus derselben Vorschau.",

  top: [
    { text: "Der DAX schloss am Mittwoch 1,27 % tiefer bei 24.823,37 Punkten und damit unter seiner 200-Tage-Linie; die US-Indizes stiegen dagegen (S&P 500 +1,17 %, Nasdaq +1,48 %, Dow +0,43 %).", ref: "s:1" },
    { text: "Heute entscheidet die EZB um 14:15 Uhr: Alle 73 von Reuters befragten Ökonomen erwarten eine Erhöhung des Einlagensatzes von 2,50 % auf 2,75 %. Die Bank of England entscheidet um 13:00 Uhr; dort ist die Erwartung geteilt.", ref: "s:6" },
    { text: "Russland und die Ukraine haben nach Telefonaten mit US-Präsident Trump kurze Feiertags-Feuerpausen vereinbart; frühere Waffenruhen wurden laut Berichten oft schnell verletzt.", ref: "s:10" },
    { text: "Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, der niedrigste Dezemberwert seit Beginn der Aufzeichnung 2011; der TTF-Gaspreis fiel zugleich unter 70 Euro je Megawattstunde.", ref: "s:15" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "24.823,37 Pkt.", change: "-318,40 Pkt. / -1,27 % ggü. Dienstagsschluss (25.141,77 Pkt.)", dir: "down", asof: "Schlussstand Mi 16.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Minus heißt, die 40 Firmen wurden zusammen niedriger bewertet als beim letzten Stand.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag, 15.12., hatte der DAX bei 25.141,77 Punkten geschlossen (-0,85 %)." },
        { label: "Rekord", text: "Das Rekordhoch Mitte November lag laut aktiencheck.de knapp über 27.000 Punkten." },
        { label: "Donnerstag", text: "Die vorbörsliche Indikation für Donnerstag liegt laut aktiencheck.de bei rund 25.069 Punkten (+1,0 %)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Konjunktursorgen und Zweifel an KI-Werten vor dem EZB-Zinsentscheid (ms-aktuell).",
          "Der Index fiel unter seine 200-Tage-Linie, eine Marke, die Marktbeobachter häufig beachten.",
          "Hella verlor laut aktiencheck.de 3,8 % nach einer Gewinnwarnung, Rheinmetall rund 5 %."
        ]
      },
      important: [
        { area: "Märkte", text: "Den Handelstag in Europa fasst Meldung 1 zusammen.", ref: "s:1" },
        { area: "Wirtschaft", text: "Die EZB-Entscheidung steht heute an.", ref: "s:6" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "Punktestand nicht belegt", change: "Mittwochswert nicht belegt", dir: "flat", asof: "kein Mittwochswert", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag lag der Index laut der Vorausgabe (dpa-AFX) rund 1,1 % im Minus." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Für Mittwoch fand die Recherche weder einen Punktestand noch eine Prozentveränderung des Euro Stoxx 50.",
          "Der DAX verlor am Mittwoch 1,27 % (Meldung 1)."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "sp500": {
      label: "S&P 500", value: "6.974,08 Pkt.", change: "+80,62 Pkt. / +1,17 % ggü. Dienstagsschluss (6.893,46 Pkt.)", dir: "up", asof: "Schlussstand Mi 16.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser für den US-Aktienmarkt. Die Veränderung zeigt, ob diese Firmen zusammen höher oder niedriger bewertet wurden als zuvor.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag hatte der Index laut Reuters/Star-Advertiser bei 6.893,46 Punkten geschlossen (-1,30 %)." },
        { label: "Dezember", text: "Laut TheStreet lag der S&P 500 nach den ersten zehn Handelstagen im Dezember 4,9 % im Minus, dem schwächsten Monatsstart seit 2018 (Stand 15.12.)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Kräftige Gewinne bei Chipwerten: AMD +9,3 %, Nvidia +3,4 %, Micron +7,9 % (aktiencheck.de).",
          "Eine eindeutige Ursache für den Anstieg nennt die Quelle nicht."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 2.", ref: "s:2" },
        { area: "Technologie", text: "Chipwerte und Micron-Zahlen in Meldung 14.", ref: "s:14" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "23.448,50 Pkt.", change: "+342,07 Pkt. / +1,48 % ggü. Dienstagsschluss (23.106,43 Pkt.)", dir: "up", asof: "Schlussstand Mi 16.12.26", story: 2,
      means: "Die Nasdaq Composite enthält über 3.000 an der Nasdaq gehandelte Unternehmen, mit hohem Gewicht von Technologiewerten. Sie reagiert daher oft stark auf Themen wie KI und Zinsen.",
      compare: [
        { label: "Nasdaq 100", text: "Der Nasdaq 100 stieg am Mittwoch um 2,04 % und liegt laut aktiencheck.de noch rund 16 % unter seinem Rekord vom Anfang Oktober." },
        { label: "Dienstag", text: "Am Dienstag war die Nasdaq Composite um 0,87 % gefallen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Gewinne bei AMD, Nvidia und Micron (mehr in Meldung 14).",
          "Donnerstag-Futures: Nasdaq 100 +1,3 % (aktiencheck.de)."
        ]
      },
      important: [
        { area: "Technologie", text: "Micron meldet heute nach US-Börsenschluss Zahlen.", ref: "s:14" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "dow": {
      label: "Dow Jones", value: "47.916,42 Pkt.", change: "+202,91 Pkt. / +0,43 % ggü. Dienstagsschluss (47.713,51 Pkt.)", dir: "up", asof: "Schlussstand Mi 16.12.26", story: 2,
      means: "Der Dow Jones umfasst 30 große US-Konzerne und ist preisgewichtet: Aktien mit höherem Kurs haben mehr Einfluss. Er ist ein Gradmesser für etablierte Industrie- und Konsumwerte.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag hatte der Dow laut Reuters 786,04 Punkte (-1,62 %) verloren und war der fünfte Verlusttag in Folge." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Der Dow stieg weniger stark als S&P 500 und Nasdaq; die Quelle nennt dafür keine Gründe."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "eurusd": {
      label: "EUR/USD", value: "ca. 1,068 $", change: "Veränderung nicht belegt; laut Quelle nahe dem 21-Monats-Tief", dir: "flat", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:eurusd-meaning",
      means: "EUR/USD gibt an, wie viele US-Dollar ein Euro kostet. Ein höherer Wert heißt: Der Euro ist mehr wert, Importe aus dem Dollarraum werden für Europa günstiger.",
      compare: [
        { label: "Freitag", text: "Laut der Vorausgabe lag der Euro am Freitag, 11.12., bei rund 1,082 Dollar; der Vergleich mischt verschiedene Quellen und ist nur grob." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Euro steht laut aktiencheck.de nahe seinem Tief seit 21 Monaten; die Zinsentscheidungen von EZB und Fed gelten als wichtige Impulse (Meldung 6)."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung heute in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "ca. 4,9 %", change: "Veränderung nicht belegt", dir: "flat", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger US-Staatsanleihen ist der jährliche Ertrag, den Anleger bei Kauf zum aktuellen Kurs bekommen. Sie dient als Richtwert für Kreditzinsen und Bewertungen von Aktien.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag lag die Rendite laut The Company Chronicle bei 4,84 %." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Die Fed hat am 9.12. auf 4,00 bis 4,25 % angehoben; Terminmärkte sehen laut TheStreet rund 80 % Wahrscheinlichkeit für eine weitere Erhöhung im Januar (Meldung 4)."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "Zur Fed siehe Meldung 4.", ref: "s:4" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "3,11 %", change: "Vorwoche (11.12.): 3,12 %", dir: "flat", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen gilt als Referenz für den Euroraum. Steigt sie, verlangen Anleger mehr Ertrag für das Halten deutscher Staatsanleihen; das wirkt auch auf Kredit- und Hypothekenzinsen.",
      compare: [
        { label: "Italien/Frankreich", text: "Laut aktiencheck.de rentierte die zehnjährige italienische Anleihe bei 4,15 %, die französische bei 4,47 %." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Bauzinsen richten sich laut aktiencheck.de stärker nach langlaufenden Renditen als nach dem Leitzins der EZB."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" }
    },
    "gold": {
      label: "Gold", value: "ca. 3.680 $/Unze", change: "Veränderung nicht belegt", dir: "flat", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:gold-why",
      means: "Gold gilt vielen Anlegern als Wertspeicher in unsicheren Zeiten. Der Preis wird in Dollar je Feinunze angegeben und reagiert oft auf Zinsen, Dollar und Risikostimmung.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag meldeten die Quellen uneinheitliche Werte (Kassa 3.694,90 $; Future rund 3.730 $); am Mittag lag Gold laut TheStreet rund 1 % höher bei etwa 3.725 $." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Die Quellen nennen keine Ursache für die Bewegungen; Kontrakt und Zeitpunkt der Angaben unterscheiden sich."
        ]
      },
      important: [
        { area: "Märkte", text: "Rohstoffe in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "brent": {
      label: "Brent", value: "ca. 88,10 $/Barrel", change: "ca. +2 % am Morgen, nach +3,6 % am Mittwoch (laut Quelle)", dir: "up", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:brent-wti",
      means: "Brent ist die wichtigste europäische Rohölsorte und dient als Preisreferenz. Ein höherer Preis verteuert Energie für Unternehmen und Verbraucher und kann Inflationssorgen verstärken.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag hatte Brent laut Eurasia Business News bei 83,17 $ geschlossen, dem niedrigsten Stand seit August; aktiencheck.de nennt ein Viermonatstief." }
      ],
      moved: {
        intro: "Laut aktiencheck.de:",
        items: [
          "Tankerangriffe im Nahen Osten.",
          "Ein unerwarteter Rückgang der US-Rohölvorräte."
        ]
      },
      important: [
        { area: "Geopolitik", text: "Zur Lage an der Straße von Hormus siehe Meldung 9.", ref: "s:9" },
        { area: "Energie", text: "Gas und Speicher in Meldung 15.", ref: "s:15" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "ca. 45.000 $", change: "Veränderung nicht belegt", dir: "flat", asof: "Donnerstagmorgen 17.12.26 (Momentaufnahme)", story: 3, whyRef: "e:bitcoin-what",
      means: "Bitcoin ist die größte Kryptowährung und handelt rund um die Uhr. Der Kurs schwankt stark und reagiert oft auf die Stimmung an den Risikomärkten.",
      compare: [
        { label: "Dienstag", text: "Am Dienstag lag Bitcoin laut Eurasia Business News bei rund 45.300 $; TheStreet nannte am Dienstagmittag etwa 44.800 $." }
      ],
      moved: {
        intro: "Zur Einordnung:",
        items: [
          "Für Mittwoch nennt die Recherche keine Begründung für Kursbewegungen."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX */
    {
      id: "markets-dax-mi-12-16", cats: ["markets"], when: "Schlussstand Mi 16.12.2026",
      headline: "DAX schließt am Mittwoch 1,27 Prozent tiefer bei 24.823,37 Punkten",
      sec30: "Der DAX schloss am Mittwoch laut dpa-AFX-Bericht (über ms-aktuell) bei 24.823,37 Punkten (-1,27 %) und damit unter seiner 200-Tage-Linie. Der MDax verlor 0,98 % auf 29.778,89 Punkte. Berichte nennen Konjunktursorgen und Zweifel an KI-Werten vor der EZB-Entscheidung am Donnerstag.",
      blocks: [
        { h: "Wie entwickelte sich der DAX?", items: [
          { tag: "fakt", text: "Der DAX ging bei 24.823,37 Punkten aus dem Handel, 318,40 Punkte unter dem Dienstagsschluss (25.141,77). Der MDax schloss bei 29.778,89 Punkten (-0,98 %).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }, { label: "Euro Stoxx 50", ref: "n:eurostoxx50" }] },
          { tag: "fakt", text: "Der Index fiel laut Berichten unter seine 200-Tage-Linie. Für Donnerstag deutet die vorbörsliche Indikation auf rund 25.069 Punkte (+1,0 %), der DAX-Future steht bei 25.091 Punkten (+1,2 %).",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }] },
          { tag: "unbestaetigt", text: "Ein Euro-Stoxx-50-Wert für Mittwoch lag bei der Recherche nicht vor." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "position", text: "Laut ms-aktuell belasteten Konjunktursorgen und KI-Zweifel die Börse vor dem Zinsentscheid. Eine eindeutige Ursache für den Tagesverlust nennen die Quellen nicht.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }, { label: "Konjunkturdaten", ref: "s:5" }, { label: "EZB-Entscheidung", ref: "s:6" }] }
        ]},
        { h: "Welche Werte bewegten sich besonders?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de verlor Hella 3,8 % nach einer Gewinnwarnung, Rheinmetall rund 5 % und TKMS 6,7 %; Infineon gewann 1,2 %.",
            ask: [{ label: "Rüstungsaktien", ref: "e:defence-stocks" }, { label: "Rüstung heute", ref: "s:11" }] },
          { tag: "fakt", text: "Bei DHL rief die Gewerkschaft Vereinigung Cockpit laut aktiencheck.de zu einem Warnstreik bei der Tochter EAT von Donnerstag 20:00 Uhr bis Freitag 08:00 Uhr auf." }
        ]},
        { h: "Was steht als Nächstes an?", items: [
          { tag: "fakt", text: "Heute entscheiden EZB (14:15 Uhr) und Bank of England (13:00 Uhr); am Morgen erscheint das ifo-Geschäftsklima (Prognose 90,5 nach 90,6). Am Freitag, 18.12., folgen Bank of Japan und der große Verfallstag.",
            ask: [{ label: "Wozu ein Verfallstag?", ref: "e:verfallstag-why" }, { label: "EZB und BoE", ref: "s:6" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der DAX liegt unter einer Marke, die Marktbeobachter häufig beachten; ob er sie zurückerobert, ist offen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Rohstoffe und Renditen in Meldung 3, Konjunktur in Meldung 5, EZB in Meldung 6.",
      terms: ["rendite", "leitzins", "verfallstag"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "aktiencheck.de: Börse heute – EZB entscheidet (17.12.2026)", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "ms-aktuell: DAX fällt vor dem EZB-Zinsentscheid deutlich unter 25.000 Punkte", url: "https://ms-aktuell.de/welt/dax-25000-punkte-16-12-2026/" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – Letzte Anhebung oder erst der Anfang?", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-letzte-anhebung-oder-erst-der-anfang-was-die-datenwoche-fuer" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-wall-street-mi-12-16", cats: ["markets"], when: "Schlussstände Mi 16.12.2026",
      headline: "Wall Street: S&P 500, Nasdaq und Dow schließen am Mittwoch höher – Chipwerte gefragt",
      sec30: "Nach den Verlusten vom Dienstag stiegen die US-Indizes am Mittwoch laut aktiencheck.de: S&P 500 +1,17 % auf 6.974,08 Punkte, Nasdaq Composite +1,48 % auf 23.448,50 Punkte, Dow Jones +0,43 % auf 47.916,42 Punkte. AMD, Nvidia und Micron gewannen deutlich. Die Werte stammen aus einer einzelnen Quelle.",
      blocks: [
        { h: "Wie schlossen die US-Indizes?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de: S&P 500 6.974,08 Punkte (+1,17 %), Nasdaq Composite 23.448,50 Punkte (+1,48 %), Nasdaq 100 +2,04 %, Dow Jones 47.916,42 Punkte (+0,43 %). Die Prozentwerte passen rechnerisch zu den Dienstagsschlüssen (6.893,46 / 23.106,43 / 47.713,51).",
            ask: [{ label: "S&P 500 erklärt", ref: "n:sp500" }, { label: "Nasdaq erklärt", ref: "n:nasdaq" }, { label: "Dow erklärt", ref: "n:dow" }] },
          { tag: "unbestaetigt", text: "Eine zweite, unabhängige Quelle für die Mittwochsschlusskurse lag bei der Recherche nicht vor. Eine Suchtreffer-Seite nennt für Dienstag abweichende, deutlich größere Verluste; die Dienstagswerte oben stimmen in mehreren Quellen überein." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de gewannen AMD 9,3 %, Nvidia 3,4 % und Jabil 21 % nach Zahlen; Micron stieg um 7,9 %. Die Quelle nennt keine Ursache für die breite Erholung.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }, { label: "Tech heute", ref: "s:14" }] },
          { tag: "fakt", text: "Der Nasdaq 100 liegt trotz des Anstiegs rund 16 % unter seinem Rekord von Anfang Oktober.",
            ask: [{ label: "Warum Nasdaq so reagiert", ref: "chain:nasdaq-why" }] }
        ]},
        { h: "Was zeigten die Vortage?", items: [
          { tag: "fakt", text: "Am Dienstag hatten S&P 500 (-1,30 %), Dow (-1,62 %, fünfter Verlusttag in Folge) und Nasdaq (-0,87 %) nachgegeben; Nvidia markierte laut Finviz ein neues Jahrestief. JPMorgan senkte laut TheStreet sein Jahresendziel 2027 für den S&P 500 von 8.200 auf 7.700, Jefferies von 9.000 auf 8.200." }
        ]},
        { h: "Wie ging es in Asien zu?", items: [
          { tag: "fakt", text: "Am Donnerstagmorgen lagen laut aktiencheck.de der Nikkei 225 bei 59.765,96 Punkten (rund +3,0 %), der Kospi rund 2 % und der Taiex 3,8 % höher; der Hang Seng gab 0,2 % nach. Die Futures für den S&P 500 deuten auf +0,7 %, für den Nasdaq 100 auf +1,3 %." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Nach zwei gegenläufigen Tagen ist die Richtung offen; Zinsentscheidungen und Chip-Zahlen am Donnerstag gelten als nächste Impulse. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX in Meldung 1, Rohstoffe und Renditen in Meldung 3, Fed in Meldung 4, Tech in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "aktiencheck.de: Börse heute – EZB entscheidet (17.12.2026)", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "Finviz: Stocks stumble again as Dow, Nasdaq turn red for 2026 (15.12.)", url: "https://finviz.com/news/433929/stocks-stumble-again-as-dow-nasdaq-turn-red-for-2026" },
        { title: "Honolulu Star-Advertiser: Dow drops 786 points (15.12.)", url: "https://www.staradvertiser.com/2026/12/15/breaking-news/dow-drops-786-points-as-energy-shares-weigh-despite-oracle-rally/" },
        { title: "TheStreet Pro: Williams sees some further tightening next year", url: "https://pro.thestreet.com/stock-market-today/williams-sees-some-further-tightening-next-year-as-ai-has-become-a-persistent-inflation-driver" }
      ]
    },
    /* 3 MÄRKTE: ÖL, GOLD, RENDITEN, BITCOIN */
    {
      id: "markets-brent-gold-renditen-do-12-17", cats: ["markets"], when: "Momentaufnahme Do 17.12.2026 morgens",
      headline: "Brent steigt auf rund 88 Dollar – Euro bei 1,068 Dollar, US-Rendite um 4,9 %, Gold und Bitcoin kaum belegt",
      sec30: "Brent liegt am Donnerstagmorgen laut aktiencheck.de bei 88,10 Dollar (rund +2 %), nach einem Anstieg von etwa 3,6 % am Mittwoch. Der Euro kostet rund 1,068 Dollar, die zehnjährige US-Rendite liegt bei etwa 4,9 %, die Bundrendite bei 3,11 %. Gold notiert bei rund 3.680 Dollar, Bitcoin bei rund 45.000 Dollar. Alle Angaben sind Momentaufnahmen aus einer Quelle.",
      blocks: [
        { h: "Was geschah am Ölmarkt?", items: [
          { tag: "fakt", text: "Brent kostet laut aktiencheck.de 88,10 Dollar je Barrel (rund +2 %), nachdem der Preis am Mittwoch um etwa 3,6 % gestiegen war und am Dienstag ein Viermonatstief erreicht hatte. Als Gründe nennt die Quelle Tankerangriffe im Nahen Osten und einen unerwarteten Rückgang der US-Rohölvorräte.",
            ask: [{ label: "Brent und WTI", ref: "e:brent-wti" }, { label: "Preisdetails", ref: "n:brent" }, { label: "Öl und Aktien", ref: "chain:oil-to-markets" }] },
          { tag: "fakt", text: "Zur Lage an der Straße von Hormus siehe Meldung 9.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }, { label: "Hormus-Meldung", ref: "s:9" }] }
        ]},
        { h: "Was geschah bei Renditen und Devisen?", items: [
          { tag: "fakt", text: "Die zehnjährige US-Rendite liegt laut aktiencheck.de bei etwa 4,9 %, die zehnjährige Bundrendite bei 3,11 %. Der Euro kostet rund 1,068 Dollar, nahe seinem Tief seit 21 Monaten.",
            ask: [{ label: "Was ist die Rendite?", ref: "e:yield-meaning" }, { label: "Bund im Detail", ref: "n:bund10" }, { label: "EUR/USD erklärt", ref: "e:eurusd-meaning" }] },
          { tag: "fakt", text: "Laut aktiencheck.de rentierte die zehnjährige italienische Anleihe bei 4,15 %, die französische bei 4,47 %." }
        ]},
        { h: "Was geschah bei Gold und Bitcoin?", items: [
          { tag: "fakt", text: "Gold notiert laut aktiencheck.de bei rund 3.680 Dollar je Unze, Bitcoin bei rund 45.000 Dollar. Eine Veränderung gegenüber dem Vortag und Gründe nennt die Quelle nicht.",
            ask: [{ label: "Warum Gold?", ref: "e:gold-why" }, { label: "Was ist Bitcoin?", ref: "e:bitcoin-what" }] },
          { tag: "unbestaetigt", text: "Am Dienstag hatten Quellen für Gold uneinheitliche Richtungen gemeldet (Kassa leicht im Minus, Future im Plus). Ein bestätigter Mittwochsschluss lag nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Angaben sind Momentaufnahmen aus einer Quelle ohne bestätigte Schlusskurse. Ob der Ölpreisanstieg anhält, hängt laut Berichten von der Lage in der Region ab. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Aktien in Meldung 1 und 2, Fed in Meldung 4, EZB in Meldung 6, Energie in Meldung 15.",
      terms: ["brent", "wti", "rendite"],
      followups: ["e:brent-wti", "e:yield-meaning", "e:gold-why"],
      sources: [
        { title: "aktiencheck.de: Börse heute – EZB entscheidet (17.12.2026)", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte vor der Sitzung", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" },
        { title: "TheStreet Pro: Marktbericht vom 15.12.2026", url: "https://pro.thestreet.com/stock-market-today/williams-sees-some-further-tightening-next-year-as-ai-has-become-a-persistent-inflation-driver" }
      ]
    },
    /* 4 WIRTSCHAFT: FED */
    {
      id: "economy-fed-williams-12-15", cats: ["economy"], when: "Fed-Entscheid Mi 9.12.2026 · Äußerungen und PPI Di 15.12.2026",
      headline: "Fed: New-York-Fed-Präsident Williams erwartet weitere Zinserhöhungen – Terminmärkte sehen rund 80 Prozent für Januar",
      sec30: "Die Fed hatte am 9.12. den Leitzins auf 4,00 bis 4,25 % angehoben. Laut TheStreet nannte New-York-Fed-Präsident John Williams KI inzwischen einen dauerhaften Inflationstreiber und erwartet wahrscheinlich weitere Erhöhungen im nächsten Jahr. Terminmärkte sehen rund 80 % Wahrscheinlichkeit für einen Schritt im Januar.",
      blocks: [
        { h: "Was hat die Fed entschieden?", items: [
          { tag: "fakt", text: "Die US-Notenbank hob den Leitzins am 9.12. um 25 Basispunkte auf 4,00 bis 4,25 % an (aktiencheck.de).",
            ask: [{ label: "Was ist die Fed-Erhöhung?", ref: "e:fed-hike" }, { label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] }
        ]},
        { h: "Was sagte Williams?", items: [
          { tag: "position", text: "Laut TheStreet sieht John Williams, Präsident der New-York-Fed, wahrscheinlich weitere Zinserhöhungen im nächsten Jahr. Er bezeichne KI als dauerhaften Inflationstreiber; es werde „quite some time“ dauern, bis Angebot und Nachfrage in der KI-Lieferkette ausgeglichen seien. Er erwarte rund 2,5 % Inflation im nächsten Jahr und 2 % erst 2029.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }] },
          { tag: "fakt", text: "Williams ist laut TheStreet der sechste Fed-Vertreter, der sich nach der Erhöhung restriktiv äußerte. Die Terminmärkte sehen laut Bericht rund 80 % für eine Erhöhung im Januar und etwas über 50 % für März." }
        ]},
        { h: "Was zeigten die Erzeugerpreise?", items: [
          { tag: "fakt", text: "Die US-Erzeugerpreise lagen im November im Gesamtindex bei -0,1 % zum Vormonat. Die Kernrate stieg um 0,4 % statt der erwarteten 0,2 %.",
            ask: [{ label: "Was ist PPI?", ref: "e:ppi-what" }, { label: "Erzeugerpreise", ref: "t:erzeugerpreise" }] },
          { tag: "unbestaetigt", text: "Für die Jahresrate der Kernerzeugerpreise nennen Quellen unterschiedliche Werte: 4,9 % (Eurasia Business News, Vorausgabe) und 5,7 % (TheStreet)." }
        ]},
        { h: "Wie reagieren Strategen?", items: [
          { tag: "position", text: "JPMorgan (Dubravko Lakos-Bujas) senkte laut TheStreet das Jahresendziel 2027 für den S&P 500 auf 7.700 (zuvor 8.200) und warnt vor einem Risiko einer Gewinnrezession 2028. Jefferies senkte auf 8.200 (zuvor 9.000) und erwartet Volatilität bis mindestens in die erste Jahreshälfte 2027." },
          { tag: "position", text: "BofA-Stratege Michael Hartnett glaubt laut TheStreet, die Fed werde „einknicken“, wenn der S&P 500 unter 6.800 fällt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Höhere Zinsen belasten tendenziell Bewertungen von Wachstumsaktien. Ob die Fed im Januar tatsächlich erhöht, hängt von den nächsten Daten ab. Dies ist keine Anlageberatung.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }] }
        ]}
      ],
      reaction: "Märkte in Meldung 1 bis 3, EZB in Meldung 6.",
      terms: ["leitzins", "erzeugerpreise", "basispunkt"],
      followups: ["e:fed-hike", "e:ppi-what", "e:rates-stocks"],
      sources: [
        { title: "TheStreet Pro: Williams sees some further tightening next year as AI has become a persistent inflation driver", url: "https://pro.thestreet.com/stock-market-today/williams-sees-some-further-tightening-next-year-as-ai-has-become-a-persistent-inflation-driver" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" },
        { title: "Finviz: Stocks stumble again as Dow, Nasdaq turn red for 2026", url: "https://finviz.com/news/433929/stocks-stumble-again-as-dow-nasdaq-turn-red-for-2026" }
      ]
    },
    /* 5 WIRTSCHAFT: KONJUNKTUR EUROPA */
    {
      id: "economy-konjunktur-euroraum-12-17", cats: ["economy"], when: "Daten Di 15.–Do 17.12.2026",
      headline: "Konjunktur im Euroraum: Einkaufsmanagerindizes und ZEW schwächer, Inflation im November bei 3,7 Prozent",
      sec30: "Laut aktiencheck.de sank die Inflation im Euroraum im November auf 3,7 % (Oktober: 4,0 %); die Kernrate liegt bei 2,4 %. Der Einkaufsmanagerindex der Eurozone fiel auf 51,3 Punkte, der deutsche Industrieindex auf 52,1 (erwartet: 54,8), die ZEW-Erwartungen auf 24,0. Heute folgen ifo-Geschäftsklima und die endgültige Inflationsrate.",
      blocks: [
        { h: "Welche Daten liegen vor?", items: [
          { tag: "fakt", text: "Euroraum-Inflation im November: 3,7 % (Oktober 4,0 %); Kernrate ohne Energie und Nahrungsmittel 2,4 %. Das Ziel der EZB liegt bei 2 %.",
            ask: [{ label: "Was ist Inflation?", ref: "e:inflation-what" }, { label: "Kerninflation", ref: "t:kerninflation" }] },
          { tag: "fakt", text: "Der Einkaufsmanagerindex der Eurozone fiel auf 51,3 Punkte; der deutsche Industrieindex auf 52,1 Punkte (erwartet: 54,8). Die ZEW-Konjunkturerwartungen lagen bei 24,0 Punkten." },
          { tag: "unbestaetigt", text: "Zum ZEW-Wert und zur Inflation nennen frühere Quellen teils abweichende Zahlen (die Vorausgabe nannte 3,7 % und ein anderer Absatz 4 %); ein Vorjahresvergleich wird hier nicht ausgewiesen." }
        ]},
        { h: "Was steht heute an?", items: [
          { tag: "fakt", text: "Um 10:00 Uhr erscheint das ifo-Geschäftsklima (Prognose 90,5, zuvor 90,6), um 11:00 Uhr die endgültige Euroraum-Inflation für November (Prognose 3,7 %, zuvor 4,0 %). In den USA folgen um 14:30 Uhr Erstanträge auf Arbeitslosenhilfe (Prognose 195.000) und der Philly-Fed-Index (Prognose 10,0 nach 6,3)." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Schwächere Konjunkturdaten bei weiterhin hoher Inflation machen die Lage für Zentralbanken schwieriger: Zinserhöhungen dämpfen Preise, können aber auch das Wachstum bremsen.",
            ask: [{ label: "Warum Zentralbanken?", ref: "e:central-banks-why" }, { label: "EZB-Entscheidung", ref: "s:6" }] }
        ]}
      ],
      reaction: "EZB in Meldung 6, DAX in Meldung 1.",
      terms: ["inflation", "kerninflation"],
      followups: ["e:inflation-what", "e:central-banks-why", "e:inflation-expectations"],
      sources: [
        { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" },
        { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – Letzte Anhebung oder erst der Anfang?", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-letzte-anhebung-oder-erst-der-anfang-was-die-datenwoche-fuer" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB / BoE */
    {
      id: "economy-ezb-boe-12-17", cats: ["economy"], when: "Entscheidungen Do 17.12.2026 (EZB 14:15 Uhr, BoE 13:00 Uhr)",
      headline: "EZB entscheidet heute über den Einlagensatz – Erhöhung auf 2,75 Prozent erwartet, Bank of England mit geteilter Erwartung",
      sec30: "Alle 73 von Reuters befragten Ökonomen erwarten, dass die EZB den Einlagensatz heute um 0,25 Punkte von 2,50 % auf 2,75 % anhebt, die dritte Erhöhung des Jahres. Bei der Bank of England erwarten nur 34 von 60 Ökonomen eine Erhöhung von 4,00 % auf 4,25 %. Das Ergebnis lag bei Redaktionsschluss nicht vor.",
      blocks: [
        { h: "Was wird erwartet?", items: [
          { tag: "fakt", text: "EZB: Beschluss um 14:15 Uhr, Pressekonferenz mit Christine Lagarde um 14:45 Uhr, Prognosebericht um 15:45 Uhr. Erwartet wird laut Reuters-Umfrage eine Anhebung des Einlagensatzes auf 2,75 %.",
            ask: [{ label: "Was bedeutet eine EZB-Erhöhung?", ref: "e:ecb-hike" }, { label: "Was ist der Leitzins?", ref: "t:leitzins" }] },
          { tag: "fakt", text: "Bank of England: Erwartet wird laut Reuters-Umfrage eine Erhöhung von 4,00 % auf 4,25 %, die aber nur 34 von 60 Ökonomen vorhersagen. Die Norges Bank entscheidet um 10:00 Uhr; erwartet wird Beibehaltung bei 4,50 %.",
            ask: [{ label: "Warum erhöhen Zentralbanken?", ref: "e:central-banks-why" }] }
        ]},
        { h: "Wie geht es danach weiter?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de ist eine weitere Erhöhung im März auf 3,00 % am Geldmarkt mit unter 45 % eingepreist. Erstmals enthält die EZB-Projektion einen Wert für 2029.",
            ask: [{ label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] },
          { tag: "position", text: "Robert Greil (Merck Finck) sieht den Schritt laut cash-online als vorerst letzte Anhebung; Gunter Deuber (Raiffeisen Bank International) hält einen weiteren Schritt im März für möglich. Die Danske Bank erwartet laut aktiencheck.de eine höhere Inflationsprognose für 2027 (2,9 statt 2,5 %)." }
        ]},
        { h: "Was ändert sich bei der Führung?", items: [
          { tag: "fakt", text: "Lagarde gibt ihr Amt laut Berichten Anfang Februar 2027 ab; ihre letzte Zinssitzung leitet sie am 4. Februar. Als Nachfolger soll der Spanier Pablo Hernández de Cos ernannt werden; die Staats- und Regierungschefs einigten sich laut cash-online Ende November, die formale Ernennung soll beim EU-Gipfel im Dezember folgen." },
          { tag: "unbestaetigt", text: "Zum Abschluss: Eine Seite (deltavalue.de) beschreibt die Anhebung bereits als erfolgt. Das passt nicht zu den übrigen Quellen und ist unbestätigt; das tatsächliche Ergebnis lag bei Redaktionsschluss nicht vor." }
        ]},
        { h: "Was bedeutet das für Verbraucher?", items: [
          { tag: "einordnung", text: "Laut aktiencheck.de können höhere Einlagensätze Spielraum für bessere Sparzinsen schaffen; bei 3,7 % Inflation bleibt der reale Ertrag vieler Sparkonten negativ. Bauzinsen richten sich stärker nach langlaufenden Renditen. Bankaktien profitieren tendenziell von höheren Zinsen, Immobilienwerte leiden." }
        ]}
      ],
      reaction: "Konjunkturdaten in Meldung 5, Fed in Meldung 4, DAX in Meldung 1.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:oil-inflation"],
      sources: [
        { title: "aktiencheck.de: EZB-Zinsentscheid – 10 Punkte vor der Sitzung", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-10-punkte-2026-12-17" },
        { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – Ökonomen erwarten Anhebung auf 2,75 Prozent", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-oekonomen-erwarten-am-17-dezember-die-anhebung-auf-275-prozent" },
        { title: "aktiencheck.de: EZB-Zinsentscheid – Letzte Anhebung oder erst der Anfang?", url: "https://aktiencheck.de/artikel/ezb-zinsentscheid-letzte-anhebung-oder-erst-der-anfang-was-die-datenwoche-fuer" }
      ]
    },
    /* 7 DEUTSCHLAND: HAUSHALT */
    {
      id: "germany-haushalt-2027-beschlossen", cats: ["germany"], when: "Bundestagsbeschluss Fr 27.11.2026",
      headline: "Bundeshaushalt 2027: Bundestag beschließt Etat mit rund 556 Milliarden Euro und etwa 210 Milliarden Euro Neuverschuldung",
      sec30: "Der Bundestag hat den Haushalt 2027 am 27.11. mit den Stimmen von CDU/CSU und SPD beschlossen (317 Ja, 260 Nein). Laut Euronews umfasst der Kernhaushalt rund 556 Milliarden Euro; die geplante Neuverschuldung beträgt rund 210,4 Milliarden Euro inklusive Sondervermögen.",
      blocks: [
        { h: "Was wurde beschlossen?", items: [
          { tag: "fakt", text: "Der Bundestag verabschiedete den Haushalt 2027 mit 317 Ja- und 260 Nein-Stimmen. Der Kernhaushalt umfasst rund 556 Mrd. Euro, 31,4 Mrd. Euro mehr als im Vorjahr. Die Steuereinnahmen liegen mit 391,3 Mrd. Euro unter den ursprünglichen Erwartungen der Regierung.",
            ask: [{ label: "Wie funktioniert ein Haushalt?", ref: "e:haushalt-basics" }] }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Die Neuverschuldung beträgt rund 210,4 Mrd. Euro, davon 123 Mrd. im Kernhaushalt, 57,8 Mrd. im Sondervermögen Infrastruktur und Klimaneutralität und 29,6 Mrd. im Sondervermögen Bundeswehr. Das ist laut Euronews der zweithöchste Wert nach 2021.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "e:debt-brake" }] },
          { tag: "fakt", text: "Der reguläre Verteidigungsetat steigt von 82,7 auf 109,7 Mrd. Euro; hinzu kommen 29,6 Mrd. aus dem Sondervermögen und 11,6 Mrd. für die Ukraine. Der Bundeszuschuss zur Rentenversicherung wird um 3 Mrd. Euro gekürzt; die Zinsausgaben steigen auf 41,9 Mrd. Euro.",
            ask: [{ label: "Verteidigungsausgaben", ref: "e:nato-target" }] }
        ]},
        { h: "Warum?", items: [
          { tag: "position", text: "Finanzminister Lars Klingbeil (SPD) sagte laut Euronews, man werde den Menschen „auch etwas zumuten“ müssen; entscheidend sei, dass Belastungen gerecht verteilt werden. Konkrete Maßnahmen nannte er nicht." }
        ]},
        { h: "Wer unterstützt es?", items: [
          { tag: "fakt", text: "Beschlossen wurde der Haushalt mit der Mehrheit von CDU/CSU und SPD.",
            ask: [{ label: "Wie funktioniert eine Koalitionsmehrheit?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Wer kritisiert es und womit?", items: [
          { tag: "unbestaetigt", text: "Der herangezogene Euronews-Artikel nennt keine namentlichen Positionen der Opposition. 260 Abgeordnete stimmten gegen den Haushalt; ihre Begründungen sind in den Quellen nicht genannt." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "fakt", text: "Laut Euronews soll das gesamtstaatliche Defizit 5,25 % der Wirtschaftsleistung erreichen und die Schuldenquote bis 2028 über 72 % steigen; auch ein EU-Defizitverfahren sei möglich. Für 2028 fehlen demnach bereits rund 25 Mrd. Euro." }
        ]}
      ],
      reaction: "Rentenreform in Meldung 8, Rüstung in Meldung 11.",
      terms: ["schuldenbremse", "koalition"],
      followups: ["e:haushalt-basics", "e:debt-brake", "e:nato-target"],
      sources: [
        { title: "Euronews: Bundestag beschließt Rekordhaushalt 2027 – Neuverschuldung steigt", url: "https://de.euronews.com/2026/11/27/bundestag-rekordhaushalt-2027-neuverschuldung-steigt" },
        { title: "cash-online: Rentenreform 2026 – Bund kürzt Rentenzuschuss 2027 um drei Milliarden Euro", url: "https://www.cash-online.de/a/rentenreform-2026-bund-kuerzt-rentenzuschuss-2027-um-drei-milliarden-euro-731565/" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTE */
    {
      id: "germany-rentenreform-2027", cats: ["germany"], when: "Stand Meldung Di 8.12.2026",
      headline: "Rentenreform: Kabinettsbeschluss soll nach Börsen-Zeitung erst 2027 folgen – Kapitalrente im Entwurf noch nicht enthalten",
      sec30: "Laut Börsen-Zeitung (8.12.) brachte eine weitere Spitzenrunde im Kanzleramt keine Einigung; der Kabinettsbeschluss zur Rentenreform wird auf 2027 verschoben. Im Referentenentwurf von Arbeitsminister Alexander Schweitzer (SPD) ist die Kapitalrente noch nicht enthalten. Die Regierung hält laut Bericht an den Plänen fest.",
      blocks: [
        { h: "Was wurde vorgeschlagen?", items: [
          { tag: "fakt", text: "Laut Euronews sieht der Referentenentwurf vor: Die „Rente mit 63“ bleibt mit verschärften Voraussetzungen erhalten, die Abschläge bei früherem Ruhestand steigen ab Juli 2028 von 0,3 auf 0,4 % pro Monat, das Renteneintrittsalter soll ab 2031 an die Lebenserwartung gekoppelt werden. Der Entwurf ist noch in der regierungsinternen Abstimmung.",
            ask: [{ label: "Wie funktioniert die Rente?", ref: "e:rente-basics" }] },
          { tag: "fakt", text: "Die abschlagsfreie Rente nach 45 Beitragsjahren soll laut Börsen-Zeitung nur noch ein statt zwei Jahre vor dem regulären Rentenbeginn möglich sein, mit Übergangsfrist bis 2047." }
        ]},
        { h: "Was ändert sich konkret?", items: [
          { tag: "fakt", text: "Eckpunkte der Kapitalrente laut Börsen-Zeitung: Start zum 1.1.2028, Auszahlungen ab 2032, Beiträge von letztlich 2 %, Anlage durch eine öffentlich-rechtliche Stelle (Bundesbank oder Kenfo). Im Entwurf von Schweitzer ist sie noch nicht enthalten; geplant ist eine Paketlösung im nächsten Jahr." }
        ]},
        { h: "Warum?", items: [
          { tag: "fakt", text: "Die Rentenkommission legte ihre Vorschläge laut Börsen-Zeitung Ende Juni 2026 vor. Laut Euronews steht die Rentenversicherung unter Kostendruck, unter anderem durch steigende Beiträge." }
        ]},
        { h: "Wer unterstützt es?", items: [
          { tag: "position", text: "Die Regierung hält laut Börsen-Zeitung trotz der Verschiebung an den Reformplänen fest. Die Union fordert, den Nachhaltigkeitsfaktor einzubeziehen.",
            ask: [{ label: "Wie funktioniert eine Koalition?", ref: "e:coalition-majority" }] }
        ]},
        { h: "Wer kritisiert es und womit?", items: [
          { tag: "position", text: "Martin Werding (Wirtschaftsweiser, Rentenkommission) nennt die Vorschläge fein austariert und kritisiert die Übergangsregelung bis 2047 sowie das Fehlen des Nachhaltigkeitsfaktors ab 2032. Arbeitgeberpräsident Rainer Dulger sagt laut Bericht, die Empfehlungen der Kommission würden „sträflich ignoriert“. Familienunternehmer-Präsidentin Marie-Christine Ostermann sieht eine verlängerte Phase der Unsicherheit; ZVEI-Vertreter Wolfgang Weber nennt die Verschiebung ein schlechtes Zeichen für die Reformkraft." },
          { tag: "position", text: "Die Union zweifelt laut Börsen-Zeitung am Reformwillen der SPD." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Bis zum Kabinettsbeschluss 2027 bleibt offen, welche der Eckpunkte tatsächlich in einen Gesetzentwurf übernommen werden. Für heutige Rentner ändert sich durch die Verschiebung nichts." }
        ]}
      ],
      reaction: "Haushalt in Meldung 7.",
      terms: ["koalition"],
      followups: ["e:rente-basics", "e:coalition-majority", "e:haushalt-basics"],
      sources: [
        { title: "Börsen-Zeitung: Rentenreform kommt einschließlich Kapitalrente erst 2027", url: "https://www.boersen-zeitung.de/banken-finanzen/rentenreform-kommt-einschliesslich-kapitalrente-erst-2027" },
        { title: "Euronews: Bundestag beschließt Rekordhaushalt 2027", url: "https://de.euronews.com/2026/11/27/bundestag-rekordhaushalt-2027-neuverschuldung-steigt" },
        { title: "cash-online: Rentenreform 2026 – Bund kürzt Rentenzuschuss 2027", url: "https://www.cash-online.de/a/rentenreform-2026-bund-kuerzt-rentenzuschuss-2027-um-drei-milliarden-euro-731565/" }
      ]
    },
    /* 9 INTERNATIONAL: IRAN / HORMUS */
    {
      id: "world-iran-hormus-12-15", cats: ["world", "geo"], when: "Meldung Di 15.12.2026",
      headline: "Iran legt den USA einen Zwei-Tage-Plan zur Öffnung der Straße von Hormus vor – Gespräche stocken",
      sec30: "Laut AP (über Africanews) sagte der iranische Außenminister am Dienstag, Teheran habe den USA einen Zwei-Tage-Plan übermittelt: Wenn Washington seine Zusagen aus einem von Pakistan vermittelten Abkommen einhalte, könne die Meerenge wieder geöffnet werden. Das Abkommen war zuvor zusammengebrochen. Zwei Tanker wurden am Montagabend getroffen.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Gespräche zwischen Iran und USA stocken. Ein von Pakistan vermitteltes Abkommen brach laut AP zusammen, nachdem beide Seiten Verstöße vorwarfen, Angriffe auf Schiffe wieder aufgenommen wurden und die USA Marineblockade und Sanktionen wieder einführten." },
          { tag: "fakt", text: "Hunderte Schiffe und Tanker sitzen laut Bericht in der Straße von Hormus fest. Britische Behörden meldeten, dass am Montagabend zwei Tanker getroffen wurden; ein Schiff aus den Emiraten wurde am Sonntag vor der omanischen Küste von einer Rakete getroffen. Die Urheber nennt der Bericht nicht.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }] }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Durch die Straße von Hormus läuft ein bedeutender Teil des weltweit gehandelten Öls. Störungen können Ölpreise und damit Inflationserwartungen beeinflussen; am Donnerstag nennt eine Quelle Tankerangriffe als Hintergrund für den höheren Brentpreis.",
            ask: [{ label: "Warum steigt Öl bei Konflikten?", ref: "e:why-oil-up-geo" }, { label: "Öl und Inflation", ref: "e:oil-inflation" }, { label: "Brent heute", ref: "n:brent" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Iran, die USA und Pakistan als Vermittler. Laut einem früheren AFP-Bericht (21.11., über Suchergebnis) war Katar Vermittler bei anderen Gesprächen." },
          { tag: "position", text: "Der iranische Außenminister sagte laut AP in Ghana, die Meerenge könne wieder geöffnet werden, wenn die USA ihre Zusagen erfüllen. Eine Stellungnahme der US-Regierung enthält der Bericht nicht." }
        ]},
        { h: "Was sieht der Plan vor?", items: [
          { tag: "fakt", text: "Tag 1: Die USA erfüllen ihre Verpflichtungen. Tag 2: Die Straße von Hormus wird geöffnet, die Friedensgespräche werden wieder aufgenommen. Das Abkommen sah laut Bericht vor: Iran öffnet die Meerenge ohne Maut; die USA beenden die Marineblockade, heben Ölsanktionen auf und geben eingefrorene iranische Vermögenswerte frei." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Seit dem Frühjahr 2026 gab es laut verschiedenen Berichten wiederholt Angriffe auf Schiffe in der Region (zum Beispiel im April, Juli, September und Oktober) und mehrere Anläufe für Gespräche. Die IMO zählte laut der Vorausgabe 2026 bislang 150 Angriffe im Persischen Golf und der Straße von Hormus." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent lag am Dienstag bei 83,17 Dollar (Viermonatstief) und stieg laut aktiencheck.de am Mittwoch um rund 3,6 % und am Donnerstagmorgen auf etwa 88,10 Dollar." },
          { tag: "unbestaetigt", text: "Ein direkter Zusammenhang zwischen dem Zwei-Tage-Plan und den Preisbewegungen wird in den Quellen nicht hergestellt." }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Energie in Meldung 15, Ukraine in Meldung 10.",
      terms: ["brent", "opec-plus"],
      followups: ["e:hormuz", "e:why-oil-up-geo", "e:oil-inflation"],
      sources: [
        { title: "Africanews (AP): Iran says Strait of Hormuz could reopen if US abides by Pakistan-brokered deal", url: "https://www.africanews.com/2026/12/15/iran-says-strait-of-hormuz-could-reopen-if-us-abides-by-pakistan-brokered-deal/" },
        { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
      ]
    },
    /* 10 INTERNATIONAL: UKRAINE */
    {
      id: "world-ukraine-feuerpausen-12-16", cats: ["world", "geo"], when: "Stand Mi 16.12.2026",
      headline: "Ukraine: Russland und Ukraine vereinbaren kurze Feiertags-Feuerpausen – Gefangenenaustausch geplant",
      sec30: "Nach Telefonaten von US-Präsident Trump mit Putin und Selenskyj vereinbarten Russland und die Ukraine kurze Feuerpausen: laut russischem Verteidigungsministerium vom 24. bis 26.12., vom 31.12. bis 2.1. und vom 6. bis 8.1. Zudem ist ein Gefangenenaustausch von 3.404 Personen geplant. Frühere Waffenruhen wurden laut Berichten oft verletzt.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Das russische Verteidigungsministerium kündigte am 14.12. eine Feuerpause vom 24.12. 00:01 Uhr bis 26.12. 00:01 Uhr (Moskauer Zeit) an. Die Pausen vom 31.12. bis 2.1. und vom 6. bis 8.1. (zum orthodoxen Weihnachtsfest) waren zuvor bereits vereinbart worden.",
            ask: [{ label: "Wie steht es um die Lage?", ref: "s:10" }] },
          { tag: "fakt", text: "Der Gefangenenaustausch umfasst laut Al Jazeera 3.404 Personen, je 1.702 pro Seite, vereinbart bei US-vermittelten Gesprächen in Abu Dhabi im November. Der russische Berater Uschakow nannte vorläufig den 15. bis 16.12. als Termin; eine Bestätigung der Durchführung lag bei der Recherche nicht vor." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Die Pausen sind zeitlich eng begrenzt und kein umfassender Waffenstillstand. Ob sie halten, ist ein Gradmesser für die Verhandlungsbereitschaft beider Seiten." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "position", text: "Selenskyj unterstützt laut Berichten die Pausen und eine mögliche Verlängerung, wenn Russland sie einhält. Er lehnt ein Treffen mit Putin in Moskau ab; er sei bereit zu einem Treffen in einem Drittland wie der Schweiz, der Türkei oder Katar. Der Kreml besteht laut Bericht auf Moskau." },
          { tag: "position", text: "Trump sagte laut CNBC am 16.12., er glaube, Putin wolle ein Abkommen; bei Selenskyj sei er skeptischer. Putin sagte laut Al Jazeera, Russland werde in absehbarer Zeit ganz Saporischschja einnehmen; der Rest von Donezk bleibe Priorität." },
          { tag: "unbestaetigt", text: "Wer die Initiative ergriff, ist umstritten: Uschakow schreibt sie Putin zu, Selenskyj dem US-Präsidenten." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Frühere kurze Feuerpausen gab es laut Al Jazeera zu Ostern 2025, Ostern 2026 und im Mai 2026 (72 Stunden, von Trump vermittelt) sowie lokal in Oleschky (27.10. bis 1.11.). Beim Osterwaffenstillstand 2025 zählte Kiew 2.935 russische Verstöße, im April 2026 meldete die Ukraine rund 2.300 und Russland rund 2.000 Verstöße." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "unbestaetigt", text: "Konkrete Marktreaktionen auf die Feuerpausen nennen die Quellen nicht. Rüstungswerte sanken am Mittwoch laut aktiencheck.de (Rheinmetall rund -5 %, TKMS -6,7 %); ein Zusammenhang wird dort nicht hergestellt.",
            ask: [{ label: "Rüstung heute", ref: "s:11" }] }
        ]}
      ],
      reaction: "Rüstung in Meldung 11, Hormus in Meldung 9.",
      terms: [],
      followups: ["e:defence-stocks", "e:why-oil-up-geo", "e:nato-target"],
      sources: [
        { title: "Al Jazeera: Russia, Ukraine agree holiday ceasefire – will it hold?", url: "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold" },
        { title: "The Journal: Ukraine and Russia agree to three ceasefires over Christmas period", url: "https://www.thejournal.ie/ceasefire-russia-ukraine-christmas-period-7258768-Dec2026/" },
        { title: "CNBC: Trump says Putin wants to make a deal, but Zelenskyy likely does not", url: "https://www.cnbc.com/2026/12/16/trump-zelenskyy-putin-russia-war.html" },
        { title: "US News: Russia's Putin agrees to a holiday ceasefire in Ukraine", url: "https://www.usnews.com/news/world/articles/2026-12-11/trump-says-russias-putin-has-agreed-to-a-holiday-ceasefire" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-rheinmetall-wehretat-12-16", cats: ["defence"], when: "Aufträge 4./7.12.2026 · Aktien Mi 16.12.2026",
      headline: "Bundeswehr: Rheinmetall meldet Abrufe von Munition und Sanitätssystemen – Rüstungsaktien geben am Mittwoch nach",
      sec30: "Laut Rheinmetall rief die Bundeswehr am 4.12. 30-mm-Übungsmunition und am 7.12. 16 Sanitätssysteme ab. Der reguläre Verteidigungsetat 2027 steigt laut Euronews auf 109,7 Milliarden Euro. Am Mittwoch fielen Rheinmetall um rund 5 % und TKMS um 6,7 % (aktiencheck.de).",
      blocks: [
        { h: "Was wurde beauftragt?", items: [
          { tag: "fakt", text: "Am 7.12. rief das BAAINBw laut Rheinmetall 16 weitere geschützte mobile Sanitätseinrichtungen (Role 2B) aus einem Rahmenvertrag vom September 2025 ab; Wert laut Unternehmen im hohen dreistelligen Millionen-Euro-Bereich, Lieferung 2029 bis 2034.",
            ask: [{ label: "Wie läuft eine Rüstungsbestellung?", ref: "e:defence-order" }] },
          { tag: "fakt", text: "Am 4.12. folgte ein Rahmenvertrag über 30-mm-Übungsmunition im hohen zweistelligen Millionen-Euro-Bereich, Lieferung 2026 bis 2028; der Großteil der vorgesehenen Höchstabrufmenge wurde laut Rheinmetall bereits beauftragt." },
          { tag: "unbestaetigt", text: "Ob der Haushaltsausschuss im Dezember einen großen Boxer-Auftrag (Programm Arminius, laut einem älteren Bericht rund 25 Mrd. Euro) gebilligt hat, ließ sich nicht bestätigen." }
        ]},
        { h: "Wie ist der Rahmen?", items: [
          { tag: "fakt", text: "Der reguläre Wehretat steigt laut Euronews von 82,7 Mrd. Euro (2026) auf 109,7 Mrd. Euro (2027); bis 2030 soll er auf 183,7 Mrd. Euro wachsen. Hinzu kommen 29,6 Mrd. aus dem Sondervermögen Bundeswehr.",
            ask: [{ label: "Verteidigungsausgaben", ref: "e:nato-target" }, { label: "Haushalt", ref: "s:7" }] }
        ]},
        { h: "Wie reagierten die Aktien?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de verlor Rheinmetall am Mittwoch rund 5 %, TKMS 6,7 %. Eine Begründung nennt die Quelle nicht.",
            ask: [{ label: "Rüstungsaktien", ref: "e:defence-stocks" }] },
          { tag: "unbestaetigt", text: "Ob die Kursrückgänge mit den Feuerpausen in der Ukraine (Meldung 10) zusammenhängen, belegen die Quellen nicht." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Rahmenverträge und Abrufe zeigen, wie Bestellungen in Etappen laufen: Erst wird ein Höchstvolumen vereinbart, dann ruft die Bundeswehr Teile ab. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Haushalt in Meldung 7, Ukraine in Meldung 10.",
      terms: [],
      followups: ["e:defence-order", "e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "Rheinmetall: Bundeswehr beauftragt mobile Sanitätseinrichtungen (7.12.2026)", url: "https://www.rheinmetall.com/Rheinmetall%20Group/Presse/News/Documents/2026/12/2026-12-07-bundeswehr-beauftragt-mobile-sanitaetseinrichtungen-bei-rheinmetall.pdf" },
        { title: "Rheinmetall: Bundeswehr beauftragt 30-mm-Übungsmunition (4.12.2026)", url: "https://www.rheinmetall.com/Rheinmetall%20Group/Presse/News/Documents/2026/12/2026-12-04-bundeswehr-beauftragt-30-mm-uebungsmunition-bei-rheinmetall.pdf" },
        { title: "Euronews: Bundestag beschließt Rekordhaushalt 2027", url: "https://de.euronews.com/2026/11/27/bundestag-rekordhaushalt-2027-neuverschuldung-steigt" },
        { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" }
      ]
    },
    /* 12 DEALS: ASTRAZENECA / RHYTHM */
    {
      id: "deals-astrazeneca-rhythm-12-15", cats: ["deals"], when: "Berichte vom 15.12.2026",
      headline: "AstraZeneca will Rhythm Pharmaceuticals für bis zu 11,2 Milliarden Dollar übernehmen",
      sec30: "Laut PYMNTS (unter Berufung auf Reuters und AstraZeneca) zahlt AstraZeneca 128 Dollar je Rhythm-Aktie in bar plus bis zu 14 Dollar je Aktie an Zusatzzahlungen bei Erreichen regulatorischer Meilensteine; Gesamtwert bis zu 11,2 Milliarden Dollar. Der Abschluss wird für das erste Halbjahr 2027 erwartet.",
      blocks: [
        { h: "Was wurde vereinbart?", items: [
          { tag: "fakt", text: "AstraZeneca übernimmt Rhythm Pharmaceuticals für 128 Dollar je Aktie in bar (48 % Aufschlag auf den Schlusskurs vom 3.11., vor Übernahmeberichten) plus einen Anspruch auf bis zu 14 Dollar je Aktie bei regulatorischen Meilensteinen. Beide Verwaltungsräte stimmten einstimmig zu.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }, { label: "Was bedeutet Closing?", ref: "t:closing" }] }
        ]},
        { h: "Was ist über das Ziel bekannt?", items: [
          { tag: "fakt", text: "Rhythms wichtigstes Produkt ist Imcivree, dazu kommt eine Pipeline. Das Unternehmen soll in AstraZenecas Seltene-Erkrankungen-Sparte Alexion integriert werden. AstraZeneca schätzt, dass Rhythm langfristig rund 5 Mrd. Dollar Jahresumsatz erreichen könnte." }
        ]},
        { h: "Was sagt AstraZeneca zu den Folgen?", items: [
          { tag: "position", text: "Laut Bericht erwartet AstraZeneca eine Belastung des Kerngewinns je Aktie bis 2029 und einen positiven Beitrag ab 2030. Der Zukauf stütze das Ziel von CEO Pascal Soriot, bis 2030 80 Mrd. Dollar Jahresumsatz zu erreichen." }
        ]},
        { h: "Was ist nicht in den Quellen genannt?", items: [
          { tag: "unbestaetigt", text: "Nicht genannt sind die konkreten Meilensteine der Zusatzzahlung, die Höhe der geplanten Neuverschuldung („additional borrowing“ ohne Betrag), beratende Banken, Vertragsstrafen, die zuständigen Aufsichtsbehörden und die Rhythm-Finanzzahlen." },
          { tag: "fakt", text: "Abschluss: erstes Halbjahr 2027, vorbehaltlich behördlicher Freigaben und der Zustimmung der Rhythm-Aktionäre.",
            ask: [{ label: "Welche Risiken bergen Übernahmen?", ref: "e:deal-risks" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der Kaufpreis besteht aus einem sicheren und einem bedingten Teil; der Maximalwert von 11,2 Mrd. Dollar wird nur erreicht, wenn die Meilensteine eintreten." }
        ]}
      ],
      deal: { value: "bis zu 11,2 Mrd. $ (128 $ je Aktie in bar + bis zu 14 $ je Aktie bedingt); Finanzierung: „zusätzliche Kredite“, Betrag nicht genannt", buyer: "AstraZeneca (Großbritannien)", target: "Rhythm Pharmaceuticals (USA)", sector: "Pharma / seltene Stoffwechsel- und Hormonerkrankungen", type: "Übernahme von 100 % durch Pharmakonzern, bar plus Zusatzzahlung" },
      reaction: "Weiterer Deal in Meldung 13.",
      terms: ["closing", "enterprise-value"],
      followups: ["e:ma-steps", "e:deal-risks", "e:ev-ebitda"],
      sources: [
        { title: "PYMNTS: AstraZeneca to buy Rhythm for up to $11.2 billion", url: "https://www.pymnts.com/cpi-posts/astrazeneca-to-buy-rhythm-for-up-to-11-2-billion/" },
        { title: "Morningstar (Dow Jones): Samsung to Buy Modexus Solutions (Vergleich)", url: "https://www.morningstar.com/news/dow-jones/202612089307/samsung-to-buy-modexus-solutions" }
      ]
    },
    /* 13 DEALS: EXPRO / BAKER HUGHES */
    {
      id: "deals-expro-baker-hughes-subsea-12-14", cats: ["deals"], when: "Meldung vom 14.12.2026",
      headline: "Expro will das Subsea-Geschäft von Baker Hughes für 3,5 Milliarden Dollar übernehmen",
      sec30: "Expro (Houston) kauft laut Bericht die Subsea- und Flexibles-Sparte von Baker Hughes für einen Basispreis von 3,5 Milliarden Dollar, bezahlt in bar (1,7 Mrd.), neuen Expro-Aktien (1,225 Mrd.) und Vorzugsaktien (350 Mio.). Baker Hughes würde rund 47 % an Expro halten. Der Abschluss wird für das zweite Halbjahr 2027 erwartet.",
      blocks: [
        { h: "Was wurde vereinbart?", items: [
          { tag: "fakt", text: "Basispreis 3,5 Mrd. Dollar, vorbehaltlich üblicher Anpassungen: 1,7 Mrd. Dollar in bar, rund 98,9 Mio. neue Expro-Aktien (Wert 1,225 Mrd. Dollar), neue nicht wandelbare Vorzugsaktien mit 350 Mio. Dollar Liquidationspräferenz sowie ein Einbehalt von 225 Mio. Dollar für Anpassungen.",
            ask: [{ label: "Wie läuft ein Verkauf ab?", ref: "e:ma-steps" }] },
          { tag: "fakt", text: "Nach dem Abschluss hielten die heutigen Expro-Aktionäre rund 53 % und Baker Hughes rund 47 %. Baker Hughes darf drei von sieben Verwaltungsratsmitgliedern benennen; seine Aktien unterliegen einer Sperrfrist von 6, 12 und 18 Monaten (je ein Drittel)." }
        ]},
        { h: "Wie wird finanziert?", items: [
          { tag: "fakt", text: "Expro hat Zusagen für eine 1,5-Mrd.-Dollar-Überbrückungsfazilität (nur bei Bedarf) und eine besicherte Kreditlinie über 1,0 Mrd. Dollar. Die erwartete Nettoverschuldung beim Abschluss liegt bei rund 1,6-fachem EBITDA; mittelfristig soll sie auf 1,0 oder darunter sinken, mit rund 700 Mio. Dollar Schuldenabbau.",
            ask: [{ label: "Was ist EBITDA?", ref: "t:ebitda" }, { label: "EV/EBITDA", ref: "e:ev-ebitda" }] }
        ]},
        { h: "Was verspricht Expro?", items: [
          { tag: "position", text: "Expro rechnet mit rund 150 Mio. Dollar jährlichen Kosteneinsparungen (Synergien) und beschreibt das Ergebnis als einen der größten integrierten Offshore- und Subsea-Anbieter. Kombinierter Umsatz 2026 laut Schätzung rund 4,4 Mrd. Dollar, bereinigtes EBITDA 835 Mio. Dollar." }
        ]},
        { h: "Was ist nicht in den Quellen genannt?", items: [
          { tag: "unbestaetigt", text: "Nicht genannt sind beratende Banken und Kanzleien, Vertragsstrafen, die zuständigen Aufsichtsbehörden, Umsatz und Gewinn der Sparte allein, der Aktienkurs, der der Bewertung zugrunde liegt, und ob die Überbrückungsfazilität gezogen wird." },
          { tag: "fakt", text: "Der Abschluss wird für das zweite Halbjahr 2027 erwartet, vorbehaltlich Zustimmung der Expro-Aktionäre auf einer außerordentlichen Hauptversammlung und behördlicher Freigaben.",
            ask: [{ label: "Welche Risiken bergen Übernahmen?", ref: "e:deal-risks" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der Kaufpreis wird überwiegend in eigenen Aktien und Vorzugsaktien bezahlt; dadurch wird der Verkäufer zum großen Anteilseigner des Käufers." }
        ]}
      ],
      deal: { value: "3,5 Mrd. $ Basispreis (1,7 Mrd. $ bar, 1,225 Mrd. $ Aktien, 350 Mio. $ Vorzugsaktien, 225 Mio. $ Einbehalt)", buyer: "Expro Ltd (Houston, USA)", target: "Subsea- & Flexibles-Geschäft von Baker Hughes", sector: "Öl- und Gasdienstleistungen / Offshore", type: "Carve-out-Übernahme eines Geschäftsbereichs mit Aktienbeteiligung des Verkäufers" },
      reaction: "Weiterer Deal in Meldung 12, Energie in Meldung 15.",
      terms: ["ebitda", "closing", "spin-off"],
      followups: ["e:ma-steps", "e:deal-risks", "e:ev-ebitda"],
      sources: [
        { title: "Journal Arta: Expro agrees to buy Baker Hughes subsea division", url: "https://journalarta.com/en/2026/12/14/expro-agrees-to-buy-baker-hughes-subsea-division/" },
        { title: "Morningstar (Dow Jones): Samsung to Buy Modexus Solutions (Vergleich)", url: "https://www.morningstar.com/news/dow-jones/202612089307/samsung-to-buy-modexus-solutions" }
      ]
    },
    /* 14 TECHNOLOGIE */
    {
      id: "tech-chipwerte-micron-12-16", cats: ["tech"], when: "Mi 16.12.2026 · Micron-Zahlen Do 17.12.2026 abends",
      headline: "Chipwerte erholen sich am Mittwoch – Micron legt heute nach US-Börsenschluss Zahlen vor",
      sec30: "Laut aktiencheck.de stiegen am Mittwoch AMD um 9,3 %, Nvidia um 3,4 % und Micron um 7,9 %. Micron meldet heute gegen 22:00 Uhr MEZ Quartalszahlen; das Unternehmen hatte zuvor einen Umsatz von rund 61,5 Milliarden Dollar in Aussicht gestellt. Nvidia hatte am Dienstag laut Finviz ein neues Jahrestief erreicht.",
      blocks: [
        { h: "Was geschah am Mittwoch?", items: [
          { tag: "fakt", text: "Laut aktiencheck.de gewannen AMD 9,3 %, Nvidia 3,4 %, Micron 7,9 % und Jabil 21 % nach Zahlen. Der Nasdaq 100 stieg um 2,04 %, liegt aber rund 16 % unter dem Rekord vom Anfang Oktober.",
            ask: [{ label: "Warum Nasdaq so reagiert", ref: "chain:nasdaq-why" }] },
          { tag: "fakt", text: "Am Dienstag hatte Nvidia laut Finviz ein neues Jahrestief markiert, während Oracle nach Quartalszahlen rund 10 % gewann (TheStreet)." }
        ]},
        { h: "Was wird bei Micron erwartet?", items: [
          { tag: "fakt", text: "Micron berichtet am Abend. Die Prognose für das erste Geschäftsquartal lag laut SiliconANGLE (30.9.) bei rund 61,5 Mrd. Dollar Umsatz (±1,5 Mrd.); laut aktiencheck.de liegt die Unternehmensprognose für das bereinigte Ergebnis je Aktie bei 38,15 Dollar, Analysten erwarten rund 38,30 Dollar.",
            ask: [{ label: "KI-Investitionen", ref: "e:ai-capex" }] },
          { tag: "unbestaetigt", text: "Laut aktiencheck.de wurde am Mittwoch ein Apple-Chipauftrag über 8,5 Mrd. Dollar berichtet. Eine zweite Quelle dafür lag bei der Recherche nicht vor." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Speicherchips gelten als Engpass der KI-Lieferkette; Micron-Zahlen werden daher als Gradmesser für die KI-Nachfrage beobachtet. Dies ist keine Anlageberatung.",
            ask: [{ label: "Eigene KI-Chips", ref: "e:custom-chips" }, { label: "Hyperscaler", ref: "t:hyperscaler" }] }
        ]}
      ],
      reaction: "US-Märkte in Meldung 2, DAX in Meldung 1.",
      terms: ["hyperscaler"],
      followups: ["e:ai-capex", "e:custom-chips", "chain:nasdaq-why"],
      sources: [
        { title: "aktiencheck.de: Börse heute – EZB entscheidet", url: "https://aktiencheck.de/artikel/boerse-heute-10-punkte-2026-12-17" },
        { title: "Finviz: Stocks stumble again as Dow, Nasdaq turn red for 2026", url: "https://finviz.com/news/433929/stocks-stumble-again-as-dow-nasdaq-turn-red-for-2026" },
        { title: "SiliconANGLE: Micron almost quadruples its revenue thanks to AI's insatiable demand for memory chips", url: "https://siliconangle.com/2026/09/30/micron-almost-quadruples-its-revenue-thanks-to-ais-insatiable-demand-for-memory-chips/" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energy-gas-speicher-12-14", cats: ["energy"], when: "TTF Mo 14.12.2026 · Speicher Stand 9./10.12.2026",
      headline: "Gaspreis fällt unter 70 Euro je Megawattstunde – deutsche Gasspeicher zu 45,6 Prozent gefüllt",
      sec30: "Der europäische Gaspreis TTF fiel am Montag, 14.12., laut dpa-AFX (über cash-online) erstmals seit Ende September unter 70 Euro je Megawattstunde (Januar-Kontrakt: 69,83 Euro). Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, dem niedrigsten Dezemberwert seit 2011. Die Behörde stuft die Versorgung als gewährleistet ein.",
      blocks: [
        { h: "Was zeigen die Preise?", items: [
          { tag: "fakt", text: "Der Januar-Kontrakt am TTF schloss am Montag bei 69,83 Euro je Megawattstunde, 6,5 % unter dem Freitag. Ende Oktober hatte der Preis über 100 Euro gelegen; er ist laut Bericht noch rund 2,6-mal so hoch wie im Dezember 2025 (26,60 Euro).",
            ask: [{ label: "Was ist der TTF?", ref: "e:gas-ttf" }, { label: "TTF erklärt", ref: "t:ttf" }] },
          { tag: "fakt", text: "Als Gründe nennt der Bericht Rekord-LNG-Exporte der USA (12,06 Mio. Tonnen im November, davon rund 77 % nach Europa), schwächere Nachfrage in Asien (1,46 statt 2,73 Mio. Tonnen) und mildere Witterung. Händler beschrieben die Marktbalance als fragil.",
            ask: [{ label: "Was ist LNG?", ref: "t:lng" }] }
        ]},
        { h: "Wie voll sind die Speicher?", items: [
          { tag: "fakt", text: "Deutschland: 45,6 % (112,7 TWh) am 10.12. laut Bundesnetzagentur, der niedrigste Stand für diese Jahreszeit seit Beginn der Aufzeichnung 2011. EU: rund 59 % am 9.12., ein Jahr zuvor über 70 %.",
            ask: [{ label: "Energie in Deutschland", ref: "e:energy-germany" }] },
          { tag: "fakt", text: "Die Bundesnetzagentur stuft die Versorgungssicherheit trotz des niedrigen Werts als gewährleistet ein." },
          { tag: "unbestaetigt", text: "Zum Speicherstand nennen Quellen unterschiedliche Werte und Daten (zum Beispiel 51,4 % am 2.12. und 47,4 % am 9.12. in früheren Berichten); sie unterscheiden sich im Stichtag." }
        ]},
        { h: "Was sagen Fachleute?", items: [
          { tag: "position", text: "Die DIW-Analysten Franziska Holz und Claudia Kemfert schreiben laut Bericht: „Pauschal möglichst volle Speicher sind kein Selbstzweck.“ Jochen Linßen (Forschungszentrum Jülich) sagt, die Resilienz gegenüber signifikanten Störungen müsse als eingeschränkt angesehen werden. Jan Rosenow (Oxford) sieht den Schutz vor Versorgungsausfällen in diesem Winter spürbar geschwächt (sinngemäß)." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Ein niedriger Speicherstand bei sinkendem Preis zeigt, dass Preis und Füllstand nicht immer gleich laufen. Wie schnell sich die Speicher bis Frühjahr leeren, hängt unter anderem von Witterung und LNG-Lieferungen ab.",
            ask: [{ label: "Öl und Märkte", ref: "chain:oil-to-markets" }] }
        ]}
      ],
      reaction: "Ölpreis in Meldung 3, Hormus in Meldung 9.",
      terms: ["ttf", "lng"],
      followups: ["e:gas-ttf", "e:energy-germany", "e:hormuz"],
      sources: [
        { title: "cash-online (dpa-AFX): Erdgaspreis unter 70 Euro, Speicherstände so niedrig wie nie im Dezember", url: "https://www.cash-online.de/a/erdgaspreis-unter-70-euro-speicherstaende-so-niedrig-wie-nie-im-dezember-733487/" },
        { title: "ms-aktuell: Deutschlands Gasspeicher leeren sich und der Gaseinkauf wird teurer", url: "https://ms-aktuell.de/welt/gasspeicher-deutschland-02-12-2026/" },
        { title: "Börsen-Zeitung: EU-Gasspeicher leeren sich extrem schnell", url: "https://www.boersen-zeitung.de/kapitalmaerkte/eu-gasspeicher-leeren-sich-extrem-schnell" }
      ]
    }
  ],

  /* ─────────────── AKTUELLER ZUSAMMENHANG ─────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "Der DAX verlor am Mittwoch 1,27 % auf 24.823,37 Punkte; in den USA stiegen S&P 500 um 1,17 %, Nasdaq um 1,48 % und Dow um 0,43 %." },
    "why-markets-move": { tag: "einordnung", story: 1, text: "Berichte nennen Konjunktursorgen und KI-Zweifel als Hintergrund der DAX-Verluste; für die US-Gewinne am Mittwoch nennt die Quelle keine eindeutige Ursache." },
    "rates-stocks": { tag: "einordnung", story: 4, text: "Terminmärkte sehen laut TheStreet rund 80 % Wahrscheinlichkeit für eine weitere Fed-Erhöhung im Januar; Marktbeobachter sehen Wachstums- und KI-Werte als zinsempfindlich." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die zehnjährige US-Rendite liegt am Donnerstagmorgen bei etwa 4,9 %, die zehnjährige Bundrendite bei 3,11 % (Momentaufnahmen)." },
    "gold-why": { tag: "fakt", story: 3, text: "Gold notiert am Donnerstagmorgen bei rund 3.680 Dollar je Unze; Gründe für die Bewegung nennt die Quelle nicht." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Der Euro kostet am Donnerstagmorgen rund 1,068 Dollar, nahe seinem Tief seit 21 Monaten (aktiencheck.de)." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin lag am Donnerstagmorgen bei rund 45.000 Dollar (Momentaufnahme, nicht unabhängig bestätigt)." },
    "inflation-what": { tag: "fakt", story: 5, text: "Die Inflation im Euroraum sank im November auf 3,7 % (Oktober: 4,0 %); die Kernrate liegt bei 2,4 %. Das EZB-Ziel beträgt 2 %." },
    "ppi-what": { tag: "fakt", story: 4, text: "Der Kern-PPI stieg im November um 0,4 % zum Vormonat (erwartet 0,2 %); die Jahresrate wird in Quellen mit 4,9 % und 5,7 % unterschiedlich angegeben." },
    "central-banks-why": { tag: "fakt", story: 6, text: "Heute entscheiden EZB (erwartet: Einlagensatz von 2,50 % auf 2,75 %) und Bank of England (erwartet: 4,00 % auf 4,25 %, aber nur 34 von 60 Ökonomen rechnen damit)." },
    "fed-hike": { tag: "fakt", story: 4, text: "Die Fed hob den Leitzins am 9.12. auf 4,00 bis 4,25 % an; Fed-Vertreter Williams erwartet laut TheStreet wahrscheinlich weitere Erhöhungen im nächsten Jahr." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Alle 73 von Reuters befragten Ökonomen erwarten heute eine EZB-Erhöhung des Einlagensatzes auf 2,75 %; eine weitere Erhöhung im März ist laut Geldmarkt zu unter 45 % eingepreist." },
    "oil-inflation": { tag: "einordnung", story: 5, text: "Brent liegt am Donnerstagmorgen bei rund 88 Dollar nach einem Anstieg um etwa 3,6 % am Mittwoch; Energiepreise sind für die EZB ein Faktor bei der Inflationsbeurteilung." },
    "hormuz": { tag: "fakt", story: 9, text: "Laut AP wurden am Montagabend zwei Tanker getroffen; hunderte Schiffe sitzen in der Straße von Hormus fest, die USA haben die Marineblockade wieder eingeführt." },
    "why-oil-up-geo": { tag: "einordnung", story: 9, text: "Aktiencheck.de nennt Tankerangriffe im Nahen Osten und einen Rückgang der US-Lagerbestände als Hintergrund des höheren Brentpreises am Donnerstag." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der beschlossene Haushalt 2027 hat laut Euronews ein Volumen von rund 556 Mrd. Euro und eine Neuverschuldung von rund 210,4 Mrd. Euro inklusive Sondervermögen." },
    "debt-brake": { tag: "fakt", story: 7, text: "Von der Neuverschuldung entfallen 123 Mrd. Euro auf den Kernhaushalt, 57,8 Mrd. auf das Sondervermögen Infrastruktur und 29,6 Mrd. auf das Sondervermögen Bundeswehr." },
    "rente-basics": { tag: "fakt", story: 8, text: "Der Kabinettsbeschluss zur Rentenreform soll laut Börsen-Zeitung 2027 folgen; die Kapitalrente ist im Entwurf von Arbeitsminister Schweitzer noch nicht enthalten." },
    "coalition-majority": { tag: "fakt", story: 7, text: "Der Haushalt 2027 wurde mit den Stimmen von CDU/CSU und SPD beschlossen (317 Ja, 260 Nein)." },
    "defence-order": { tag: "fakt", story: 11, text: "Die Bundeswehr rief am 4.12. 30-mm-Übungsmunition und am 7.12. 16 Sanitätssysteme bei Rheinmetall ab (laut Unternehmen)." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Rheinmetall verlor am Mittwoch laut aktiencheck.de rund 5 %, TKMS 6,7 %; eine Begründung nennt die Quelle nicht." },
    "nato-target": { tag: "fakt", story: 7, text: "Der reguläre Verteidigungsetat steigt 2027 von 82,7 auf 109,7 Mrd. Euro; bis 2030 soll er auf 183,7 Mrd. Euro wachsen (Euronews)." },
    "ma-steps": { tag: "fakt", story: 12, text: "AstraZeneca will Rhythm für 128 Dollar je Aktie in bar plus bis zu 14 Dollar bedingt übernehmen; Abschluss im ersten Halbjahr 2027, Aktionäre und Behörden müssen zustimmen." },
    "ev-ebitda": { tag: "fakt", story: 13, text: "Bei Expro/Baker Hughes Subsea liegt die erwartete Nettoverschuldung beim Abschluss bei rund 1,6-fachem EBITDA; Bewertungsmultiple der Sparte nennt die Quelle nicht." },
    "deal-risks": { tag: "fakt", story: 13, text: "Der Expro-Deal steht unter dem Vorbehalt der Zustimmung der Aktionäre und behördlicher Freigaben; Abschluss im zweiten Halbjahr 2027 erwartet." },
    "ai-capex": { tag: "fakt", story: 14, text: "Micron meldet heute Abend Zahlen; die Prognose für das erste Geschäftsquartal lag laut SiliconANGLE bei rund 61,5 Mrd. Dollar Umsatz." },
    "gas-ttf": { tag: "fakt", story: 15, text: "Der TTF-Januar-Kontrakt schloss am 14.12. bei 69,83 Euro je Megawattstunde, erstmals seit Ende September unter 70 Euro." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher waren am 10.12. laut Bundesnetzagentur zu 45,6 % gefüllt, der niedrigste Dezemberwert seit 2011; die Versorgung gilt als gewährleistet." },
    "verfallstag-why": { tag: "fakt", story: 1, text: "Am Freitag, 18.12., ist der große Verfallstag; am selben Tag entscheidet die Bank of Japan." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Bei welchem Stand schloss der DAX am Mittwoch, 16.12.2026?",
      options: ["25.141,77 Punkte", "25.069 Punkte", "24.823,37 Punkte", "24.844,90 Punkte"],
      answer: 2,
      explain: "Der DAX schloss 1,27 % tiefer bei 24.823,37 Punkten; 25.141,77 war der Dienstagsschluss, 25.069 die vorbörsliche Indikation für Donnerstag."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 6,
      q: "Auf welchen Wert wird der EZB-Einlagensatz laut der Reuters-Umfrage heute erwartet?",
      options: ["2,75 %", "3,00 %", "2,50 %", "4,25 %"],
      answer: 0,
      explain: "Alle 73 befragten Ökonomen erwarten eine Erhöhung um 0,25 Punkte von 2,50 % auf 2,75 %; 4,25 % ist der für die Bank of England erwartete Wert."
    },
    {
      topic: "Wirtschaft", type: "Zusammenhang", story: 4,
      q: "Angenommen, die US-Inflationsdaten fallen weiter höher aus als erwartet. Was wird unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Die Fed senkt im Januar sicher die Zinsen", "Die US-Renditen fallen zwingend unter 4 %", "Die EZB muss ihre Sitzung vorziehen", "Weitere Fed-Zinserhöhungen werden wahrscheinlicher"],
      answer: 3,
      explain: "Höhere Inflation spricht eher für weitere Straffung; laut TheStreet sehen Terminmärkte bereits rund 80 % Wahrscheinlichkeit für eine Erhöhung im Januar."
    },
    {
      topic: "Energie", type: "Fakt", story: 15,
      q: "Zu wie viel Prozent waren die deutschen Gasspeicher laut Bundesnetzagentur am 10.12.2026 gefüllt?",
      options: ["59 %", "45,6 %", "51,4 %", "72 %"],
      answer: 1,
      explain: "Es waren 45,6 % (112,7 TWh), der niedrigste Dezemberwert seit 2011; 59 % ist der EU-Wert vom 9.12., 51,4 % ein früherer Stand vom 2.12."
    },
    {
      topic: "Deals", type: "Fakt", story: 12,
      q: "Wie viel zahlt AstraZeneca laut Bericht je Rhythm-Aktie in bar zum Abschluss der Vereinbarung?",
      options: ["14 Dollar", "142 Dollar", "128 Dollar", "48 Dollar"],
      answer: 2,
      explain: "Es sind 128 Dollar je Aktie in bar; die bis zu 14 Dollar zusätzlich sind bedingt, 48 % ist der Aufschlag auf den Kurs vom 3.11."
    }
  ]
};
