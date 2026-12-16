// MORNING – tägliche Ausgabe. Diese Datei wird jeden Morgen neu erzeugt.
// Verweise: "e:ID" Erklärung, "n:ID" Zahl, "t:ID" Fachbegriff, "chain:ID" Kette, "s:N" Meldung Nr. N (ab 1).
// Tags an Aussagen: fakt | einordnung | position | unbestaetigt
window.EDITION = {
  date: "2026-12-16",
  dateLabel: "Mittwoch, 16. Dezember 2026",
  updatedLabel: "Recherchestand 16.12.2026",
  marketNote: "Diese Ausgabe entsteht am Mittwochmorgen, 16.12.2026, vor Handelsbeginn in Europa. Indexstände sind die Schlussstände vom Dienstag, 15.12.2026 (DAX/Xetra, US-Indizes, Brent, WTI). Für den Euro Stoxx 50 liegt nur die prozentuale Veränderung vor, kein belastbarer Punktestand. Bundrendite und EUR/USD stammen mangels Dienstagswerten vom Freitag, 11.12.2026, und sind entsprechend älter. Beim Goldpreis widersprechen sich die Quellen (Kassa-Bid leicht im Minus, Februar-Future rund 1 % im Plus). Bitcoin handelt durchgehend; der Wert stammt aus einem Bericht zum Dienstag und ist nicht unabhängig bestätigt.",

  top: [
    { text: "Der DAX schloss am Dienstag 0,85 % tiefer bei 25.141,77 Punkten; an der Wall Street fielen S&P 500 (-1,30 %), Dow (-1,62 %) und Nasdaq (-0,87 %). Berichte nennen die schwächeren ZEW-Erwartungen, Zinssorgen und Zweifel an KI-Gewinnen als Hintergründe.", ref: "s:1" },
    { text: "Der US-Erzeugerpreisbericht für November zeigte eine Kernrate von +0,4 % zum Vormonat und 4,9 % zum Vorjahr (erwartet: +0,2 % zum Vormonat). Terminmärkte sehen laut einem Bericht rund 83 % Wahrscheinlichkeit für eine weitere Fed-Zinserhöhung im Januar.", ref: "s:4" },
    { text: "Am Donnerstag, 17.12., entscheidet die EZB; alle von Reuters befragten Ökonomen erwarten eine Erhöhung des Einlagensatzes von 2,50 % auf 2,75 %. Bei der Bank of England sehen Analysten die Entscheidung als knapp.", ref: "s:6" },
    { text: "Russland hat laut seinem Verteidigungsministerium drei befristete Feiertags-Feuerpausen angekündigt (24.–26.12., 31.12.–2.1., 6.–8.1.), geknüpft an Gegenseitigkeit der Ukraine. Eine umfassende Waffenruhe ist laut Berichten nicht in Sicht.", ref: "s:10" }
  ],

  strip: ["dax", "eurostoxx50", "sp500", "nasdaq", "dow", "eurusd", "ust10", "bund10", "gold", "brent", "bitcoin"],

  /* ─────────────────────────── ZAHLEN ─────────────────────────── */
  numbers: {
    "dax": {
      label: "DAX", value: "25.141,77 Pkt.", change: "-216,55 Pkt. / -0,85 % ggü. Montagsschluss (25.358,32 Pkt.)", dir: "down", asof: "Schlussstand Di 15.12.26", story: 1,
      means: "Der DAX bildet die 40 größten börsennotierten Unternehmen Deutschlands ab. Der Punktestand ist ein Vergleichswert ohne Einheit. Entscheidend ist die Veränderung: ein Minus heißt, die 40 Firmen wurden zusammen niedriger bewertet als beim letzten Stand.",
      compare: [
        { label: "Jahr", text: "Laut dpa-AFX (über investing.com) ist das Jahresplus seit dem Rekordhoch im November auf 2,7 % geschrumpft; der Index liegt nahe der 200-Tage-Linie." },
        { label: "Montag", text: "Am Montag, 14.12., hatte der DAX laut dpa-AFX 0,17 % höher bei 25.358,32 Punkten geschlossen." }
      ],
      moved: {
        intro: "Als Hintergrund nennen Berichte (dpa-AFX):",
        items: [
          "Die ZEW-Konjunkturerwartungen fielen stärker als erwartet (mehr in Meldung 5).",
          "Anleger warteten auf die EZB-Entscheidung am Donnerstag und hielten sich vor dem Jahreswechsel zurück (mehr in Meldung 6).",
          "Sorgen bei KI-Werten (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Den Handelstag in Europa fasst Meldung 1 zusammen.", ref: "s:1" },
        { area: "Wirtschaft", text: "Die ZEW-Zahlen stehen in Meldung 5.", ref: "s:5" }
      ],
      source: { title: "dpa-AFX (investing.com): Aktien Frankfurt Schluss – Dax fällt, Vorsicht vor dem Jahreswechsel", url: "https://de.investing.com/news/stock-market-news/roundupaktien-frankfurt-schluss-dax-fallt--vorsicht-vor-dem-jahreswechsel-3813293" }
    },
    "eurostoxx50": {
      label: "Euro Stoxx 50", value: "Punktestand nicht belegt", change: "-1,1 % zum Handelsende am Dienstag (laut dpa-AFX)", dir: "down", asof: "Handelsende Di 15.12.26", story: 1,
      means: "Der Euro Stoxx 50 bildet 50 große Unternehmen aus dem Euroraum ab. Die Richtung der Veränderung zeigt, ob diese Unternehmen zusammen höher oder niedriger bewertet wurden als beim letzten Stand.",
      compare: [
        { label: "Montag", text: "Am Montag war der Index laut dpa-AFX praktisch unverändert; am Freitag, 11.12., hatte er bei 6.075,43 Punkten geschlossen." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Verluste in mehreren europäischen Börsen: Laut Eurasia Business News fielen der STOXX 600 um 1,06 %, der CAC 40 um 1,12 % und der FTSE 100 um 1,23 %.",
          "Zinssorgen vor den Entscheidungen von EZB und Bank of England."
        ]
      },
      important: [
        { area: "Märkte", text: "Zum Europa-Handel siehe Meldung 1.", ref: "s:1" }
      ],
      source: { title: "dpa-AFX (investing.com): Aktien Frankfurt Schluss – Dax fällt, Vorsicht vor dem Jahreswechsel", url: "https://de.investing.com/news/stock-market-news/roundupaktien-frankfurt-schluss-dax-fallt--vorsicht-vor-dem-jahreswechsel-3813293" }
    },
    "sp500": {
      label: "S&P 500", value: "6.893,46 Pkt.", change: "-91,12 Pkt. / -1,30 % ggü. Montagsschluss (6.984,58 Pkt.)", dir: "down", asof: "Schlussstand Di 15.12.26", story: 2,
      means: "Der S&P 500 bildet 500 große US-Unternehmen ab und gilt als wichtigster Gradmesser für den US-Aktienmarkt. Die Veränderung zeigt, ob diese Firmen zusammen höher oder niedriger bewertet wurden als zuvor.",
      compare: [
        { label: "Rekord", text: "Laut Eurasia Business News liegt der Index seit dem Rekord vom 6.10.2026 rund 11 % tiefer; die Woche steht bei -2,4 %." },
        { label: "Jahr", text: "Laut The Company Chronicle liegt der S&P 500 seit Jahresbeginn bei +0,7 % (Schlussstand Ende 2025: 6.845,50 Punkte)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der Erzeugerpreisbericht mit hoher Kernrate und die Aussicht auf weitere Fed-Erhöhungen (mehr in Meldung 4).",
          "Alle 11 Sektoren gaben nach; Oracle stieg nach Zahlen, Nvidia fiel (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Märkte", text: "Details zu den US-Indizes in Meldung 2.", ref: "s:2" },
        { area: "Wirtschaft", text: "PPI und Fed in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points, Dow and Nasdaq now down for 2026", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" }
    },
    "nasdaq": {
      label: "Nasdaq Composite", value: "23.106,43 Pkt.", change: "-202,32 Pkt. / -0,87 % ggü. Montagsschluss (23.308,75 Pkt.)", dir: "down", asof: "Schlussstand Di 15.12.26", story: 2,
      means: "Die Nasdaq Composite enthält sehr viele Technologiewerte und reagiert deshalb oft stärker auf Zins- und KI-Nachrichten. Ein Minus heißt, die enthaltenen Unternehmen wurden zusammen niedriger bewertet als zuvor.",
      compare: [
        { label: "Rekord", text: "Laut Eurasia Business News liegt die Nasdaq rund 16 % unter ihrem Rekord vom 6.10.2026; seit Jahresbeginn steht sie laut The Company Chronicle bei -0,6 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia fiel um 3,6 % nach einem Reuters-Bericht über gestoppte China-Lieferungen (laut The Company Chronicle).",
          "Oracle stieg nach Quartalszahlen um knapp 10 % (mehr in Meldung 14)."
        ]
      },
      important: [
        { area: "Tech", text: "Oracle und Nvidia in Meldung 14.", ref: "s:14" },
        { area: "Märkte", text: "Warum die Nasdaq oft stärker schwankt, erklärt eine Kette.", ref: "chain:nasdaq-why" }
      ],
      source: { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points, Dow and Nasdaq now down for 2026", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" }
    },
    "dow": {
      label: "Dow Jones", value: "47.713,51 Pkt.", change: "-786,04 Pkt. / -1,62 % ggü. Montagsschluss (48.499,55 Pkt.)", dir: "down", asof: "Schlussstand Di 15.12.26", story: 2,
      means: "Der Dow Jones enthält 30 große US-Konzerne und ist nach Kurswerten gewichtet. Ein Minus heißt, diese 30 Werte wurden zusammen niedriger bewertet als beim letzten Stand.",
      compare: [
        { label: "Jahr", text: "Laut The Company Chronicle liegt der Dow seit Jahresbeginn bei -0,7 % (Schlussstand Ende 2025: 48.063,29 Punkte) und damit erstmals 2026 im Jahresminus; es war der fünfte Verlusttag in Folge." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Nvidia war laut Eurasia Business News mit -3,56 % größter Verlierer im Dow; American Express fiel um 3,5 %, Honeywell um 3,1 %.",
          "Zinssorgen nach dem Erzeugerpreisbericht (mehr in Meldung 4)."
        ]
      },
      important: [
        { area: "Märkte", text: "Details in Meldung 2.", ref: "s:2" }
      ],
      source: { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points, Dow and Nasdaq now down for 2026", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" }
    },
    "eurusd": {
      label: "EUR/USD", value: "ca. 1,082 $", change: "Freitag 11.12.: rund +0,5 % ggü. Vortag; Dienstagswert nicht belegt", dir: "flat", asof: "Stand Fr 11.12.26 (älter)", story: 3, whyRef: "e:eurusd-meaning",
      means: "EUR/USD gibt an, wie viele US-Dollar ein Euro kostet. Ein höherer Wert heißt: Der Euro ist mehr wert, Importe aus dem Dollarraum werden für Europa günstiger.",
      compare: [
        { label: "Tief", text: "Laut cash-online lag der Kurs am 3.12. bei 1,0820 Dollar, dem tiefsten Stand seit April 2025; ein cash-online-Bericht spricht von einem 20-Monats-Tief des Euro, das Datum ist dort nicht eindeutig." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Der starke US-Dollar nach der Fed-Erhöhung (Deutsche Börse, 11.12.).",
          "Ein Euro-Dienstagswert lag bei der Recherche nicht vor; die EZB-Entscheidung am Donnerstag gilt als nächster Impuls."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB-Entscheidung in Meldung 6.", ref: "s:6" }
      ],
      source: { title: "cash-online: EZB-Zinsentscheid rückt näher – Euro fällt auf 20-Monats-Tief zum Dollar", url: "https://www.cash-online.de/a/ezb-zinsentscheid-rueckt-naeher-euro-faellt-auf-20-monats-tief-zum-dollar-733442/" }
    },
    "ust10": {
      label: "Rendite 10J USA", value: "4,84 %", change: "-2 Basispunkte ggü. Montag", dir: "down", asof: "Handelsschluss Di 15.12.26", story: 4, whyRef: "e:yield-meaning",
      means: "Die Rendite ist der effektive Jahreszins, den Anleger bei einer zehnjährigen US-Staatsanleihe bekommen. Sinkt sie, steigen die Anleihekurse und umgekehrt.",
      compare: [
        { label: "Laufzeiten", text: "Laut The Company Chronicle lag die 2-Jahres-Rendite bei 4,67 % (-5 Basispunkte), die 30-Jahres-Rendite unverändert bei 5,24 %. Eurasia Business News nennt 4,838 % bzw. 4,689 %." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Die Renditen schlossen niedriger, obwohl der Erzeugerpreisbericht in der Kernrate über den Erwartungen lag.",
          "Marktbeobachter verweisen auf Risikoscheu an den Aktienmärkten; eine eindeutige Ursache nennen die Quellen nicht."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "PPI und Fed in Meldung 4.", ref: "s:4" }
      ],
      source: { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" }
    },
    "bund10": {
      label: "Rendite 10J Bund", value: "ca. 3,12 %", change: "Freitag 11.12.: nach 3,24 % eine Woche zuvor; Dienstagswert nicht belegt", dir: "down", asof: "Stand Fr 11.12.26 (älter)", story: 3, whyRef: "e:yield-meaning",
      means: "Die Rendite zehnjähriger Bundesanleihen ist der Jahreszins, den Anleger bei deutschen Staatsanleihen bekommen. Sie dient als Richtwert für Zinsen in Deutschland.",
      compare: [
        { label: "Woche", text: "Laut Deutsche Börse lag die Rendite am Freitagmittag bei 3,12 % nach 3,24 % eine Woche zuvor." }
      ],
      moved: {
        intro: "Laut Deutsche Börse (11.12.):",
        items: [
          "Sichere Häfen wie Bundesanleihen seien wegen der Unsicherheit um Tech-Werte gefragt, sagte Arthur Brunner (ICF Bank).",
          "Ein Wert für Dienstag lag bei der Recherche nicht vor."
        ]
      },
      important: [
        { area: "Wirtschaft", text: "EZB am Donnerstag: Meldung 6.", ref: "s:6" }
      ],
      source: { title: "Deutsche Börse (dpa-AFX): Anleihen – Aktienmarktschwäche stützt", url: "https://live.deutsche-boerse.com/nachrichten/anleihen-aktienmarktschwaeche-stuetzt" }
    },
    "gold": {
      label: "Gold", value: "3.694,90 $/Unze", change: "Kassa (Bid) -7,80 $ / -0,21 %; Februar-Future laut anderer Quelle +1,1 % auf ca. 3.730 $", dir: "flat", asof: "Di 15.12.26, Quellen widersprüchlich", story: 3, whyRef: "e:gold-why",
      means: "Gold wird in US-Dollar je Feinunze gehandelt. Anleger nutzen es oft als Wertspeicher, wenn sie Unsicherheit sehen; Zinsen und Dollar beeinflussen den Preis ebenfalls.",
      compare: [
        { label: "Spanne", text: "Laut Eurasia Business News lag die Tagesspanne bei 3.652,40 bis 3.727,50 Dollar; als Unterstützung wird das Dezember-Tief bei rund 3.570 Dollar genannt." }
      ],
      moved: {
        intro: "Die Quellen unterscheiden sich:",
        items: [
          "Kassapreis (Bid) leicht im Minus laut Eurasia Business News; Futures im Plus laut The Company Chronicle. Welche Angabe den Handel besser abbildet, ist aus den Quellen nicht klar (unbestätigt)."
        ]
      },
      important: [
        { area: "Märkte", text: "Gold, Öl und Renditen in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" }
    },
    "brent": {
      label: "Brent", value: "83,17 $/Barrel", change: "-1,61 $ / -1,9 % (Februar-Kontrakt)", dir: "down", asof: "Schluss Di 15.12.26", story: 3,
      means: "Brent ist die wichtigste Nordsee-Ölsorte und gilt als Richtwert für den Weltmarkt. Der Preis ist in US-Dollar je Barrel (rund 159 Liter) angegeben.",
      compare: [
        { label: "WTI", text: "WTI (Januar) schloss laut Eurasia Business News bei 76,08 Dollar (-1,9 %); beide waren die niedrigsten Schlusskurse seit August." },
        { label: "Freitag", text: "Brent war am Freitag, 11.12., um rund 5 % gefallen (Meldung der Vorausgabe)." }
      ],
      moved: {
        intro: "Berichte nennen als Hintergrund:",
        items: [
          "Schwache Nachfrage und Schifffahrtsrisiken im Nahen Osten (Eurasia Business News).",
          "Die IEA erwartet für 2026 einen Rückgang der weltweiten Ölnachfrage um 2,7 Mio. Barrel pro Tag (mehr in Meldung 15).",
          "Neue Angriffsmeldungen in der Straße von Hormus dämpften den Rückgang laut The Company Chronicle."
        ]
      },
      important: [
        { area: "Energie", text: "IEA, OPEC und Hormus in Meldung 15.", ref: "s:15" }
      ],
      source: { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" }
    },
    "bitcoin": {
      label: "Bitcoin", value: "ca. 45.300 $", change: "Tagesspanne 43.666 bis 47.205 $; ca. -28 % in einem Monat (laut Quelle)", dir: "down", asof: "Di 15.12.26, nicht unabhängig bestätigt", story: 3, whyRef: "e:bitcoin-what",
      means: "Bitcoin ist die größte Kryptowährung und handelt rund um die Uhr. Der Kurs schwankt stark und reagiert oft auf die Stimmung an den Risikomärkten.",
      compare: [
        { label: "Rekord", text: "Laut Eurasia Business News liegt der Kurs rund 64,5 % unter dem Rekordhoch von 126.080 Dollar." }
      ],
      moved: {
        intro: "Laut Eurasia Business News:",
        items: [
          "Spot-Bitcoin-ETFs verzeichneten am Montag Abflüsse von 289 Mio. Dollar.",
          "Der Crypto Fear & Greed Index fiel auf 5 von 100 (extreme Angst)."
        ]
      },
      important: [
        { area: "Märkte", text: "Mehr in Meldung 3.", ref: "s:3" }
      ],
      source: { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" }
    }
  },

  /* ─────────────────────────── MELDUNGEN ─────────────────────────── */
  stories: [
    /* 1 MÄRKTE: DAX */
    {
      id: "markets-dax-di-12-15", cats: ["markets"], when: "Schlussstand Di 15.12.2026",
      headline: "DAX schließt am Dienstag 0,85 Prozent tiefer bei 25.141,77 Punkten",
      sec30: "Der DAX schloss am Dienstag laut dpa-AFX bei 25.141,77 Punkten (-0,85 %) und damit nahe der 200-Tage-Linie. Der MDax verlor 0,50 % auf 30.073,19 Punkte, der Euro Stoxx 50 gab zum Handelsende rund 1,1 % nach. Berichte nennen die schwächeren ZEW-Erwartungen, Zurückhaltung vor dem Jahreswechsel und die anstehende EZB-Entscheidung.",
      blocks: [
        { h: "Wie entwickelten sich die europäischen Börsen?", items: [
          { tag: "fakt", text: "Der DAX ging laut dpa-AFX bei 25.141,77 Punkten aus dem Handel (-0,85 %); am Montag hatte er bei 25.358,32 Punkten (+0,17 %) geschlossen. Das Jahresplus ist laut dpa-AFX auf 2,7 % geschrumpft. Der MDax schloss bei 30.073,19 Punkten (-0,50 %).",
            ask: [{ label: "Was bedeutet eine Indexbewegung?", ref: "n:dax" }] },
          { tag: "fakt", text: "Der Euro Stoxx 50 lag zum Handelsende rund 1,1 % im Minus; Zürich fiel weniger stark, London stärker. Laut Eurasia Business News verlor der FTSE 100 1,23 %, der CAC 40 1,12 %.",
            ask: [{ label: "Euro Stoxx 50 im Detail", ref: "n:eurostoxx50" }] },
          { tag: "unbestaetigt", text: "Ein Punktestand des Euro Stoxx 50 für Dienstag lag bei der Recherche nicht vor. Eine Seitenleiste der Quelle zeigte spätere, abweichende Kurse (DAX 24.844,90), die nicht zum Schlusskurs gehören." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Laut dpa-AFX belasteten die Eintrübung der ZEW-Konjunkturerwartungen, die Zurückhaltung kurz vor Jahresende und das Warten auf die EZB-Entscheidung am Donnerstag. Sorgen bei KI-Werten überwogen die Wachstumshoffnungen.",
            ask: [{ label: "Wie wirken Zinsen auf Aktien?", ref: "e:rates-stocks" }, { label: "ZEW im Detail", ref: "s:5" }, { label: "EZB-Entscheidung", ref: "s:6" }] },
          { tag: "position", text: "CapTrader-Analyst Timo Emden sieht laut dpa-AFX die Hoffnung auf eine Jahresendrally praktisch aufgegeben." }
        ]},
        { h: "Welche Werte bewegten sich besonders?", items: [
          { tag: "fakt", text: "Heidelberg Materials war mit -7,1 % DAX-Schlusslicht, nachdem sich das Unternehmen in einem Pre-Close-Call mit Analysten vorsichtiger geäußert hatte als im November. Rheinmetall führte den DAX mit +4,1 % an (laut Bericht gestützt durch eine optimistische Einschätzung von Morgan Stanley).",
            ask: [{ label: "Rüstungsaktien", ref: "e:defence-stocks" }] },
          { tag: "fakt", text: "Puma verlor nach der Gewinnwarnung vom Montag (-14,5 %) weitere 3,3 %; RBC stufte die Aktie ab. Nordex gewann 2,5 % nach einem positiven Barclays-Votum. Halbleiterwerte wie Suss Microtec, Siltronic und Jenoptik gaben deutlich nach." }
        ]},
        { h: "Was steht als Nächstes an?", items: [
          { tag: "fakt", text: "Am Donnerstag, 17.12., entscheiden EZB (14:15 Uhr) und Bank of England; die Bank of Japan folgt laut Berichten am 17./18.12. Am Freitag ist laut dpa-AFX der letzte große Verfallstag des Jahres.",
            ask: [{ label: "Wozu ein Verfallstag?", ref: "e:verfallstag-why" }, { label: "EZB und BoE", ref: "s:6" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der DAX liegt nahe einer Marke, die Marktbeobachter häufig beachten; ob er sie unterschreitet, ist offen. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Rohstoffe und Renditen in Meldung 3, ZEW in Meldung 5, EZB in Meldung 6.",
      terms: ["rendite", "leitzins"],
      followups: ["e:index-move", "e:why-markets-move", "e:rates-stocks"],
      sources: [
        { title: "dpa-AFX (investing.com): Aktien Frankfurt Schluss – Dax fällt, Vorsicht vor dem Jahreswechsel", url: "https://de.investing.com/news/stock-market-news/roundupaktien-frankfurt-schluss-dax-fallt--vorsicht-vor-dem-jahreswechsel-3813293" },
        { title: "Deutsche Börse (dpa-AFX): Aktien Frankfurt Schluss – Dax nur wenig erholt vor Zinsentscheidungen (14.12.)", url: "https://live.deutsche-boerse.com/nachrichten/ROUNDUP-Aktien-Frankfurt-Schluss-Dax-nur-wenig-erholt-vor-Zinsentscheidungen-28c5e55e-d932-49f0-a690-18d65aabf08f" },
        { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" }
      ]
    },
    /* 2 MÄRKTE: US-INDIZES */
    {
      id: "markets-wall-street-di-12-15", cats: ["markets"], when: "Schlussstände Di 15.12.2026",
      headline: "Wall Street: S&P 500, Dow und Nasdaq schließen am Dienstag tiefer – Dow und Nasdaq im Jahresminus",
      sec30: "Zum Handelsschluss am Dienstag verlor der S&P 500 1,30 % auf 6.893,46 Punkte, der Dow Jones 1,62 % (-786,04 Punkte) auf 47.713,51 Punkte, die Nasdaq Composite 0,87 % auf 23.106,43 Punkte. Der Dow hat damit seinen fünften Verlusttag in Folge hinter sich; Dow und Nasdaq liegen laut The Company Chronicle seit Jahresbeginn im Minus.",
      blocks: [
        { h: "Wie schlossen die US-Indizes?", items: [
          { tag: "fakt", text: "Laut The Company Chronicle: S&P 500 -91,12 Punkte (-1,30 %) auf 6.893,46; Dow -786,04 Punkte (-1,62 %) auf 47.713,51; Nasdaq Composite -202,32 Punkte (-0,87 %) auf 23.106,43; Russell 2000 -1,34 % auf 2.585,55. Der VIX stieg auf 25,40 (zuvor 24,61). Alle 11 S&P-Sektoren fielen, Energie -2,3 %, Materialien -2,2 %.",
            ask: [{ label: "S&P 500 erklärt", ref: "n:sp500" }, { label: "Nasdaq erklärt", ref: "n:nasdaq" }, { label: "Dow erklärt", ref: "n:dow" }] },
          { tag: "fakt", text: "Seit Jahresbeginn liegt der Dow bei -0,7 %, die Nasdaq bei -0,6 %, der S&P 500 bei +0,7 %. Am Montag hatten die Indizes laut AP/La Nación bei 6.984,58 (S&P), 48.499,55 (Dow) und 23.308,75 Punkten (Nasdaq) geschlossen." },
          { tag: "unbestaetigt", text: "Ein AP-Text nennt Tagesverluste von 349,78 Punkten (Dow) und 135,56 Punkten (Nasdaq), die sich offenbar auf die Jahresentwicklung beziehen; die Schlusswerte oben stimmen in mehreren Quellen überein." }
        ]},
        { h: "Was nennen Berichte als Gründe?", items: [
          { tag: "fakt", text: "Laut Eurasia Business News lagen die Futures vorbörslich 0,5 bis 0,6 % im Plus, die Gewinne verflogen im Tagesverlauf. Als Hintergründe nennt der Bericht Sorgen über KI-Gewinne, hartnäckige Inflation und mögliche Zinserhöhungen.",
            ask: [{ label: "Warum bewegen sich Börsen?", ref: "e:why-markets-move" }, { label: "PPI und Fed", ref: "s:4" }] },
          { tag: "fakt", text: "Nvidia fiel um 3,6 % auf 119,22 Dollar nach einem Reuters-Bericht über gestoppte China-Chiplieferungen (laut The Company Chronicle) und markierte laut Eurasia Business News ein neues Jahrestief. Pfizer verlor 4,9 % nach einer niedrigeren Umsatzprognose für 2027. Oracle stieg um 9,9 % auf 108,32 Dollar.",
            ask: [{ label: "Oracle und Nvidia", ref: "s:14" }] }
        ]},
        { h: "Wie ging es in Asien zu?", items: [
          { tag: "fakt", text: "Laut Eurasia Business News fiel der Kospi um 4,3 % auf 4.911,69 Punkte (Samsung -4,5 %), der Nikkei um 1,1 % auf 58.061,26 Punkte, der Hang Seng um 1,2 %." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Verluste waren breit über Branchen verteilt. Welche Rolle Zinsen, Inflation und KI-Themen jeweils spielten, nennen die Quellen nicht eindeutig. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "DAX in Meldung 1, Rohstoffe und Renditen in Meldung 3, Fed in Meldung 4, Tech in Meldung 14.",
      terms: ["rendite", "leitzins"],
      followups: ["e:why-markets-move", "e:rates-stocks", "chain:nasdaq-why"],
      sources: [
        { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points, Dow and Nasdaq now down for 2026", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" },
        { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" },
        { title: "La Nación (AP): How major US stock indexes fared Monday 12/14/2026", url: "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-12142026-nid14122026/" }
      ]
    },
    /* 3 MÄRKTE: ÖL, GOLD, RENDITEN, BITCOIN */
    {
      id: "markets-brent-gold-renditen-bitcoin-di-12-15", cats: ["markets"], when: "Di 15.12.2026 (Bund und EUR/USD: Stand Fr 11.12.)",
      headline: "Brent schließt bei 83,17 Dollar – US-Rendite 4,84 %, Gold uneinheitlich, Bitcoin bei rund 45.300 Dollar",
      sec30: "Brent (Februar) schloss am Dienstag laut Eurasia Business News bei 83,17 Dollar (-1,9 %), WTI bei 76,08 Dollar; beide auf dem niedrigsten Schlussstand seit August. Die Rendite zehnjähriger US-Staatsanleihen lag bei 4,84 %. Gold meldeten die Quellen uneinheitlich, Bitcoin lag bei rund 45.300 Dollar. Für Bund-Rendite (3,12 %) und EUR/USD (1,082 $) liegen nur Freitagswerte vor.",
      blocks: [
        { h: "Was geschah am Ölmarkt?", items: [
          { tag: "fakt", text: "Brent (Februar-Kontrakt) schloss laut Eurasia Business News bei 83,17 Dollar (-1,61 Dollar, -1,9 %), WTI (Januar) bei 76,08 Dollar (-1,9 %). Die API meldete einen Rohöl-Lagerabbau von 1,43 Mio. Barrel (erwartet: Aufbau von 1,2 Mio.). Spekulanten bauten laut dem Bericht ihre WTI-Short-Positionen aus.",
            ask: [{ label: "Brent und WTI", ref: "e:brent-wti" }, { label: "Preisdetails", ref: "n:brent" }, { label: "Öl und Aktien", ref: "chain:oil-to-markets" }] },
          { tag: "fakt", text: "Neue Angriffsmeldungen in der Straße von Hormus dämpften den Rückgang laut The Company Chronicle.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }] }
        ]},
        { h: "Was geschah bei Renditen und Devisen?", items: [
          { tag: "fakt", text: "Die 10-Jahres-Rendite der USA sank laut The Company Chronicle um 2 Basispunkte auf 4,84 %, die 2-Jahres-Rendite um 5 Basispunkte auf 4,67 %, die 30-Jahres-Rendite blieb bei 5,24 %.",
            ask: [{ label: "Was ist die Rendite?", ref: "e:yield-meaning" }, { label: "Zahl im Detail", ref: "n:ust10" }] },
          { tag: "fakt", text: "Die Rendite zehnjähriger Bundesanleihen lag laut Deutsche Börse am Freitag, 11.12., bei 3,12 % (Vorwoche 3,24 %); der Euro kostete laut den Berichten der Vorausgabe rund 1,082 Dollar. Ein Dienstagswert lag nicht vor.",
            ask: [{ label: "Bund im Detail", ref: "n:bund10" }, { label: "EUR/USD erklärt", ref: "e:eurusd-meaning" }] }
        ]},
        { h: "Was geschah bei Gold und Bitcoin?", items: [
          { tag: "unbestaetigt", text: "Gold: Eurasia Business News nennt den Kassa-Bid bei 3.694,90 Dollar (-0,21 %), The Company Chronicle die Februar-Futures bei rund 3.730 Dollar (+1,1 %). Die Angaben widersprechen sich in der Richtung; Zeitpunkt und Kontrakt unterscheiden sich.",
            ask: [{ label: "Warum Gold?", ref: "e:gold-why" }, { label: "Gold im Detail", ref: "n:gold" }] },
          { tag: "fakt", text: "Bitcoin lag laut Eurasia Business News bei rund 45.300 Dollar (Tagesspanne 43.666 bis 47.205 Dollar), rund 64,5 % unter dem Rekord von 126.080 Dollar. Spot-ETFs verzeichneten am Montag Abflüsse von 289 Mio. Dollar, der Fear & Greed Index stand bei 5 von 100.",
            ask: [{ label: "Was ist Bitcoin?", ref: "e:bitcoin-what" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Ölpreis und Renditen gaben leicht nach, während Aktien und Bitcoin unter Druck standen. Ein einheitliches Muster nennen die Quellen nicht. Dies ist keine Anlageberatung." }
        ]}
      ],
      reaction: "Aktien in Meldung 1 und 2, Fed in Meldung 4, EZB in Meldung 6, Energie in Meldung 15.",
      terms: ["brent", "wti", "rendite"],
      followups: ["e:brent-wti", "e:yield-meaning", "e:gold-why"],
      sources: [
        { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" },
        { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" },
        { title: "Deutsche Börse (dpa-AFX): Anleihen – Aktienmarktschwäche stützt", url: "https://live.deutsche-boerse.com/nachrichten/anleihen-aktienmarktschwaeche-stuetzt" }
      ]
    },
    /* 4 WIRTSCHAFT: FED / PPI */
    {
      id: "economy-fed-ppi-12-15", cats: ["economy"], when: "Fed-Entscheid Mi 9.12.2026 · PPI-Bericht Di 15.12.2026",
      headline: "US-Erzeugerpreise: Kernrate steigt im November um 0,4 Prozent – Terminmärkte sehen weitere Fed-Erhöhung im Januar",
      sec30: "Die Fed hatte am 9.12. den Leitzins einstimmig auf 4,00 bis 4,25 % angehoben. Der Erzeugerpreisbericht für November zeigte laut Berichten eine Kernrate von +0,4 % zum Vormonat (erwartet: +0,2 %) und 4,9 % zum Vorjahr; der Gesamtindex sank um 0,1 %. New-York-Fed-Präsident John Williams nannte die Inflation laut The Company Chronicle „much too high“.",
      blocks: [
        { h: "Was hat die Fed entschieden?", items: [
          { tag: "fakt", text: "Der FOMC erhöhte den Leitzins am 9.12. einstimmig (12:0) um 25 Basispunkte auf 4,00 bis 4,25 %. Der Median des Dot-Plots für Ende 2027 liegt laut cash-online bei 4,6 % (September: 4,1 %); 17 von 18 Mitgliedern erwarten mindestens zwei weitere Erhöhungen. Fed-Chef Kevin Warsh sagte laut Bericht: „We’re on the right track“.",
            ask: [{ label: "Was ist die Fed-Erhöhung?", ref: "e:fed-hike" }, { label: "Was ist der Dot-Plot?", ref: "t:dot-plot" }] }
        ]},
        { h: "Was zeigte der Erzeugerpreisbericht?", items: [
          { tag: "fakt", text: "Die Erzeugerpreise (PPI) lagen im November laut Eurasia Business News im Gesamtindex bei -0,1 % zum Vormonat (wie erwartet). Die Kernrate (ohne Nahrungsmittel, Energie und Handelsdienste) stieg um 0,4 % statt der erwarteten 0,2 % und um 4,9 % zum Vorjahr.",
            ask: [{ label: "Was ist PPI?", ref: "e:ppi-what" }, { label: "Was sind Erzeugerpreise?", ref: "t:erzeugerpreise" }] }
        ]},
        { h: "Was sagen Fed-Vertreter und Märkte?", items: [
          { tag: "position", text: "Laut The Company Chronicle sagte John Williams, die Inflation sei „much too high“; er erwarte, dass weitere Straffung nötig sein dürfte, und sehe das 2-%-Ziel erst 2029 erreicht." },
          { tag: "fakt", text: "Laut Eurasia Business News preisen Futures eine Wahrscheinlichkeit von rund 83 % für eine weitere Erhöhung bei der Sitzung am 26./27. Januar ein; cash-online nannte vor dem PPI-Bericht 67 %.",
            ask: [{ label: "Warum Zentralbanken?", ref: "e:central-banks-why" }] },
          { tag: "unbestaetigt", text: "Der Eurasia-Bericht nennt keine direkte Aussage eines Fed-Vertreters; das Williams-Zitat stammt aus The Company Chronicle und wurde in den übrigen Quellen nicht bestätigt." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Höhere Zinserwartungen wirken laut Marktbeobachtern vor allem auf Wachstums- und KI-Werte; die US-Renditen gaben am Dienstag dennoch leicht nach. Dies ist keine Anlageberatung.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }, { label: "Zinsen und Kredite", ref: "chain:rates-to-credit" }] }
        ]}
      ],
      reaction: "Märkte in Meldung 1 bis 3, EZB in Meldung 6, Private Credit in Meldung 13.",
      terms: ["leitzins", "erzeugerpreise", "dot-plot", "kerninflation"],
      followups: ["e:fed-hike", "e:ppi-what", "e:central-banks-why"],
      sources: [
        { title: "Eurasia Business News: Stock Market today, December 15, 2026", url: "https://eurasiabusinessnews.com/2026/12/16/stock-market-today-december-15-2026-dow-erases-2026-gains-as-oracles-rally-fails-to-lift-wall-street-gold-at-3695/" },
        { title: "The Company Chronicle: Stocks close lower – Dow drops 786 points", url: "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026" },
        { title: "cash-online: Warum Zinssorgen bei EZB und Fed den Dax belasten", url: "https://www.cash-online.de/a/warum-zinssorgen-bei-ezb-und-fed-den-dax-belasten-733367/" }
      ]
    },
    /* 5 WIRTSCHAFT: ZEW */
    {
      id: "economy-zew-12-15", cats: ["economy"], when: "Di 15.12.2026",
      headline: "ZEW-Konjunkturerwartungen für Deutschland fallen im Dezember auf 24,0 Punkte",
      sec30: "Der ZEW-Index zu den Konjunkturerwartungen für Deutschland sank im Dezember laut Berichten auf 24,0 Punkte (November: 35,6; erwartet rund 31). Die Einschätzung der aktuellen Lage verschlechterte sich auf -38,1 Punkte (November: -33,2). Für die Eurozone fiel der Erwartungsindex von 26,5 auf 21,6 Punkte.",
      blocks: [
        { h: "Was wurde veröffentlicht?", items: [
          { tag: "fakt", text: "Laut finanzen.at und ms-aktuell sank der Erwartungsindex von 35,6 auf 24,0 Punkte und lag damit unter der Konsensprognose von rund 31 Punkten. Der Lageindikator fiel auf -38,1 Punkte (erwartet: etwa -36,3). Der Erwartungsindex für den Euroraum sank von 26,5 auf 21,6 Punkte.",
            ask: [{ label: "Wie wirken Zinsen auf Konjunktur?", ref: "e:central-banks-why" }] },
          { tag: "fakt", text: "Laut aktiencheck fielen die Erwartungen für Banken besonders stark (-8,9 Punkte gegenüber November), während die Aussichten für den privaten Konsum um 5,1 Punkte stiegen." }
        ]},
        { h: "Was nennen ZEW und Berichte als Gründe?", items: [
          { tag: "position", text: "ZEW-Präsident Achim Wambach nannte laut finanznachrichten.de eine nachlassende Reformdynamik und fehlende Impulse aus der Privatwirtschaft; er verwies auf Bürokratie, Energiekosten sowie Rente und Gesundheit und äußerte sich kritisch zur Verschiebung der Rentenreform.",
            ask: [{ label: "Rentenreform", ref: "s:8" }] },
          { tag: "fakt", text: "Laut dpa-AFX wurden die Konjunkturerwartungen in diesem Jahr vor allem durch die Folgen des Iran-Kriegs belastet; vor dessen Ausbruch lagen sie im Februar bei 58,3 Punkten.",
            ask: [{ label: "Ölpreis und Inflation", ref: "e:oil-inflation" }] }
        ]},
        { h: "Wie reagierten die Märkte?", items: [
          { tag: "fakt", text: "Laut dpa-AFX gehörte die ZEW-Eintrübung zu den Gründen für die Kursverluste im DAX am Dienstag.",
            ask: [{ label: "DAX am Dienstag", ref: "s:1" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der ZEW-Index misst Erwartungen von Finanzmarktexperten, keine tatsächliche Wirtschaftsleistung. Er zeigt die Stimmung für die nächsten sechs Monate." }
        ]}
      ],
      reaction: "DAX in Meldung 1, EZB in Meldung 6, Rente in Meldung 8.",
      terms: ["inflation"],
      followups: ["e:central-banks-why", "e:oil-inflation", "e:companies-costs"],
      sources: [
        { title: "ARIVA/dpa-AFX: ROUNDUP Deutschland – ZEW-Konjunkturerwartungen sinken stärker als erwartet", url: "https://www.ariva.de/news/roundup-deutschland-zew-konjunkturerwartungen-sinken-12241834" },
        { title: "ms-aktuell: ZEW Konjunkturerwartungen fallen stärker als erwartet (15.12.2026)", url: "https://ms-aktuell.de/welt/zew-konjunkturerwartungen-15-12-2026/" },
        { title: "finanznachrichten.de: ZEW-Konjunkturerwartungen zum Jahresende gesunken", url: "https://www.finanznachrichten.de/nachrichten-2026-12/70389820-zew-konjunkturerwartungen-zum-jahresende-gesunken-003.htm" },
        { title: "finanzen.at: ZEW-Konjunkturerwartungen Deutschland schwächer als erwartet", url: "https://www.finanzen.at/nachrichten/aktien/zew-konjunkturerwartungen-deutschland-schwacher-als-erwartet-1036841963" }
      ]
    },
    /* 6 WIRTSCHAFT: EZB / BoE */
    {
      id: "economy-ezb-boe-12-17", cats: ["economy"], when: "Entscheidungen Do 17.12.2026",
      headline: "EZB und Bank of England entscheiden am Donnerstag über ihre Leitzinsen",
      sec30: "Die EZB entscheidet am Donnerstag, 17.12., um 14:15 Uhr; die Pressekonferenz folgt um 14:45 Uhr. In einer Reuters-Umfrage erwarteten alle befragten Ökonomen eine Anhebung des Einlagensatzes um 25 Basispunkte von 2,50 % auf 2,75 %. Bei der Bank of England halten Analysten die Entscheidung für knapp; MUFG sieht eine Wahrscheinlichkeit von rund 60 % für eine Erhöhung auf 4,25 %.",
      blocks: [
        { h: "Was wird bei der EZB erwartet?", items: [
          { tag: "fakt", text: "Laut cash-online (Reuters-Umfrage vom 7. bis 9.12.) erwarten alle befragten Ökonomen eine Anhebung des Einlagensatzes um 25 Basispunkte auf 2,75 %. Es wäre die dritte Erhöhung des Jahres nach Juni und September. Der Hauptrefinanzierungssatz liegt bei 2,65 %, der Spitzenrefinanzierungssatz bei 2,9 %.",
            ask: [{ label: "Was ist eine EZB-Erhöhung?", ref: "e:ecb-hike" }, { label: "Was ist ein Basispunkt?", ref: "t:basispunkt" }] },
          { tag: "unbestaetigt", text: "Die Zahl der Befragten wird mit 71 oder 73 angegeben. Zum weiteren Weg widersprechen sich die Berichte: Ein Bericht nennt 34 Ökonomen, die danach das Ende des Zyklus erwarten, und 38 mit einem weiteren Schritt auf 3 % (am ehesten im März 2027); eine Überschrift von cash-online nennt dagegen „46 von 71“ für das Ende nach der dritten Erhöhung." }
        ]},
        { h: "Was nennen Berichte als Hintergrund?", items: [
          { tag: "fakt", text: "Laut cash-online liegt die Teuerung im Euroraum bei rund 3,7 %; die Ölpreise sind seit Februar um rund 30 % gestiegen, die Gasspeicherstände liegen mit rund 61 % auf dem niedrigsten Wert für die Jahreszeit seit mindestens 15 Jahren.",
            ask: [{ label: "Ölpreis und Inflation", ref: "e:oil-inflation" }, { label: "Was ist Inflation?", ref: "e:inflation-what" }] },
          { tag: "unbestaetigt", text: "Im selben Artikel wird die Euroraum-Inflation einmal mit 3,7 % (gesunken), an anderer Stelle mit 4 % (gestiegen) angegeben." }
        ]},
        { h: "Was wird bei der Bank of England erwartet?", items: [
          { tag: "fakt", text: "MUFG erwartet eine Anhebung um 25 Basispunkte auf 4,25 % (Wahrscheinlichkeit rund 60 %) bei einer Abstimmung von 5:4; Goldman Sachs erwartet ebenfalls eine Erhöhung am 17.12. Das UK-Verbraucherpreisniveau (CPI) für November wird heute, Mittwoch, veröffentlicht; Morningstar nennt einen Konsens von 3,9 %.",
            ask: [{ label: "Warum Zentralbanken?", ref: "e:central-banks-why" }] },
          { tag: "unbestaetigt", text: "Die Arbeitsmarktzahlen vom Dienstag lagen in den Recherchen nicht vor; die Reuters-Umfrage der Vorausgabe sah bei 56 Ökonomen noch eine knappe Mehrheit für unveränderte Zinsen." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die EZB-Erhöhung gilt als weitgehend eingepreist; für Märkte kann deshalb vor allem der Ausblick auf weitere Schritte wichtig sein. Dies ist keine Anlageberatung.",
            ask: [{ label: "Zinsen und Aktien", ref: "e:rates-stocks" }] }
        ]}
      ],
      reaction: "Fed in Meldung 4, DAX in Meldung 1, ZEW in Meldung 5.",
      terms: ["leitzins", "basispunkt", "inflation"],
      followups: ["e:ecb-hike", "e:central-banks-why", "e:oil-inflation"],
      sources: [
        { title: "cash-online: Warum Zinssorgen bei EZB und Fed den Dax belasten", url: "https://www.cash-online.de/a/warum-zinssorgen-bei-ezb-und-fed-den-dax-belasten-733367/" },
        { title: "cash-online: Dritte EZB-Zinserhöhung erwartet – für 46 von 71 Ökonomen ist dann Schluss", url: "https://www.cash-online.de/a/dritte-ezb-zinserhoehung-erwartet-fuer-46-von-71-oekonomen-ist-dann-schluss-733260/" },
        { title: "MUFG Research: European Macro 14 December 2026 – BoE", url: "https://www.mufgresearch.com/macro/european-macro-14-december-2026-boe/" },
        { title: "Khaleej Times: Goldman Sachs expects BoE to hike rates this week", url: "https://www.khaleejtimes.com/business/goldman-sachs-expects-boe-to-hike-rates-this-week-hold-likely-in-2027-2" }
      ]
    },
    /* 7 DEUTSCHLAND: HAUSHALT */
    {
      id: "germany-haushalt-2027-12-16", cats: ["germany"], when: "Stand 16.12.2026 (Bundestag: laut Euronews 27.11.)",
      headline: "Bundeshaushalt 2027: Was bekannt ist – höhere Ausgaben und höhere Nettokreditaufnahme",
      sec30: "Die Quellen der Recherche beschreiben den Bundeshaushalt 2027 mit Ausgaben von rund 555 Milliarden Euro und einer Nettokreditaufnahme im Kernhaushalt von rund 118,7 Milliarden Euro (Regierungsentwurf). Laut Euronews beschloss der Bundestag den Haushalt Ende November. Zum aktuellen Verfahrensstand im Bundesrat liegen keine belastbaren Angaben vor.",
      blocks: [
        { h: "Was wurde beschlossen oder vorgeschlagen?", items: [
          { tag: "fakt", text: "Laut dpa-Bericht zur Kabinettsvorlage sah der Regierungsentwurf im Kernhaushalt 2027 eine Nettokreditaufnahme von 118,7 Milliarden Euro vor (Eckwert Ende April: 110,8 Milliarden Euro); laut Handelsblatt ergibt sich ein Gesamtdefizit des Bundes von 203,7 Milliarden Euro bei Ausgaben von 555,4 Milliarden Euro.",
            ask: [{ label: "Wie funktioniert der Haushalt?", ref: "e:haushalt-basics" }] },
          { tag: "fakt", text: "Euronews berichtete am 27.11. über die Bundestagsberatung zum Haushalt 2027 mit steigender Neuverschuldung. Details der Abstimmung lagen bei der Recherche nicht vor." },
          { tag: "unbestaetigt", text: "Ein Bundesrats-Termin am 18.12. wurde in der Vorausgabe genannt; in den heutigen Recherchen ließ er sich nicht bestätigen." }
        ]},
        { h: "Was ändert sich konkret und warum?", items: [
          { tag: "fakt", text: "Laut dpa wurde eine Lücke von 21 Milliarden Euro aus dem April unter anderem durch eine einprozentige Einsparvorgabe für alle Ressorts geschlossen; zudem wird ein großer Teil der Rücklage herangezogen.",
            ask: [{ label: "Was ist die Schuldenbremse?", ref: "e:debt-brake" }] },
          { tag: "position", text: "Finanzminister Lars Klingbeil verteidigt laut ZDF die neue Verschuldung vor allem mit steigenden Verteidigungsausgaben und betont, er lege einen verfassungsgemäßen Haushalt vor." }
        ]},
        { h: "Wer unterstützt, wer kritisiert?", items: [
          { tag: "unbestaetigt", text: "Zu Kritik der Opposition oder von Ökonomen am Haushalt 2027 lagen in den heutigen Quellen keine belegten Aussagen vor." }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "einordnung", text: "Höhere Nettokreditaufnahme bedeutet höheren Bedarf an Anleihe-Emissionen; wie sich das auf Zinsen auswirkt, hängt von vielen Faktoren ab.",
            ask: [{ label: "Staatsanleihen und Rendite", ref: "e:yield-meaning" }] }
        ]}
      ],
      reaction: "Verteidigung in Meldung 11, Rente in Meldung 8, EZB in Meldung 6.",
      terms: ["schuldenbremse"],
      followups: ["e:haushalt-basics", "e:debt-brake", "e:nato-target"],
      sources: [
        { title: "ZDFheute: Haushalt 2027 – Klingbeil verteidigt neue Schulden für Aufrüstung", url: "https://www.zdfheute.de/politik/deutschland/klingbeil-haushalt-neuverschuldung-100.html" },
        { title: "Rhein-Neckar-Zeitung (dpa): Klingbeil plant 2027 höhere Ausgaben und mehr Schulden", url: "https://www.rnz.de/politik/nachrichten_artikel,-Haushalt-Klingbeil-plant-2027-hoehere-Ausgaben-und-mehr-Schulden-_arid,2368198.html" },
        { title: "Euronews: Bundestag – Haushalt 2027, Neuverschuldung steigt", url: "https://de.euronews.com/2026/11/27/bundestag-rekordhaushalt-2027-neuverschuldung-steigt" }
      ]
    },
    /* 8 DEUTSCHLAND: RENTE */
    {
      id: "germany-rente-verschoben-12-08", cats: ["germany"], when: "Meldungen vom 8.12.2026",
      headline: "Rentenreform: Kabinettsbeschluss soll laut Regierungskreisen erst 2027 folgen",
      sec30: "Die Koalition aus Union und SPD verschiebt laut ZDF und dpa den Kabinettsbeschluss zur Rentenreform auf 2027. Geplant ist, die abschlagsfreie Rente nach 45 Beitragsjahren zu reformieren und eine Kapitalrente ab 2028 einzuführen. Die Verschiebung stützt sich auf Angaben aus Regierungskreisen.",
      blocks: [
        { h: "Was wurde beschlossen oder vorgeschlagen?", items: [
          { tag: "fakt", text: "Laut ZDF (Stand 8.12.) verschiebt die Koalition den Kabinettsbeschluss zur Rentenreform auf 2027; Bundeskanzler Friedrich Merz (CDU) hatte die Reform noch vor Weihnachten beschließen wollen. Die Information stammt aus Regierungskreisen.",
            ask: [{ label: "Wie funktioniert die Rente?", ref: "e:rente-basics" }] },
          { tag: "unbestaetigt", text: "Zeitpläne wurden uneinheitlich berichtet; für die Kabinettsbefassung wurden zuvor der 9. und der 16.12. genannt. Ein offizieller Entwurf der Bundesregierung lag nicht vor." }
        ]},
        { h: "Was soll sich konkret ändern?", items: [
          { tag: "fakt", text: "Laut ZDF bleibt die abschlagsfreie Rente nach mindestens 45 Beitragsjahren erhalten, wird aber reformiert: Der früheste abschlagsfreie Renteneintritt soll nur noch ein Jahr vor dem regulären Rentenalter liegen (bisher zwei Jahre), schrittweise bis 2047. Ab 1.1.2028 sollen zunächst 0,5 %, später 2 % des Bruttoeinkommens zusätzlich eingezahlt und am Kapitalmarkt angelegt werden (Kapitalrente), finanziert von Arbeitgebern und Arbeitnehmern gemeinsam." },
          { tag: "unbestaetigt", text: "Bild und Spiegel nannten laut einer Übersicht eine Verkürzung der Vorverlegung von bis zu 24 auf bis zu 12 Monate; eine offizielle Bestätigung fehlt." }
        ]},
        { h: "Warum die Verschiebung?", items: [
          { tag: "position", text: "SPD-Fraktionschef Matthias Miersch nannte die Einführung der Kapitalrente laut ZDF kompliziert und zeitaufwendig; die Koalition wolle sie in das Gesamtpaket aufnehmen. Unionsfraktionschef Thorsten Frei sagte laut ZDF sinngemäß, wenn vor Weihnachten nichts Gutes gelinge, solle lieber nach Weihnachten etwas Besseres folgen." },
          { tag: "fakt", text: "Grundlage ist der Bericht der Alterssicherungskommission vom 23.6.2026 mit 33 Vorschlägen." }
        ]},
        { h: "Wer unterstützt, wer kritisiert?", items: [
          { tag: "position", text: "Miersch betonte laut ZDF, dass die Reform damit in keiner Weise abgesagt sei. Die Junge Gruppe der Union bemängelte laut ZDF, dass die Kapitalrente nicht Teil des Pakets war. ZDF-Korrespondent Lars Bohnsack sprach von einem „Autoritätsverlust für den Kanzler“." },
          { tag: "position", text: "ZEW-Präsident Achim Wambach äußerte sich laut finanznachrichten.de kritisch zur Verschiebung der Rentenreform.",
            ask: [{ label: "ZEW-Zahlen", ref: "s:5" }] }
        ]},
        { h: "Welche Auswirkungen werden diskutiert?", items: [
          { tag: "fakt", text: "Laut ZDF-Politbarometer lehnen 69 % der Befragten die Abschaffung der abschlagsfreien Rente nach 45 Versicherungsjahren ab.",
            ask: [{ label: "Wie wird regiert?", ref: "e:coalition-majority" }] }
        ]}
      ],
      reaction: "Haushalt in Meldung 7, ZEW in Meldung 5.",
      terms: ["koalition"],
      followups: ["e:rente-basics", "e:coalition-majority", "e:haushalt-basics"],
      sources: [
        { title: "ZDFheute: Schwarz-rote Koalition verschiebt Rentenreform auf 2027", url: "https://www.zdfheute.de/politik/deutschland/rente-reform-verschoben-schwarz-rote-koalition-100.html" },
        { title: "cash-online: Rente nach 45 Beitragsjahren – Reform auf 2027 verschoben", url: "https://www.cash-online.de/a/rente-nach-45-beitragsjahren-reform-auf-2027-verschoben-732977/" },
        { title: "Börsen-Zeitung: Rentenreform kommt wohl erst nächstes Jahr", url: "https://www.boersen-zeitung.de/konjunktur-politik/rentenreform-kommt-wohl-erst-naechstes-jahr" }
      ]
    },
    /* 9 INTERNATIONAL/GEO: G20, IRAN */
    {
      id: "world-g20-miami-iran-12-14", cats: ["world", "geo"], when: "14./15.12.2026",
      headline: "G20-Gipfel in Miami: Iran-Krieg, Straße von Hormus und Ukraine auf der Agenda",
      sec30: "In Miami läuft laut The National ein zweitägiger G20-Gipfel. Themen sind der Krieg mit dem Iran und die Störungen in der Straße von Hormus, der Ukraine-Krieg und Spannungen mit China. Putin war laut dem Bericht per Videoschalte beteiligt, Selenskyj war nicht eingeladen. Eine Abschlusserklärung zum Iran lag bei der Recherche nicht vor.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Der Gipfel findet laut The National in einem Trump-Hotel in Miami statt (Artikel vom 14./15.12.). Anwesend sind unter anderem Xi Jinping, Recep Tayyip Erdoğan und Emmanuel Macron. Saudi-Arabiens Kronprinz Mohammed bin Salman sprach per Video und forderte laut Bericht die Öffnung der Straße von Hormus.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }] },
          { tag: "unbestaetigt", text: "Eine einzelne Webseite (warhistory.org) zitiert Trump mit der Aussage, die USA könnten gegen den Iran offensiv vorgehen; das ließ sich in anderen Quellen nicht bestätigen und wird hier nicht als Fakt geführt." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Störungen in der Straße von Hormus betreffen Öl- und Gaslieferungen und damit Preise und Inflation; entsprechend nennen Berichte den Iran-Krieg als Belastung für Konjunkturerwartungen.",
            ask: [{ label: "Warum Öl bei Konflikten steigt", ref: "e:why-oil-up-geo" }, { label: "Öl und Märkte", ref: "chain:oil-to-markets" }] }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Laut The National sagte Trump zur Ukraine, die Lösung brauche zwei Seiten („It takes two to tango“), auch Selenskyj müsse sich einbringen. Er unterzeichnete ein Handelsabkommen mit Vietnams Präsident To Lam. Putin schickte seinen Verteidigungsminister und nahm laut Bericht per Videoschalte teil.",
            ask: [{ label: "Ukraine-Feuerpausen", ref: "s:10" }] }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Der Krieg im Nahen Osten begann laut Berichten im Februar 2026 mit einem US- und israelischen Angriff auf den Iran; laut The National hatte Trump erwartet, dass er nur wenige Wochen dauert. Die Lage ist weiter ungelöst." },
          { tag: "fakt", text: "Laut IMO-Generalsekretär gab es 2026 insgesamt 150 Angriffe im Persischen Golf und in der Straße von Hormus; bis zum 2.12. kamen dabei 26 Menschen ums Leben (laut Insurance Journal)." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "fakt", text: "Brent schloss am Dienstag bei 83,17 Dollar, dem niedrigsten Stand seit August; neue Angriffsmeldungen in der Straße von Hormus dämpften den Rückgang laut The Company Chronicle.",
            ask: [{ label: "Brent im Detail", ref: "n:brent" }] },
          { tag: "unbestaetigt", text: "Ob der Gipfel konkrete Beschlüsse zur Straße von Hormus oder zu Zöllen fasst, ist aus den Quellen nicht belegt." }
        ]}
      ],
      reaction: "Ukraine in Meldung 10, Öl in Meldung 3 und 15.",
      terms: ["brent", "lng"],
      followups: ["e:hormuz", "e:why-oil-up-geo", "e:oil-inflation"],
      sources: [
        { title: "The National: Trump seeks to project global leadership at G20 amid unresolved conflicts", url: "https://www.thenationalnews.com/news/us/2026/12/14/trump-seeks-to-project-global-leadership-at-g20-amid-unresolved-conflicts/" },
        { title: "Insurance Journal: Rising attacks outside Strait of Hormuz pressure Gulf oil and gas", url: "https://insurancejournal.com/news/international/2026/12/09/895103.htm" },
        { title: "Jerusalem Post: G20 und Iran", url: "https://jpost.com/international/article-918180" }
      ]
    },
    /* 10 INTERNATIONAL: UKRAINE */
    {
      id: "world-ukraine-feuerpausen-12-14", cats: ["world", "geo"], when: "Meldungen vom 11. bis 14.12.2026",
      headline: "Ukraine: Russland kündigt drei befristete Feiertags-Feuerpausen an – an Bedingungen geknüpft",
      sec30: "Das russische Verteidigungsministerium hat laut Al Jazeera am Montag eine zusätzliche Feuerpause vom 24. bis 26.12. angekündigt; die Pausen vom 31.12. bis 2.1. und vom 6. bis 8.1. waren bereits bekannt. Sie gelten nur, wenn die Ukraine sich ebenfalls zurückhält. Selenskyj reagierte positiv. Fortschritte zu einer umfassenden Waffenruhe sind laut Berichten gering.",
      blocks: [
        { h: "30 Sekunden", items: [
          { tag: "fakt", text: "Laut Al Jazeera (mit AFP, 14.12.) kündigte das russische Verteidigungsministerium eine Pause für Weihnachten vom 24. bis 26.12. an; die Pausen zum Neujahr (31.12. bis 2.1.) und zum orthodoxen Weihnachtsfest (6. bis 8.1.) hatte Trump nach einem Telefonat mit Putin verkündet. Moskau will in diesen Zeiträumen keine Artillerie, Raketen, Langstreckenwaffen oder Drohnen gegen ukrainisches Gebiet einsetzen, sofern die Ukraine gegenseitig verzichtet.",
            ask: [{ label: "Wie wirken Waffenruhen auf Märkte?", ref: "e:why-oil-up-geo" }] },
          { tag: "unbestaetigt", text: "Zum ersten Zeitraum widersprechen sich Berichte leicht: ZDF nennt eine US-Bitte um 24. bis 26.12., ein anderer Bericht eine begrenzte Pause für den 24. und 25.12." }
        ]},
        { h: "Warum ist das wichtig?", items: [
          { tag: "einordnung", text: "Befristete Pausen können humanitäre Wirkung haben, ersetzen aber keinen Waffenstillstand. Laut Al Jazeera haben US-Vermittler wenig Fortschritt in Richtung einer umfassenden Waffenruhe erzielt." }
        ]},
        { h: "Wer ist beteiligt?", items: [
          { tag: "fakt", text: "Beteiligt sind Russland (Putin, Verteidigungsministerium, Kreml-Vertreter Kirill Dmitriev), die Ukraine (Präsident Selenskyj) und die USA (Trump). Laut Al Jazeera sorgen sich die Ukraine und westliche Verbündete, US-Gesandte seien zu entgegenkommend gegenüber dem Kreml – das ist eine Einschätzung im Bericht.",
            ask: [{ label: "G20-Gipfel", ref: "s:9" }] },
          { tag: "position", text: "Selenskyj bevorzugt laut Al Jazeera, dass die Kämpfe nach den Pausen nicht wieder aufgenommen werden. Laut ADN warnt Russland, es werde reagieren, falls Kiew weiter kämpfe." }
        ]},
        { h: "Historischer Hintergrund", items: [
          { tag: "fakt", text: "Frühere Feuerpausen seit Februar 2022 hatten laut Al Jazeera gemischte Ergebnisse; beide Seiten warfen sich Verstöße vor. Laut Euronews meldete der ukrainische Generalstab während der Osterpause 2026 mehr als 10.700 Verstöße." }
        ]},
        { h: "Wirtschaftliche Auswirkungen", items: [
          { tag: "einordnung", text: "Die Quellen nennen keine direkte Marktreaktion auf die Feuerpausen; der Ölpreis fiel am Dienstag moderat, Berichte führen das auf Nachfrage und Nahost-Faktoren zurück.",
            ask: [{ label: "Brent im Detail", ref: "n:brent" }] }
        ]}
      ],
      reaction: "G20 in Meldung 9, Defence in Meldung 11.",
      terms: ["brent"],
      followups: ["e:why-oil-up-geo", "e:oil-inflation", "e:nato-target"],
      sources: [
        { title: "Al Jazeera: Russia agrees additional holiday pause in hostilities against Ukraine", url: "https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine" },
        { title: "Euronews: Russisches Verteidigungsministerium bestätigt Waffenstillstand zu Weihnachten und Neujahr", url: "https://de.euronews.com/2026/12/14/russisches-verteidigungsministerium-bestatigt-waffenstillstand-zu-weihnachten-und-neujahr" },
        { title: "ADN: Russia announces 3 holiday ceasefires in Ukraine", url: "https://www.adn.com/nation-world/2026/12/14/russia-announces-3-holiday-ceasefires-in-ukraine-warning-it-will-respond-if-kyiv-continues-fighting/" },
        { title: "ZDFheute: Ukraine – Gespräche laufen, Waffenstillstand nicht in Sicht", url: "https://www.zdfheute.de/politik/ausland/sicherheitsgarantien-usa-verhandlungen-jung-ukraine-krieg-russland-100.html" }
      ]
    },
    /* 11 DEFENCE */
    {
      id: "defence-haushaltsausschuss-rheinmetall-12-09", cats: ["defence"], when: "Haushaltsausschuss 9.12.2026 · Rheinmetall-Aufträge 4. und 7.12.2026",
      headline: "Bundeswehr: Haushaltsausschuss billigt sieben Beschaffungsvorhaben – Rheinmetall meldet Abrufe",
      sec30: "Der Haushaltsausschuss des Bundestags gab am 9.12. sieben 25-Millionen-Euro-Vorlagen für Bundeswehr-Beschaffungen frei, darunter Patriot-GEM-T-Lenkflugkörper über die NSPA. Rheinmetall meldete Anfang Dezember Abrufe für mobile Sanitätseinrichtungen und 30-mm-Übungsmunition. Die Rheinmetall-Aktie stieg am Dienstag um 4,1 %.",
      blocks: [
        { h: "Was wurde freigegeben?", items: [
          { tag: "fakt", text: "Laut Bundesverteidigungsministerium billigte der Haushaltsausschuss am 9.12. sieben Vorhaben: Patriot-GEM-T-Lenkflugkörper (über die NSPA), GBU-31-Präzisionsbomben-Umrüstkits für die F-35A, einen Bahn-Rahmenvertrag, Heron-TP-Drohnenflugbetrieb bis November 2028, ein Tiger-Hubschrauber-Upgrade (über OCCAR), 5,56-mm-Übungsmunition und den Ausbau von Enterprise Architecture Management bei der BWI.",
            ask: [{ label: "Wie läuft ein Rüstungsauftrag?", ref: "e:defence-order" }] },
          { tag: "unbestaetigt", text: "Die Gesamtsumme nennt die BMVg-Seite nicht; andere Berichte sprechen von rund 3 Milliarden Euro. Den Hersteller der Patriot-Raketen nennt die Quelle nicht." }
        ]},
        { h: "Was meldete Rheinmetall?", items: [
          { tag: "fakt", text: "Laut Rheinmetall rief die Bundeswehr am 7.12. weitere geschützte, hochmobile Sanitätseinrichtungen im Wert eines höheren dreistelligen Millionenbetrags ab, den größten Auftrag in diesem Bereich; Lieferungen sind für 2029 bis 2034 geplant. Am 4.12. rief sie 30-mm-Übungsmunition im Wert eines höheren zweistelligen Millionenbetrags ab (Lieferung 2026 bis 2028).",
            ask: [{ label: "Warum Rüstungsaktien?", ref: "e:defence-stocks" }] }
        ]},
        { h: "Wie reagierte der Markt?", items: [
          { tag: "fakt", text: "Rheinmetall führte den DAX am Dienstag mit +4,1 % an; laut dpa-AFX stützte eine optimistische Einschätzung von Morgan Stanley. Laut einem Marktbericht steht die Aktie im Jahr 2026 noch nahezu 50 % im Minus (unbestätigt, je nach Quelle abweichend)." }
        ]},
        { h: "Was steht an?", items: [
          { tag: "fakt", text: "Laut Fachmedien (esut.de) sind für Dezember weitere Sitzungstermine des Haushaltsausschusses vorgesehen, darunter der 16.12. Ergebnisse dazu lagen noch nicht vor.",
            ask: [{ label: "Haushalt 2027", ref: "s:7" }] }
        ]}
      ],
      reaction: "Haushalt in Meldung 7, Ukraine in Meldung 10, DAX in Meldung 1.",
      terms: ["koalition"],
      followups: ["e:defence-order", "e:defence-stocks", "e:nato-target"],
      sources: [
        { title: "BMVg: Beschaffung – Patriot-Lenkflugkörper, Munition und Aufklärung", url: "https://www.bmvg.de/de/beschaffung-25-millionen-euro-vorlagen/beschaffung-patriot-lenkflugkoerper-munition-aufklaerung-6181114" },
        { title: "Rheinmetall: Bundeswehr beauftragt mobile Sanitätseinrichtungen (7.12.2026)", url: "https://www.rheinmetall.com/de/media/news-watch/news/2026/12/2026-12-07-bundeswehr-beauftragt-mobile-sanitaetseinrichtungen-bei-rheinmetall" },
        { title: "Rheinmetall: Bundeswehr beauftragt 30-mm-Übungsmunition (4.12.2026)", url: "https://www.rheinmetall.com/de/media/news-watch/news/2026/12/2026-12-04-bundeswehr-beauftragt-30-mm-uebungsmunition-bei-rheinmetall" },
        { title: "esut.de: Endspurt für Beschaffungen 2026", url: "https://esut.de/2026/12/meldungen/77295/endspurt-fuer-beschaffungen-2026/" }
      ]
    },
    /* 12 DEALS */
    {
      id: "deals-samsung-modexus-12-09", cats: ["deals"], when: "Ankündigung 9.12.2026",
      headline: "Samsung will Kühltechnik-Anbieter Modexus für rund 14,5 Milliarden Dollar übernehmen",
      sec30: "Samsung Electronics hat sich laut Berichten auf die Übernahme von 100 % an Modexus Solutions (Racine, Wisconsin; früher Modine Manufacturing) geeinigt. Der Preis liegt bei rund 14,5 Milliarden Dollar (Eigenkapitalwert), in bar. Es wäre Samsungs größte Übernahme. Der Abschluss wird für Mitte 2027 erwartet; Aktionäre und US-Behörden müssen zustimmen.",
      blocks: [
        { h: "Was wurde vereinbart?", items: [
          { tag: "fakt", text: "Laut valueaddvc.com (unter Berufung auf CNBC/Breakingviews) kauft Samsung Electronics 100 % an Modexus Solutions, einem Hersteller von Luft- und Flüssigkeitskühlsystemen für KI-Server und Rechenzentren sowie klassischer HVAC-Technik, für rund 14,5 Milliarden Dollar (Unternehmenswert rund 15 Milliarden Dollar), vollständig in bar. Beide Verwaltungsräte stimmten einstimmig zu.",
            ask: [{ label: "Wie läuft eine Übernahme ab?", ref: "e:ma-steps" }, { label: "Was ist Unternehmenswert?", ref: "t:enterprise-value" }] },
          { tag: "fakt", text: "Der Bericht nennt eine Prämie von 152 % auf den Kurs vor dem Leak am 13.11. Bloomberg hatte am 4.12. über fortgeschrittene Gespräche bei rund 15 Milliarden Dollar berichtet." }
        ]},
        { h: "Was ist über das Ziel bekannt?", items: [
          { tag: "fakt", text: "Der Umsatz im Segment Data Centers stieg im Quartal bis 30.9.2026 um 95 % auf 439,7 Mio. Dollar; Modexus hat 29 Produktionsstandorte in 10 Ländern. Samsung will das Unternehmen als eigenständige Tochter führen." }
        ]},
        { h: "Wie reagierte der Markt?", items: [
          { tag: "fakt", text: "Modexus-Aktien stiegen nachbörslich in den USA um mehr als 23 %, Samsung-Aktien fielen um 2,5 %.",
            ask: [{ label: "Welche Risiken bergen Übernahmen?", ref: "e:deal-risks" }] }
        ]},
        { h: "Was ist nicht in den Quellen genannt?", items: [
          { tag: "unbestaetigt", text: "Beratende Banken, Finanzierungsdetails über „in bar“ hinaus, Preis je Aktie, konkrete Aufsichtsbehörden, Zeitplan der Prüfung sowie erwartete Synergien und Kosten sind in den Quellen nicht genannt." },
          { tag: "fakt", text: "Der Abschluss steht laut Bericht unter dem Vorbehalt der Zustimmung der Modexus-Aktionäre (mindestens zwei Drittel laut SiliconANGLE) und der US-Behörden; erwartet wird Mitte 2027.",
            ask: [{ label: "Was bedeutet Closing?", ref: "t:closing" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Der Kauf erweitert laut Berichten Samsungs Geschäft in der KI-Infrastruktur über Speicherchips hinaus; analysten verweisen auf wachsende Nachfrage nach Kühlung für KI-Rechenzentren (Dell’Oro: über 40 % Wachstum im zweiten Quartal)." }
        ]}
      ],
      deal: { value: "ca. 14,5 Mrd. $ Eigenkapitalwert (ca. 15 Mrd. $ Unternehmenswert), in bar; Finanzierung und Banken nicht genannt", buyer: "Samsung Electronics (Südkorea)", target: "Modexus Solutions (früher Modine Manufacturing, Racine, Wisconsin)", sector: "Kühlung für KI-Rechenzentren / HVAC", type: "Übernahme von 100 % durch Industrieunternehmen" },
      reaction: "Tech in Meldung 14, Private Credit in Meldung 13.",
      terms: ["closing", "enterprise-value", "hyperscaler"],
      followups: ["e:ma-steps", "e:deal-risks", "e:ev-ebitda"],
      sources: [
        { title: "ValueAdd VC: Samsung agrees to buy Modexus for $14.5B – its largest deal ever", url: "https://valueaddvc.com/pulse/samsung-modexus-14-5b-acquisition-largest-deal-2026" }
      ]
    },
    /* 13 PRIVATE CREDIT */
    {
      id: "privatecredit-bcred-q4-12-05", cats: ["credit"], when: "Reuters-Bericht 5.12.2026 · Q4-Fenster bis Monatsende",
      headline: "Private Credit: Rückgabeanträge bei Blackstones BCRED sinken auf rund 9 Prozent, Neugeld bleibt gering",
      sec30: "Laut Reuters (über Gulf Times, 5.12.) lagen die Rückgabeanträge im vierten Quartal beim Blackstone Private Credit Fund (BCRED, rund 74,5 Mrd. Dollar) bei rund 9 % der Anteile, nach rund 10 % im Vorquartal. Der Fonds will 5 % zurückkaufen. Die Neuverkäufe im Dezember lagen unter 100 Mio. Dollar. Weitere Fonds von Apollo, Ares, BlackRock und Blue Owl haben Angebote bis Monatsende.",
      blocks: [
        { h: "Was zeigen die Zahlen?", items: [
          { tag: "fakt", text: "Laut Reuters/Gulf Times sanken die Rückgabeanträge bei BCRED im Q4 auf rund 9 % der Anteile (Vorquartal rund 10 %); ein Teil sind Wiedereinreichungen von Anlegern, deren frühere Anträge nur teilweise erfüllt wurden. Der Fonds begrenzt Rückkäufe auf 5 % der Anteile. Anleger, die in den letzten drei Quartalen Liquidität suchten, erhielten laut BCRED innerhalb von rund sechs Monaten fast 90 % des gewünschten Kapitals.",
            ask: [{ label: "Was ist Private Credit?", ref: "e:private-credit-what" }, { label: "Warum Rückgabegrenzen?", ref: "e:redemption-limits" }, { label: "Was ist ein BDC?", ref: "t:bdc" }] },
          { tag: "fakt", text: "Der Zufluss im Q4 lag bis 3.12. bei rund 650 Mio. Dollar inklusive Dividendenwiederanlage; neue Verkäufe im Dezember lagen unter 100 Mio. Dollar (ohne Wiederanlage) gegenüber rund 1 Mrd. Dollar pro Monat im Jahr 2025 laut Wall-Street-Analysten." }
        ]},
        { h: "Wie ordnen Analysten das ein?", items: [
          { tag: "position", text: "Die Evercore-Analysten um Glenn Schorr sehen laut Bericht die schwachen monatlichen Verkäufe als das größere Problem, solange sich die Rückgaben weiter verbessern. Einige Analysten erwarten erhöhte Rückgaben bis in das frühe Jahr 2027." }
        ]},
        { h: "Was gilt für die Branche?", items: [
          { tag: "fakt", text: "Das Fundraising privater Kreditfonds für Privatanleger fiel laut Robert A. Stanger bis Oktober um 49 % auf 46,5 Mrd. Dollar. Tender-Angebote bei Apollo, Ares, BlackRock und Blue Owl laufen im Dezember aus.",
            ask: [{ label: "KI und Softwarekredite", ref: "e:software-ai-loans" }, { label: "Zinsen und Kredite", ref: "chain:rates-to-credit" }] },
          { tag: "unbestaetigt", text: "Die Ergebnisse der übrigen Q4-Fenster lagen bei der Recherche nicht vor; Blue Owl wies laut einem Bericht zurück, Rückgaben gestoppt zu haben." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Bei 9 % Anträgen und einer 5-%-Grenze wird rechnerisch gut die Hälfte der Anträge erfüllt. Höhere Leitzinsen verteuern variable Kredite und können Ausfallrisiken erhöhen.",
            ask: [{ label: "Wie hängen Zinsen und Ausfälle zusammen?", ref: "e:pc-rates" }] }
        ]}
      ],
      reaction: "Fed in Meldung 4, Deals in Meldung 12, KI-Finanzierung in Meldung 14.",
      terms: ["bdc", "nav", "direct-lending"],
      followups: ["e:private-credit-what", "e:redemption-limits", "e:pc-rates"],
      sources: [
        { title: "Gulf Times (Reuters): Blackstone's $75bn private credit fund sees redemption requests dip, new sales lag", url: "https://www.gulf-times.com/article/739551/business/blackstones-75bn-private-credit-fund-sees-redemption-requests-dip-new-sales-lag" },
        { title: "InvestmentNews: After a tough year, are private credit funds and BDCs in line for a comeback in 2027?", url: "https://www.investmentnews.com/alternatives/after-a-tough-year-are-private-credit-funds-and-bdcs-in-line-for-a-comeback-in-2027/269075" },
        { title: "S&P Global: Private credit funds test liquidity limits as redemptions surge", url: "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/11/private-credit-funds-test-liquidity-limits-as-redemptions-surge-s-p-webinar-108416033" }
      ]
    },
    /* 14 TECH */
    {
      id: "tech-oracle-nscale-nvidia-12-15", cats: ["tech"], when: "Oracle 14.12.2026 · Nscale ab 9.12.2026 · Nvidia 15.12.2026",
      headline: "KI-Finanzierung: Oracle meldet 80 Prozent Cloud-Wachstum und hohen Finanzierungsbedarf, Nscale pausiert Anthropic-Standort",
      sec30: "Oracle meldete für das zweite Geschäftsquartal einen Umsatz von 22,1 Mrd. Dollar (+38 %), die Cloud-Erlöse stiegen um 80 % auf 14,3 Mrd. Dollar. Die Aktie stieg am Dienstag um 9,9 %. Zugleich plant Oracle Investitionen von 90 bis 95 Mrd. Dollar im Geschäftsjahr. Nscale pausierte den Bau eines Campus in West Virginia für Anthropic; Nvidia fiel um 3,6 %.",
      blocks: [
        { h: "Was meldete Oracle?", items: [
          { tag: "fakt", text: "Laut Oracle und SiliconANGLE stieg der Umsatz um 38 % auf 22,1 Mrd. Dollar, die Cloud-Erlöse um 80 % auf 14,3 Mrd. Dollar (Cloud Infrastructure +146 % auf 10,0 Mrd. Dollar). Die vertraglich zugesagten, noch nicht erfassten Erlöse (RPO) lagen bei 638 Mrd. Dollar.",
            ask: [{ label: "Was sind KI-Investitionen?", ref: "e:ai-capex" }, { label: "Was sind Hyperscaler?", ref: "t:hyperscaler" }] },
          { tag: "fakt", text: "Oracle bestätigte laut Bericht einen Investitionsplan von 90 bis 95 Mrd. Dollar für das Geschäftsjahr, davon netto rund 70 Mrd. Dollar nach Kundenvorauszahlungen und Finanzierung; der freie Cashflow im zweiten Halbjahr soll bei rund minus 5 Mrd. Dollar liegen. Im ersten Halbjahr deckten Aktienverkäufe von 29,8 Mrd. Dollar und rund 9,3 Mrd. Dollar Netto-Neuverschuldung etwa zwei Drittel der Investitionen von 59,3 Mrd. Dollar.",
            ask: [{ label: "Zirkuläre Finanzierung", ref: "e:circular-financing" }] },
          { tag: "unbestaetigt", text: "Die Aufschlüsselung der Finanzierung stammt aus einer einzelnen Analyse; Zahlen anderer Quellen zum Auftragsbestand weichen ab (ein Bericht nennt einen Rückgang von 664 auf 638 Mrd. Dollar)." }
        ]},
        { h: "Was ist bei Nscale und Nvidia passiert?", items: [
          { tag: "fakt", text: "Nscale begann laut Berichten am 9.12. einen geordneten Rückbau auf dem Monarch-Campus in West Virginia, der Anthropic dienen soll, und nennt die Pause vorübergehend; die Finanzierung soll laut Bloomberg-Berichten im ersten Quartal 2027 abgeschlossen werden. Anthropic hat laut Berichten zugesagt, bis zu 45 Mrd. Dollar für Rechenleistung am Standort auszugeben.",
            ask: [{ label: "Wie finanzieren Neoclouds?", ref: "e:ai-capex" }] },
          { tag: "unbestaetigt", text: "Zu Größe und Wert des Projekts widersprechen sich die Quellen (460 MW Anthropic-Anteil gegenüber 8 GW laut TechCrunch; 45 Mrd. gegenüber 44,6 Mrd. Dollar). Ein FT-Bericht über einen möglichen Verkauf des Standorts ließ sich nicht bestätigen." },
          { tag: "fakt", text: "Nvidia fiel am Dienstag laut The Company Chronicle um 3,6 % nach einem Reuters-Bericht über gestoppte China-Lieferungen; Nvidia-Interimschefin Colette Kress hatte am 17.11. bestätigt, dass die Auslieferung lizenzierter Hopper-Chips nach China gestoppt wurde.",
            ask: [{ label: "Warum fällt die Nasdaq oft stärker?", ref: "chain:nasdaq-why" }] }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Die Meldungen zeigen zwei Seiten der KI-Investitionen: starkes Nachfragewachstum bei Oracle und zugleich hoher Finanzierungsbedarf. Marktbeobachter nennen Zweifel an der Finanzierung als Belastung für KI-Werte. Dies ist keine Anlageberatung.",
            ask: [{ label: "Eigene Chips der Konzerne", ref: "e:custom-chips" }] }
        ]}
      ],
      reaction: "US-Indizes in Meldung 2, Deals in Meldung 12, Private Credit in Meldung 13.",
      terms: ["hyperscaler", "gigawatt"],
      followups: ["e:ai-capex", "e:circular-financing", "e:custom-chips"],
      sources: [
        { title: "SiliconANGLE: Oracle's cloud revenue jumps 80%, helping it to another solid earnings beat", url: "https://siliconangle.com/2026/12/14/oracles-cloud-revenue-jumps-80-helping-it-to-another-solid-earnings-beat/" },
        { title: "Oracle Investor Relations: Oracle announces strong Q2 results", url: "https://investor.oracle.com/investor-news/news-details/2026/Oracle-announces-Strong-Q2-Results-beating-revenue-guidance-by-nearly-1-billion" },
        { title: "TechCrunch: Nscale's Anthropic data center on hold as Nvidia's austerity bites", url: "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/" },
        { title: "StockAnalysis: Nscale pauses Anthropic data center in West Virginia", url: "https://stockanalysis.com/news/nscale-pauses-anthropic-data-center-west-virginia/" },
        { title: "TimesLIVE: Nvidia stops shipping US-approved AI chips to China", url: "https://www.timeslive.co.za/news/sci-tech/2026-11-18-nvidia-stops-shipping-us-approved-ai-chips-to-china/" }
      ]
    },
    /* 15 ENERGIE */
    {
      id: "energy-iea-opec-gasspeicher-12-11", cats: ["energy"], when: "IEA/OPEC-Berichte 11./14.12.2026 · Gasspeicher Stand 9.12.2026",
      headline: "IEA erwartet 2026 sinkende Ölnachfrage, OPEC nur leichtes Wachstum – deutsche Gasspeicher zu rund 47 Prozent gefüllt",
      sec30: "Die IEA erwartet laut ihrem Dezember-Bericht 2026 einen Rückgang der weltweiten Ölnachfrage um 2,7 Mio. Barrel pro Tag und hat ihre Angebotsprognose für 2027 um 1,3 Mio. auf 106,9 Mio. Barrel pro Tag gesenkt. Die OPEC sieht für 2026 weiter ein Wachstum von knapp über 0,1 Mio. Barrel pro Tag. Die deutschen Gasspeicher waren laut Stuttgarter Zeitung am 9.12. zu 47,4 % gefüllt.",
      blocks: [
        { h: "Was sagen IEA und OPEC?", items: [
          { tag: "fakt", text: "Laut IEA-Bericht vom 11.12. sinkt die weltweite Ölnachfrage im vierten Quartal und im Gesamtjahr 2026 um 2,7 Mio. Barrel pro Tag; für 2027 wird ein Überschuss erwartet. Die Angebotsprognose 2027 wurde mit Verweis auf Sicherheitsrisiken und das Fehlen neuer OPEC+-Förderziele um 1,3 Mio. auf 106,9 Mio. Barrel pro Tag gesenkt.",
            ask: [{ label: "Warum OPEC+?", ref: "e:opec-plus-why" }, { label: "Brent im Detail", ref: "n:brent" }] },
          { tag: "fakt", text: "Der OPEC-Monatsbericht erwartet für 2026 ein Nachfragewachstum von knapp über 0,1 Mio. Barrel pro Tag (zuvor 0,2) und für 2027 unverändert rund 2,6 Mio. Saudi-Arabien meldete der OPEC eine Förderung von 9,30 Mio. Barrel pro Tag im November (Oktober: 10,56).",
            ask: [{ label: "OPEC+ erklärt", ref: "t:opec-plus" }] },
          { tag: "unbestaetigt", text: "Berichte unterscheiden sich in der Größe der erwarteten Erholung 2027 (IEA: Rebound um 2,0 bis 2,2 Mio. Barrel pro Tag je nach Quelle); OPEC und IEA liegen für 2026 weit auseinander." }
        ]},
        { h: "Wie ist die Lage in der Straße von Hormus?", items: [
          { tag: "fakt", text: "Laut IMO-Generalsekretär gab es 2026 bislang 150 Angriffe im Persischen Golf und in der Straße von Hormus, 26 Menschen starben bis zum 2.12. (Insurance Journal). Laut Euronews bleibt die Straße weitgehend blockiert; durch sie läuft normalerweise rund ein Fünftel des weltweiten LNG-Handels.",
            ask: [{ label: "Straße von Hormus", ref: "e:hormuz" }, { label: "Was ist LNG?", ref: "t:lng" }] },
          { tag: "unbestaetigt", text: "Ein Bericht über einen Treffer auf einen katarischen LNG-Tanker (Nakilat: „inakzeptabel“) ist in der Quelle undatiert; Meldungen über einen EU-Gasspeicher-Tiefstand von 15 Jahren stützen sich auf eine einzelne Überschrift." }
        ]},
        { h: "Wie stehen die Gasspeicher?", items: [
          { tag: "fakt", text: "Laut Stuttgarter Zeitung waren die deutschen Gasspeicher am 9.12. zu 47,4 % gefüllt; ms-aktuell nennt unter Berufung auf die Bundesnetzagentur 51,4 % am 2.12., AGSI+ nennt 49,2 % am 3.12. (Vorjahr 65,6 %). Der EU-Durchschnitt lag Anfang Dezember bei rund 64,5 % (Gas Infrastructure Europe).",
            ask: [{ label: "Energie in Deutschland", ref: "e:energy-germany" }, { label: "TTF-Gaspreis", ref: "e:gas-ttf" }] },
          { tag: "position", text: "Die Bundesnetzagentur hält die Versorgung laut ms-aktuell für gesichert; ihr Präsident sieht laut Bericht das Hauptrisiko eher bei der Industrie als bei Haushalten." }
        ]},
        { h: "Was bedeutet das?", items: [
          { tag: "einordnung", text: "Ein niedrigerer Ölpreis kann den Inflationsdruck mindern, niedrige Gasspeicher wirken in die Gegenrichtung. Wie beide Faktoren die Zentralbanken beeinflussen, nennen die Quellen nicht eindeutig.",
            ask: [{ label: "Ölpreis und Inflation", ref: "e:oil-inflation" }] }
        ]}
      ],
      reaction: "Öl in Meldung 3, G20/Iran in Meldung 9, EZB in Meldung 6.",
      terms: ["brent", "opec-plus", "lng", "ttf"],
      followups: ["e:opec-plus-why", "e:hormuz", "e:energy-germany"],
      sources: [
        { title: "IEA: Oil Market Report – December 2026", url: "https://www.iea.org/reports/oil-market-report-december-2026" },
        { title: "Newsquawk: OPEC MOMR Dec 2026 – demand growth forecast trimmed", url: "https://www.newsquawk.com/headlines/opec-momr-dec-2026-demand-growth-forecast-trimmed-to-slightly-more-than-01mln-bpd-prev-02mln-bpd-2027-demand-growth-unchanged-at-26mln-bpd-non-doc-supply-growth-forecasts-unchanged" },
        { title: "OGJ: IEA cuts 2027 oil supply forecast as disruptions intensify", url: "https://www.ogj.com/general-interest/economics-markets/news/55424614/iea-cuts-2027-oil-supply-forecast-as-disruptions-intensify" },
        { title: "Stuttgarter Zeitung: Gasspeicher – ab diesem Füllstand wird es kritisch", url: "https://www.stuttgarter-zeitung.de/wirtschaft/gasspeicher-ab-diesem-fuellstand-wird-es-kritisch-79835844.html" },
        { title: "Insurance Journal: Rising attacks outside Strait of Hormuz pressure Gulf oil and gas", url: "https://insurancejournal.com/news/international/2026/12/09/895103.htm" }
      ]
    }
  ],

  /* ─────────────── AKTUELLER ZUSAMMENHANG ─────────────── */
  context: {
    "index-move": { tag: "fakt", story: 1, text: "Der DAX verlor am Dienstag 0,85 % auf 25.141,77 Punkte; in den USA fielen S&P 500 um 1,30 %, Dow um 1,62 % und Nasdaq um 0,87 %." },
    "why-markets-move": { tag: "einordnung", story: 1, text: "Berichte nennen schwächere ZEW-Erwartungen, Zinssorgen und Zweifel an KI-Gewinnen als Hintergründe der Verluste; eine einzelne Ursache nennen die Quellen nicht." },
    "rates-stocks": { tag: "einordnung", story: 4, text: "Nach dem hohen PPI-Kernwert preisen Terminmärkte laut einem Bericht rund 83 % für eine Fed-Erhöhung im Januar ein; Marktbeobachter sehen Wachstums- und KI-Werte als zinsempfindlich." },
    "yield-meaning": { tag: "fakt", story: 3, text: "Die Rendite zehnjähriger US-Staatsanleihen lag am Dienstag bei 4,84 % (-2 Basispunkte); für Bundesanleihen liegt nur der Freitagswert von rund 3,12 % vor." },
    "gold-why": { tag: "unbestaetigt", story: 3, text: "Gold wird am Dienstag uneinheitlich gemeldet: Kassa-Bid 3.694,90 Dollar (-0,21 %), Februar-Future rund 3.730 Dollar (+1,1 %)." },
    "eurusd-meaning": { tag: "fakt", story: 3, text: "Für den Euro liegt nur der Freitagswert von rund 1,082 Dollar vor; cash-online beschreibt einen Euro-Tiefstand seit April 2025 vor der EZB-Entscheidung." },
    "bitcoin-what": { tag: "fakt", story: 3, text: "Bitcoin lag am Dienstag bei rund 45.300 Dollar (Spanne 43.666 bis 47.205 Dollar); der Fear & Greed Index stand bei 5 von 100." },
    "inflation-what": { tag: "fakt", story: 6, text: "Laut cash-online liegt die Teuerung im Euroraum bei rund 3,7 %; ein anderer Absatz desselben Artikels nennt 4 %, die Angaben widersprechen sich." },
    "ppi-what": { tag: "fakt", story: 4, text: "Der Kern-PPI stieg im November um 0,4 % zum Vormonat (erwartet 0,2 %) und um 4,9 % zum Vorjahr; der Gesamtindex sank um 0,1 %." },
    "central-banks-why": { tag: "fakt", story: 6, text: "Am Donnerstag entscheiden EZB (erwartet: +25 Basispunkte auf 2,75 %) und Bank of England (MUFG: rund 60 % für +25 Basispunkte auf 4,25 %)." },
    "fed-hike": { tag: "fakt", story: 4, text: "Die Fed hob den Leitzins am 9.12. einstimmig auf 4,00 bis 4,25 % an; der Dot-Plot-Median für Ende 2027 liegt bei 4,6 %." },
    "ecb-hike": { tag: "fakt", story: 6, text: "Alle von Reuters befragten Ökonomen erwarten am 17.12. eine EZB-Erhöhung des Einlagensatzes von 2,50 % auf 2,75 %; die Zahl der Befragten wird mit 71 oder 73 angegeben." },
    "oil-inflation": { tag: "fakt", story: 6, text: "Laut cash-online sind die Ölpreise seit Februar um rund 30 % gestiegen; Brent lag am Dienstag bei 83,17 Dollar, dem niedrigsten Schlusskurs seit August." },
    "hormuz": { tag: "fakt", story: 9, text: "Laut IMO gab es 2026 bislang 150 Angriffe im Persischen Golf und in der Straße von Hormus; neue Angriffsmeldungen dämpften am Dienstag den Ölpreisrückgang." },
    "why-oil-up-geo": { tag: "einordnung", story: 9, text: "Beim G20-Gipfel in Miami sind der Iran-Krieg und die Störungen in der Straße von Hormus Thema; Brent gab am Dienstag trotzdem um 1,9 % nach." },
    "oil-stocks": { tag: "fakt", story: 2, text: "Der Energiesektor im S&P 500 verlor am Dienstag 2,3 %; Chevron fiel laut Eurasia Business News um 2,8 %." },
    "opec-plus-why": { tag: "fakt", story: 15, text: "Die IEA nennt das Fehlen neuer OPEC+-Förderziele für 2027 als Grund für eine gesenkte Angebotsprognose; Saudi-Arabien förderte im November 9,30 Mio. Barrel pro Tag (Oktober: 10,56)." },
    "haushalt-basics": { tag: "fakt", story: 7, text: "Der Regierungsentwurf für 2027 sieht Ausgaben von 555,4 Mrd. Euro und eine Nettokreditaufnahme von 118,7 Mrd. Euro im Kernhaushalt vor (dpa/Handelsblatt)." },
    "debt-brake": { tag: "fakt", story: 7, text: "Laut dpa wurde eine Lücke von 21 Mrd. Euro unter anderem durch eine einprozentige Einsparvorgabe für alle Ressorts und die Rücklage geschlossen." },
    "rente-basics": { tag: "fakt", story: 8, text: "Die Koalition verschiebt den Kabinettsbeschluss zur Rentenreform laut ZDF auf 2027; die Kapitalrente soll ab 1.1.2028 starten." },
    "coalition-majority": { tag: "position", story: 8, text: "Miersch (SPD) und Frei (Union) betonen laut ZDF, die Reform sei nicht abgesagt, sondern werde im Gesamtpaket mit Kapitalrente beschlossen." },
    "defence-order": { tag: "fakt", story: 11, text: "Der Haushaltsausschuss billigte am 9.12. sieben Beschaffungsvorhaben, darunter Patriot-GEM-T-Lenkflugkörper über die NSPA und ein Tiger-Upgrade über OCCAR." },
    "defence-stocks": { tag: "fakt", story: 11, text: "Rheinmetall führte den DAX am Dienstag mit +4,1 % an; die Bundeswehr rief am 4. und 7.12. weitere Leistungen bei Rheinmetall ab." },
    "nato-target": { tag: "fakt", story: 7, text: "Klingbeil verteidigt die Neuverschuldung im Haushalt 2027 laut ZDF vor allem mit steigenden Verteidigungsausgaben." },
    "ma-steps": { tag: "fakt", story: 12, text: "Samsung will Modexus für rund 14,5 Mrd. Dollar kaufen; Aktionäre und US-Behörden müssen zustimmen, der Abschluss wird für Mitte 2027 erwartet." },
    "ev-ebitda": { tag: "fakt", story: 12, text: "Bei Modexus liegen Eigenkapitalwert bei rund 14,5 Mrd. Dollar und Unternehmenswert bei rund 15 Mrd. Dollar; ein EBITDA-Multiple nennen die Quellen nicht." },
    "private-credit-what": { tag: "fakt", story: 13, text: "Beim Blackstone-Fonds BCRED (rund 74,5 Mrd. Dollar) lagen die Rückgabeanträge im Q4 bei rund 9 % der Anteile." },
    "redemption-limits": { tag: "fakt", story: 13, text: "BCRED will 5 % der Anteile zurückkaufen, die übliche Grenze großer Fonds; bei 9 % Anträgen wird rechnerisch gut die Hälfte erfüllt." },
    "software-ai-loans": { tag: "unbestaetigt", story: 13, text: "Die heutigen Quellen nennen keinen neuen Beleg für KI-bedingte Kreditprobleme bei Softwareunternehmen; die Rückgabeanträge werden mit Liquiditätsfragen der Fonds beschrieben." },
    "ai-capex": { tag: "fakt", story: 14, text: "Oracle plant im Geschäftsjahr 90 bis 95 Mrd. Dollar Investitionen; Nscale pausierte den Anthropic-Campus in West Virginia bis zur Finanzierung im ersten Quartal 2027." },
    "circular-financing": { tag: "unbestaetigt", story: 14, text: "Berichte beschreiben bei Oracle einen hohen Finanzierungsbedarf durch Aktienverkäufe, Kredite und Lieferantenfinanzierung; zum Begriff zirkuläre Finanzierung nennen die heutigen Quellen keine eigene Bewertung." },
    "energy-germany": { tag: "fakt", story: 15, text: "Die deutschen Gasspeicher waren laut Stuttgarter Zeitung am 9.12. zu 47,4 % gefüllt; die Bundesnetzagentur hält die Versorgung laut ms-aktuell für gesichert." }
  },

  /* ─────────────── QUIZ (5 Fragen) ─────────────── */
  quiz: [
    {
      topic: "Märkte", type: "Fakt", story: 1,
      q: "Bei welchem Stand schloss der DAX laut dpa-AFX am Dienstag, 15.12.2026?",
      options: ["25.358,32 Punkte", "25.141,77 Punkte", "24.844,90 Punkte", "25.315,60 Punkte"],
      answer: 1,
      explain: "Der DAX schloss 0,85 % tiefer bei 25.141,77 Punkten; 25.358,32 war der Montagsschluss, 25.315,60 der Freitagsschluss."
    },
    {
      topic: "Wirtschaft", type: "Fakt", story: 5,
      q: "Auf welchen Wert sank der ZEW-Index der Konjunkturerwartungen für Deutschland im Dezember 2026?",
      options: ["35,6 Punkte", "21,6 Punkte", "31,0 Punkte", "24,0 Punkte"],
      answer: 3,
      explain: "Der Index sank von 35,6 auf 24,0 Punkte; 21,6 ist der Wert für die Eurozone, rund 31 war die Konsensprognose."
    },
    {
      topic: "Wirtschaft", type: "Zusammenhang", story: 4,
      q: "Angenommen, die Kerninflation bei den US-Erzeugerpreisen liegt weiter über den Erwartungen. Was wird unter sonst gleichen Bedingungen wahrscheinlicher?",
      options: ["Die Fed senkt im Januar sicher die Zinsen", "Die US-Renditen fallen zwingend unter 4 %", "Weitere Fed-Zinserhöhungen werden wahrscheinlicher", "Die EZB muss ihre Entscheidung vorziehen"],
      answer: 2,
      explain: "Nach dem PPI-Bericht stiegen die Erwartungen für eine weitere Fed-Erhöhung im Januar (laut Bericht rund 83 %); höhere Inflation spricht eher für weitere Straffung."
    },
    {
      topic: "Geopolitik", type: "Fakt", story: 10,
      q: "Welche Feuerpause kündigte das russische Verteidigungsministerium laut Al Jazeera am Montag, 14.12., zusätzlich an?",
      options: ["24. bis 26.12.", "20. bis 22.12.", "1. bis 3.1.", "10. bis 12.1."],
      answer: 0,
      explain: "Neu war die Pause vom 24. bis 26.12.; die Pausen vom 31.12. bis 2.1. und vom 6. bis 8.1. waren schon bekannt."
    },
    {
      topic: "Private Credit", type: "Zusammenhang", story: 13,
      q: "Angenommen, ein Fonds erhält Rückgabeanträge über 9 % der Anteile, kauft aber nur 5 % zurück. Welcher Anteil der Anträge wird rechnerisch erfüllt?",
      options: ["Rund ein Drittel", "Gut die Hälfte", "Fast alle", "Nur rund 10 %"],
      answer: 1,
      explain: "5 von 9 Prozentpunkten sind rund 56 %; entsprechend wird bei BCRED mit 9 % Anträgen und einer 5-%-Grenze gut die Hälfte erfüllt."
    }
  ]
};
